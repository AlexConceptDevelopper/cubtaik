import type { Article } from "../types/blog";
import { article as pdfArticle } from "./blog/pdf-pixel-perfect-spring-boot-playwright";
// Plus tard, tu pourras importer d'autres articles ici :
// import { article as anotherArticle } from "./blog/mon-autre-article";

export const allArticles: Article[] = [
  pdfArticle,
];

export const getArticleBySlug = (slug: string): Article | undefined => {
  return allArticles.find((art) => art.slug === slug);
};