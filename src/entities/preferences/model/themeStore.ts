import { ref, watch } from 'vue';
import { defineStore } from 'pinia';

export const useThemeStore = defineStore(
  'theme',
  () => {
    const isDark = ref(false);
    function toggleTheme(): void {
      isDark.value = !isDark.value;
    }
    watch(
      isDark,
      (dark) => {
        document.documentElement.classList.toggle('dark', dark);
        document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      },
      { immediate: true },
    );
    return { isDark, toggleTheme };
  },
  { persist: { pick: ['isDark'] } },
);
