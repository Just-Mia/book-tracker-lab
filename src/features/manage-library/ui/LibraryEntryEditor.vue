<script setup lang="ts">
import { computed, watch } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@/shared/lib';
import { NPopconfirm } from 'naive-ui';
import { useLibraryStore, STATUS_OPTIONS, type LibraryEntry } from '@/entities/library';
import { BaseButton, BaseSelect, BaseTextarea } from '@/shared/ui';
import { editEntrySchema } from '../model/schema';

const props = defineProps<{ entry: LibraryEntry }>();
const emit = defineEmits<{
  saved: [title: string];
  removed: [title: string];
  failed: [message: string];
}>();
const library = useLibraryStore();
const pending = computed(() => library.isPending(props.entry.id));

const { defineField, errors, meta, handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(editEntrySchema),
  initialValues: { status: props.entry.status, notes: props.entry.notes },
});
const [status] = defineField('status');
const [notes] = defineField('notes');

watch(
  () => [props.entry.status, props.entry.notes] as const,
  ([nextStatus, nextNotes]) => resetForm({ values: { status: nextStatus, notes: nextNotes } }),
);

const save = handleSubmit(async (values) => {
  try {
    await library.updateEntry(props.entry.id, {
      status: values.status,
      notes: values.notes.trim(),
    });
    emit('saved', props.entry.title);
  } catch (error: unknown) {
    emit('failed', error instanceof Error ? error.message : 'Не вдалося зберегти зміни.');
  }
});

async function remove(): Promise<void> {
  const { id, title } = props.entry;
  try {
    await library.removeEntry(id);
    emit('removed', title);
  } catch (error: unknown) {
    emit('failed', error instanceof Error ? error.message : 'Не вдалося видалити книгу.');
  }
}
</script>

<template>
  <form class="grid gap-3" novalidate @submit.prevent="save">
    <BaseSelect
      :model-value="status ?? entry.status"
      label="Статус"
      :options="STATUS_OPTIONS"
      @update:model-value="status = $event"
    />
    <BaseTextarea
      :model-value="notes ?? ''"
      label="Особиста нотатка"
      :error="errors.notes"
      :rows="3"
      @update:model-value="notes = $event"
    />
    <div class="flex flex-wrap gap-2">
      <BaseButton type="submit" :loading="pending" :disabled="!meta.dirty">Зберегти</BaseButton>
      <NPopconfirm positive-text="Видалити" negative-text="Скасувати" @positive-click="remove">
        <template #trigger>
          <BaseButton variant="danger" :disabled="pending">Видалити</BaseButton>
        </template>
        Видалити книгу з бібліотеки?
      </NPopconfirm>
    </div>
  </form>
</template>
