import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Briefcase,
  Users,
  UserCheck,
  CalendarCheck,
  Bell,
  Settings,
  Eye,
  Pencil,
  XCircle,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Textarea } from '../../components/common/Textarea';
import { DemoBanner } from '../../components/common/DemoBanner';
import { Modal } from '../../components/modals/Modal';
import { ConfirmDialog } from '../../components/modals/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDisplayDate } from '../../utils/formatters';

export function EmployerDashboardPage() {
  useDocumentTitle('Employer Dashboard | BikashKaam');
  const navigate = useNavigate();
  const {
    demoRole,
    logoutDemoUser,
    jobs,
    updateJobStatus,
    updateJobFields,
    deleteJob,
    candidates,
    updateCandidateStatus,
    interviews,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [companyProfile, setCompanyProfile] = useState({
    name: 'Himalayan Ledger Services (Demo)',
    location: 'Putalisadak, Kathmandu',
    industry: 'Accounting, Banking & Finance',
    size: '25–50 employees',
    description:
      'Sample Nepali advisory and financial services firm hiring professionals and trainees across Kathmandu Valley.',
  });

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const employerJobs = jobs.slice(0, 12);
  const activeJobsCount = employerJobs.filter((j) => j.status === 'Approved').length;
  const closedJobsCount = employerJobs.filter((j) => j.status === 'Closed').length;
  const shortlistedCandidates = candidates.filter((c) => c.status === 'Shortlisted');
  const employerNotifications = notifications.filter((n) => n.role === 'employer');
  const unreadCount = employerNotifications.filter((n) => !n.read).length;

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'company', label: 'Company Profile', icon: Building2 },
    { id: 'post-job', label: 'Post a Job', icon: PlusCircle },
    { id: 'manage-jobs', label: 'Manage Jobs', icon: Briefcase, badge: employerJobs.length },
    { id: 'applications', label: 'Applications', icon: Users, badge: candidates.length },
    {
      id: 'shortlisted',
      label: 'Shortlisted Candidates',
      icon: UserCheck,
      badge: shortlistedCandidates.length,
    },
    { id: 'interviews', label: 'Interviews', icon: CalendarCheck, badge: interviews.length },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    logoutDemoUser();
    navigate('/');
  };

  const renderCandidateCard = (candidate) => (
    <div
      key={candidate.id}
      className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card flex flex-col justify-between gap-4"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#102B57] text-white font-bold text-sm flex items-center justify-center shrink-0">
              {candidate.initials}
            </div>
            <div>
              <h3 className="font-bold text-[#102B57]">{candidate.name}</h3>
              <p className="text-xs text-[#64748B]">Applied: {candidate.appliedJobTitle}</p>
            </div>
          </div>
          <StatusBadge status={candidate.status} />
        </div>

        <div className="mt-3 text-sm text-[#1E293B] space-y-1">
          <div>
            <strong>Education:</strong> {candidate.education}
          </div>
          <div>
            <strong>Experience:</strong> {candidate.experience} · {candidate.location}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {candidate.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-0.5 rounded-full bg-[#EAF1FC] text-[#073D91] text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-3 border-t border-[#F0F4FB]">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setSelectedCandidate(candidate)}
        >
          View Profile
        </Button>
        <Button
          size="sm"
          variant="royal"
          onClick={() => {
            updateCandidateStatus(candidate.id, 'Shortlisted');
            toast.success(`${candidate.name} shortlisted (demo)`);
          }}
        >
          Shortlist
        </Button>
        <Button
          size="sm"
          variant="navy"
          onClick={() => {
            updateCandidateStatus(candidate.id, 'Interview Scheduled');
            toast.success(`Interview scheduled for ${candidate.name} (demo)`);
          }}
        >
          Interview
        </Button>
        <Button
          size="sm"
          variant="crimson"
          onClick={() => {
            updateCandidateStatus(candidate.id, 'Rejected');
            toast.success(`Marked ${candidate.name} as Rejected (demo)`);
          }}
        >
          Reject
        </Button>
      </div>
    </div>
  );

  return (
    <DashboardLayout
      title="Employer Dashboard"
      roleLabel="Employer · Demo Mode"
      userName={demoRole?.name || companyProfile.name}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={(tab) => {
        if (tab === 'post-job') {
          navigate('/post-job');
          return;
        }
        setActiveTab(tab);
      }}
      onLogout={handleLogout}
      unreadCount={unreadCount}
      onOpenNotifications={() => setActiveTab('notifications')}
    >
      <div className="mb-6">
        <DemoBanner message="Employer Demo Console: Manage sample job listings, shortlist candidates, and simulate hiring decisions locally." />
      </div>

      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
            {[
              { label: 'Active Jobs', value: activeJobsCount, color: 'text-[#102B57]' },
              { label: 'Total Applications', value: candidates.length + 14, color: 'text-[#073D91]' },
              { label: 'Shortlisted', value: shortlistedCandidates.length, color: 'text-purple-700' },
              { label: 'Interviews', value: interviews.length, color: 'text-[#166047]' },
              { label: 'Closed Positions', value: closedJobsCount, color: 'text-[#64748B]' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white border border-[#DCE3ED] rounded-[14px] p-4 shadow-card"
              >
                <div className={`text-2xl font-extrabold ${s.color}`}>{s.value}</div>
                <div className="text-xs font-medium text-[#64748B] mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#102B57]">Need to hire someone new?</h2>
              <p className="text-sm text-[#64748B] mt-0.5">
                Use our 5-step job posting wizard to publish a new demo vacancy.
              </p>
            </div>
            <Link
              to="/post-job"
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#E0113F] hover:bg-[#BD0D32] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              Post a Job
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#102B57] mb-3">Recent Candidates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {candidates.slice(0, 2).map(renderCandidateCard)}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'company' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success('Company demo profile saved!');
          }}
          className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4 max-w-2xl"
        >
          <h2 className="text-lg font-bold text-[#102B57]">Company Profile (Demo)</h2>
          <Input
            label="Company Name"
            value={companyProfile.name}
            onChange={(e) =>
              setCompanyProfile((prev) => ({ ...prev, name: e.target.value }))
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              value={companyProfile.location}
              onChange={(e) =>
                setCompanyProfile((prev) => ({ ...prev, location: e.target.value }))
              }
            />
            <Input
              label="Company Size"
              value={companyProfile.size}
              onChange={(e) =>
                setCompanyProfile((prev) => ({ ...prev, size: e.target.value }))
              }
            />
          </div>
          <Textarea
            label="Company Description"
            rows={4}
            value={companyProfile.description}
            onChange={(e) =>
              setCompanyProfile((prev) => ({ ...prev, description: e.target.value }))
            }
          />
          <Button type="submit" variant="navy">
            Save Company Info
          </Button>
        </form>
      )}

      {activeTab === 'manage-jobs' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 sm:p-6 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-[#102B57]">Manage Job Listings</h2>
            <Link
              to="/post-job"
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#E0113F] text-white text-xs font-semibold inline-flex items-center gap-1.5 self-start"
            >
              <PlusCircle className="w-4 h-4" /> New Listing
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE3ED] text-xs uppercase text-[#64748B]">
                  <th className="py-3 pr-3">Job Title</th>
                  <th className="py-3 pr-3">Date Posted</th>
                  <th className="py-3 pr-3">Applicants</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3 pr-3">Deadline</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4FB]">
                {employerJobs.map((job, idx) => (
                  <tr key={job.id}>
                    <td className="py-3.5 pr-3 font-semibold text-[#102B57]">{job.title}</td>
                    <td className="py-3.5 pr-3 text-[#64748B]">
                      {formatDisplayDate(job.postedDate)}
                    </td>
                    <td className="py-3.5 pr-3 font-medium text-[#1E293B]">
                      {(idx + 2) * 3}
                    </td>
                    <td className="py-3.5 pr-3">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="py-3.5 pr-3 text-[#64748B]">
                      {formatDisplayDate(job.deadline)}
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-1.5">
                        <Link
                          to={`/jobs/${job.id}`}
                          aria-label={`View ${job.title}`}
                          className="p-2 rounded-lg hover:bg-[#EAF1FC] text-[#073D91]"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setEditingJob(job)}
                          aria-label={`Edit ${job.title}`}
                          className="p-2 rounded-lg hover:bg-[#EAF1FC] text-[#102B57]"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              title: 'Close Job Listing',
                              message: `Mark "${job.title}" as Closed in this demo session?`,
                              confirmText: 'Close Job',
                              onConfirm: () => {
                                updateJobStatus(job.id, 'Closed');
                                toast.success('Job marked as Closed');
                              },
                            })
                          }
                          aria-label={`Close ${job.title}`}
                          className="p-2 rounded-lg hover:bg-amber-50 text-amber-700"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              title: 'Delete Demo Job',
                              message: `Remove "${job.title}" from the local demo job list?`,
                              confirmText: 'Delete',
                              onConfirm: () => {
                                deleteJob(job.id);
                                toast.success('Demo job removed');
                              },
                            })
                          }
                          aria-label={`Delete ${job.title}`}
                          className="p-2 rounded-lg hover:bg-red-50 text-[#E0113F]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {candidates.map(renderCandidateCard)}
        </div>
      )}

      {activeTab === 'shortlisted' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shortlistedCandidates.length === 0 ? (
            <div className="col-span-2 bg-white border border-[#DCE3ED] rounded-[16px] p-8 text-center text-[#64748B]">
              No shortlisted candidates yet. Click &ldquo;Shortlist&rdquo; on any applicant card.
            </div>
          ) : (
            shortlistedCandidates.map(renderCandidateCard)
          )}
        </div>
      )}

      {activeTab === 'interviews' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {interviews.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-[#102B57]">{item.candidateName}</h3>
                  <p className="text-xs text-[#64748B]">{item.jobTitle}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
              <p className="text-sm text-[#1E293B]">
                {formatDisplayDate(item.date)} · {item.time} ({item.mode})
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#102B57]">Employer Notifications</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                markAllNotificationsRead('employer');
                toast.success('Notifications marked read');
              }}
            >
              Mark all read
            </Button>
          </div>
          <div className="space-y-3">
            {employerNotifications.map((n) => (
              <div key={n.id} className="p-4 rounded-[12px] border border-[#DCE3ED] bg-[#F5F7FB]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#102B57] text-sm">{n.title}</span>
                  <span className="text-xs text-[#64748B]">{n.time}</span>
                </div>
                <p className="text-sm text-[#1E293B] mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card max-w-xl">
          <h2 className="text-lg font-bold text-[#102B57] mb-2">Employer Demo Settings</h2>
          <p className="text-sm text-[#64748B]">
            All postings, candidate actions, and company updates in this dashboard remain in
            local browser memory for demonstration.
          </p>
        </div>
      )}

      {/* Candidate Profile Modal */}
      <Modal
        isOpen={Boolean(selectedCandidate)}
        onClose={() => setSelectedCandidate(null)}
        title={selectedCandidate?.name || ''}
        subtitle={selectedCandidate?.role}
      >
        {selectedCandidate && (
          <div className="space-y-4 text-sm">
            <p className="text-[#1E293B] leading-relaxed">{selectedCandidate.summary}</p>
            <div className="bg-[#F5F7FB] rounded-[12px] p-4 space-y-1.5 border border-[#DCE3ED]">
              <div>
                <strong>Education:</strong> {selectedCandidate.education}
              </div>
              <div>
                <strong>Experience:</strong> {selectedCandidate.experience}
              </div>
              <div>
                <strong>Location:</strong> {selectedCandidate.location}
              </div>
            </div>
            <div>
              <strong className="block mb-1.5 text-[#102B57]">Skills</strong>
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full bg-[#EAF1FC] text-[#073D91] text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Job Modal */}
      <Modal
        isOpen={Boolean(editingJob)}
        onClose={() => setEditingJob(null)}
        title="Edit Demo Job Listing"
      >
        {editingJob && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateJobFields(editingJob.id, {
                title: editingJob.title,
                city: editingJob.city,
                vacancies: Number(editingJob.vacancies) || 1,
              });
              toast.success('Demo job updated!');
              setEditingJob(null);
            }}
            className="space-y-4"
          >
            <Input
              label="Job Title"
              value={editingJob.title}
              onChange={(e) =>
                setEditingJob((prev) => ({ ...prev, title: e.target.value }))
              }
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="City"
                value={editingJob.city}
                onChange={(e) =>
                  setEditingJob((prev) => ({ ...prev, city: e.target.value }))
                }
              />
              <Input
                label="Vacancies"
                type="number"
                min="1"
                value={editingJob.vacancies}
                onChange={(e) =>
                  setEditingJob((prev) => ({ ...prev, vacancies: e.target.value }))
                }
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setEditingJob(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="navy">
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => confirmAction?.onConfirm()}
        title={confirmAction?.title}
        message={confirmAction?.message}
        confirmText={confirmAction?.confirmText}
      />
    </DashboardLayout>
  );
}
