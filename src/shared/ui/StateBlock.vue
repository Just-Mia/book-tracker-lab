<script setup lang="ts">
import { NSpin } from 'naive-ui';
import BaseButton from './BaseButton.vue';

defineProps<{ state: 'loading' | 'error' | 'empty'; message: string }>();
const emit = defineEmits<{ retry: [] }>();
defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <div
    class="flex flex-col items-center gap-3 rounded-xl border border-dashed border-stone-300 px-6 py-10 text-center dark:border-stone-700"
    :class="{ 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950': state === 'error' }"
    :role="state === 'error' ? 'alert' : 'status'"
  >
    <NSpin v-if="state === 'loading'" />
    <p>{{ message }}</p>
    <BaseButton v-if="state === 'error'" @click="emit('retry')">Спробувати ще раз</BaseButton>
    <slot />
  </div>
</template>
