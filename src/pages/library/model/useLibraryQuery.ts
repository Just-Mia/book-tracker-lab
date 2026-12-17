import { computed, onScopeDispose, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useLibraryStore, STATUS_OPTIONS, type ReadingStatus } from '@/entities/library';
import { ROUTE } from '@/shared/config';

export type StatusFilter = ReadingStatus | 'all';
export type LibrarySort = 'added' | 'title';

export const FILTER_OPTIONS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'Усі статуси' },
  ...STATUS_OPTIONS,
];
export const SORT_OPTIONS: ReadonlyArray<{ value: LibrarySort; label: string }> = [
  { value: 'added', label: 'Нещодавно додані' },
  { value: 'title', label: 'За назвою' },
];

export function useLibraryQuery() {
  const route = useRoute();
  const router = useRouter();
  const library = useLibraryStore();

  const text = (value: unknown): string => (typeof value === 'string' ? value : '');

  const status = computed<StatusFilter>(
    () => FILTER_OPTIONS.find((o) => o.value === route.query.status)?.value ?? 'all',
  );
  const sort = computed<LibrarySort>(() => (route.query.sort === 'title' ? 'title' : 'added'));
  const search = ref(text(route.query.q));

  function update(patch: { status?: StatusFilter; sort?: LibrarySort; q?: string }): void {
    const next = { status: status.value, sort: sort.value, q: text(route.query.q), ...patch };
    void router.push({
      query: {
        ...(next.status !== 'all' && { status: next.status }),
        ...(next.sort !== 'added' && { sort: next.sort }),
        ...(next.q && { q: next.q }),
      },
    });
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(search, (value) => {
    clearTimeout(timer);
    if (value.trim() === text(route.query.q)) return;
    timer = setTimeout(() => update({ q: value.trim() }), 300);
  });
  onScopeDispose(() => clearTimeout(timer));

  watch(
    () => route.query.q,
    (q) => {
      if (route.name === ROUTE.library && text(q) !== search.value.trim()) search.value = text(q);
    },
  );

  const entries = computed(() => {
    const needle = text(route.query.q).toLocaleLowerCase();
    const filtered = library
      .getByStatus(status.value)
      .filter((entry) =>
        [entry.title, ...entry.authors.map((a) => a.name)]
          .join(' ')
          .toLocaleLowerCase()
          .includes(needle),
      );
    return [...filtered].sort((a, b) =>
      sort.value === 'title'
        ? a.title.localeCompare(b.title, 'uk')
        : b.addedAt.localeCompare(a.addedAt),
    );
  });

  return { status, sort, search, entries, update };
}
