<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { AuthorCard } from '@/entities/author';
import { AddToLibraryButton } from '@/features/manage-library';
import { BaseButton, ImageWithFallback, StateBlock } from '@/shared/ui';
import { ROUTE } from '@/shared/config';
import { useBookDetails } from '../model/useBookDetails';

const route = useRoute();
const router = useRouter();

const { book, authors, status, errorMessage, retry } = useBookDetails(() =>
  route.name === ROUTE.bookDetails ? String(route.params.id) : '',
);

const libraryBook = computed(() =>
  book.value
    ? {
        id: book.value.id,
        title: book.value.title,
        coverUrl: book.value.coverUrl,
        authors: authors.value.map(({ id, name }) => ({ id, name })),
      }
    : null,
);

function goBack(): void {
  if (router.options.history.state.back) router.back();
  else void router.push({ name: ROUTE.catalog });
}
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 py-6">
    <div class="mb-5">
      <BaseButton variant="secondary" @click="goBack">Назад</BaseButton>
    </div>

    <StateBlock v-if="status === 'loading'" state="loading" message="Завантаження книги..." />
    <StateBlock
      v-else-if="status === 'error'"
      state="error"
      :message="errorMessage ?? 'Помилка завантаження книги.'"
      @retry="retry"
    />
    <article v-else-if="book" class="grid items-start gap-8 md:grid-cols-[260px_1fr]">
      <div class="aspect-2/3 w-full max-w-72 overflow-hidden rounded-xl">
        <ImageWithFallback :src="book.coverUrl" :alt="`Обкладинка книги ${book.title}`" />
      </div>

      <div class="grid gap-5">
        <h1 class="text-3xl font-bold">{{ book.title }}</h1>
        <div v-if="libraryBook" class="max-w-xs">
          <AddToLibraryButton :book="libraryBook" />
        </div>

        <section class="grid gap-3" aria-label="Автори">
          <h2 class="text-lg font-semibold">Автори</h2>
          <p v-if="authors.length === 0">Автор не вказаний</p>
          <AuthorCard v-for="author in authors" :key="author.id" :author="author">
            <RouterLink
              class="mt-2 inline-block text-blue-600 underline dark:text-blue-400"
              :to="{ name: ROUTE.authorDetails, params: { id: author.id } }"
            >
              Усі твори автора
            </RouterLink>
          </AuthorCard>
        </section>

        <section v-if="book.description">
          <h2 class="text-lg font-semibold">Опис</h2>
          <p class="whitespace-pre-line">{{ book.description }}</p>
        </section>

        <dl class="grid gap-2">
          <div v-if="book.firstPublishYear">
            <dt class="font-semibold">Рік першої публікації</dt>
            <dd>{{ book.firstPublishYear }}</dd>
          </div>
          <div v-if="book.subjects.length">
            <dt class="font-semibold">Теми</dt>
            <dd>{{ book.subjects.slice(0, 6).join(', ') }}</dd>
          </div>
        </dl>
      </div>
    </article>
  </main>
</template>
