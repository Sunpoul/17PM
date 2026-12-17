import entries from './articles.json';

type Article = {
  slug: string;
  title: string;
  date: string;
  topics: string[];
  lead: string;
  cover: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  coverCredit: string;
  coverSourceUrl?: string;
  source?: { name: string; author: string; url: string };
  author?: string;
  bodyHtml?: string;
  sections: { title: string; paragraphs: string[] }[];
  telegram?: { summary: string; test: string };
};

export const articles: Article[] = [...entries].sort((a, b) => b.date.localeCompare(a.date));
export const articlePath = (slug: string) => `/blog/${slug}/`;
export const articleDate = (date: string) =>
  new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(date));
