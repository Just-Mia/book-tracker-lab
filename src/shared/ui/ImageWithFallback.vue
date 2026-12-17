<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{ src: string | null; alt: string }>();
const failed = ref(false);
watch(
  () => props.src,
  () => (failed.value = false),
);
</script>

<template>
  <img
    v-if="src && !failed"
    :src="src"
    :alt="alt"
    loading="lazy"
    class="h-full w-full object-cover"
    @error="failed = true"
  />
  <div
    v-else
    role="img"
    :aria-label="alt"
    class="flex h-full w-full items-center justify-center bg-stone-200 p-2 text-center text-xs text-stone-500 dark:bg-stone-800 dark:text-stone-400"
  >
    Немає зображення
  </div>
</template>
