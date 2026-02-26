
import Link from 'next/link';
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






export default function SolutionsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

        <h2 className={`${formaDJR.className} text-center text-[24px] sm:text-[42px] font-medium tracking-tight text-slate-900`}>
          Cutting-Edge Solutions For Industry Leaders
        </h2>


        <div className="mt-10 grid gap-10 md:grid-cols-3 items-stretch">

          <article className="flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/home-images/first.png"
                alt="Innovating for Sustainability"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col px-[5px]">
              <h3 className={`${formaDJR.className} mt-5 text-[25px] font-normal text-[#000]`}>
                Innovating for Sustainability
              </h3>

              <p className={`${formaDJR.className} mt-3 text-base text-[#000] leading-relaxed`}>
                Delivering seamless connectivity, enhanced security, and high
                performance.
              </p>


              <div className="mt-auto pt-4">
                <Link
                  href="#"
                  className={`${formaDJR.className} inline-flex items-center text-base font-medium text-[#0070D2] hover:text-sky-700`}
                >
                  Explore More
                  <span className="ml-1 text-base" aria-hidden="true">
                    &gt;
                  </span>
                </Link>
              </div>
            </div>
          </article>


          <article className="flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/home-images/second.png"
                alt="Powering Inclusive Communities"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col px-[5px]">
              <h3 className={`${formaDJR.className} mt-5 text-[25px] font-normal text-[#000]`}>
                Powering Inclusive Communities Powering Inclusive
              </h3>

              <p className={`${formaDJR.className} mt-3 text-base text-[#000] leading-relaxed`}>
                Delivering seamless connectivity, enhanced security, and high
                performance for robust and scalable networks. Delivering seamless
                connectivity, enhanced security, and high performance.
              </p>


              <div className="mt-auto pt-4">
                <Link
                  href="#"
                  className={`${formaDJR.className} inline-flex items-center text-base font-medium text-[#0070D2] hover:text-sky-700`}
                >
                  Explore More
                  <span className="ml-1 text-base" aria-hidden="true">
                    &gt;
                  </span>
                </Link>
              </div>
            </div>
          </article>


          <article className="flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/home-images/third.png"
                alt="Leading with Purpose"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col px-[5px]">
              <h3 className={`${formaDJR.className} mt-5 text-[25px] font-normal text-[#000]`}>
                Leading with Purpose
              </h3>

              <p className={`${formaDJR.className} mt-3 text-base text-[#000] leading-relaxed`}>
                Delivering seamless connectivity, enhanced security, and high
                performance for robust and scalable networks.
              </p>

              <div className="mt-auto pt-4">
                <Link
                  href="#"
                  className={`${formaDJR.className} inline-flex items-center text-base font-medium text-[#0070D2] hover:text-sky-700`}
                >
                  Explore More
                  <span className="ml-1 text-base" aria-hidden="true">
                    &gt;
                  </span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}