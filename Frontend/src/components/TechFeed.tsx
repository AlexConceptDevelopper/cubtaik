import React from 'react';
import { Link } from 'react-router-dom';
import { allArticles } from '../data/articlesRegistry';

export const TechFeed: React.FC = () => {
  return (
    <section id="actualites" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// VEILLE & INSIGHTS</span>
            <h2 className="text-3xl font-bold text-slate-100 mt-2">Tech & Product Feed</h2>
            <p className="mt-2 text-slate-400">Brèves d'actualités, choix d'architecture et coulisses de nos projets.</p>
          </div>
          <Link 
            to="/blog" 
            className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 uppercase"
          >
            Voir tous les articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allArticles.map((article) => (
            <article 
              key={article.slug} 
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-4">
                  <span className="text-emerald-400/80">{article.readTime}</span>
                  <span>{article.date}</span>
                </div>
                <Link to={`/blog/${article.slug}`}>
                  <h3 className="text-lg font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                </Link>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800/50 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {article.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/blog/${article.slug}`}
                  className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 uppercase"
                >
                  Lire →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};