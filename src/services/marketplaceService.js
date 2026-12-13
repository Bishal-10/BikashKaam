/**
 * Frontend Service Abstraction Layer
 * ----------------------------------
 * All data operations currently resolve against local React state and mock data.
 * To connect a real REST or GraphQL backend later, replace these methods with
 * fetch/axios calls without changing page or component interfaces.
 */

export const marketplaceService = {
  filterJobs(jobs, filters) {
    const {
      keyword = '',
      country = 'All',
      city = '',
      category = 'All Categories',
      employmentType = 'All',
      salaryMin = '',
      salaryMax = '',
      experience = 'All',
      education = 'All',
      remoteOnly = false,
      datePosted = 'all',
      sortBy = 'newest',
    } = filters;

    const q = keyword.trim().toLowerCase();
    const cityQuery = city.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      if (job.status !== 'Approved') return false;

      if (q) {
        const haystack = [
          job.title,
          job.company,
          job.category,
          job.city,
          job.country,
          job.description,
          ...(job.skills || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (country && country !== 'All' && job.country !== country) {
        return false;
      }

      if (cityQuery && !job.city.toLowerCase().includes(cityQuery)) {
        return false;
      }

      if (category && category !== 'All Categories' && job.category !== category) {
        return false;
      }

      if (employmentType && employmentType !== 'All' && job.employmentType !== employmentType) {
        return false;
      }

      if (experience && experience !== 'All' && job.experience !== experience) {
        return false;
      }

      if (education && education !== 'All' && job.education !== education) {
        return false;
      }

      if (remoteOnly && job.workMode !== 'Remote') {
        return false;
      }

      if (salaryMin !== '' && Number(job.salaryMax) < Number(salaryMin)) {
        return false;
      }

      if (salaryMax !== '' && Number(job.salaryMin) > Number(salaryMax)) {
        return false;
      }

      if (datePosted && datePosted !== 'all') {
        const posted = new Date(job.postedDate);
        const ref = new Date('2026-12-13T12:00:00Z');
        const diffDays = (ref - posted) / (1000 * 60 * 60 * 24);
        if (diffDays > Number(datePosted)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'highest-salary') {
        return (b.salaryMax || 0) - (a.salaryMax || 0);
      }
      if (sortBy === 'relevance' && q) {
        const aTitle = a.title.toLowerCase().includes(q) ? 1 : 0;
        const bTitle = b.title.toLowerCase().includes(q) ? 1 : 0;
        if (bTitle !== aTitle) return bTitle - aTitle;
      }
      return new Date(b.postedDate) - new Date(a.postedDate);
    });
  },
};
