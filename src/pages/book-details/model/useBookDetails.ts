import { ref, watch } from 'vue';
import { bookRepository, type BookDetails } from '@/entities/book';
import { authorRepository, type Author } from '@/entities/author';
import type { AsyncStatus } from '@/shared/lib';

export function useBookDetails(bookIdSource: () => string) {
  const book = ref<BookDetails | null>(null);
  const author = ref<Author | null>(null);
  const status = ref<AsyncStatus>('loading');
  const errorMessage = ref<string | null>(null);

  let activeRequestId = 0;

  async function loadDetails(): Promise<void> {
    const id = bookIdSource().trim();
    const requestId = ++activeRequestId;

    if (!id) {
      book.value = null;
      author.value = null;
      status.value = 'empty';
      return;
    }

    status.value = 'loading';
    errorMessage.value = null;

    try {
      const bookData = await bookRepository.getById(id);

      if (requestId !== activeRequestId) {
        return;
      }

      if (!bookData) {
        book.value = null;
        author.value = null;
        status.value = 'empty';
        return;
      }

      book.value = bookData;

      const authorId = bookData.authorIds[0];

      if (authorId) {
        try {
          const authorData = await authorRepository.getById(authorId);
          if (requestId === activeRequestId) {
            author.value = authorData;
          }
        } catch {
          if (requestId === activeRequestId) {
            author.value = null;
          }
        }
      } else {
        author.value = null;
      }

      status.value = 'success';
    } catch (err: unknown) {
      if (requestId !== activeRequestId) {
        return;
      }
      book.value = null;
      author.value = null;
      status.value = 'error';
      errorMessage.value =
        err instanceof Error && err.message
          ? err.message
          : 'Не вдалося завантажити інформацію про книгу.';
    }
  }

  watch(
    bookIdSource,
    () => {
      void loadDetails();
    },
    { immediate: true },
  );

  function retry(): void {
    void loadDetails();
  }

  return {
    book,
    author,
    status,
    errorMessage,
    retry,
  };
}
