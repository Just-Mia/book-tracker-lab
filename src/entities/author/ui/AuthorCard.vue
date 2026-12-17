<script setup lang="ts">
import { coversRepository } from '@/shared/api';
import { ImageWithFallback } from '@/shared/ui';
import type { Author } from '../model/types';

defineProps<{ author: Author; full?: boolean }>();
defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <article
    class="flex gap-4 rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900"
  >
    <div class="h-32 w-24 shrink-0 overflow-hidden rounded">
      <ImageWithFallback :src="coversRepository.author(author.id)" :alt="author.name" />
    </div>
    <div>
      <h3 class="font-semibold">{{ author.name }}</h3>
      <p v-if="author.birthDate" class="text-sm text-stone-500">
        {{ author.birthDate }} – {{ author.deathDate }}
      </p>
      <p v-if="author.bio" class="mt-2 text-sm" :class="{ 'line-clamp-3': !full }">
        {{ author.bio }}
      </p>
      <slot />
    </div>
  </article>
</template>
