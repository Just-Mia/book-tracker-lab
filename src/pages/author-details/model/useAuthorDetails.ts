import { computed, onScopeDispose, ref, watch } from 'vue';
import { authorRepository, type Author, type AuthorWork } from '@/entities/author';
import { PAGE_SIZE } from '@/shared/config';
import type { AsyncStatus } from '@/shared/lib';

export function useAuthorDetails(idSource: () => string, pageSource: () => number) {
  const author = ref<Author | null>(null);
  const works = ref<AuthorWork[]>([]);
  const total = ref(0);
  const status = ref<AsyncStatus>('loading');
  const errorMessage = ref<string | null>(null);
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)));

  let controller: AbortController | null = null;
  onScopeDispose(() => controller?.abort());

  async function load(): Promise<void> {
    const id = idSource();
    if (!id) return;

    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;
    status.value = 'loading';
    errorMessage.value = null;

    try {
      const offset = (pageSource() - 1) * PAGE_SIZE;
      const [authorData, worksPage] = await Promise.all([
        authorRepository.getById(id, { signal }),
        authorRepository.getWorks(id, { limit: PAGE_SIZE, offset }, { signal }),
      ]);
      if (signal.aborted) return;
      author.value = authorData;
      works.value = worksPage.items;
      total.value = worksPage.total;
      status.value = 'success';
    } catch (err: unknown) {
      if (signal.aborted) return;
      status.value = 'error';
      errorMessage.value = err instanceof Error ? err.message : 'Не вдалося завантажити автора.';
    }
  }

  watch([idSource, pageSource], () => void load(), { immediate: true });

  return { author, works, status, errorMessage, totalPages, retry: () => void load() };
}
