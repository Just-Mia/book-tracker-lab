export type ReadingStatus = 'want-to-read' | 'reading' | 'read';

export interface LibraryEntry {
  id: string;
  title: string;
  authors: Array<{ id: string; name: string }>;
  coverUrl: string | null;
  status: ReadingStatus;
  notes: string;
  addedAt: string;
  updatedAt: string;
}

export type NewLibraryEntry = Pick<LibraryEntry, 'id' | 'title' | 'authors' | 'coverUrl'> & {
  status: ReadingStatus;
  notes: string;
};
