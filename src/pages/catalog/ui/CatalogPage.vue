<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useMessage } from 'naive-ui';
import { BookListWidget } from '@/widgets/book-list';
import { BaseButton } from '@/shared/ui';
import { ROUTE } from '@/shared/config';

defineOptions({
  name: 'CatalogPage',
});

const router = useRouter();
const message = useMessage();

function handleSelectBook(bookId: string): void {
  void router.push({
    name: ROUTE.bookDetails,
    params: { id: bookId },
  });
}

async function handleCopyShareLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(window.location.href);
    message.success('Посилання скопійовано');
  } catch {
    message.error('Не вдалося скопіювати посилання');
  }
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
      <BaseButton variant="secondary" @click="handleCopyShareLink"
        >Поділитися посиланням</BaseButton
      >
    </header>
    <BookListWidget @select-book="handleSelectBook" />
  </main>
</template>
