<script setup lang="ts">
import { computed } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@/shared/lib';
import { useLibraryStore, STATUS_OPTIONS } from '@/entities/library';
import { BaseButton, BaseInput, BaseSelect, BaseTextarea } from '@/shared/ui';
import { addEntrySchema } from '../model/schema';
import { useLeaveGuard } from '../model/useLeaveGuard';

const emit = defineEmits<{ saved: [title: string]; failed: [message: string] }>();
const library = useLibraryStore();

const { defineField, errors, meta, handleSubmit, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(addEntrySchema),
  initialValues: { title: '', author: '', status: 'want-to-read', notes: '' },
});
const [title] = defineField('title');
const [author] = defineField('author');
const [status] = defineField('status');
const [notes] = defineField('notes');

useLeaveGuard(computed(() => meta.value.dirty));

const submit = handleSubmit(async (values) => {
  try {
    const stamp = Date.now();
    await library.addEntry({
      id: `manual-${stamp}`,
      title: values.title,
      authors: [{ id: `manual-author-${stamp}`, name: values.author }],
      coverUrl: null,
      status: values.status,
      notes: values.notes.trim(),
    });
    emit('saved', values.title);
    resetForm();
  } catch (error: unknown) {
    emit('failed', error instanceof Error ? error.message : 'Не вдалося додати книгу.');
  }
});
</script>

<template>
  <form
    class="grid gap-4 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-700 dark:bg-stone-900"
    novalidate
    @submit.prevent="submit"
  >
    <h2 class="text-lg font-semibold">Додати книгу вручну</h2>
    <BaseInput
      :model-value="title ?? ''"
      label="Назва книги"
      placeholder="Наприклад, Кобзар"
      :error="errors.title"
      @update:model-value="title = $event"
    />
    <BaseInput
      :model-value="author ?? ''"
      label="Автор"
      placeholder="Ім’я та прізвище"
      :error="errors.author"
      @update:model-value="author = $event"
    />
    <BaseSelect
      :model-value="status ?? 'want-to-read'"
      label="Статус читання"
      :options="STATUS_OPTIONS"
      @update:model-value="status = $event"
    />
    <BaseTextarea
      :model-value="notes ?? ''"
      label="Нотатка (необов’язково)"
      :error="errors.notes"
      :rows="3"
      @update:model-value="notes = $event"
    />
    <BaseButton type="submit" :loading="isSubmitting">Додати до бібліотеки</BaseButton>
  </form>
</template>
