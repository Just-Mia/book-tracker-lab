<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { BookListWidget } from '@/widgets/book-list';

defineOptions({
  name: 'CatalogPage',
});

const router = useRouter();
const shareCopied = ref<boolean>(false);

function handleSelectBook(bookId: string): void {
  void router.push({
    name: 'book-details',
    params: { id: bookId },
  });
}

async function handleCopyShareLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareCopied.value = true;
    setTimeout(() => {
      shareCopied.value = false;
    }, 2000);
  } catch {
    shareCopied.value = false;
  }
}
</script>

<template>
  <main class="catalog-page">
    <header class="catalog-page__header">
      <div>
        <h1 class="catalog-page__title">Каталог книг</h1>
        <p class="catalog-page__subtitle">
          Пошук, сортування та перегляд деталей видань через Open Library API
        </p>
      </div>

      <button type="button" class="catalog-page__share-btn" @click="handleCopyShareLink">
        {{ shareCopied ? 'Посилання скопійовано' : 'Поділитися посиланням' }}
      </button>
    </header>

    <BookListWidget @select-book="handleSelectBook" />
  </main>
</template>

<style scoped>
.catalog-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

.catalog-page__header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.catalog-page__title {
  margin: 0;
  font-size: 1.75rem;
}

.catalog-page__subtitle {
  margin: 0.25rem 0 0;
  color: #475569;
}

.catalog-page__share-btn {
  padding: 0.55rem 0.95rem;
  border-radius: 0.5rem;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  cursor: pointer;
  font-weight: 500;
}
</style>
