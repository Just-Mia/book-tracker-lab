<script setup lang="ts">
import { useRouter } from 'vue-router';
import { BookListWidget } from '@/widgets/book-list';
import { ROUTE } from '@/shared/config';

defineOptions({
  name: 'CatalogPage',
});

const router = useRouter();

function handleSelectBook(bookId: string): void {
  void router.push({
    name: ROUTE.bookDetails,
    params: { id: bookId },
  });
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 py-6">
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">Каталог книг</h1>
        <p class="text-stone-600 dark:text-stone-300">
          Пошук, сортування та перегляд деталей видань через Open Library API
        </p>
      </div>
    </header>
    <BookListWidget @select-book="handleSelectBook" />
  </main>
</template>
