export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML ou contenu structuré
  date: string;
  readTime: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
}