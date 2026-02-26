import HomeHero from '@/page-component/home-page-component/HomeHero';
import SolutionsSection from '@/page-component/home-page-component/SolutionsSection'
import PortfolioSection from '@/page-component/home-page-component/Portfolio'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <SolutionsSection />
      <PortfolioSection />
    </>
  );
}