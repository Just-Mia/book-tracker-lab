<script setup lang="ts">
import { useId } from 'vue';
import { NInput } from 'naive-ui';
import { BaseButton } from '@/shared/ui';

const modelValue = defineModel<string>({ required: true });
const emit = defineEmits<{ clear: []; submitImmediate: [query: string] }>();
const inputId = useId();
</script>

<template>
  <form
    class="grid min-w-60 flex-1 gap-1"
    role="search"
    @submit.prevent="emit('submitImmediate', modelValue.trim())"
  >
    <label class="text-sm font-semibold" :for="inputId">Пошук книг</label>
    <div class="flex gap-2">
      <NInput
        v-model:value="modelValue"
        clearable
        placeholder="Назва, автор або ключове слово..."
        :input-props="{ id: inputId, autocomplete: 'off' }"
        @clear="emit('clear')"
      />
      <BaseButton type="submit">Знайти</BaseButton>
    </div>
  </form>
</template>
