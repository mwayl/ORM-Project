'use client';

import { useEffect, useMemo, useState } from 'react';
import FiltersSidebar from '@/components/FiltersSidebar';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types/product';
import type { PriceFilter, RatingFilter } from '@/types/filters';
import { getAllProducts, getCategories, getProductsByCategory } from '@/lib/api';
import localFont from "next/font/local";

const formaDJR = localFont({
  src: [
    {
      path: "../../public/fonts/FormaDJRMicro-Medium.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/FormaDJRMicro-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

const formatCategory = (c: string) =>
  c
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');


const matchesPrice = (price: number, filter: PriceFilter): boolean => {
  switch (filter) {
    case '0-50':
      return price < 50;
    case '50-100':
      return price >= 50 && price < 100;
    case '100-500':
      return price >= 100 && price < 500;
    case '500+':
      return price >= 500;
    default:
      return true;
  }
};

const matchesRating = (rate: number, filter: RatingFilter): boolean => {
  const r = Math.floor(rate || 0);
  switch (filter) {
    case '4':
      return r >= 4;
    case '3':
      return r >= 3;
    case '2':
      return r >= 2;
    case '1':
      return r >= 1;
    default:
      return true;
  }
};

export default function ProductsPage() {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sourceProducts, setSourceProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);


  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        const data = await getCategories();
        if (!cancelled) {
          setCategories(data);
          if (!selectedCategory && data.length) {
            setSelectedCategory(data[0]);
          }
        }
      } catch (e) {
        if (!cancelled) setError('Failed to load categories.');
      }
    };

    loadCategories();
    return () => {
      cancelled = true;
    };
  }, []);


  useEffect(() => {

    if (!selectedCategory && !searchQuery.trim()) return;

    let cancelled = false;

    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        let products: Product[];

        if (searchQuery.trim()) {
          products = await getAllProducts();


          if (selectedCategory) {
            products = products.filter(
              (p) => p.category === selectedCategory
            );
          }
        } else if (selectedCategory) {
          products = await getProductsByCategory(selectedCategory);
        } else {
          products = await getAllProducts();
        }

        const q = searchQuery.trim().toLowerCase();
        if (q) {
          products = products.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q)
          );
        }

        if (!cancelled) {
          setSourceProducts(products);
          setVisibleCount(5);
        }
      } catch (e) {
        if (!cancelled) setError('Failed to load products.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, searchQuery]);


  const filteredProducts = useMemo(() => {
    return sourceProducts.filter(
      (p) =>
        matchesPrice(p.price, priceFilter) &&
        matchesRating(p.rating?.rate ?? 0, ratingFilter)
    );
  }, [sourceProducts, priceFilter, ratingFilter]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredProducts.length;

  return (
    <div className={`${formaDJR.className} min-h-screen bg-white-100`}>
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-10">

        <div className="md:hidden mb-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="text-sm font-semibold text-gray-900 flex items-center gap-1"
          >
            Filter
            <span className="text-gray-500">
              {mobileFiltersOpen ? '▴' : '▾'}
            </span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">

          <div className="hidden md:block w-64 shrink-0">
            <FiltersSidebar
              priceFilter={priceFilter}
              ratingFilter={ratingFilter}
              onPriceChange={setPriceFilter}
              onRatingChange={setRatingFilter}
            />
          </div>

          <div className="flex-1">
            {mobileFiltersOpen && (
              <div className="mb-4 md:hidden">
                <FiltersSidebar
                  priceFilter={priceFilter}
                  ratingFilter={ratingFilter}
                  onPriceChange={setPriceFilter}
                  onRatingChange={setRatingFilter}
                />
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:max-w-sm border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-56 border border-gray-300 rounded-sm px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {formatCategory(cat)}
                  </option>
                ))}
              </select>
            </div>


            <div className="space-y-3 md:space-y-4">
              {loading && !visibleProducts.length && (
                <div className="text-sm text-gray-500">Loading products…</div>
              )}

              {error && (
                <div className="text-sm text-red-600 font-medium">{error}</div>
              )}

              {!loading && !visibleProducts.length && !error && (
                <div className="text-sm text-gray-500">
                  No products match your filters.
                </div>
              )}

              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>


            {filteredProducts.length > 0 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  disabled={!canLoadMore}
                  onClick={() => setVisibleCount((c) => c + 5)}
                  className={`px-6 py-2 text-sm font-semibold rounded-sm border ${canLoadMore
                      ? 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
                      : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  Load More Results
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}