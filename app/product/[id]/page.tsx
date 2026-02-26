import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/api';
import type { Product } from '@/types/product';
import ProductSearchSection from '@/components/ProductSearchSection'

import SingleProductMainSection from '@/page-component/signle-product-page-component/SingleProductMainSection';


interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage(props: ProductPageProps) {
  const params = await props.params;
  const id = Number(params.id);

  if (Number.isNaN(id)) {
    notFound();
  }

  let product: Product | null = null;

  try {
    product = await getProductById(id);
  } catch (error) {
    console.error('Failed to load product:', error);
    product = null;
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen  bg-[#Fff]">
      <main className="mx-auto max-w-[1440px] px-4 py-8">
        <Link href="/product-listing" className="text-sm text-blue-600 hover:underline">
          ← Back to products
        </Link>

        <SingleProductMainSection product={product} />

        <ProductSearchSection />
      </main>
    </div>
  );
}