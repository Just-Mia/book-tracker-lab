<script setup lang="ts">
import { computed } from 'vue';
import { RouterView } from 'vue-router';
import {
  darkTheme,
  dateUkUA,
  type GlobalThemeOverrides,
  NConfigProvider,
  NDialogProvider,
  NMessageProvider,
  ukUA,
} from 'naive-ui';
import { AppHeader } from '@/widgets/header';
import { useThemeStore } from '@/entities/preferences';

const overrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#3b82f6',
    primaryColorPressed: '#1d4ed8',
    primaryColorSuppl: '#3b82f6',
  },
  Button: {
    textColorPrimary: '#fff',
    textColorHoverPrimary: '#fff',
    textColorPressedPrimary: '#fff',
    textColorFocusPrimary: '#fff',
  },
};
const themeStore = useThemeStore();
const theme = computed(() => (themeStore.isDark ? darkTheme : null));
</script>

<template>
  <NConfigProvider
    :theme="theme"
    :theme-overrides="overrides"
    :locale="ukUA"
    :date-locale="dateUkUA"
  >
    <NDialogProvider>
      <NMessageProvider placement="bottom-right">
        <AppHeader />
        <RouterView v-slot="{ Component, route }">
          <Transition name="fade" mode="out-in">
            <KeepAlive include="CatalogPage">
              <component :is="Component" :key="route.name" />
            </KeepAlive>
          </Transition>
        </RouterView>
      </NMessageProvider>
    </NDialogProvider>
  </NConfigProvider>
</template>
