
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["900"],
});

export default function PortfolioSection() {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-0">


        <div className="relative overflow-hidden rounded-3xl bg-white p-4 sm:p-6 md:p-8">


          <span className="pointer-events-none select-none absolute -top-13 left-4 text-[72px] sm:text-[127px] font-extrabold tracking-tight text-[#EBEBEB74]">
            Portfolio
          </span>


          <h2
            className={`${poppins.className} relative mt-[30px] ml-[-18px] text-[20px] sm:text-[35px] font-bold text-black`}
          >
            My Awesome Portfolio
          </h2>

          <div className="mt-6 space-y-4">


            <div className="flex flex-wrap md:flex-nowrap gap-6">


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[200px] h-[250px] md:h-[320px] xl:flex-none xl:w-[465px] xl:h-[600px]">
                <img
                  src="/home-images/portfolio1.png"
                  alt="Portfolio item 1"
                  className="h-full w-full object-cover"
                />
              </div>


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[200px] h-[250px] md:h-[320px] xl:flex-none xl:w-[912px] xl:h-[600px]">
                <img
                  src="/home-images/portfolio2.png"
                  alt="Portfolio item 2"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>


            <div className="flex flex-wrap md:flex-nowrap gap-6 mt-5">


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[200px] h-[250px] md:h-[300px] xl:flex-none xl:w-[928px] xl:h-[400px]">
                <img
                  src="/home-images/portfolio3.png"
                  alt="Portfolio item 3"
                  className="h-full w-full object-cover"
                />
              </div>


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[160px] h-[250px] md:h-[300px] xl:flex-none xl:w-[450px] xl:h-[400px]">
                <img
                  src="/home-images/portfolio4.png"
                  alt="Portfolio item 4"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>


            <div className="flex flex-wrap md:flex-nowrap gap-6 mt-5">

              <div className="overflow-hidden rounded-2xl flex-1 min-w-[180px] h-[250px] md:h-[300px] xl:flex-none xl:w-[453px] xl:h-[470px]">
                <img
                  src="/home-images/portfolio5.png"
                  alt="Portfolio item 5"
                  className="h-full w-full object-cover"
                />
              </div>


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[180px] h-[250px] md:h-[300px] xl:flex-none xl:w-[453px] xl:h-[470px]">
                <img
                  src="/home-images/portfolio6.png"
                  alt="Portfolio item 6"
                  className="h-full w-full object-cover"
                />
              </div>


              <div className="overflow-hidden rounded-2xl flex-1 min-w-[180px] h-[250px] md:h-[300px] xl:flex-none xl:w-[453px] xl:h-[470px]">
                <img
                  src="/home-images/portfolio7.png"
                  alt="Portfolio item 7"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}