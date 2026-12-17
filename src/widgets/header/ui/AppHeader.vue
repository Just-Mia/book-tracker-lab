<script setup lang="ts">
import { useLibraryStore } from '@/entities/library';
import { useThemeStore } from '@/entities/preferences';
import { BaseButton } from '@/shared/ui';
import { ROUTE } from '@/shared/config';

const theme = useThemeStore();
const library = useLibraryStore();
</script>

<template>
  <header class="border-b border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900">
    <nav class="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
      <RouterLink :to="{ name: ROUTE.catalog }" class="font-bold">Book Tracker</RouterLink>
      <RouterLink :to="{ name: ROUTE.library }">Моя бібліотека ({{ library.count }})</RouterLink>
      <div class="ml-auto">
        <BaseButton variant="secondary" :aria-pressed="theme.isDark" @click="theme.toggleTheme()">
          {{ theme.isDark ? 'Світла тема' : 'Темна тема' }}
        </BaseButton>
      </div>
    </nav>
  </header>
</template>
