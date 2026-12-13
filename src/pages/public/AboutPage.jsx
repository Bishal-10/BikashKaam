import { Link } from 'react-router-dom';
import { Target, Eye, CheckCircle2, Users, Briefcase } from 'lucide-react';
import { MainLayout } from '../../layouts/MainLayout';
import { HowItWorksSection } from '../../components/home/HowItWorksSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About Us | BikashKaam', 'Learn about BikashKaam, Nepal’s inclusive job marketplace.');

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-12">
        <div className="bk-container">
          <h1 className="text-3xl sm:text-4xl font-bold">About BikashKaam</h1>
          <p className="text-base sm:text-lg text-slate-200 mt-2 max-w-2xl">
            Connecting Nepali job seekers, skilled workers, businesses, and families across Nepal
            and the global Nepali diaspora through one transparent marketplace.
          </p>
        </div>
      </div>

      <div className="bk-container py-12 space-y-12">
        {/* Introduction, Mission, Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
            <div className="w-11 h-11 rounded-[12px] bg-[#EAF1FC] text-[#102B57] flex items-center justify-center mb-4">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#102B57]">Who We Are</h2>
            <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
              BikashKaam (विकासकाम) is a bilingual job and hiring platform concept designed for
              everyone—from software engineers and nurses to drivers, tutors, and household
              helpers.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
            <div className="w-11 h-11 rounded-[12px] bg-red-50 text-[#E0113F] flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#102B57]">Our Mission</h2>
            <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
              Make discovering dignified work and hiring trustworthy talent accessible, fast,
              and commission-free for everyday citizens and growing enterprises alike.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
            <div className="w-11 h-11 rounded-[12px] bg-[#E8F7EF] text-[#166047] flex items-center justify-center mb-4">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#102B57]">Our Vision</h2>
            <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
              Empower Nepali communities at home and abroad with modern digital hiring tools
              that value transparency, respect, and mutual growth.
            </p>
          </div>
        </div>

        <HowItWorksSection />

        {/* Benefits for Seekers & Employers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-3">
            <h2 className="text-xl font-bold text-[#102B57] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#073D91]" />
              Benefits for Job Seekers
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1E293B]">
              {[
                'Zero placement fees or hidden commission deductions.',
                'Support for full-time, part-time, daily-wage, freelance, and remote work.',
                'Clear salary ranges displayed in local currencies.',
                'Simple application tracking in your Job Seeker Dashboard.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#166047] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                to="/jobs"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#102B57] text-white text-sm font-semibold"
              >
                Explore Jobs
              </Link>
            </div>
          </div>

          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-3">
            <h2 className="text-xl font-bold text-[#102B57] flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#E0113F]" />
              Benefits for Employers &amp; Households
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1E293B]">
              {[
                'Publish vacancies in minutes with our guided 5-step posting flow.',
                'Reach both corporate professionals and local household helpers.',
                'Shortlist applicants and organize interviews cleanly in one place.',
                'Bilingual English and Nepali context for wider local reach.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#166047] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                to="/post-job"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#E0113F] text-white text-sm font-semibold"
              >
                Post a Job Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
