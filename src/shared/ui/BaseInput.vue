<script setup lang="ts">
import { useId } from 'vue';
import { NInput } from 'naive-ui';
import BaseField from './BaseField.vue';

defineProps<{
  modelValue: string;
  label: string;
  error?: string;
  placeholder?: string;
  maxlength?: number;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string]; blur: [] }>();
const id = useId();
</script>

<template>
  <BaseField :id="id" :label="label" :error="error">
    <NInput
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :status="error ? 'error' : undefined"
      :input-props="{ id, 'aria-invalid': Boolean(error) }"
      @update:value="emit('update:modelValue', $event)"
      @blur="emit('blur')"
    />
  </BaseField>
</template>
