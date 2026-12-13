import { MainLayout } from '../../layouts/MainLayout';
import { HeroSection } from '../../components/home/HeroSection';
import { HowItWorksSection } from '../../components/home/HowItWorksSection';
import { LatestJobsSection } from '../../components/home/LatestJobsSection';
import { PopularCategoriesSection } from '../../components/home/PopularCategoriesSection';
import { HouseholdServicesSection } from '../../components/home/HouseholdServicesSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'BikashKaam | Find Jobs & Hire Talent in Nepal',
    "Find employment opportunities, discover skilled professionals and connect with Nepali employers through BikashKaam's recruitment marketplace."
  );

  return (
    <MainLayout>
      <HeroSection />
      <div className="h-[2px] w-full bg-[#102B57]/20" aria-hidden="true" />
      <HowItWorksSection />
      <LatestJobsSection />
      <PopularCategoriesSection />
      <HouseholdServicesSection />
    </MainLayout>
  );
}
