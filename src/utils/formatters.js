export function formatSalaryRange(job) {
  if (!job) return '';
  if (job.negotiable && (!job.salaryMin || !job.salaryMax)) {
    return 'Negotiable';
  }
  const currencyPrefix =
    job.currency === 'NPR'
      ? 'NPR '
      : job.currency === 'CAD'
        ? 'CAD $'
        : job.currency === 'USD'
          ? 'USD $'
          : job.currency === 'GBP'
            ? 'GBP £'
            : job.currency === 'AUD'
              ? 'AUD $'
              : `${job.currency} `;

  const min = Number(job.salaryMin || 0).toLocaleString('en-US');
  const max = Number(job.salaryMax || 0).toLocaleString('en-US');
  const period = job.salaryPeriod ? `/${job.salaryPeriod}` : '';

  if (min === max) {
    return `${currencyPrefix}${min}${period}`;
  }
  return `${currencyPrefix}${min}–${max}${period}`;
}

export function formatRelativeDate(dateString) {
  if (!dateString) return 'Recently';
  const posted = new Date(dateString);
  const now = new Date('2026-12-13T12:00:00Z');
  const diffDays = Math.max(0, Math.round((now - posted) / (1000 * 60 * 60 * 24)));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  const weeks = Math.floor(diffDays / 7);
  return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
}

export function formatDisplayDate(dateString) {
  if (!dateString) return 'Open';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isPostedWithinDays(postedDate, days) {
  if (!days || days === 'all') return true;
  const posted = new Date(postedDate);
  const now = new Date('2026-12-13T12:00:00Z');
  const diffDays = (now - posted) / (1000 * 60 * 60 * 24);
  return diffDays <= Number(days);
}
