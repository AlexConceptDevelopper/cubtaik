import React from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Helmet } from "react-helmet-async";
import { getArticleBySlug } from "../data/articlesRegistry";

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || "");

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Article introuvable</h1>
        <Link to="/blog" className="text-emerald-400 hover:underline">← Retour au DevLog</Link>
      </div>
    );
  }

  const articleUrl = `https://www.cubtaik.fr/blog/${article.slug}`;

  // Données structurées Schema.org pour Google (BlogPosting)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.excerpt,
    "datePublished": "2026-11-12", // Adapte au format ISO si besoin
    "author": {
      "@type": "Person",
      "name": article.author.name
    },
    "publisher": {
      "@type": "Organization",
      "name": "CubTaik",
      "url": "https://www.cubtaik.fr"
    },
    "mainEntityOfPage": articleUrl
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Helmet>
        {/* Balises SEO de base */}
        <title>{article.title} – CubTaik TechBlog</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={articleUrl} />

        {/* Open Graph / Réseaux Sociaux (LinkedIn, Facebook...) */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:url" content={articleUrl} />
        <meta property="og:site_name" content="CubTaik Studio" />
        <meta property="article:author" content={article.author.name} />
        {article.tags.map((tag, idx) => (
          <meta property="article:tag" content={tag} key={idx} />
        ))}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />

        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <Link to="/blog" className="text-xs font-mono text-emerald-400 hover:underline mb-8 inline-block">
          ← Retour aux articles
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mb-4">
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
          <span>•</span>
          <span className="text-emerald-400">{article.author.name} ({article.author.role})</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 leading-tight mb-6">
          {article.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {article.tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono">
              #{tag}
            </span>
          ))}
        </div>

        {/* Contenu avec gestion propre des blocs de code */}
        <div 
          className="prose prose-invert prose-emerald max-w-none text-slate-300 space-y-6 text-base sm:text-lg leading-relaxed
            [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-slate-100 [&>h2]:mt-10 [&>h2]:mb-4
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2
            [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-slate-800
            [&_code]:whitespace-pre-wrap [&_code]:break-words"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </main>

      <Footer />
    </div>
  );
};