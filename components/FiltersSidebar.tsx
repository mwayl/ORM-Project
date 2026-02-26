'use client';

import React, { useState } from 'react';
import type { PriceFilter, RatingFilter } from '@/types/filters';


import localFont from "next/font/local";

const formaDJR = localFont({
  src: [
    {
      path: "../public/fonts/FormaDJRMicro-Medium.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/FormaDJRMicro-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});




interface FiltersSidebarProps {
  priceFilter: PriceFilter;
  ratingFilter: RatingFilter;
  onPriceChange: (value: PriceFilter) => void;
  onRatingChange: (value: RatingFilter) => void;
  className?: string;
}



const priceOptions: { value: PriceFilter; label: string }[] = [
  { value: '0-50', label: '$0 – $49.99 (7)' },
  { value: '50-100', label: '$50 – $99.99 (11)' },
  { value: '100-500', label: '$100 – $499.99 (46)' },
  { value: '500+', label: '$500+ (12)' },
];

const ratingOptions: { value: RatingFilter; stars: number }[] = [
  { value: '4', stars: 4 },
  { value: '3', stars: 3 },
  { value: '2', stars: 2 },
  { value: '1', stars: 1 },
  { value: 'all', stars: 0 },
];


const CheckboxIcon: React.FC<{ checked: boolean }> = ({ checked }) =>
  checked ? (
    <svg
      className="h-4 w-4"
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="#165DBA"
    >
      <rect x="1" y="1" width="14" height="14" rx="2" />
    </svg>
  ) : (
    <svg
      className="h-4 w-4"
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="none"
      stroke="#9CA3AF"
    >
      <rect x="1" y="1" width="14" height="14" rx="2" strokeWidth="1.5" />
    </svg>
  );


const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg
    className={`h-4 w-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
    viewBox="0 0 20 20"
    aria-hidden="true"
    fill="currentColor"
  >
    <path d="M10 1.5l2.47 5 5.53.8-4 3.9.94 5.5L10 14.8l-4.94 2.9.94-5.5-4-3.9 5.53-.8L10 1.5z" />
  </svg>
);



const FiltersSidebar: React.FC<FiltersSidebarProps> = ({
  priceFilter,
  ratingFilter,
  onPriceChange,
  onRatingChange,
  className,
}) => {
  const [priceOpen, setPriceOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);

  const [showAllPrices, setShowAllPrices] = useState(false);
  const [showAllRatings, setShowAllRatings] = useState(false);

  const visiblePriceOptions = showAllPrices
    ? priceOptions
    : priceOptions.slice(0, 3);

  const visibleRatingOptions = showAllRatings
    ? ratingOptions
    : ratingOptions.slice(0, 3);

  const containerClass =
    'bg-white text-sm text-gray-900 space-y-6 ' + (className ?? '');

  return (
    <aside className={`${formaDJR.className} ${containerClass}`}>
      <h2 className="text-[30px] font-medium tracking-tight">Filter</h2>


      <section className="border-b border-gray-200 pb-7">
        <button
          type="button"
          onClick={() => setRatingOpen((o) => !o)}
          className="w-full flex items-center justify-between text-left"
        >
          <span className="text-base font-medium">Price</span>
          <span className="text-xs text-gray-500">
            {ratingOpen ? (
              <img src="/home-images/up-arrow.svg" alt="Up" className="w-3 h-3" />
            ) : (
              <img src="/home-images/down-arrow.svg" alt="Up" className="w-3 h-3" />
            )}
          </span>
        </button>

        {priceOpen && (
          <div className="mt-4 space-y-4">
            {visiblePriceOptions.map((opt) => {
              const checked = priceFilter === opt.value;
              return (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 cursor-pointer"
                >

                  <input
                    type="radio"
                    name="price"
                    value={opt.value}
                    checked={checked}
                    onChange={() => onPriceChange(opt.value)}
                    className="sr-only"
                  />

                  <CheckboxIcon checked={checked} />

                  <span className="text-[14px] font-regular text-gray-800">{opt.label}</span>
                </label>
              );
            })}

            {priceOptions.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllPrices((v) => !v)}
                className="mt-1 text-[14px] font-medium text-blue-600 hover:underline"
              >
                {showAllPrices ? 'See less' : 'See more'}
              </button>
            )}
          </div>
        )}
      </section>


      <section className="border-b border-gray-200 pb-7">
        <button
          type="button"
          onClick={() => setRatingOpen((o) => !o)}
          className="w-full flex items-center justify-between text-left"
        >
          <span className="text-base font-medium">Rating</span>
          <span className="text-xs text-gray-500">
            {ratingOpen ? (
              <img src="/home-images/up-arrow.svg" alt="Up" className="w-3 h-3" />
            ) : (
              <img src="/home-images/down-arrow.svg" alt="Up" className="w-3 h-3" />
            )}
          </span>
        </button>

        {ratingOpen && (
          <div className="mt-4 space-y-4">
            {visibleRatingOptions.map((opt) => {
              const checked = ratingFilter === opt.value;
              return (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="rating"
                    value={opt.value}
                    checked={checked}
                    onChange={() => onRatingChange(opt.value)}
                    className="sr-only"
                  />

                  <CheckboxIcon checked={checked} />


                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} filled={i < opt.stars} />
                    ))}
                  </div>
                </label>
              );
            })}

            {ratingOptions.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllRatings((v) => !v)}
                className="mt-1 text-[14px] font-medium text-blue-600 hover:underline"
              >
                {showAllRatings ? 'See less' : 'See more'}
              </button>
            )}
          </div>
        )}
      </section>
    </aside>
  );
};

export default React.memo(FiltersSidebar);