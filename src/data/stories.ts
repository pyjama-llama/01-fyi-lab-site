export type StoryFormat = 'deep-dive' | 'note';

export interface TufteBlock {
  heading?: string;
  paragraphs: string[];
  marginNote?: string;
  wideFigure?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface StoryItem {
  slug: string;
  title: string;
  subtitle: string;
  format: StoryFormat;
  formatLabel: string;
  date: string;
  readingTime: string;
  topics: string[];
  /** 'standalone' serves a full bespoke HTML story from public/stories/<slug>/; 'tufte' renders via StoryNoteView */
  kind: 'standalone' | 'tufte';
  href?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  pdfLight?: string;
  pdfDark?: string;
  blocks?: TufteBlock[];
}

export const FORMAT_LABELS: Record<StoryFormat, string> = {
  'deep-dive': 'Deep Dive',
  note: 'Note',
};

export const stories: StoryItem[] = [
  {
    slug: 'the-second-way-home',
    title: 'The second way home',
    subtitle:
      'How topological data analysis finds backup routes in a changing railway timetable, and three ways to open up a dense research chart for a wider audience.',
    format: 'deep-dive',
    formatLabel: 'Deep Dive',
    date: 'December 2026',
    readingTime: '10 min read',
    topics: [
      'Topological data analysis',
      'Zigzag persistence',
      'Betti curves',
      'Chart remake',
    ],
    kind: 'standalone',
    href: '/stories/the-second-way-home/',
    thumbnail: '/stories/the-second-way-home/og-preview.png',
    thumbnailAlt: '7,046-loop persistence density contours from The second way home',
    pdfLight: '/stories/the-second-way-home/second_way_home_light.pdf',
    pdfDark: '/stories/the-second-way-home/second_way_home_dark.pdf',
  },
];
