import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Latest Posts',
  description: 'Recent short tips from the Office Productivity Hacks LinkedIn page.',
  alternates: { canonical: '/feed/' },
};

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
