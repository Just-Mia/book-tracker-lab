import type { TextDto } from '@/shared/lib';

export interface AuthorDto {
  key: string;
  name?: string;
  bio?: TextDto;
  birth_date?: string;
  death_date?: string;
}

export interface AuthorSearchDto {
  numFound: number;
  docs: { key: string; name?: string; work_count?: number }[];
}

export interface AuthorWorksDto {
  size: number;
  entries: { key: string; title?: string; covers?: number[] }[];
}
