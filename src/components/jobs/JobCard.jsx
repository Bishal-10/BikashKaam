import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Briefcase, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { formatDisplayDate, formatRelativeDate, formatSalaryRange } from '../../utils/formatters';

export function JobCard({ job, viewMode = 'grid' }) {
  const { savedJobIds, toggleSaveJob } = useApp();
  const isSaved = savedJobIds.includes(job.id);

  if (viewMode === 'list') {
    return (
      <article className="bg-white border border-[#DCE3ED] hover:border-[#073D91]/40 rounded-[16px] p-5 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0">
          <div
            className="w-12 h-12 rounded-[12px] flex items-center justify-center font-bold text-base text-white shrink-0"
            style={{ backgroundColor: job.companyColor || '#102B57' }}
            aria-hidden="true"
          >
            {job.companyLogo || job.company?.slice(0, 2).toUpperCase()}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/jobs/${job.id}`}
                className="text-lg font-semibold text-[#102B57] hover:text-[#073D91] transition-colors"
              >
                {job.title}
              </Link>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF1FC] text-[#073D91]">
                {job.employmentType}
              </span>
              {job.workMode === 'Remote' && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E8F7EF] text-[#166047]">
                  Remote
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-[#1E293B] mt-0.5">{job.company}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs sm:text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#073D91]" />
                {job.city}, {job.country}
              </span>
              <span className="font-semibold text-[#166047]">{formatSalaryRange(job)}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {formatRelativeDate(job.postedDate)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Deadline: {formatDisplayDate(job.deadline)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => toggleSaveJob(job.id)}
            aria-label={isSaved ? 'Remove job from saved' : 'Save job'}
            className={`min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center transition-colors ${
              isSaved
                ? 'bg-[#EAF1FC] border-[#073D91] text-[#073D91]'
                : 'bg-white border-[#DCE3ED] text-[#64748B] hover:text-[#102B57]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </motion.button>
          <Link
            to={`/jobs/${job.id}`}
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#102B57] hover:bg-[#073D91] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
          >
            View Details
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-[#DCE3ED] hover:border-[#073D91]/40 rounded-[16px] p-5 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-[12px] flex items-center justify-center font-bold text-sm text-white shrink-0"
              style={{ backgroundColor: job.companyColor || '#102B57' }}
              aria-hidden="true"
            >
              {job.companyLogo || job.company?.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <Link
                to={`/jobs/${job.id}`}
                className="block text-[17px] font-semibold text-[#102B57] hover:text-[#073D91] transition-colors leading-snug line-clamp-2"
              >
                {job.title}
              </Link>
              <p className="text-sm text-[#64748B] font-medium mt-0.5 truncate">
                {job.company}
              </p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.88 }}
            type="button"
            onClick={() => toggleSaveJob(job.id)}
            aria-label={isSaved ? 'Remove job from saved' : 'Save job'}
            className={`min-w-[40px] min-h-[40px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              isSaved
                ? 'bg-[#EAF1FC] border-[#073D91] text-[#073D91]'
                : 'bg-white border-[#DCE3ED] text-[#64748B] hover:text-[#102B57]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#F5F7FB] text-[#1E293B] border border-[#DCE3ED]">
            <MapPin className="w-3.5 h-3.5 text-[#E0113F]" />
            {job.city}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EAF1FC] text-[#073D91]">
            <Briefcase className="w-3.5 h-3.5" />
            {job.employmentType}
          </span>
          {job.workMode === 'Remote' && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8F7EF] text-[#166047] border border-[#B5DFCA]">
              Remote
            </span>
          )}
        </div>

        <div className="mt-3.5 text-[15px] font-bold text-[#166047]">
          {formatSalaryRange(job)}
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#F0F4FB] flex items-center justify-between gap-2">
        <div className="text-xs text-[#64748B] space-y-0.5">
          <div>Posted: {formatRelativeDate(job.postedDate)}</div>
          <div>Deadline: {formatDisplayDate(job.deadline)}</div>
        </div>
        <Link
          to={`/jobs/${job.id}`}
          className="min-h-[40px] px-4 py-2 rounded-full bg-[#102B57] hover:bg-[#073D91] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
