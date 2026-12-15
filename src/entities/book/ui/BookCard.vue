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
    class="cursor-pointer flex h-full flex-col gap-2 rounded-lg border border-stone-200 bg-white p-3"
    @click="emit('select')"
    @keydown.enter="emit('select')"
  >
    <div class="aspect-2/3 overflow-hidden rounded">
      <ImageWithFallback :src="book.coverUrl" :alt="book.title" />
    </div>
    <h3 class="line-clamp-2 font-semibold">{{ book.title }}</h3>
    <p class="line-clamp-1 text-sm text-stone-600">{{ authors || 'Невідомий автор' }}</p>
    <p v-if="book.firstPublishYear" class="text-xs text-stone-500">{{ book.firstPublishYear }}</p>
    <div class="mt-auto">
      <slot name="actions" />
    </div>
  </article>
</template>
