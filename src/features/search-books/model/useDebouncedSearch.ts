import { onScopeDispose, ref, watch } from 'vue';

export interface UseDebouncedSearchOptions {
  initialValue?: string;
  delayMs?: number;
  onDebouncedChange?: (value: string) => void;
}

export function useDebouncedSearch(options: UseDebouncedSearchOptions = {}) {
  const { initialValue = '', delayMs = 400, onDebouncedChange } = options;

  const inputValue = ref<string>(initialValue);
  const debouncedValue = ref<string>(initialValue.trim());

  let timerId: ReturnType<typeof setTimeout> | undefined;

  function cancelTimer(): void {
    if (timerId !== undefined) {
      clearTimeout(timerId);
      timerId = undefined;
    }
  }

  watch(inputValue, (nextValue) => {
    cancelTimer();

    const normalized = nextValue.trim();
    if (normalized === debouncedValue.value) {
      return;
    }

    timerId = setTimeout(() => {
      timerId = undefined;
      debouncedValue.value = normalized;
      onDebouncedChange?.(normalized);
    }, delayMs);
  });

  function syncFromExternal(nextExternalValue: string): void {
    cancelTimer();
    debouncedValue.value = nextExternalValue.trim();
    inputValue.value = nextExternalValue;
  }

  function clearSearch(): void {
    cancelTimer();
    debouncedValue.value = '';
    inputValue.value = '';
  }

  onScopeDispose(cancelTimer);

  return {
    inputValue,
    debouncedValue,
    syncFromExternal,
    clearSearch,
  };
}
