import Link from 'next/link';
import Image from 'next/image';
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

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

export default function Footer() {
  return (
    <footer className={`${formaDJR.className} bg-black text-white`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

        <div className="flex flex-col items-center text-center">
          <Image
            src="/home-images/ORM-logo-white.png"
            alt="ORM Systems"
            width={160}
            height={40}
            className="h-14 w-auto"
          />

          <p className="mt-11 max-w-2xl text-xs sm:text-[14px] leading-relaxed text-white">
            Maecenas et vestibulum dolor. Proin orci mauris, fermentum quis turpis
            non, consectetur pretium dui. Duis congue sollicitudin metus, a volutpat
            odio accumsan eget.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">

          <div className="hidden items-center gap-2 text-xs text-gray-200 md:flex">

            <Image
              src="/home-images/phone.svg"
              alt="ORM Systems"
              width={160}
              height={40}
              className="h-6 w-auto"
            />

            <span className="text-xs sm:text-[14px]">000-000-000</span>
          </div>


          <nav>
            <ul className="flex flex-wrap justify-center gap-6 text-xs sm:text-[14px]">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-gray-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>


          <div className="hidden text-[15px] text-gray-200 md:block">
            <Link
              href=""
              className="transition-colors hover:text-gray-100"
            >
              info@itgroup.com
            </Link>
          </div>
        </div>


        <div className="mt-6 border-t border-gray-700 pt-4 md:pt-5" />


        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">
          <p className="text-[10px] sm:text-[14px] text-white text-center md:text-left leading-relaxed">
            Copyright © 2026 ITG Group Safety, Risk &amp; Fire Consultants.
            All Rights Reserved.
          </p>

          <div className="flex gap-2 sm:gap-3">

            <a
              href="#"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center border border-gray-500 text-[16px] hover:bg-white hover:text-black transition-colors"
            >
              f
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex h-8 w-8 items-center justify-center border border-gray-500  text-[16px] hover:bg-white hover:text-black transition-colors"
            >
              t
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center border border-gray-500 text-[16px] hover:bg-white hover:text-black transition-colors"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}