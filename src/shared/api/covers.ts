import { COVERS_URL } from '@/shared/config';

export type CoverSize = 'S' | 'M' | 'L';

export const coversRepository = {
  book: (coverId: number, size: CoverSize = 'M'): string =>
    `${COVERS_URL}/b/id/${coverId}-${size}.jpg?default=false`,
  author: (authorId: string, size: CoverSize = 'M'): string =>
    `${COVERS_URL}/a/olid/${authorId}-${size}.jpg?default=false`,
};
