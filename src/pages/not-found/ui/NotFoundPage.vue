<script setup lang="ts">
import { ROUTE } from '@/shared/config';
</script>

<template>
  <main class="mx-auto max-w-xl px-4 py-16 text-center">
    <h1 class="text-6xl font-bold">404</h1>
    <p class="my-4 text-stone-600 dark:text-stone-300">Сторінку не знайдено.</p>
    <RouterLink class="text-blue-600 underline" :to="{ name: ROUTE.catalog }">
      Перейти до каталогу
    </RouterLink>
  </main>
</template>
