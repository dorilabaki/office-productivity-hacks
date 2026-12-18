import { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: 'How Office Productivity Hacks researches, writes, dates and corrects its Excel and Google Sheets articles.',
  alternates: { canonical: '/editorial-policy/' },
};

const sections = [
  {
    heading: 'Who writes this site',
    body: [
      `Office Productivity Hacks is run by the team behind the Office Productivity Hacks LinkedIn page, which shares Excel, Google Sheets and office software tips with more than 115,000 followers. Articles on this site are published by the Office Productivity Hacks editorial team.`,
      `We are not affiliated with Microsoft or Google. Product names such as Excel, Copilot, Google Sheets and Gemini belong to their owners.`,
    ],
  },
  {
    heading: 'Where our information comes from',
    body: [
      `Claims about how a feature works, when it shipped or who can use it come from the vendor's own documentation: Microsoft Support, Microsoft 365 release notes and blog posts, and Google Workspace help and update pages. We link to the source in the article.`,
      `When an example, sample table or workflow is our own rather than the vendor's, the article says so. When a feature is still in preview or rolling out, we say that too, because what you see in your own copy of Excel or Sheets may differ.`,
    ],
  },
  {
    heading: 'How articles are written and checked',
    body: [
      `We use AI tools to help research and draft articles. Every article is checked against the sources it cites before it is published, and published articles are reviewed again in a regular quality pass for errors, outdated steps and broken links.`,
    ],
  },
  {
    heading: 'Dates and updates',
    body: [
      `Each article shows the date it was first published. When we change an article in a way that affects what it tells you, such as new steps after a product update or a corrected formula, we add an Updated date. Small wording and formatting fixes do not change the date.`,
      `When two of our articles covered the same topic, we merged them into one and redirected the old address, so you always land on the current version.`,
    ],
  },
  {
    heading: 'Corrections',
    body: [
      `If you find a mistake, a formula that does not work as described, or steps that no longer match the product, email us at hello@officeproductivityhacks.com with the page address. We check every report, fix confirmed errors and update the article's date.`,
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <section className="section">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Editorial policy</h1>
          <p className="text-lg text-slate-600 mb-10">
            How we research, write, date and correct the articles on {siteConfig.name}.
          </p>
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{section.heading}</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-slate-600">
            Questions about this policy? <Link href="/contact" className="text-primary-700 underline underline-offset-2">Contact us</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
