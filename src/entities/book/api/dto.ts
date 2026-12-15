import type { TextDto } from '@/shared/lib';

export interface SearchDocDto {
  key: string;
  title?: string;
  author_key?: string[];
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
  edition_count?: number;
}

export interface SearchResponseDto {
  numFound: number;
  docs: SearchDocDto[];
}

export interface WorkDto {
  key: string;
  title?: string;
  description?: TextDto;
  covers?: number[];
  subjects?: string[];
  first_publish_date?: string;
  authors?: { author?: { key: string } }[];
}
