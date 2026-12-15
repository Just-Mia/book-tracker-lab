<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
  <p class="text-stone-500">«{{ String(route.name) }}» в розробці</p>
</template>
