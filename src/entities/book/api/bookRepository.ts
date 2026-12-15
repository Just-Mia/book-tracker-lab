import { getJson, type RequestOptions } from '@/shared/api';
import { PAGE_SIZE } from '@/shared/config';
import type { Page } from '@/shared/lib';
import type { Book, BookDetails, BookSearchParams } from '../model/types';
import type { SearchResponseDto, WorkDto } from './dto';
import { mapSearchDoc, mapWork } from './mappers';

const FIELDS = 'key,title,author_key,author_name,cover_i,first_publish_year,edition_count';

export const bookRepository = {
  async search(
    { query, page = 1, limit = PAGE_SIZE, sort = 'relevance' }: BookSearchParams,
    options?: RequestOptions,
  ): Promise<Page<Book>> {
    const q = query.trim();
    if (!q) return { items: [], total: 0 };
    const dto = await getJson<SearchResponseDto>(
      '/search.json',
      { q, page, limit, fields: FIELDS, sort: sort === 'relevance' ? undefined : sort },
      options,
    );
    return { items: dto.docs.map(mapSearchDoc), total: dto.numFound };
  },

  async getById(id: string, options?: RequestOptions): Promise<BookDetails> {
    const path = `/works/${encodeURIComponent(id)}.json`;
    return mapWork(await getJson<WorkDto>(path, {}, options));
  },
};
