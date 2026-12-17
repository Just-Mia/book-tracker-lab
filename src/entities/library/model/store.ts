import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import type { LibraryEntry, NewLibraryEntry, ReadingStatus } from './types';

export const useLibraryStore = defineStore(
  'library',
  () => {
    const entries = ref<LibraryEntry[]>([]);
    const pendingIds = ref<string[]>([]);
    const error = ref<string | null>(null);
    let retryAction: (() => Promise<void>) | null = null;
    const count = computed(() => entries.value.length);

    async function mutate(id: string, action: () => void): Promise<void> {
      if (pendingIds.value.includes(id)) return;
      pendingIds.value = [...pendingIds.value, id];
      error.value = null;
      retryAction = null;
      try {
        // Дані локальні: коротка пауза робить pending state помітним, як під час запиту на сервер
        await new Promise((resolve) => setTimeout(resolve, 400));
        action();
      } catch (cause: unknown) {
        error.value = cause instanceof Error ? cause.message : 'Не вдалося оновити бібліотеку.';
        retryAction = async () => mutate(id, action);
        throw cause;
      } finally {
        pendingIds.value = pendingIds.value.filter((pendingId) => pendingId !== id);
      }
    }

    async function addEntry(input: NewLibraryEntry): Promise<void> {
      await mutate(input.id, () => {
        const existing = entries.value.find((entry) => entry.id === input.id);
        const now = new Date().toISOString();
        if (existing) {
          existing.status = input.status;
          existing.notes = input.notes;
          existing.updatedAt = now;
          return;
        }
        entries.value.unshift({ ...input, addedAt: now, updatedAt: now });
      });
    }

    async function updateEntry(
      id: string,
      update: Partial<Pick<LibraryEntry, 'status' | 'notes'>>,
    ): Promise<void> {
      await mutate(id, () => {
        const entry = entries.value.find((item) => item.id === id);
        if (!entry) throw new Error('Книгу не знайдено у вашій бібліотеці.');
        Object.assign(entry, update, { updatedAt: new Date().toISOString() });
      });
    }

    async function removeEntry(id: string): Promise<void> {
      await mutate(id, () => {
        entries.value = entries.value.filter((entry) => entry.id !== id);
      });
    }

    async function retryLastMutation(): Promise<void> {
      if (retryAction) await retryAction();
    }

    function isPending(id: string): boolean {
      return pendingIds.value.includes(id);
    }

    function getByStatus(status: ReadingStatus | 'all'): LibraryEntry[] {
      return status === 'all'
        ? entries.value
        : entries.value.filter((entry) => entry.status === status);
    }

    return {
      entries,
      pendingIds,
      error,
      count,
      addEntry,
      updateEntry,
      removeEntry,
      retryLastMutation,
      isPending,
      getByStatus,
    };
  },
  { persist: { pick: ['entries'] } },
);
