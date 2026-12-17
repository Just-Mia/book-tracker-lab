<script setup lang="ts">
import { BaseSelect } from '@/shared/ui';
import type { BookSortOption, SortOptionItem } from '../model/useBookSort';

defineProps<{ modelValue: BookSortOption; options: readonly SortOptionItem[] }>();
const emit = defineEmits<{ 'update:modelValue': [value: BookSortOption] }>();
</script>

<template>
  <div class="min-w-56">
    <BaseSelect
      :model-value="modelValue"
      label="Сортування"
      :options="options"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </div>
</template>
