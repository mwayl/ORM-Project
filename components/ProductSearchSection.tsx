'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import localFont from 'next/font/local';

const formaDJR = localFont({
  src: [
    {
      path: '../public/fonts/FormaDJRMicro-Medium.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/FormaDJRMicro-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
});

type ApiProduct = {
  id: number;
  title: string;
  image: string;
};

export default function ProductSearchSection() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data: ApiProduct[] = await res.json();
        if (!cancelled) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError('Could not load products');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);


  useEffect(() => {
    const handle = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(handle);
  }, [query]);

  const trimmed = debouncedQuery.trim();
  const showDropdown = trimmed.length > 0;

  const filtered = useMemo(() => {
    if (!trimmed) return [];
    const q = trimmed.toLowerCase();
    return products.filter((p) => p.title.toLowerCase().includes(q));
  }, [products, trimmed]);

  return (
    <section className={`${formaDJR.className} mt-30 mb-30`}>

      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-2 rounded-full border border-[#2b6fdc] bg-white px-4 py-4 shadow-sm">
          <svg
            className="h-7 w-7 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>

          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>


      {showDropdown && (
        <div className="mx-auto max-w-[1220px] rounded-b-[24px] border-x border-b border-[#2b6fdc] bg-white shadow-sm">

          <div className="px-6 pt-3 pb-1">
            <h2 className="text-[20px] sm:text-[26px] font-normal text-gray-900">
              Products
            </h2>
          </div>


          <div className="max-h-[360px] overflow-y-auto">
            {loading && (
              <div className="px-6 py-4 text-base text-gray-500">
                Loading products…
              </div>
            )}

            {error && !loading && (
              <div className="px-6 py-4 text-base text-red-500">
                {error}
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div className="px-6 py-4 text-base text-gray-500">
                No products found.
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <ul className="pt-3 text-sm text-gray-800">
                {filtered.map((product) => (
                  <li
                    key={product.id}
                    className="border-t border-[#eef2fb] first:border-t-0"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      className="flex items-center gap-5 px-6 py-4 hover:bg-[#f5f7ff]"
                    >
                      <div className="flex h-6 w-8 items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="max-h-8 w-auto object-contain"
                        />
                      </div>
                      <span className="line-clamp-1 text-base">
                        {product.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}