export type RouteId =
  | 'home'
  | 'catalogue'
  | 'collections'
  | 'discovery'
  | 'journal'
  | 'story'
  | 'enquiry'
  | 'contact'
  | 'product'
  | 'journal-article';

export type ProductCategory =
  | 'All'
  | 'Indoor Plants'
  | 'Succulents & Cacti'
  | 'Planters'
  | 'Hanging Plants'
  | 'Accessories'
  | 'Terrariums';

export interface Product {
  id: string;
  name: string;
  cat: Exclude<ProductCategory, 'All'>;
  price: string;
  numericPrice: number | null;
  img: string;
  alt: string;
  light: string;
  lightLevel: 'Low' | 'Medium' | 'Bright' | 'N/A';
  water: string;
  care: 'Easy' | 'Moderate' | 'Advanced';
  size: 'Small' | 'Medium' | 'Large';
  plantType: 'Decorative' | 'Airy foliage' | 'Flowering' | 'Vessel' | 'Tool';
  spec: string;
  variant: string;
  petSafe: boolean;
  desc: string;
  spaces: string[];
  collections: string[];
  featured?: 'bestseller' | 'new-arrival';
}

export interface CategorySummary {
  id: Exclude<ProductCategory, 'All'>;
  title: string;
  subtitle: string;
  description: string;
  img: string;
  alt: string;
}

export interface BotanicalCollection {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  img: string;
  alt: string;
  featuredOnHome?: boolean;
  itemNames: string[];
}

export interface SpaceCategory {
  id: string;
  name: string;
  tabLabel?: string;
  plantsSummary: string;
  roomNote: string;
  img: string;
  alt: string;
  showOnHome?: boolean;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  time: string;
  img: string;
  alt: string;
  summary: string;
  body: string;
  featuredOnHome?: boolean;
}

export interface JournalSubsection {
  heading: string;
  paragraphs: string[];
}

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  subsections?: JournalSubsection[];
  steps?: string[];
  bullets?: string[];
}

export interface JournalArticleFull extends JournalArticle {
  category: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  sections: JournalSection[];
  conclusion: string;
  faqs: FaqItem[];
  relatedProductIds: string[];
  relatedArticleSlugs: string[];
  datePublished?: string;
  dateModified?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BagItem {
  key: string;
  name: string;
  price: string;
  variant: string;
  note: string;
  qty: number;
  img?: string;
}

export interface SubmittedEnquiry {
  ref: string;
  date: string;
  name: string;
  email: string;
  type: string;
  itemCount: number;
}
