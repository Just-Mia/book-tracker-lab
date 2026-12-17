<script setup lang="ts">
import { NPagination } from 'naive-ui';

defineProps<{ page: number; totalPages: number; disabled?: boolean }>();
const emit = defineEmits<{ 'update:page': [page: number] }>();
</script>

<template>
  <nav v-if="totalPages > 1" class="mt-6 flex justify-center" aria-label="Сторінки">
    <NPagination
      :page="page"
      :page-count="totalPages"
      :page-slot="5"
      :disabled="disabled"
      @update:page="emit('update:page', $event)"
    />
  </nav>
</template>
