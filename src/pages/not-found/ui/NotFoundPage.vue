<script setup lang="ts"></script>

<template>
  <main class="not-found-page">
    <h1 class="not-found-page__code">404</h1>
    <p class="not-found-page__text">Сторінку не знайдено.</p>
    <RouterLink class="not-found-page__link" :to="{ name: 'catalog' }">
      Перейти до каталогу
    </RouterLink>
  </main>
</template>

<style scoped>
.not-found-page {
  max-width: 600px;
  margin: 4rem auto;
  padding: 1.5rem;
  text-align: center;
}

.not-found-page__code {
  margin: 0;
  font-size: 3.5rem;
}

.not-found-page__text {
  margin: 0.5rem 0 1.25rem;
  color: #475569;
}
</style>
