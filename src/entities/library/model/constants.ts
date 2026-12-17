import type { ReadingStatus } from './types';

export const STATUS_LABELS: Record<ReadingStatus, string> = {
  'want-to-read': 'Хочу прочитати',
  reading: 'Читаю',
  read: 'Прочитано',
};

export const STATUS_OPTIONS: ReadonlyArray<{ value: ReadingStatus; label: string }> = (
  Object.keys(STATUS_LABELS) as ReadingStatus[]
).map((value) => ({ value, label: STATUS_LABELS[value] }));
