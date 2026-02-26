'use client';

import React from 'react';
import Link from 'next/link';
import RatingStars from './RatingStars';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="font-forma-djr flex flex-col md:flex-row md:items-center bg-white border border-gray-300 py-5 pr-2 md:pr-5 pl-2 md:pl-1 gap-6">


      <Link
        href={`/product/${product.id}`}
        className="flex items-center justify-center md:w-44 shrink-0"
      >
        <img
          src={product.image}
          alt={product.title}
          className="max-h-24 object-contain"
        />
      </Link>

      <div className="flex-1 flex flex-col justify-between items-center md:items-stretch text-center md:text-left px-4 md:px-0">

        <div className="pl-5 md:pl-0 pr-5 md:pr-0 md:pr-12">
          <div className="w-full max-w-xs mx-auto md:mx-0">

            <Link
              href={`/product/${product.id}`}
              className="block text-[20px] font-bold text-black hover:text-blue-600 truncate"
            >
              {product.title}
            </Link>
          </div>

          <p className="font-forma-djr mt-2 text-base font-medium text-black-600 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-700">
          <RatingStars rating={product.rating?.rate ?? 0} />
          <span className="font-semibold text-black ml-7">
            {product.rating?.rate?.toFixed(1)}
          </span>
          <span className="text-gray-500">
            ({product.rating?.count ?? 0})
          </span>
        </div>
      </div>


      <div className="flex md:flex-col justify-center items-start bg-[#FAFAFA]  px-2 md:px-8 py-5 md:min-w-[250px]">

        <div className="text-right">
          <div className="text-[25px] font-semibold text-black">
            ${product.price.toFixed(2)}
          </div>
        </div>



        <button
          className="
            mt-0 md:mt-2
            ml-8 md:ml-0
            w-auto md:w-auto
            inline-flex items-center justify-center
            bg-[#165DBA] hover:bg-blue-700
            text-[15px] md:text-base font-medium text-white
            px-10 md:px-10 py-3
            transition
          "
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default React.memo(ProductCard);





