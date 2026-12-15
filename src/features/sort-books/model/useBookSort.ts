import { computed, ref } from 'vue';

export type BookSortOption = 'relevance' | 'new' | 'old' | 'rating';

export interface SortOptionItem {
  value: BookSortOption;
  label: string;
}

export const BOOK_SORT_OPTIONS: readonly SortOptionItem[] = [
  { value: 'relevance', label: 'За релевантністю' },
  { value: 'new', label: 'Спочатку новіші' },
  { value: 'old', label: 'Спочатку давніші' },
  { value: 'rating', label: 'За рейтингом' },
] as const;

const VALID_SORT_VALUES = new Set<string>(BOOK_SORT_OPTIONS.map((item) => item.value));

export function normalizeBookSort(raw: unknown): BookSortOption {
  if (typeof raw === 'string' && VALID_SORT_VALUES.has(raw)) {
    return raw as BookSortOption;
  }
  return 'relevance';
}

export function useBookSort(initialSort: BookSortOption = 'relevance') {
  const sortBy = ref<BookSortOption>(initialSort);

  const activeSortLabel = computed<string>(() => {
    return (
      BOOK_SORT_OPTIONS.find((item) => item.value === sortBy.value)?.label ?? 'За релевантністю'
    );
  });

  function setSort(nextSort: BookSortOption): void {
    sortBy.value = nextSort;
  }

  return {
    sortBy,
    activeSortLabel,
    options: BOOK_SORT_OPTIONS,
    setSort,
  };
}
