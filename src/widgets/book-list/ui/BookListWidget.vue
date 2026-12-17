<script setup lang="ts">
import { BookCard } from '@/entities/book';
import { AddToLibraryButton } from '@/features/manage-library';
import { BaseButton, BasePagination, StateBlock } from '@/shared/ui';
import { MIN_QUERY_LENGTH } from '@/shared/config';
import { BOOK_SORT_OPTIONS, SortBooksSelect } from '@/features/sort-books';
import { SearchBooksInput } from '@/features/search-books';
import { useCatalogQuery } from '../model/useCatalogQuery';

const props = withDefaults(
  defineProps<{
    pageSize?: number;
  }>(),
  {
    pageSize: 12,
  },
);

const emit = defineEmits<{
  selectBook: [bookId: string];
}>();

const {
  books,
  status,
  errorMessage,
  searchInput,
  debouncedSearch,
  effectiveSearchTerm,
  sortBy,
  page,
  totalItems,
  totalPages,
  handleSortChange,
  handleSearchClear,
  handleImmediateSearch,
  goToPage,
  retry,
} = useCatalogQuery(props.pageSize);
</script>

<template>
  <section class="flex flex-col gap-5" aria-label="Каталог книг">
    <div class="flex flex-wrap items-end gap-4">
      <SearchBooksInput
        v-model="searchInput"
        @clear="handleSearchClear"
        @submit-immediate="handleImmediateSearch"
      />
      <SortBooksSelect
        :model-value="sortBy"
        :options="BOOK_SORT_OPTIONS"
        @update:model-value="handleSortChange"
      />
    </div>

    <div class="flex flex-wrap justify-between gap-2 text-sm text-stone-600 dark:text-stone-300">
      <p v-if="debouncedSearch.length >= MIN_QUERY_LENGTH">
        Запит: <strong>«{{ debouncedSearch }}»</strong>
      </p>
      <p v-else>
        <span v-if="debouncedSearch">Введіть щонайменше {{ MIN_QUERY_LENGTH }} символи. </span>
        Популярний каталог за запитом: <strong>{{ effectiveSearchTerm }}</strong>
      </p>
      <p v-if="status === 'success'">
        Знайдено: {{ totalItems }} · Сторінка {{ page }} з {{ totalPages }}
      </p>
    </div>

    <Transition name="fade" mode="out-in">
      <StateBlock
        v-if="status === 'loading'"
        key="loading"
        state="loading"
        message="Завантаження книг з Open Library..."
      />
      <StateBlock
        v-else-if="status === 'error'"
        key="error"
        state="error"
        :message="errorMessage ?? 'Сталася помилка під час завантаження.'"
        @retry="retry"
      />
      <StateBlock
        v-else-if="status === 'empty'"
        key="empty"
        state="empty"
        message="За вашим запитом книг не знайдено."
      >
        <BaseButton v-if="searchInput" variant="secondary" @click="handleSearchClear">
          Скинути пошук
        </BaseButton>
      </StateBlock>
      <div v-else key="success">
        <div class="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-5">
          <BookCard
            v-for="book in books"
            :key="book.id"
            :book="book"
            @select="emit('selectBook', book.id)"
          >
            <template #actions>
              <AddToLibraryButton :book="book" />
            </template>
          </BookCard>
        </div>
        <BasePagination :page="page" :total-pages="totalPages" @update:page="goToPage" />
      </div>
    </Transition>
  </section>
</template>
