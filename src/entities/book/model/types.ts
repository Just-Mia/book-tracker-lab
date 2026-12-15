export interface BookAuthorRef {
  id: string;
  name: string;
}

export interface Book {
  id: string;
  title: string;
  authors: BookAuthorRef[];
  coverUrl: string | null;
  firstPublishYear: number | null;
  editionCount: number;
}

export interface BookDetails {
  id: string;
  title: string;
  description: string | null;
  coverUrl: string | null;
  firstPublishYear: number | null;
  subjects: string[];
  authorIds: string[];
}

export type BookSort = 'relevance' | 'new' | 'old' | 'rating';

export interface BookSearchParams {
  query: string;
  page?: number;
  limit?: number;
  sort?: BookSort;
}
