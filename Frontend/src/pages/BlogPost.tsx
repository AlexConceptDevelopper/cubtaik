import React from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Helmet } from "react-helmet-async";
import { allArticles, getArticleBySlug } from "../data/articlesRegistry";

const DEFAULT_OG_IMAGE = "https://www.cubtaik.fr/images/og-blog-default.png";

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || "");

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Article introuvable</h1>
        <Link to="/blog" className="text-emerald-400 hover:underline">
          ← Retour au DevLog
        </Link>
      </div>
    );
  }

  const articleUrl = `https://www.cubtaik.fr/blog/${article.slug}`;
  const publishedIso = article.publishedAt ?? "2026-11-12";
  const ogImage = article.image
    ? article.image.startsWith("http")
      ? article.image
      : `https://www.cubtaik.fr${article.image}`
    : DEFAULT_OG_IMAGE;

  const relatedArticles = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: ogImage,
    datePublished: publishedIso,
    author: {
      "@type": "Person",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "CubTaik",
      url: "https://www.cubtaik.fr",
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Helmet>
        <title>{article.title} – CubTaik TechBlog</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={articleUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:url" content={articleUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="CubTaik Studio" />
        <meta property="article:published_time" content={publishedIso} />
        <meta property="article:author" content={article.author.name} />
        {article.tags.map((tag, idx) => (
          <meta property="article:tag" content={tag} key={idx} />
        ))}

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={ogImage} />

        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <Link
          to="/blog"
          className="text-xs font-mono text-emerald-400 hover:underline mb-8 inline-block"
        >
          ← Retour aux articles
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mb-4">
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
          <span>•</span>
          <span className="text-emerald-400">
            {article.author.name} ({article.author.role})
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 leading-tight mb-6">
          {article.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {article.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div
          className="prose prose-invert prose-emerald max-w-none text-slate-300 space-y-6 text-base sm:text-lg leading-relaxed
            [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-slate-100 [&>h2]:mt-10 [&>h2]:mb-4
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2
            [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-slate-800
            [&_code]:whitespace-pre-wrap [&_code]:break-words"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {relatedArticles.length > 0 && (
          <section className="mt-14 pt-8 border-t border-slate-800">
            <h2 className="text-lg font-bold text-slate-100 mb-4">
              À lire aussi sur le DevLog
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/50 transition-all"
                >
                  <div className="text-xs font-mono text-emerald-400 mb-1">
                    {item.date} • {item.readTime}
                  </div>
                  <div className="font-bold text-slate-100 text-sm">
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};