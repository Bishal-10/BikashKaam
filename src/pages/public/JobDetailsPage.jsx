import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../layouts/MainLayout';
import { JobDetails } from '../../components/jobs/JobDetails';
import { EmptyState } from '../../components/common/EmptyState';
import { DemoBanner } from '../../components/common/DemoBanner';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useApp();

  const job = jobs.find((j) => j.id === id);

  useDocumentTitle(
    job ? `${job.title} at ${job.company} | BikashKaam` : 'Job Not Found | BikashKaam',
    job ? job.description : 'BikashKaam demo job listing details.'
  );

  const similarJobs = job
    ? jobs
        .filter(
          (j) =>
            j.id !== job.id &&
            j.status === 'Approved' &&
            (j.category === job.category || j.country === job.country)
        )
        .slice(0, 3)
    : [];

  return (
    <MainLayout>
      <div className="bk-container py-8">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B57] hover:text-[#073D91]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Find Jobs
          </Link>
        </div>

        <div className="mb-6">
          <DemoBanner message="Sample Job Listing: Company profile, salary, and application submission are simulated for frontend demonstration." />
        </div>

        {!job ? (
          <EmptyState
            title="Job listing not found"
            description="This sample job listing may have been removed or the URL is incorrect."
            actionLabel="Browse All Jobs"
            onAction={() => navigate('/jobs')}
          />
        ) : (
          <JobDetails job={job} similarJobs={similarJobs} />
        )}
      </div>
    </MainLayout>
  );
}
