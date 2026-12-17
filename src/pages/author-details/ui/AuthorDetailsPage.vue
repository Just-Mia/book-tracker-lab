<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { AuthorCard } from '@/entities/author';
import { BasePagination, ImageWithFallback, StateBlock } from '@/shared/ui';
import { ROUTE } from '@/shared/config';
import { useAuthorDetails } from '../model/useAuthorDetails';

const route = useRoute();
const router = useRouter();

const isActive = () => route.name === ROUTE.authorDetails;
const page = computed(() => Math.max(1, Math.floor(Number(route.query.page)) || 1));

const { author, works, status, errorMessage, totalPages, retry } = useAuthorDetails(
  () => (isActive() ? String(route.params.id) : ''),
  () => page.value,
);

function goToPage(next: number): void {
  void router.push({ query: next > 1 ? { page: String(next) } : {} });
}
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 py-6">
    <StateBlock v-if="status === 'loading'" state="loading" message="Завантаження автора..." />
    <StateBlock
      v-else-if="status === 'error'"
      state="error"
      :message="errorMessage ?? 'Помилка завантаження.'"
      @retry="retry"
    />
    <template v-else-if="author">
      <AuthorCard :author="author" full />
      <h2 class="mt-6 mb-4 text-xl font-semibold">Твори</h2>
      <StateBlock v-if="works.length === 0" state="empty" message="Творів не знайдено." />
      <div v-else class="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        <RouterLink
          v-for="work in works"
          :key="work.id"
          :to="{ name: ROUTE.bookDetails, params: { id: work.id } }"
          class="rounded-lg border border-stone-200 bg-white p-3 transition hover:shadow-md dark:border-stone-700 dark:bg-stone-900"
        >
          <div class="mb-2 aspect-2/3 overflow-hidden rounded">
            <ImageWithFallback :src="work.coverUrl" :alt="work.title" />
          </div>
          <span class="line-clamp-2 font-medium">{{ work.title }}</span>
        </RouterLink>
      </div>
      <BasePagination :page="page" :total-pages="totalPages" @update:page="goToPage" />
    </template>
  </main>
</template>
