import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { JobCard } from '../jobs/JobCard';
import { EmptyState } from '../common/EmptyState';

export function LatestJobsSection() {
  const { countryFilteredApprovedJobs, approvedJobs, selectedCountry, setSelectedCountryCode } =
    useApp();

  const sourceJobs =
    countryFilteredApprovedJobs.length > 0 ? countryFilteredApprovedJobs : approvedJobs;
  const latestSix = [...sourceJobs]
    .sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
    .slice(0, 6);

  return (
    <section className="py-14 sm:py-16 bg-white border-y border-[#DCE3ED]">
      <div className="bk-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="text-[24px] sm:text-[28px] font-bold text-[#102B57]">
              Latest Published Jobs
            </h2>
            <p className="text-[15px] font-nepali font-medium text-[#64748B] mt-1">
              भर्खरै प्रकाशित कामहरू · Showing sample listings in{' '}
              <span className="font-semibold text-[#102B57]">
                {selectedCountry.flag} {selectedCountry.name}
              </span>
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F5F7FB] border border-[#DCE3ED] text-xs font-medium text-[#64748B] self-start sm:self-auto">
            Fictional Sample Listings
          </span>
        </div>

        {latestSix.length === 0 ? (
          <EmptyState
            title="No sample jobs available"
            description="Reset the country filter to Nepal to view all published sample job listings."
            actionLabel="Switch to Nepal"
            onAction={() => setSelectedCountryCode('NP')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestSix.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        <div className="mt-9 text-center">
          <Link
            to={`/jobs?country=${encodeURIComponent(selectedCountry.name)}`}
            className="min-h-[48px] px-7 py-3 rounded-full bg-[#073D91] hover:bg-[#063278] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>See All Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
