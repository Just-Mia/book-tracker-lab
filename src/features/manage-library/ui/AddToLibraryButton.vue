<script setup lang="ts">
import { computed } from 'vue';
import { useMessage } from 'naive-ui';
import {
  useLibraryStore,
  STATUS_LABELS,
  STATUS_OPTIONS,
  type NewLibraryEntry,
  type ReadingStatus,
} from '@/entities/library';
import { BaseButton, BaseSelect } from '@/shared/ui';

const props = defineProps<{ book: Omit<NewLibraryEntry, 'status' | 'notes'> }>();
const library = useLibraryStore();
const message = useMessage();

const entry = computed(() => library.entries.find((item) => item.id === props.book.id));
const pending = computed(() => library.isPending(props.book.id));

async function setStatus(status: ReadingStatus): Promise<void> {
  try {
    if (entry.value) await library.updateEntry(props.book.id, { status });
    else await library.addEntry({ ...props.book, status, notes: '' });
    message.success(`«${props.book.title}»: ${STATUS_LABELS[status]}`);
  } catch (error: unknown) {
    message.error(error instanceof Error ? error.message : 'Не вдалося оновити бібліотеку.');
  }
}
</script>

<template>
  <BaseSelect
    v-if="entry"
    :model-value="entry.status"
    label="У моїй бібліотеці"
    :options="STATUS_OPTIONS"
    @update:model-value="setStatus"
  />
  <BaseButton v-else :loading="pending" @click="setStatus('want-to-read')">
    Хочу прочитати
  </BaseButton>
</template>
