import { onScopeDispose, ref, watch } from 'vue';
import { bookRepository, type BookDetails } from '@/entities/book';
import { authorRepository, type Author } from '@/entities/author';
import type { AsyncStatus } from '@/shared/lib';

export function useBookDetails(bookIdSource: () => string) {
  const book = ref<BookDetails | null>(null);
  const authors = ref<Author[]>([]);
  const status = ref<AsyncStatus>('loading');
  const errorMessage = ref<string | null>(null);

  let controller: AbortController | null = null;
  onScopeDispose(() => controller?.abort());

  async function loadDetails(): Promise<void> {
    const id = bookIdSource();
    if (!id) return;

    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;
    status.value = 'loading';
    errorMessage.value = null;

    try {
      const bookData = await bookRepository.getById(id, { signal });
      const results = await Promise.allSettled(
        bookData.authorIds.slice(0, 3).map((authorId) => {
          return authorRepository.getById(authorId, { signal });
        }),
      );
      if (signal.aborted) return;

      book.value = bookData;
      authors.value = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []));
      status.value = 'success';
    } catch (err: unknown) {
      if (signal.aborted) return;
      book.value = null;
      authors.value = [];
      status.value = 'error';
      errorMessage.value =
        err instanceof Error ? err.message : 'Не вдалося завантажити інформацію про книгу.';
    }
  }

  watch(bookIdSource, () => void loadDetails(), { immediate: true });

  return { book, authors, status, errorMessage, retry: () => void loadDetails() };
}
