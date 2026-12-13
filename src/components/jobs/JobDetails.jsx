import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Briefcase,
  Calendar,
  Users,
  GraduationCap,
  Award,
  Bookmark,
  Share2,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';
import { formatDisplayDate, formatRelativeDate, formatSalaryRange } from '../../utils/formatters';
import { Button } from '../common/Button';
import { ApplicationModal } from '../modals/ApplicationModal';
import { JobCard } from './JobCard';

export function JobDetails({ job, similarJobs }) {
  const { savedJobIds, toggleSaveJob } = useApp();
  const [applyOpen, setApplyOpen] = useState(false);

  const isSaved = savedJobIds.includes(job.id);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Job link copied to clipboard!');
    } catch {
      toast.success('Ready to share this demo listing!');
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Description Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header Card */}
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-[14px] flex items-center justify-center font-bold text-lg text-white shrink-0"
                  style={{ backgroundColor: job.companyColor || '#102B57' }}
                >
                  {job.companyLogo || job.company?.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF1FC] text-[#073D91] mb-1.5">
                    {job.category}
                  </span>
                  <h1 className="text-2xl sm:text-[28px] font-bold text-[#102B57] leading-tight">
                    {job.title}
                  </h1>
                  <p className="text-base font-semibold text-[#1E293B] mt-1">
                    {job.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleSaveJob(job.id)}
                  aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
                  className={`min-h-[44px] px-4 rounded-full border text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    isSaved
                      ? 'bg-[#EAF1FC] border-[#073D91] text-[#073D91]'
                      : 'bg-white border-[#DCE3ED] text-[#102B57] hover:border-[#102B57]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save Job'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share job link"
                  className="min-h-[44px] min-w-[44px] px-3.5 rounded-full border border-[#DCE3ED] bg-white hover:border-[#102B57] text-[#102B57] inline-flex items-center justify-center gap-1.5 text-sm font-semibold transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-[#F0F4FB] text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E0113F]" />
                {job.city}, {job.country} ({job.workMode})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#073D91]" />
                {job.employmentType}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#073D91]" />
                Posted {formatRelativeDate(job.postedDate)}
              </span>
            </div>
          </div>

          {/* Job Description & Details */}
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-6">
            <section>
              <h2 className="text-lg font-bold text-[#102B57] mb-2.5">Job Description</h2>
              <p className="text-[15px] text-[#1E293B] leading-relaxed">{job.description}</p>
            </section>

            {job.responsibilities?.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-[#102B57] mb-2.5">
                  Key Responsibilities
                </h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[15px] text-[#1E293B]">
                      <CheckCircle2 className="w-4 h-4 text-[#166047] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {job.skills?.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-[#102B57] mb-2.5">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-[#EAF1FC] text-[#073D91] text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {job.benefits?.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-[#102B57] mb-2.5">
                  Benefits &amp; Perks
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="px-3.5 py-1.5 rounded-full bg-[#E8F7EF] border border-[#B5DFCA] text-[#166047] text-sm font-medium"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="pt-4 border-t border-[#F0F4FB]">
              <h2 className="text-lg font-bold text-[#102B57] mb-2 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#073D91]" />
                About {job.company}
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {job.company} is a fictional demonstration employer profile on BikashKaam
                operating in {job.city}, {job.country}. All listed terms and vacancies are for
                interactive UI demonstration.
              </p>
            </section>
          </div>
        </div>

        {/* Right Sticky Summary Column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-[132px] space-y-5">
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Offered Compensation
              </span>
              <div className="text-2xl font-extrabold text-[#166047] mt-1">
                {formatSalaryRange(job)}
              </div>
            </div>

            <Button
              variant="crimson"
              size="lg"
              className="w-full"
              onClick={() => setApplyOpen(true)}
            >
              Apply Now
            </Button>

            <dl className="space-y-3.5 pt-4 border-t border-[#F0F4FB] text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#073D91]" />
                  Application Deadline
                </dt>
                <dd className="font-semibold text-[#102B57]">
                  {formatDisplayDate(job.deadline)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#073D91]" />
                  Vacancies
                </dt>
                <dd className="font-semibold text-[#102B57]">
                  {job.vacancies} {job.vacancies === 1 ? 'opening' : 'openings'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] inline-flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#073D91]" />
                  Experience
                </dt>
                <dd className="font-semibold text-[#102B57]">{job.experience}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] inline-flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#073D91]" />
                  Education
                </dt>
                <dd className="font-semibold text-[#102B57]">{job.education}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] inline-flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#073D91]" />
                  Work Mode
                </dt>
                <dd className="font-semibold text-[#102B57]">{job.workMode}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#EAF1FC] border border-[#DCE3ED] rounded-[14px] p-4 text-xs text-[#102B57] leading-relaxed">
            <strong>Safety Tip:</strong> BikashKaam never charges job seekers a commission or
            registration fee. Review our{' '}
            <Link to="/anti-scam" className="font-bold text-[#073D91] underline">
              Anti-Scam Guidelines
            </Link>
            .
          </div>
        </aside>
      </div>

      {/* Similar Jobs */}
      {similarJobs.length > 0 && (
        <section className="pt-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#102B57] mb-5">
            Similar Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {similarJobs.map((item) => (
              <JobCard key={item.id} job={item} />
            ))}
          </div>
        </section>
      )}

      <ApplicationModal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        job={job}
      />
    </div>
  );
}
