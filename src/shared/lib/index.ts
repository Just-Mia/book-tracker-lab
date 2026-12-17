export const toOlid = (key: string): string => key.split('/').pop() ?? key;
export type TextDto = string | { value: string };
export const toText = (text: TextDto | undefined): string | null =>
  (typeof text === 'string' ? text : text?.value) ?? null;

export const firstImageId = (ids: number[] | undefined): number | null =>
  ids?.find((id) => id > 0) ?? null;

export type AsyncStatus = 'loading' | 'error' | 'empty' | 'success';

export const parseYear = (value: string | undefined): number | null => {
  const match = value?.match(/\d{4}/);
  return match ? Number(match[0]) : null;
};

export interface Page<T> {
  items: T[];
  total: number;
}
export { toTypedSchema } from './toTypedSchema';
