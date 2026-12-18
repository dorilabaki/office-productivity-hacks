import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Excel and Google Sheets Keyboard Shortcuts',
  description: 'Searchable list of Excel and Google Sheets keyboard shortcuts for Windows and Mac, grouped by task.',
  alternates: { canonical: '/shortcuts/' },
};

export default function ShortcutsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
