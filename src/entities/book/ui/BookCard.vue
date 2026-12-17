<script setup lang="ts">
import { computed } from 'vue';
import { ImageWithFallback } from '@/shared/ui';
import type { Book } from '../model/types';

const props = defineProps<{ book: Book }>();
const emit = defineEmits<{ select: [] }>();
defineSlots<{ actions?: () => unknown }>();

const authors = computed(() => props.book.authors.map((a) => a.name).join(', '));
</script>

<template>
  <article
    tabindex="0"
    class="flex h-full cursor-pointer flex-col gap-2 rounded-lg border border-stone-200 bg-white p-3 transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-stone-700 dark:bg-stone-900"
    @click="emit('select')"
    @keydown.enter.self="emit('select')"
  >
    <div class="aspect-2/3 overflow-hidden rounded">
      <ImageWithFallback :src="book.coverUrl" :alt="book.title" />
    </div>
    <h3 class="line-clamp-2 font-semibold">{{ book.title }}</h3>
    <p class="line-clamp-1 text-sm text-stone-600 dark:text-stone-300">
      {{ authors || 'Невідомий автор' }}
    </p>
    <p v-if="book.firstPublishYear" class="text-xs text-stone-500">{{ book.firstPublishYear }}</p>
    <div class="mt-auto" @click.stop>
      <slot name="actions" />
    </div>
  </article>
</template>
