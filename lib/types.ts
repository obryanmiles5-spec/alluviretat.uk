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

export interface CustomKit {
  id: string;
  name: string;
  items: { product: Product; variant: Variant }[];
  totalPrice: number;
}

export interface ReconstitutionInputs {
  peptideAmountMg: number;
  waterVolumeMl: number;
  syringeSizeU: number;
  desiredDoseMcg: number;
}

export interface ReconstitutionResults {
  totalMcg: number;
  mcgPerUnit: number;
  unitsForDesiredDose: number;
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
  content?: string;
}
