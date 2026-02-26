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





export default function HomeHero() {
  return (
    <section className="relative overflow-hidden text-white">


      <div className="absolute inset-0">
        <img
          src="/home-images/home-banner-image.png"
          alt="Engineers working in a data center"
          className="h-full w-full object-cover object-right-bottom md:object-center"
        />
      </div>


      <div className="relative z-10 mx-auto flex min-h-[600px] sm:min-h-[770px]  max-w-[1440px] sm:items-center px-4 py-17 sm:px-6 lg:px-8 lg:py-20">
        <div className="w-full md:ml-auto md:w-1/2">
          <p className={`${formaDJR.className} text-sm sm:text-[16px] font-regular tracking-[0.09em] text-slate-200 color-[#fff]`}>
            Data Center Transformation
          </p>

          <h1 className={`${formaDJR.className} mt-3  text-[35px] lg:text-[68px] font-[400] leading-snug line-height-[94px]`}>
            Revolutionizing Your

            Data Center

            Infrastructure
          </h1>

          <p className={`${formaDJR.className} mt-4 max-w-xl text-sm sm:text-[18px] text-slate-100`}>
            Transform outdated systems into scalable, future‑ready infrastructures
            with advanced solutions to boost efficiency, reliability, and security.
          </p>

          <div
            className={`${formaDJR.className} mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4`}
          >
            <button className="inline-flex items-center justify-center rounded-md bg-white px-10 sm:px-6 py-3 text-[18px] font-medium text-[#000] shadow-sm hover:bg-slate-100">
              Talk to an expert
            </button>

            <button className="text-[18px] font-medium text-white hover:text-slate-200">
              Get an instant quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}