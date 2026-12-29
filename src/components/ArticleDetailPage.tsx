import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import { ARTICLES } from '../data';

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const article = useMemo(
    () => ARTICLES.find((a) => a.slug === slug) ?? null,
    [slug]
  );

  if (!article) {
    return (
      <div className="py-24 bg-slate-50 min-h-[60vh] border-b border-slate-200">
        <div className="max-w-xl mx-auto px-4 text-center space-y-5">
          <BookOpen className="h-12 w-12 text-slate-300 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Article Not Found
          </h1>
          <p className="text-sm text-slate-600">
            The research article you requested could not be found.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
          >
            Back to Research Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="py-10 sm:py-16 bg-slate-50 min-h-[70vh] border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-6"
        >
          <Link to="/" className="hover:text-teal-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link to="/blog" className="hover:text-teal-600 transition-colors">
            Research Blog
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold truncate">{article.title}</span>
        </nav>

        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-teal-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Research Articles
        </Link>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="text-teal-700">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>Published {article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingMins} min read</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-sans font-extrabold text-slate-900 leading-tight tracking-tight">
              {article.title}
            </h1>
          </div>

          <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-slate-100">
            <img
              referrerPolicy="no-referrer"
              src={article.cover}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed space-y-4">
            {(article as { content?: string }).content ? (
              (article as { content?: string }).content!
                .split('\n\n')
                .map((paragraph, i) => <p key={i}>{paragraph}</p>)
            ) : (
              <p>{article.excerpt}</p>
            )}
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 font-medium italic">
              Educational peer review literature. AlluviRetat Chemical Repository.
            </p>
            <Link
              to="/products"
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-sm whitespace-nowrap"
            >
              Browse Related Compounds
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
