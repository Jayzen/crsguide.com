import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';

import { tools, getFreeTools, getPremiumTools } from '@/data';

export const metadata = {
  title: '工具中心 - CRS Guide',
  description: 'CRS自查工具、清单生成器、政策对比等实用工具，帮助您轻松实现CRS合规',
};

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const freeTools = getFreeTools();
  const premiumTools = getPremiumTools();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">工具中心</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          专业的CRS工具帮助您快速评估、规划和执行合规流程
        </p>
      </div>

      {/* Free Tools */}
      {freeTools.length > 0 && (
        <div className="mb-16">
          <h2 className="mb-8 text-2xl font-bold">免费工具</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {freeTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 text-4xl">{tool.icon}</div>
                <h3 className="mb-3 text-xl font-semibold group-hover:text-primary">
                  {tool.name}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {tool.description}
                </p>
                <div className="flex items-center text-sm font-medium text-primary">
                  立即使用
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Premium Tools */}
      {premiumTools.length > 0 && (
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">高级工具</h2>
            <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium">
              会员专享
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {premiumTools.map((tool) => (
              <div
                key={tool.id}
                className="group relative rounded-lg border bg-card p-6 transition-all hover:border-accent hover:shadow-lg"
              >
                <div className="absolute right-4 top-4">
                  <Lock className="h-5 w-5 text-accent" />
                </div>
                <div className="mb-4 text-4xl">{tool.icon}</div>
                <h3 className="mb-3 text-xl font-semibold">{tool.name}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {tool.description}
                </p>
                <Link
                  href="/pricing"
                  className="inline-flex items-center text-sm font-medium text-accent"
                >
                  升级会员解锁
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="mt-16 rounded-lg bg-muted p-8 text-center">
        <h3 className="mb-3 text-2xl font-bold">需要更多帮助？</h3>
        <p className="mb-6 text-muted-foreground">
          我们的专业顾问团队可以为您提供一对一咨询服务
        </p>
        <Link
          href="/consultation"
          className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          预约专家咨询
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
