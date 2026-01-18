import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  Download,
  FileText,
  Video,
  FileSpreadsheet,
  Lock,
  ArrowRight,
} from 'lucide-react';

import { resources, getFreeResources, getPremiumResources } from '@/data';

export const metadata = {
  title: '资源中心 - CRS Guide',
  description: '下载CRS相关的白皮书、模板、政策文件和视频教程',
};

const getResourceIcon = (type: string) => {
  switch (type) {
    case 'pdf':
    case 'whitepaper':
      return <FileText className="h-8 w-8" />;
    case 'video':
      return <Video className="h-8 w-8" />;
    case 'template':
      return <FileSpreadsheet className="h-8 w-8" />;
    default:
      return <FileText className="h-8 w-8" />;
  }
};

const getResourceTypeLabel = (type: string) => {
  switch (type) {
    case 'pdf':
      return 'PDF文档';
    case 'video':
      return '视频';
    case 'template':
      return '模板';
    case 'whitepaper':
      return '白皮书';
    default:
      return '文件';
  }
};

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const freeResources = getFreeResources();
  const premiumResources = getPremiumResources();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">资源中心</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          下载白皮书、政策文件、模板和视频教程，深入了解CRS
        </p>
      </div>

      {/* Free Resources */}
      {freeResources.length > 0 && (
        <div className="mb-16">
          <h2 className="mb-8 text-2xl font-bold">免费资源</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {freeResources.map((resource) => (
              <div
                key={resource.id}
                className="group rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-primary">
                    {getResourceIcon(resource.type)}
                  </div>
                  <span className="rounded-full bg-secondary px-2 py-1 text-xs font-medium">
                    {getResourceTypeLabel(resource.type)}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-semibold group-hover:text-primary">
                  {resource.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                {resource.fileSize && (
                  <p className="mb-4 text-xs text-muted-foreground">
                    文件大小: {resource.fileSize}
                  </p>
                )}
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                  <Download className="h-4 w-4" />
                  下载资源
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premium Resources */}
      {premiumResources.length > 0 && (
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">会员资源</h2>
            <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium">
              会员专享
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {premiumResources.map((resource) => (
              <div
                key={resource.id}
                className="group relative rounded-lg border bg-card p-6 transition-all hover:border-accent hover:shadow-lg"
              >
                <div className="absolute right-4 top-4">
                  <Lock className="h-5 w-5 text-accent" />
                </div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-muted-foreground">
                    {getResourceIcon(resource.type)}
                  </div>
                  <span className="rounded-full bg-secondary px-2 py-1 text-xs font-medium">
                    {getResourceTypeLabel(resource.type)}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-semibold">{resource.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                {resource.fileSize && (
                  <p className="mb-4 text-xs text-muted-foreground">
                    文件大小: {resource.fileSize}
                  </p>
                )}
                <Link
                  href="/pricing"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Lock className="h-4 w-4" />
                  升级会员解锁
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="mt-16 rounded-lg bg-muted p-8 text-center">
        <h3 className="mb-3 text-2xl font-bold">寻找特定资源？</h3>
        <p className="mb-6 text-muted-foreground">
          如果您需要特定的CRS资料或有其他问题，欢迎联系我们
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          联系我们
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
