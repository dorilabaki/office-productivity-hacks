import { MetadataRoute } from 'next';
import { getPublishedArticles } from '@/data/articles';
import { getPublishedGuides } from '@/data/guides';
import { glossaryTerms } from '@/data/glossary';
import { siteConfig } from '@/data/site';

const baseUrl = siteConfig.url;

// Every URL ends with a slash to match next.config trailingSlash: true,
// so Google never has to follow a redirect from the sitemap.
const url = (path: string) => `${baseUrl}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  const guides = getPublishedGuides();
  const latest = [...articles, ...guides]
    .map((item) => ('updatedAt' in item && item.updatedAt) || item.publishedAt)
    .sort()
    .pop();
  const latestDate = latest ? new Date(latest) : undefined;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/'), lastModified: latestDate, changeFrequency: 'weekly', priority: 1 },
    { url: url('/resources/'), lastModified: latestDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: url('/guides/'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/shortcuts/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/glossary/'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/toolkit/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/about/'), changeFrequency: 'yearly', priority: 0.6 },
    { url: url('/editorial-policy/'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/faq/'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/contact/'), changeFrequency: 'yearly', priority: 0.4 },
  ];

  const articlePages = articles.map((article) => ({
    url: url(`/resources/${article.slug}/`),
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const guidePages = guides.map((guide) => ({
    url: url(`/guides/${guide.slug}/`),
    lastModified: new Date(guide.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const glossaryPages = glossaryTerms.map((term) => ({
    url: url(`/glossary/${term.slug}/`),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  return [...staticPages, ...articlePages, ...guidePages, ...glossaryPages];
}
