export interface Variant {
  id: string;
  mg: string;
  price: number;
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  category: string;
  cas?: string;
  purity: string;
  img: string;
  price: number;
  mg: string;
  variants?: Variant[];
  short?: string;
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem {
  product: Product;
  selectedVariant: Variant;
  quantity: number;
}

export type ViewTab = 'home' | 'shop' | 'contact' | 'about' | 'faqs' | 'blog' | 'kit' | 'calculator' | 'coa';

export interface ReconstitutionInputs {
  peptideAmountMg: number;      // e.g. 5 mg
  waterVolumeMl: number;       // e.g. 2 mL
  syringeSizeU: number;        // e.g. 100 U (1 mL) or 50 U (0.5 mL) or 30 U (0.3 mL)
  desiredDoseMcg: number;      // e.g. 250 mcg
}

export interface ReconstitutionResults {
  totalMcg: number;
  mcgPerUnit: number;          // mcg per 1 unit/tick on a 100-unit syringe
  unitsForDesiredDose: number; // how many units of syringe to pull
  ticksDescription: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMins: number;
  date: string;
  cover: string;
}
