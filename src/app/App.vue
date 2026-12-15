<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { ROUTE } from '@/shared/config';
</script>

<template>
  <header class="border-b border-stone-200 bg-white">
    <nav class="mx-auto flex max-w-6xl gap-4 p-4">
      <RouterLink :to="{ name: ROUTE.catalog }" class="font-bold">Book Tracker</RouterLink>
      <RouterLink :to="{ name: ROUTE.library }">Бібліотека</RouterLink>
    </nav>
  </header>
  <div>
    <RouterView />
  </div>
</template>
