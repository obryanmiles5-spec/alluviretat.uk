import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Article } from '@/lib/types';

export default function ArticleDetailView({ article }: { article: Article }) {
  return (
    <article className="py-10 sm:py-16 bg-slate-50 min-h-[70vh] border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-6"
        >
          <Link href="/" className="hover:text-teal-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/blog" className="hover:text-teal-600 transition-colors">
            Research Blog
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold truncate">{article.title}</span>
        </nav>

        <Link
          href="/blog"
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
            {article.content ? (
              article.content.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)
            ) : (
              <p>{article.excerpt}</p>
            )}
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 font-medium italic">
              Educational peer review literature. Alluvi Healthcare UK Chemical Repository.
            </p>
            <Link
              href="/products"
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
