import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, Calendar, User } from 'lucide-react';

import {
  categories,
  getCategoryBySlug,
  getArticlesByCategory,
  getTagsByIds,
} from '@/data';

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: '分类未找到',
    };
  }

  return {
    title: `${category.name} - CRS Guide`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: categorySlug } = await params;
  setRequestLocale(locale);

  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(category.id);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Category Header */}
      <div className="mb-12">
        <div className="mb-4 text-5xl">{category.icon}</div>
        <h1 className="mb-4 text-4xl font-bold">{category.name}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {category.description}
        </p>
      </div>

      {/* Articles List */}
      {articles.length === 0 ? (
        <div className="rounded-lg border bg-muted/50 p-12 text-center">
          <p className="text-muted-foreground">该分类下暂无文章</p>
        </div>
      ) : (
        <div className="space-y-6">
          {articles.map((article) => {
            const tags = getTagsByIds(article.tags);
            return (
              <Link
                key={article.id}
                href={`/guides/${categorySlug}/${article.slug}`}
                className="group block rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{article.author.name}</span>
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

                <h2 className="mb-3 text-2xl font-semibold group-hover:text-primary">
                  {article.title}
                </h2>

                <p className="mb-4 text-muted-foreground">{article.excerpt}</p>

                {tags.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center text-sm font-medium text-primary">
                  阅读全文
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
