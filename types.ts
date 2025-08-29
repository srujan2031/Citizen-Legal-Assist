export interface Source {
  title: string;
  citation: string;
  url: string;
  snippet?: string;
}

export interface Answer {
  summary: string;
  sources: Source[];
}

export type Theme = 'light' | 'dark' | 'system';
