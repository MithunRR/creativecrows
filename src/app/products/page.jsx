import Products from '@/views/Products.jsx'

export const metadata = {
  title: 'Products',
  description:
    'Ready-to-use products and platforms from Creative Crows Technologies to accelerate your business.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return <Products />
}
