import type { Article } from "../types/blog";
import { article as pdfArticle } from "./blog/pdf-pixel-perfect-spring-boot-playwright";
import { article as multiSitesArticle } from "./blog/gerer-plusieurs-sites-en-solo-realite-technique";

export const allArticles: Article[] = [
  multiSitesArticle,
  pdfArticle,
];

export const getArticleBySlug = (slug: string): Article | undefined => {
  return allArticles.find((art) => art.slug === slug);
};