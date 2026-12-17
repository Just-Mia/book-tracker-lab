import type { ReadingStatus } from '@/entities/library';

export interface EntryFormValues {
  title: string;
  author: string;
  status: ReadingStatus;
  notes: string;
}
export type EntryFormErrors = Partial<Record<keyof EntryFormValues, string>>;

export function validateEntry(values: EntryFormValues): EntryFormErrors {
  const errors: EntryFormErrors = {};
  if (values.title.trim().length < 2) errors.title = 'Вкажіть назву книги (мінімум 2 символи).';
  if (values.author.trim().length < 2) errors.author = 'Вкажіть ім’я автора.';
  if (values.notes.length > 500) errors.notes = 'Нотатка має містити не більше 500 символів.';
  return errors;
}

export function validateNotes(notes: string): string | undefined {
  return notes.length > 500 ? 'Нотатка має містити не більше 500 символів.' : undefined;
}
