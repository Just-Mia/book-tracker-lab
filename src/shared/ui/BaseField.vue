<script setup lang="ts">
defineProps<{ label: string; id?: string; error?: string }>();
defineSlots<{ default: () => unknown }>();
</script>

<template>
  <div class="grid gap-1">
    <label :for="id" class="text-sm font-semibold">{{ label }}</label>
    <slot />
    <span v-if="error" class="text-sm text-red-600 dark:text-red-400" role="alert">
      {{ error }}
    </span>
  </div>
</template>
