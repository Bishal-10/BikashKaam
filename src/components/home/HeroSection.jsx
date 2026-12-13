import { Briefcase, Users, ShieldCheck } from 'lucide-react';
import { BikashKaamHeroLogo } from '../../assets/branding/BikashKaamLogo';
import { RoleCard } from './RoleCard';
import { TrustBadge } from './TrustBadge';
import { JobSearchBar } from './JobSearchBar';
import { StatisticsCard } from './StatisticsCard';
import { useApp } from '../../context/AppContext';

export function HeroSection() {
  const { marketplaceStats } = useApp();

  return (
    <section className="hero-gradient pt-8 pb-12 sm:pb-14">
      <div className="bk-container text-center">
        {/* 1. Large Original BikashKaam Logo */}
        <div className="flex justify-center mt-1 sm:mt-2">
          <BikashKaamHeroLogo />
        </div>

        {/* 2. Main Heading */}
        <h1 className="max-w-[800px] mx-auto mt-6 text-[28px] sm:text-[36px] md:text-[42px] font-extrabold tracking-tight leading-[1.2] text-[#102B57]">
          Find Your Next Job. Hire the Right People.{' '}
          <span className="text-[#E0113F]">Grow Together.</span>
        </h1>

        {/* 3. English Supporting Description */}
        <p className="max-w-[740px] mx-auto mt-4 text-[15px] sm:text-[17px] text-[#64748B] leading-relaxed">
          BikashKaam brings job seekers and employers together across Nepal and the Nepali
          community worldwide, from everyday work opportunities to professional careers.
        </p>

        {/* 4. Nepali Supporting Description */}
        <p className="max-w-[720px] mx-auto mt-2 text-[14px] sm:text-[16px] font-nepali font-medium text-[#475569] leading-relaxed">
          नेपाल तथा विश्वभरका नेपालीहरूका लागि रोजगारी खोज्ने र कर्मचारी नियुक्त गर्ने साझा मञ्च।
        </p>

        {/* 5. Three Role-Selection Cards */}
        <div className="max-w-[950px] mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          <RoleCard
            icon={Briefcase}
            iconBgClass="bg-[#EAF1FC] text-[#102B57]"
            title="I Need a Job"
            nepaliSubtitle="मलाई काम चाहियो"
            description="Explore available opportunities, create your profile, submit applications and track your progress."
            buttonText="Job Seeker"
            buttonColorClass="bg-[#102B57] group-hover:bg-[#0B234A]"
            to="/jobs"
          />
          <RoleCard
            icon={Users}
            iconBgClass="bg-red-50 text-[#E0113F]"
            title="I Want to Hire Someone"
            nepaliSubtitle="मलाई कामदार चाहियो"
            description="Post vacancies, discover suitable candidates, schedule interviews and manage your hiring process."
            buttonText="Hirer / Employer"
            buttonColorClass="bg-[#E0113F] group-hover:bg-[#BD0D32]"
            borderClass="border-[#E0113F]/40 hover:border-[#E0113F]"
            to="/post-job"
          />
          <RoleCard
            icon={ShieldCheck}
            iconBgClass="bg-[#EAF1FC] text-[#073D91]"
            title="BikashKaam"
            nepaliSubtitle="विकासकाम व्यवस्थापन"
            description="Manage job listings, review submissions and oversee platform activities."
            buttonText="Management"
            buttonColorClass="bg-[#073D91] group-hover:bg-[#063278]"
            to="/admin/login"
          />
        </div>

        {/* 6. Three Trust Badges */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <TrustBadge label="100% Free · No Commission" />
          <TrustBadge label="Job Review Process" />
          <TrustBadge label="Digital Hiring Tools" />
        </div>

        {/* 7. Job Search Bar */}
        <div className="mt-7">
          <JobSearchBar />
        </div>

        {/* 8. Statistics Section */}
        <div className="max-w-[930px] mx-auto mt-8 space-y-3.5">
          {/* First Row: 4 Navy Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            <StatisticsCard value={marketplaceStats.liveJobs} label="Live Jobs" />
            <StatisticsCard value={marketplaceStats.vacancies} label="Vacancies" />
            <StatisticsCard value={marketplaceStats.hirers} label="Hirers" />
            <StatisticsCard value={marketplaceStats.jobSeekers} label="Job Seekers" />
          </div>

          {/* Second Row: 3 Smaller White Cards Centered */}
          <div className="max-w-[680px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <StatisticsCard
              variant="white"
              value={marketplaceStats.categoriesCount}
              label="Job Categories"
            />
            <StatisticsCard
              variant="white"
              value={marketplaceStats.jobsPublished}
              label="Jobs Published"
            />
            <StatisticsCard variant="white" value="Rs. 0" label="Platform Fee" />
          </div>

          <p className="text-[11px] sm:text-xs text-[#64748B] pt-1">
            Demo marketplace statistics dynamically calculated from fictional sample records.
          </p>
        </div>
      </div>
    </section>
  );
}
