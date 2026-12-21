import { JournalArticleFull } from '../types';
import { INDOOR_PLANT_CARE_PILLAR_GUIDE } from './journalPillarGuide';
import { JOURNAL_ARTICLES_PART_1 } from './journalArticlesPart1';
import { JOURNAL_ARTICLES_PART_2 } from './journalArticlesPart2';

export const JOURNAL_ARTICLES_FULL: JournalArticleFull[] = [
  INDOOR_PLANT_CARE_PILLAR_GUIDE,
  ...JOURNAL_ARTICLES_PART_1,
  ...JOURNAL_ARTICLES_PART_2,
];

export function getJournalArticleBySlug(slug: string | null | undefined): JournalArticleFull | null {
  if (!slug) return null;
  const normalized = slug.toLowerCase();
  return JOURNAL_ARTICLES_FULL.find((article) => article.slug.toLowerCase() === normalized) ?? null;
}
