'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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

const navLinks = [
  { label: 'BRANDS', href: '/' },
  { label: 'ABOUT US', href: '/' },
  { label: 'PRODUCTS', href: '/product-listing' },
  { label: 'SERVICES', href: '/' },
  { label: 'SOLUTIONS', href: '/' },
  { label: 'RESOURCE HUB', href: '/' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className={formaDJR.className}>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between py-10 sm:py-13 px-4 sm:px-6 lg:px-8">

          <Link href="/" className="flex items-center">
            <Image
              src="/home-images/ORM-logo.png"
              alt="ORM Systems logo"
              width={100}
              height={32}
              priority
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden flex-1 items-center justify-center space-x-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`${formaDJR.className} text-[14px] font-medium tracking-[0.08em] text-black hover:text-black uppercase`}
              >
                {item.label}
              </Link>
            ))}
          </nav>


          <div className="hidden md:flex">
            <Link
              href="/quote"
              className={`${formaDJR.className} inline-flex items-center justify-center rounded-md bg-black px-6 py-2 text-[14px] font-regular tracking-[0.08em] text-white uppercase hover:bg-gray-900`}
            >
              Get a Quote
            </Link>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <div className="h-8 border-l-2 border-dashed border-sky-400" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              className="flex h-8 w-8 flex-col items-center justify-center space-y-1.5"
            >
              <span className="h-[2px] w-6 bg-black" />
              <span className="h-[2px] w-6 bg-black" />
              <span className="h-[2px] w-6 bg-black" />
            </button>
          </div>
        </div>
      </header>


      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setOpen(false)}
      />


      <aside
        className={`
          fixed inset-y-0 right-0 z-50 w-72 max-w-full bg-white shadow-xl
          transform transition-transform duration-300 ease-out
          ${open ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
          <span className="text-xs font-semibold tracking-[0.18em] text-gray-800 uppercase">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="flex h-8 w-8 items-center justify-center"
          >
            <span className="relative block h-3 w-3">
              <span className="absolute left-0 top-1.5 h-[2px] w-3 rotate-45 bg-black" />
              <span className="absolute left-0 top-1.5 h-[2px] w-3 -rotate-45 bg-black" />
            </span>
          </button>
        </div>

        <nav className="flex flex-col space-y-4 px-6 py-6">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`${formaDJR.className} text-[14px] font-regular tracking-[0.08em] text-gray-800 uppercase hover:text-black`}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-6">
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className={`${formaDJR.className} inline-flex w-full items-center justify-center rounded-md bg-black px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase hover:bg-gray-900`}
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      </aside>
    </div>
  );
}