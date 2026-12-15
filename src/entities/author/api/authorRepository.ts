import { getJson, type RequestOptions } from '@/shared/api';
import { PAGE_SIZE } from '@/shared/config';
import type { Page } from '@/shared/lib';
import type { Author, AuthorSummary, AuthorWork } from '../model/types';
import type { AuthorDto, AuthorSearchDto, AuthorWorksDto } from './dto';
import { mapAuthor, mapAuthorSummary, mapAuthorWork } from './mappers';

const path = (id: string): string => `/authors/${encodeURIComponent(id)}`;

export const authorRepository = {
  async getById(id: string, options?: RequestOptions): Promise<Author> {
    return mapAuthor(await getJson<AuthorDto>(`${path(id)}.json`, {}, options));
  },

  async search(query: string, options?: RequestOptions): Promise<Page<AuthorSummary>> {
    const q = query.trim();
    if (!q) return { items: [], total: 0 };
    const dto = await getJson<AuthorSearchDto>('/search/authors.json', { q }, options);
    return { items: dto.docs.map(mapAuthorSummary), total: dto.numFound };
  },

  async getWorks(
    id: string,
    { limit = PAGE_SIZE, offset = 0 }: { limit?: number; offset?: number } = {},
    options?: RequestOptions,
  ): Promise<Page<AuthorWork>> {
    const dto = await getJson<AuthorWorksDto>(`${path(id)}/works.json`, { limit, offset }, options);
    return { items: dto.entries.map(mapAuthorWork), total: dto.size };
  },
};
