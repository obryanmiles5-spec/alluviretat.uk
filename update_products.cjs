const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');
const products = `export const PRODUCTS: Product[] = [
  {
    slug: 'alluvi-retatrutide-10mg',
    code: 'Alluvi Retatrutide 10mg',
    name: 'Premium Triple-Agonist Compound',
    category: 'GLP-1',
    cas: '2381089-83-2',
    purity: '99.5%',
    img: 'https://api.ukpeptides.com/static/private-1782004527498-1782004527497-hf_20260621_011238_e47e22d2-afdf-43df-900e-a92b8f575d42.webp',
    price: 79.99,
    mg: '10 mg',
    rating: 4.9,
    reviewsCount: 38,
    short: 'Premium Alluvi-branded Retatrutide. A high-purity triple agonist targeting GIP, GLP-1, and Glucagon receptors.',
    variants: [
      { id: 'v-alluvi-retatrutide-10', mg: '10 mg', price: 79.99 }
    ]
  }
];`;
data = data.replace('export const PRODUCTS: Product[] = [];', products);
fs.writeFileSync('src/data.ts', data);
