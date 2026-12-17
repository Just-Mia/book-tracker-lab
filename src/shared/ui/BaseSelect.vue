<script setup lang="ts" generic="T extends string">
import { NSelect } from 'naive-ui';
import BaseField from './BaseField.vue';

defineProps<{
  modelValue: T;
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: T] }>();
</script>

<template>
  <BaseField :label="label" :error="error">
    <NSelect
      :value="modelValue"
      :options="options.map((option) => ({ ...option }))"
      :aria-label="label"
      @update:value="emit('update:modelValue', $event as T)"
    />
  </BaseField>
</template>
