import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Helmet } from "react-helmet-async";
import { allArticles } from "../data/articlesRegistry";

export const Blog: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Helmet>
        <title>Tech Blog & Retours d'Expérience SaaS – CubTaik</title>
        <meta
          name="description"
          content="Découvrez les articles techniques, choix d'architecture Java Spring Boot, React et astuces de développement par le studio CubTaik."
        />
        <link rel="canonical" href="https://www.cubtaik.fr/blog" />
      </Helmet>

      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            DevLog & Engineering
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Le Carnet Technique du Studio
          </h1>
          <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Retours d'expérience pragmatiques sur le développement de SaaS, l'ingénierie Java/React et l'optimisation d'infrastructure cloud.
          </p>
        </div>

        <div className="space-y-8">
          {allArticles.map((article) => (
            <article 
              key={article.slug}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/50 transition-all group"
            >
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mb-3">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
                <span>•</span>
                <span className="text-emerald-400">{article.author.name}</span>
              </div>

              <Link to={`/blog/${article.slug}`}>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                  {article.title}
                </h2>
              </Link>

              <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
                {article.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link 
                  to={`/blog/${article.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-emerald-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                >
                  Lire l'article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};