import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, Clock, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

import { blogPosts, getBlogPostBySlug, getTagsByIds } from '@/data';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: `${post.title} - CRS Guide`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const tags = getTagsByIds(post.tags);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        返回博客
      </Link>

      {/* Article Header */}
      <article className="mx-auto max-w-4xl">
        {post.coverImage && (
          <div className="mb-8 aspect-video overflow-hidden rounded-lg bg-muted">
            <div className="flex h-full items-center justify-center text-muted-foreground">
              封面图片
            </div>
          </div>
        )}

        <header className="mb-8">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>
                {post.author.name}
                {post.author.role && ` · ${post.author.role}`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{post.publishDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime} 分钟阅读</span>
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
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Article Footer */}
        <footer className="mt-12 border-t pt-8">
          <div className="rounded-lg bg-muted p-6">
            <h3 className="mb-2 font-semibold">关于作者</h3>
            <p className="text-sm text-muted-foreground">
              {post.author.name}
              {post.author.role && ` - ${post.author.role}`}
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center rounded-lg border px-6 py-3 font-medium transition-colors hover:bg-muted"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回博客列表
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}
