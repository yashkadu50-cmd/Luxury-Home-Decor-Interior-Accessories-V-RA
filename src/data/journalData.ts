import { JournalArticleFull } from '../types';
import { INDOOR_PLANT_CARE_PILLAR_GUIDE } from './journalPillarGuide';
import { JOURNAL_ARTICLES_PART_1 } from './journalArticlesPart1';
import { JOURNAL_ARTICLES_PART_2 } from './journalArticlesPart2';

const ARTICLE_DATES: Record<string, { datePublished: string; dateModified: string }> = {
  'indoor-plant-care-guide': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'how-to-water-indoor-plants': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'best-indoor-plants-for-beginners': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'low-light-indoor-plants': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'how-to-repot-indoor-plants': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'common-indoor-plant-problems': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'seasonal-indoor-plant-care': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
  'indoor-plant-styling-ideas': { datePublished: '2026-12-20', dateModified: '2026-12-23' },
};

const RAW_ARTICLES: JournalArticleFull[] = [
  INDOOR_PLANT_CARE_PILLAR_GUIDE,
  ...JOURNAL_ARTICLES_PART_1,
  ...JOURNAL_ARTICLES_PART_2,
];

export const JOURNAL_ARTICLES_FULL: JournalArticleFull[] = RAW_ARTICLES.map((article) => {
  const dates = ARTICLE_DATES[article.slug] ?? {
    datePublished: '2026-12-20',
    dateModified: '2026-12-23',
  };
  return {
    ...article,
    datePublished: article.datePublished ?? dates.datePublished,
    dateModified: article.dateModified ?? dates.dateModified,
  };
});

export function getJournalArticleBySlug(slug: string | null | undefined): JournalArticleFull | null {
  if (!slug) return null;
  const normalized = slug.toLowerCase();
  return JOURNAL_ARTICLES_FULL.find((article) => article.slug.toLowerCase() === normalized) ?? null;
}
