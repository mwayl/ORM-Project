'use client';

import React from 'react';

interface RatingStarsProps {
  rating: number;
  sizeClass?: string;
  className?: string;
}

const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  sizeClass,
  className,
}) => {
  const rounded = Math.round(rating * 2) / 2;
  const fullStars = Math.floor(rounded);
  const hasHalfStar = rounded - fullStars >= 0.5;

  return (
    <div
      className={[
        'flex items-center text-[#FFA800]',
        sizeClass ?? 'text-[21px]',
        className ?? '',
      ].join(' ')}
    >
      {Array.from({ length: 5 }).map((_, index) => {
        if (index < fullStars) {

          return <span key={index}>★</span>;
        }

        if (index === fullStars && hasHalfStar) {

          return (
            <span key={index} className="relative inline-block">
              <span className="text-gray-300">★</span>
              <span className="absolute inset-0 overflow-hidden w-1/2 text-[#FFA800]">
                ★
              </span>
            </span>
          );
        }

        return (
          <span key={index} className="text-gray-300">
            ★
          </span>
        );
      })}
    </div>
  );
};

export default React.memo(RatingStars);