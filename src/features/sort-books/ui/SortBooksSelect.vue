<script setup lang="ts">
import { useId } from 'vue';
import type { BookSortOption, SortOptionItem } from '../model/useBookSort';

const sortModel = defineModel<BookSortOption>({ required: true });

defineProps<{
  options: readonly SortOptionItem[];
  disabled?: boolean;
}>();

const emit = defineEmits<{
  change: [value: BookSortOption];
}>();

const selectId = useId();

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  const nextValue = target.value as BookSortOption;
  sortModel.value = nextValue;
  emit('change', nextValue);
}
</script>

<template>
  <div class="sort-books">
    <label class="sort-books__label" :for="selectId">Сортування</label>
    <select
      :id="selectId"
      :value="sortModel"
      class="sort-books__select"
      :disabled="disabled"
      @change="onChange"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.sort-books {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 200px;
}

.sort-books__label {
  font-size: 0.875rem;
  font-weight: 600;
}

.sort-books__select {
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  background-color: #ffffff;
}

.sort-books__select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
