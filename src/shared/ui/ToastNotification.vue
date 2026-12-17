<script setup lang="ts">
withDefaults(defineProps<{ message: string; tone?: 'success' | 'error' }>(), { tone: 'success' });
defineEmits<{ dismiss: [] }>();
</script>
<template>
  <div class="toast" :class="`toast--${tone}`" role="status" aria-live="polite">
    <span>{{ message }}</span
    ><button type="button" aria-label="Закрити повідомлення" @click="$emit('dismiss')">×</button>
  </div>
</template>
<style scoped>
.toast {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border-radius: 0.65rem;
  box-shadow: 0 8px 24px #0002;
}
.toast--success {
  background: #dcfce7;
  color: #166534;
}
.toast--error {
  background: #fee2e2;
  color: #991b1b;
}
.toast button {
  border: 0;
  background: transparent;
  font-size: 1.25rem;
  cursor: pointer;
  color: inherit;
}
</style>
