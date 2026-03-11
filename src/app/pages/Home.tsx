import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ServiceCards } from '../components/ServiceCards';
import { CompanyBanner } from '../components/CompanyBanner';
import { ProductsAndServices } from '../components/ProductsAndServices';
import { InfoBanner } from '../components/InfoBanner';

export function Home() {
  return (
    <>
      <HeroSection />
      <ServiceCards />
      <CompanyBanner />
      <ProductsAndServices />
      <InfoBanner />
    </>
  );
}