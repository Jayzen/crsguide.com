import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Calendar, User, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

import {
  articles,
  getArticleBySlug,
  getCategoryById,
  getTagsByIds,
} from '@/data';

export async function generateStaticParams() {
  return articles.map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: `${article.title} - CRS Guide`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category: categorySlug, slug } = await params;
  setRequestLocale(locale);

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = getCategoryById(article.category);
  const tags = getTagsByIds(article.tags);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Link
        href={`/guides/${categorySlug}`}
        className="mb-8 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        返回 {category?.name}
      </Link>

      {/* Article Header */}
      <article className="mx-auto max-w-4xl">
        <header className="mb-8">
          {category && (
            <div className="mb-4">
              <Link
                href={`/guides/${categorySlug}`}
                className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
              >
                {category.icon} {category.name}
              </Link>
            </div>
          )}

          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>
                {article.author.name}
                {article.author.role && ` · ${article.author.role}`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{article.publishDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>{article.readTime} 分钟阅读</span>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium"
                >
                  <Tag className="h-3 w-3" />
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Article Content */}
        <div className="prose prose-lg prose-slate max-w-none dark:prose-invert">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>

        {/* Article Footer */}
        <footer className="mt-12 border-t pt-8">
          <div className="rounded-lg bg-muted p-6">
            <h3 className="mb-2 font-semibold">关于作者</h3>
            <p className="text-sm text-muted-foreground">
              {article.author.name}
              {article.author.role && ` - ${article.author.role}`}
            </p>
          </div>
        </footer>
      </article>
    </div>
  );
}
