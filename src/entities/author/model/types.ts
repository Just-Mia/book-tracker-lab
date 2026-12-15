export interface Author {
  id: string;
  name: string;
  bio: string | null;
  birthDate: string | null;
  deathDate: string | null;
}

export interface AuthorSummary {
  id: string;
  name: string;
  workCount: number;
}

export interface AuthorWork {
  id: string;
  title: string;
  coverUrl: string | null;
}
