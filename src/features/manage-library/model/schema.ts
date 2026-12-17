import { z } from 'zod';

const notes = z.string().max(500, 'Нотатка має містити не більше 500 символів.');
const status = z.enum(['want-to-read', 'reading', 'read']);

export const addEntrySchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Вкажіть назву книги (мінімум 2 символи).')
    .max(120, 'Назва має містити не більше 120 символів.'),
  author: z
    .string()
    .trim()
    .min(2, 'Вкажіть ім’я автора (мінімум 2 символи).')
    .max(100, 'Ім’я має містити не більше 100 символів.'),
  status,
  notes,
});

export const editEntrySchema = z.object({ status, notes });
