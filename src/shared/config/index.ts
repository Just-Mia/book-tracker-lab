export const API_URL = 'https://openlibrary.org';
export const COVERS_URL = 'https://covers.openlibrary.org';
export const PAGE_SIZE = 20;
export const MIN_QUERY_LENGTH = 3;

export const ROUTE = {
  catalog: 'catalog',
  bookDetails: 'book-details',
  authorDetails: 'author-details',
  library: 'library',
  notFound: 'not-found',
} as const;
