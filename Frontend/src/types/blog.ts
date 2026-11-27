export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string; 
  date: string;
  publishedAt?: string; 
  image?: string;       
  readTime: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
}