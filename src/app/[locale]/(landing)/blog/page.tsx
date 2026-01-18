import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';
import Image from 'next/image';

import { blogPosts, getRecentBlogPosts, getFeaturedBlogPosts } from '@/data';

export const metadata = {
  title: '博客 - CRS Guide',
  description: 'CRS最新动态、政策解读和深度分析',
};

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const featuredPosts = getFeaturedBlogPosts();
  const recentPosts = getRecentBlogPosts(10);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">CRS 博客</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          最新的CRS政策动态、深度分析和专家观点
        </p>
      </div>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <div className="mb-16">
          <h2 className="mb-8 text-2xl font-bold">精选文章</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPosts.slice(0, 2).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-lg border bg-card transition-all hover:border-primary hover:shadow-lg"
              >
                {post.coverImage && (
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      封面图片
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.publishDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime} 分钟</span>
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm font-medium text-primary">
                    阅读全文
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All Posts */}
      <div>
        <h2 className="mb-8 text-2xl font-bold">最新文章</h2>
        <div className="space-y-6">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                {post.coverImage && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted md:w-48">
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      封面图
                    </div>
                  </div>
                )}
                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.publishDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime} 分钟阅读</span>
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm font-medium text-primary">
                    阅读更多
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
