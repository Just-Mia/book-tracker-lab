<script setup lang="ts">
import { NButton } from 'naive-ui';

withDefaults(
  defineProps<{
    type?: 'button' | 'submit';
    variant?: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
    loading?: boolean;
  }>(),
  { type: 'button', variant: 'primary' },
);
const emit = defineEmits<{ click: [event: MouseEvent] }>();

const TYPES = { primary: 'primary', secondary: 'default', danger: 'error' } as const;
</script>

<template>
  <NButton
    :attr-type="type"
    :type="TYPES[variant]"
    :disabled="disabled || loading"
    :loading="loading"
    @click="emit('click', $event)"
  >
    <slot />
  </NButton>
</template>
