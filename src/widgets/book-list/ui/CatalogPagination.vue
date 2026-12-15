<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  page: number;
  totalPages: number;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  'update:page': [page: number];
}>();

const canPrev = computed<boolean>(() => !props.disabled && props.page > 1);
const canNext = computed<boolean>(() => !props.disabled && props.page < props.totalPages);

const visiblePages = computed<number[]>(() => {
  const windowSize = 2;
  const start = Math.max(1, props.page - windowSize);
  const end = Math.min(props.totalPages, props.page + windowSize);
  const pages: number[] = [];

  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  return pages;
});

function selectPage(targetPage: number): void {
  if (targetPage === props.page || targetPage < 1 || targetPage > props.totalPages) {
    return;
  }
  emit('update:page', targetPage);
}
</script>

<template>
  <nav
    v-if="totalPages > 1"
    class="catalog-pagination"
    aria-label="Навігація по сторінках каталогу"
  >
    <button
      type="button"
      class="catalog-pagination__btn"
      :disabled="!canPrev"
      @click="selectPage(page - 1)"
    >
      ← Попередня
    </button>

    <div class="catalog-pagination__pages">
      <button
        v-for="p in visiblePages"
        :key="p"
        type="button"
        class="catalog-pagination__page"
        :class="{ 'is-active': p === page }"
        :disabled="disabled"
        :aria-current="p === page ? 'page' : undefined"
        @click="selectPage(p)"
      >
        {{ p }}
      </button>
    </div>

    <button
      type="button"
      class="catalog-pagination__btn"
      :disabled="!canNext"
      @click="selectPage(page + 1)"
    >
      Наступна →
    </button>
  </nav>
</template>

<style scoped>
.catalog-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.catalog-pagination__pages {
  display: flex;
  gap: 0.35rem;
}

.catalog-pagination__btn,
.catalog-pagination__page {
  padding: 0.45rem 0.8rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.45rem;
  background-color: #ffffff;
  cursor: pointer;
}

.catalog-pagination__page.is-active {
  background-color: #2563eb;
  border-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
}

.catalog-pagination__btn:disabled,
.catalog-pagination__page:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
