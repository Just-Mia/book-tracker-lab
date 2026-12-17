<script setup lang="ts">
import { useId } from 'vue';
import { NInput } from 'naive-ui';
import BaseField from './BaseField.vue';

withDefaults(
  defineProps<{
    modelValue: string;
    label: string;
    error?: string;
    rows?: number;
    placeholder?: string;
  }>(),
  { rows: 4, error: undefined, placeholder: '' },
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; blur: [] }>();
const id = useId();
</script>

<template>
  <BaseField :id="id" :label="label" :error="error">
    <NInput
      type="textarea"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :status="error ? 'error' : undefined"
      :input-props="{ id, 'aria-invalid': Boolean(error) }"
      @update:value="emit('update:modelValue', $event)"
      @blur="emit('blur')"
    />
  </BaseField>
</template>
