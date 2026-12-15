<script setup lang="ts">
import { useId } from 'vue';

const modelValue = defineModel<string>({ required: true });

withDefaults(
  defineProps<{
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    placeholder: 'Пошук книг за назвою або ключовим словом...',
    disabled: false,
  },
);

const emit = defineEmits<{
  clear: [];
  submitImmediate: [query: string];
}>();

const inputId = useId();

function handleClear(): void {
  modelValue.value = '';
  emit('clear');
}

function handleSubmit(event: Event): void {
  event.preventDefault();
  emit('submitImmediate', modelValue.value.trim());
}
</script>

<template>
  <form class="search-books" role="search" @submit="handleSubmit">
    <label class="search-books__label" :for="inputId">Пошук книг</label>
    <div class="search-books__control">
      <input
        :id="inputId"
        v-model="modelValue"
        type="search"
        class="search-books__input"
        :placeholder="placeholder"
        :disabled="disabled"
        autocomplete="off"
      />
      <button
        v-if="modelValue.length > 0"
        type="button"
        class="search-books__clear"
        :disabled="disabled"
        aria-label="Очистити пошук"
        @click="handleClear"
      >
        ✕
      </button>
      <button type="submit" class="search-books__submit" :disabled="disabled">Знайти</button>
    </div>
  </form>
</template>

<style scoped>
.search-books {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
  min-width: 240px;
}

.search-books__label {
  font-size: 0.875rem;
  font-weight: 600;
}

.search-books__control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.search-books__input {
  flex: 1;
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 0.95rem;
}

.search-books__clear,
.search-books__submit {
  padding: 0.55rem 0.9rem;
  border-radius: 0.5rem;
  border: 1px solid #cbd5e1;
  cursor: pointer;
  font-weight: 500;
}

.search-books__submit {
  background-color: #2563eb;
  border-color: #2563eb;
  color: #ffffff;
}

.search-books__submit:disabled,
.search-books__clear:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
