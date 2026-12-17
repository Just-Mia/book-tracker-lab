import { computed, onScopeDispose, ref, watch } from 'vue';
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router';
import { bookRepository, type Book } from '@/entities/book';
import type { AsyncStatus } from '@/shared/lib';
import { MIN_QUERY_LENGTH } from '@/shared/config';
import { normalizeBookSort, useBookSort, type BookSortOption } from '@/features/sort-books';
import { useDebouncedSearch } from '@/features/search-books';

export const DEFAULT_PAGE_SIZE = 12;
export const DEFAULT_QUERY_TERM = 'programming';

interface CatalogUrlState {
  q: string;
  sort: BookSortOption;
  page: number;
}

function parsePositivePage(raw: unknown): number {
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1) {
    return 1;
  }
  return num;
}

function parseQueryString(raw: unknown): string {
  return typeof raw === 'string' ? raw : '';
}

export function useCatalogQuery(pageSize: number = DEFAULT_PAGE_SIZE) {
  const route = useRoute();
  const router = useRouter();

  const catalogPath = route.path;
  const isOnCatalog = (): boolean => route.path === catalogPath;

  const initialQuery = parseQueryString(route.query.q);
  const initialSort = normalizeBookSort(route.query.sort);
  const initialPage = parsePositivePage(route.query.page);

  const page = ref<number>(initialPage);
  const totalItems = ref<number>(0);
  const books = ref<Book[]>([]);
  const status = ref<AsyncStatus>('loading');
  const errorMessage = ref<string | null>(null);

  const { sortBy } = useBookSort(initialSort);

  async function syncUrlQuery(
    next: CatalogUrlState,
    mode: 'push' | 'replace' = 'push',
  ): Promise<void> {
    if (!isOnCatalog()) {
      return;
    }

    const nextQ = next.q.trim();

    const unchanged =
      parseQueryString(route.query.q).trim() === nextQ &&
      normalizeBookSort(route.query.sort) === next.sort &&
      parsePositivePage(route.query.page) === next.page;

    if (unchanged) {
      return;
    }

    const query: LocationQueryRaw = {};
    if (nextQ.length > 0) {
      query.q = nextQ;
    }
    if (next.sort !== 'relevance') {
      query.sort = next.sort;
    }
    if (next.page > 1) {
      query.page = String(next.page);
    }

    const location = { path: catalogPath, query };
    if (mode === 'replace') {
      await router.replace(location);
    } else {
      await router.push(location);
    }
  }

  const {
    inputValue: searchInput,
    debouncedValue: debouncedSearch,
    syncFromExternal: syncSearchFromExternal,
    clearSearch,
  } = useDebouncedSearch({
    initialValue: initialQuery,
    delayMs: 400,
    onDebouncedChange: (nextTerm) => {
      page.value = 1;
      void syncUrlQuery({ q: nextTerm, sort: sortBy.value, page: 1 });
    },
  });

  const effectiveSearchTerm = computed<string>(() => {
    const trimmed = debouncedSearch.value.trim();
    return trimmed.length >= MIN_QUERY_LENGTH ? trimmed : DEFAULT_QUERY_TERM;
  });

  const totalPages = computed<number>(() => {
    if (totalItems.value <= 0) {
      return 1;
    }
    return Math.max(1, Math.ceil(totalItems.value / pageSize));
  });

  const hasResults = computed<boolean>(() => books.value.length > 0);

  let activeRequestId = 0;
  let controller: AbortController | null = null;
  onScopeDispose(() => controller?.abort());

  async function fetchBooks(): Promise<void> {
    const requestId = ++activeRequestId;
    controller?.abort();
    controller = new AbortController();
    status.value = 'loading';
    errorMessage.value = null;

    try {
      const result = await bookRepository.search(
        {
          query: effectiveSearchTerm.value,
          sort: sortBy.value,
          page: page.value,
          limit: pageSize,
        },
        { signal: controller.signal },
      );

      if (requestId !== activeRequestId) {
        return;
      }

      if (result.items.length === 0 && result.total > 0 && page.value > 1) {
        const lastPage = Math.max(1, Math.ceil(result.total / pageSize));
        if (lastPage < page.value) {
          page.value = lastPage; // watch нижче запустить новий fetchBooks
          void syncUrlQuery(
            { q: debouncedSearch.value, sort: sortBy.value, page: lastPage },
            'replace',
          );
          return;
        }
      }

      books.value = result.items;
      totalItems.value = result.total;
      status.value = result.items.length === 0 ? 'empty' : 'success';
    } catch (err: unknown) {
      if (requestId !== activeRequestId) {
        return;
      }
      books.value = [];
      totalItems.value = 0;
      status.value = 'error';
      errorMessage.value =
        err instanceof Error && err.message
          ? err.message
          : 'Не вдалося завантажити каталог книг. Перевірте з’єднання з мережею.';
    }
  }

  watch(
    [effectiveSearchTerm, sortBy, page],
    () => {
      void fetchBooks();
    },
    { immediate: true },
  );

  watch(
    () => route.query,
    (nextQuery) => {
      if (!isOnCatalog()) {
        return;
      }

      const nextQ = parseQueryString(nextQuery.q).trim();
      const nextSort = normalizeBookSort(nextQuery.sort);
      const nextPage = parsePositivePage(nextQuery.page);

      if (nextQ !== debouncedSearch.value.trim()) {
        syncSearchFromExternal(nextQ);
      }
      if (nextSort !== sortBy.value) {
        sortBy.value = nextSort;
      }
      if (nextPage !== page.value) {
        page.value = nextPage;
      }
    },
  );

  function handleSortChange(nextSort: BookSortOption): void {
    sortBy.value = nextSort;
    page.value = 1;
    void syncUrlQuery({ q: debouncedSearch.value, sort: nextSort, page: 1 });
  }

  function handleSearchClear(): void {
    clearSearch();
    page.value = 1;
    void syncUrlQuery({ q: '', sort: sortBy.value, page: 1 });
  }

  function handleImmediateSearch(term: string): void {
    syncSearchFromExternal(term);
    page.value = 1;
    void syncUrlQuery({ q: term, sort: sortBy.value, page: 1 });
  }

  function goToPage(nextPage: number): void {
    const clamped = Math.min(Math.max(1, nextPage), totalPages.value);
    if (clamped === page.value) {
      return;
    }
    page.value = clamped;
    void syncUrlQuery({ q: debouncedSearch.value, sort: sortBy.value, page: clamped });
  }

  function retry(): void {
    void fetchBooks();
  }

  return {
    books,
    status,
    errorMessage,
    searchInput,
    debouncedSearch,
    effectiveSearchTerm,
    sortBy,
    page,
    pageSize,
    totalItems,
    totalPages,
    hasResults,
    handleSortChange,
    handleSearchClear,
    handleImmediateSearch,
    goToPage,
    retry,
  };
}
