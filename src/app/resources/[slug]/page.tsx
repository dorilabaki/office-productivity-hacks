import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, ArrowLeft, Linkedin } from 'lucide-react';
import { FadeInUp } from '@/components/MotionWrapper';
import { getArticleBySlug, getAllArticleSlugs, getPublishedArticles } from '@/data/articles';
import { renderMarkdown } from '@/lib/render';
import { siteConfig } from '@/data/site';


interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/resources/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      url: `${siteConfig.url}/resources/${article.slug}/`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const published = getPublishedArticles().filter(a => a.slug !== slug);
  const byNewest = (a: { publishedAt: string }, b: { publishedAt: string }) => b.publishedAt.localeCompare(a.publishedAt);
  const relatedArticles = [
    ...published.filter(a => a.category === article.category).sort(byNewest),
    ...published.filter(a => a.category !== article.category).sort(byNewest),
  ].slice(0, 3);

  const formatDate = (d: string) =>
    new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const wasUpdated = Boolean(article.updatedAt && article.updatedAt !== article.publishedAt);

  const categoryColors: Record<string, string> = {
    excel: 'bg-excel-100 text-excel-700',
    sheets: 'bg-sheets-100 text-sheets-700',
    word: 'bg-word-100 text-word-700',
    general: 'bg-slate-100 text-slate-700'
  };

  const howToSchema = article.howToSteps ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": article.title,
    "description": article.description,
    "step": article.howToSteps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text
    }))
  } : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt ?? article.publishedAt,
    "mainEntityOfPage": `${siteConfig.url}/resources/${article.slug}/`,
    "author": {
      "@type": "Organization",
      "name": "Office Productivity Hacks editorial team",
      "url": `${siteConfig.url}/editorial-policy/`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Office Productivity Hacks",
      "url": siteConfig.url
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}

      <article>
        <section className="gradient-hero py-12 md:py-16">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <FadeInUp>
                <Link href="/resources" className="inline-flex items-center gap-2 text-slate-600 hover:text-primary-600 mb-6 transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Resources
                </Link>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`tag ${categoryColors[article.category]}`}>
                    {article.category === 'excel' ? 'Excel' : article.category === 'sheets' ? 'Google Sheets' : article.category === 'word' ? 'Word' : 'General'}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.2}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">{article.title}</h1>
              </FadeInUp>

              <FadeInUp delay={0.3}>
                <p className="text-lg text-slate-600">{article.description}</p>
              </FadeInUp>

              <FadeInUp delay={0.35}>
                <p className="mt-6 text-sm text-slate-500">
                  By the <Link href="/editorial-policy" className="underline underline-offset-2 hover:text-primary-600">Office Productivity Hacks editorial team</Link>
                  {' · '}
                  <time dateTime={article.publishedAt}>Published {formatDate(article.publishedAt)}</time>
                  {wasUpdated && (
                    <>
                      {' · '}
                      <time dateTime={article.updatedAt}>Updated {formatDate(article.updatedAt as string)}</time>
                    </>
                  )}
                </p>
              </FadeInUp>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <FadeInUp>
                <div className="article-content" dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }} />
              </FadeInUp>
            </div>
          </div>
        </section>

        <section className="py-8 border-t border-slate-200">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <div className="rounded-2xl border border-primary-200 bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-700 mb-1">Free cheat sheets</p>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Keep the formulas and shortcuts handy</h3>
                  <p className="text-slate-600 text-sm">Excel formulas, Google Sheets functions and keyboard shortcuts in one free bundle.</p>
                </div>
                <Link href="/toolkit" className="btn-primary flex-shrink-0 whitespace-nowrap">
                  Get the cheat sheets
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 border-t border-slate-200">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <div className="bg-primary-50 rounded-2xl p-6 md:p-8 text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Found this helpful?</h3>
                <p className="text-slate-600 mb-4">Follow us on LinkedIn for daily productivity tips.</p>
                <a href={siteConfig.linkedInUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Linkedin className="w-5 h-5" />
                  Follow on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="py-8 border-t border-slate-200">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Related articles</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {relatedArticles.map((related) => (
                    <Link key={related.slug} href={`/resources/${related.slug}`} className="card p-4 group hover:border-primary-200">
                      <div className="font-medium text-slate-900 group-hover:text-primary-600 transition-colors">{related.title}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
