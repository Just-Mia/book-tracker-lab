<script setup lang="ts">
import { BookCard } from '@/entities/book';
import { BOOK_SORT_OPTIONS, SortBooksSelect, type BookSortOption } from '@/features/sort-books';
import { SearchBooksInput } from '@/features/search-books';
import { useCatalogQuery } from '../model/useCatalogQuery';
import CatalogPagination from './CatalogPagination.vue';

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

function onSortUpdate(value: BookSortOption): void {
  handleSortChange(value);
}
</script>

<template>
  <section class="book-list-widget" aria-label="Каталог книг">
    <div class="book-list-widget__controls">
      <SearchBooksInput
        v-model="searchInput"
        @clear="handleSearchClear"
        @submit-immediate="handleImmediateSearch"
      />

      <SortBooksSelect
        :model-value="sortBy"
        :options="BOOK_SORT_OPTIONS"
        @update:model-value="onSortUpdate"
      />
    </div>

    <div class="book-list-widget__meta">
      <p v-if="debouncedSearch" class="book-list-widget__query-info">
        Запит: <strong>«{{ debouncedSearch }}»</strong>
      </p>
      <p v-else class="book-list-widget__query-info">
        Популярний каталог за запитом: <strong>{{ effectiveSearchTerm }}</strong>
      </p>

      <p v-if="status === 'success'" class="book-list-widget__count">
        Знайдено: {{ totalItems }} · Сторінка {{ page }} з {{ totalPages }}
      </p>
    </div>

    <Transition name="fade-state" mode="out-in">
      <div
        v-if="status === 'loading'"
        key="loading"
        class="book-list-widget__state book-list-widget__state--loading"
        role="status"
        aria-live="polite"
      >
        <p>Завантаження книг з Open Library...</p>
      </div>

      <div
        v-else-if="status === 'error'"
        key="error"
        class="book-list-widget__state book-list-widget__state--error"
        role="alert"
      >
        <p class="book-list-widget__error-text">
          {{ errorMessage ?? 'Сталася помилка під час завантаження.' }}
        </p>
        <button type="button" class="book-list-widget__retry-btn" @click="retry">
          Спробувати ще раз
        </button>
      </div>

      <div
        v-else-if="status === 'empty'"
        key="empty"
        class="book-list-widget__state book-list-widget__state--empty"
      >
        <p>За вашим запитом книг не знайдено.</p>
        <button
          v-if="searchInput"
          type="button"
          class="book-list-widget__reset-btn"
          @click="handleSearchClear"
        >
          Скинути пошук
        </button>
      </div>

      <div v-else key="success" class="book-list-widget__content">
        <div class="book-list-widget__grid">
          <BookCard
            v-for="book in books"
            :key="book.id"
            :book="book"
            @select="emit('selectBook', book.id)"
          />
        </div>

        <CatalogPagination
          :page="page"
          :total-pages="totalPages"
          :disabled="false"
          @update:page="goToPage"
        />
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.book-list-widget {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.book-list-widget__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-end;
}

.book-list-widget__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #475569;
}

.book-list-widget__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.25rem;
}

.book-list-widget__state {
  padding: 2.5rem 1.5rem;
  text-align: center;
  border: 1px dashed #cbd5e1;
  border-radius: 0.75rem;
}

.book-list-widget__state--error {
  border-color: #fca5a5;
  background-color: #fef2f2;
}

.book-list-widget__retry-btn,
.book-list-widget__reset-btn {
  margin-top: 0.75rem;
  padding: 0.55rem 1rem;
  border-radius: 0.5rem;
  border: none;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 500;
  cursor: pointer;
}

.fade-state-enter-active,
.fade-state-leave-active {
  transition: opacity 0.2s ease;
}

.fade-state-enter-from,
.fade-state-leave-to {
  opacity: 0;
}
</style>
