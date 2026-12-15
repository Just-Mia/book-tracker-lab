import { coversRepository } from '@/shared/api';
import { firstImageId, toOlid, toText } from '@/shared/lib';
import type { Author, AuthorSummary, AuthorWork } from '../model/types';
import type { AuthorDto, AuthorSearchDto, AuthorWorksDto } from './dto';

export const mapAuthor = (dto: AuthorDto): Author => ({
  id: toOlid(dto.key),
  name: dto.name ?? 'Невідомий автор',
  bio: toText(dto.bio),
  birthDate: dto.birth_date ?? null,
  deathDate: dto.death_date ?? null,
});

export const mapAuthorSummary = (dto: AuthorSearchDto['docs'][number]): AuthorSummary => ({
  id: toOlid(dto.key),
  name: dto.name ?? 'Невідомий автор',
  workCount: dto.work_count ?? 0,
});

const authorWorkCover = (ids: number[] | undefined): string | null => {
  const id = firstImageId(ids);
  return id ? coversRepository.book(id, 'M') : null;
};

export const mapAuthorWork = (dto: AuthorWorksDto['entries'][number]): AuthorWork => ({
  id: toOlid(dto.key),
  title: dto.title ?? 'Без назви',
  coverUrl: authorWorkCover(dto.covers),
});
