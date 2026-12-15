import { coversRepository } from '@/shared/api';
import { firstImageId, parseYear, toOlid, toText } from '@/shared/lib';
import type { Book, BookDetails } from '../model/types';
import type { SearchDocDto, WorkDto } from './dto';

export const mapSearchDoc = (dto: SearchDocDto): Book => ({
  id: toOlid(dto.key),
  title: dto.title ?? 'Без назви',
  authors: (dto.author_key ?? []).map((key, i) => ({
    id: toOlid(key),
    name: dto.author_name?.[i] ?? 'Невідомий автор',
  })),
  coverUrl: dto.cover_i ? coversRepository.book(dto.cover_i, 'M') : null,
  firstPublishYear: dto.first_publish_year ?? null,
  editionCount: dto.edition_count ?? 0,
});

const workCover = (ids: number[] | undefined): string | null => {
  const id = firstImageId(ids);
  return id ? coversRepository.book(id, 'L') : null;
};

export const mapWork = (dto: WorkDto): BookDetails => ({
  id: toOlid(dto.key),
  title: dto.title ?? 'Без назви',
  description: toText(dto.description),
  coverUrl: workCover(dto.covers),
  firstPublishYear: parseYear(dto.first_publish_date),
  subjects: dto.subjects ?? [],
  authorIds: (dto.authors ?? []).flatMap(({ author }) => (author ? [toOlid(author.key)] : [])),
});
