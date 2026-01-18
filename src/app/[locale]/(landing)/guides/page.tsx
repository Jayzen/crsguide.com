import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

import { categories, articles, getFeaturedArticles } from '@/data';

export const metadata = {
  title: 'CRS指南中心 - CRS Guide',
  description: '全面的CRS共同申报准则指南，涵盖基础知识、国家政策、行业应用和合规指导',
};

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const featuredArticles = getFeaturedArticles();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          CRS 指南中心
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          从基础概念到实操指南，全面了解CRS共同申报准则
        </p>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <div className="mb-16">
          <h2 className="mb-8 text-2xl font-bold">精选文章</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/guides/${article.category}/${article.slug}`}
                className="group rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{article.readTime} 分钟阅读</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold group-hover:text-primary">
                  {article.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {article.excerpt}
                </p>
                <div className="flex items-center text-sm font-medium text-primary">
                  阅读更多
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div>
        <h2 className="mb-8 text-2xl font-bold">按分类浏览</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/guides/${category.slug}`}
              className="group rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">{category.icon}</div>
              <h3 className="mb-2 text-xl font-semibold group-hover:text-primary">
                {category.name}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                {category.description}
              </p>
              <div className="flex items-center text-sm font-medium text-primary">
                查看文章
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
