import localFont from 'next/font/local';
import RatingStars from '@/components/RatingStars';
import type { Product } from '@/types/product';

const formaDJR = localFont({
  src: [
    {
      path: '../../public/fonts/FormaDJRMicro-Medium.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/FormaDJRMicro-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
});

interface ProductMainSectionProps {
  product: Product;
}

export default function ProductMainSection({ product }: ProductMainSectionProps) {
  return (
    <section
      className={`${formaDJR.className} mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:items-center`}
    >

      <div className="flex justify-center md:justify-start">
        <div className="w-full border border-[#D7E3F5] bg-white p-12 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-100 w-auto object-contain"
          />
        </div>
      </div>


      <div className="flex flex-col">
        <h1 className="text-xl md:text-[24px] font-bold text-black uppercase tracking-wide">
          {product.title}
        </h1>

        <p className="mt-3 text-sm md:text-base font-[300] text-black-600 tracking-wide">
          {product.description}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-gray-700">
          <RatingStars
            rating={product.rating?.rate ?? 0}
            sizeClass="text-[20px]"
          />
          <span className="font-semibold text-gray-900">
            {product.rating?.rate?.toFixed(1)}
          </span>
          <span className="text-gray-500">
            ({product.rating?.count ?? 0})
          </span>
        </div>

        <div className="mt-4 h-px w-full bg-gray-200" />

        <div className="mt-4 text-blacks">
          <span className="font-semibold text-base mr-3">Category :</span>
          <span className="text-gray-800 text-sm">
            {product.category ?? '—'}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[36px] font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>

          </div>

          <div className="inline-flex items-center border border-gray-300 text-sm">
            <button className="px-2 py-1 hover:bg-gray-100">−</button>
            <span className="border-x border-gray-300 px-3 py-1">1</span>
            <button className="px-2 py-1 hover:bg-gray-100">+</button>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button className="inline-flex items-center justify-center rounded-sm bg-[#165DBA] px-6 py-2.5 text-base font-semibold text-white hover:bg-[#003f9e]">
            Add to Cart
          </button>

          <button className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gray-300 text-gray-500 hover:bg-gray-50">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.8 4.6A5.2 5.2 0 0 0 12 5.3 5.2 5.2 0 0 0 3.2 4.6 5.3 5.3 0 0 0 3.4 12l7.6 7.6a1.4 1.4 0 0 0 2 0L20.6 12a5.3 5.3 0 0 0 .2-7.4z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}