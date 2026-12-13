import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { JobFilter } from '../../components/jobs/JobFilter';
import { JobCard } from '../../components/jobs/JobCard';
import { Pagination } from '../../components/common/Pagination';
import { EmptyState } from '../../components/common/EmptyState';
import { DemoBanner } from '../../components/common/DemoBanner';
import { useApp } from '../../context/AppContext';
import { marketplaceService } from '../../services/marketplaceService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const JOBS_PER_PAGE = 9;

export function FindJobsPage() {
  useDocumentTitle(
    'Find Jobs | BikashKaam',
    'Browse sample employment, daily-wage, freelance, and remote jobs in Nepal and worldwide.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs, filterPrefs, setFilterPrefs } = useApp();

  const [filters, setFilters] = useState({
    keyword: searchParams.get('q') || '',
    country: searchParams.get('country') || 'All',
    city: searchParams.get('city') || '',
    category: searchParams.get('category') || 'All Categories',
    employmentType: searchParams.get('type') || 'All',
    salaryMin: '',
    salaryMax: '',
    experience: 'All',
    education: 'All',
    remoteOnly: searchParams.get('remote') === 'true',
    datePosted: 'all',
    sortBy: filterPrefs.sortBy || 'newest',
  });

  const [viewMode, setViewMode] = useState(filterPrefs.viewMode || 'grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params if navigated from header/home links
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      keyword: searchParams.get('q') ?? prev.keyword,
      country: searchParams.get('country') ?? prev.country,
      city: searchParams.get('city') ?? prev.city,
      category: searchParams.get('category') ?? prev.category,
    }));
  }, [searchParams]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      keyword: '',
      country: 'All',
      city: '',
      category: 'All Categories',
      employmentType: 'All',
      salaryMin: '',
      salaryMax: '',
      experience: 'All',
      education: 'All',
      remoteOnly: false,
      datePosted: 'all',
      sortBy: 'newest',
    });
    setSearchParams({});
    setCurrentPage(1);
  };

  const filteredJobs = useMemo(
    () => marketplaceService.filterJobs(jobs, filters),
    [jobs, filters]
  );

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / JOBS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safePage - 1) * JOBS_PER_PAGE,
    safePage * JOBS_PER_PAGE
  );

  const toggleViewMode = (mode) => {
    setViewMode(mode);
    setFilterPrefs((prev) => ({ ...prev, viewMode: mode }));
  };

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-9">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Find Jobs</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Explore full-time, part-time, daily-wage, household, and remote opportunities across
            Nepal and global Nepali hubs.
          </p>
        </div>
      </div>

      <div className="bk-container py-8">
        <div className="mb-6">
          <DemoBanner message="Demo Job Directory: All 40+ job listings below are fictional sample records created to showcase filtering, sorting, saving, and demo applications." />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Left Sidebar (25% -> 3/12 columns) */}
          <aside className="hidden lg:block lg:col-span-3" aria-label="Job filters">
            <JobFilter
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
            />
          </aside>

          {/* Right Job Listings Area (75% -> 9/12 columns) */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="bg-white border border-[#DCE3ED] rounded-[14px] p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-card">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <p className="text-sm font-semibold text-[#102B57]">
                  Showing <span className="text-[#E0113F]">{filteredJobs.length}</span>{' '}
                  {filteredJobs.length === 1 ? 'matching job' : 'matching jobs'}
                </p>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden min-h-[40px] px-3.5 rounded-[10px] border border-[#DCE3ED] bg-[#F5F7FB] text-[#102B57] text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5">
                <div className="flex items-center gap-2">
                  <label htmlFor="sort-jobs" className="text-xs font-semibold text-[#64748B]">
                    Sort:
                  </label>
                  <select
                    id="sort-jobs"
                    value={filters.sortBy}
                    onChange={(e) => {
                      const val = e.target.value;
                      handleFilterChange('sortBy', val);
                      setFilterPrefs((prev) => ({ ...prev, sortBy: val }));
                    }}
                    className="h-[40px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white text-[#102B57] font-medium focus:border-[#073D91] focus:outline-none"
                  >
                    <option value="newest">Newest First</option>
                    <option value="highest-salary">Highest Salary</option>
                    <option value="relevance">Relevance</option>
                  </select>
                </div>

                <div
                  className="inline-flex items-center border border-[#DCE3ED] rounded-[10px] p-0.5 bg-[#F5F7FB]"
                  role="group"
                  aria-label="Toggle view layout"
                >
                  <button
                    type="button"
                    onClick={() => toggleViewMode('grid')}
                    aria-label="Grid view"
                    className={`min-w-[38px] min-h-[36px] rounded-[8px] flex items-center justify-center transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#102B57] text-white'
                        : 'text-[#64748B] hover:text-[#102B57]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleViewMode('list')}
                    aria-label="List view"
                    className={`min-w-[38px] min-h-[36px] rounded-[8px] flex items-center justify-center transition-colors ${
                      viewMode === 'list'
                        ? 'bg-[#102B57] text-white'
                        : 'text-[#64748B] hover:text-[#102B57]'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Job Grid / List */}
            {paginatedJobs.length === 0 ? (
              <EmptyState
                title="No jobs matched your filters"
                description="Try removing your city or salary filters, or click below to view all available sample opportunities."
                actionLabel="Clear All Filters"
                onAction={handleResetFilters}
              />
            ) : (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
                      : 'space-y-4'
                  }
                >
                  {paginatedJobs.map((job) => (
                    <JobCard key={job.id} job={job} viewMode={viewMode} />
                  ))}
                </div>

                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-In Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter jobs"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#0B234A]/50"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.24 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-[330px] bg-[#F5F7FB] overflow-y-auto p-4 z-10"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-[#102B57]">Job Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white border border-[#DCE3ED] flex items-center justify-center text-[#102B57]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <JobFilter
                filters={filters}
                onChange={handleFilterChange}
                onReset={() => {
                  handleResetFilters();
                  setMobileFiltersOpen(false);
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
