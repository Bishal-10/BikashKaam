import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
  Building2,
  Flag,
  Megaphone,
  Calendar,
  Settings,
  Search,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { DemoBanner } from '../../components/common/DemoBanner';
import { ConfirmDialog } from '../../components/modals/ConfirmDialog';
import { COMPANIES } from '../../data/companies';
import { DEMO_CANDIDATES } from '../../data/jobSeekers';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDisplayDate } from '../../utils/formatters';

export function AdminDashboardPage() {
  useDocumentTitle('Management Demo Dashboard | BikashKaam');
  const navigate = useNavigate();
  const {
    demoRole,
    logoutDemoUser,
    jobs,
    updateJobStatus,
    reportedListings,
    setReportedListings,
    events,
    siteSettings,
    setSiteSettings,
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmState, setConfirmState] = useState(null);

  const pendingJobs = jobs.filter((j) => j.status === 'Pending Review');
  const approvedJobs = jobs.filter((j) => j.status === 'Approved');
  const rejectedJobs = jobs.filter((j) => j.status === 'Rejected');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'pending', label: 'Pending Approvals', icon: Clock, badge: pendingJobs.length },
    { id: 'approved', label: 'Approved Jobs', icon: CheckCircle2, badge: approvedJobs.length },
    { id: 'rejected', label: 'Rejected Jobs', icon: XCircle, badge: rejectedJobs.length },
    { id: 'seekers', label: 'Job Seekers', icon: Users },
    { id: 'employers', label: 'Employers', icon: Building2 },
    { id: 'reports', label: 'Reported Listings', icon: Flag, badge: reportedListings.length },
    { id: 'ads', label: 'Advertisements', icon: Megaphone },
    { id: 'events', label: 'Events Management', icon: Calendar },
    { id: 'settings', label: 'Website Settings', icon: Settings },
  ];

  const handleLogout = () => {
    logoutDemoUser();
    navigate('/');
  };

  const filterList = (list) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.city.toLowerCase().includes(q)
    );
  };

  const renderJobsTable = (list, mode) => {
    const filtered = filterList(list);
    return (
      <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 sm:p-6 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#102B57]">
            {mode === 'pending'
              ? 'Pending Job Approvals'
              : mode === 'approved'
                ? 'Approved Public Jobs'
                : 'Rejected Jobs'}
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, company..."
              className="w-full h-[40px] pl-9 pr-3 rounded-[10px] border border-[#D9DEE7] text-sm"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-[#64748B] py-6 text-center">
            No listings in this status bucket.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE3ED] text-xs uppercase text-[#64748B]">
                  <th className="py-3 pr-3">Job Title</th>
                  <th className="py-3 pr-3">Company</th>
                  <th className="py-3 pr-3">Location</th>
                  <th className="py-3 pr-3">Submitted</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3">Demo Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4FB]">
                {filtered.map((job) => (
                  <tr key={job.id}>
                    <td className="py-3.5 pr-3 font-semibold text-[#102B57]">{job.title}</td>
                    <td className="py-3.5 pr-3 text-[#1E293B]">{job.company}</td>
                    <td className="py-3.5 pr-3 text-[#64748B]">
                      {job.city}, {job.country}
                    </td>
                    <td className="py-3.5 pr-3 text-[#64748B]">
                      {formatDisplayDate(job.postedDate)}
                    </td>
                    <td className="py-3.5 pr-3">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        {job.status !== 'Approved' && (
                          <Button
                            size="sm"
                            variant="royal"
                            onClick={() => {
                              updateJobStatus(job.id, 'Approved');
                              toast.success(
                                `"${job.title}" approved and added to public Find Jobs!`
                              );
                            }}
                          >
                            Approve
                          </Button>
                        )}
                        {job.status !== 'Rejected' && (
                          <Button
                            size="sm"
                            variant="crimson"
                            onClick={() =>
                              setConfirmState({
                                title: 'Reject Demo Submission',
                                message: `Mark "${job.title}" as Rejected in this demo?`,
                                confirmText: 'Reject',
                                onConfirm: () => {
                                  updateJobStatus(job.id, 'Rejected');
                                  toast.success(`"${job.title}" marked Rejected`);
                                },
                              })
                            }
                          >
                            Reject
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  return (
    <DashboardLayout
      title="Management Demo Dashboard"
      roleLabel="Demo Administration · No Real Auth"
      userName={demoRole?.name || 'BikashKaam Demo Moderator'}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onLogout={handleLogout}
    >
      <div className="mb-6">
        <DemoBanner message="Demonstration Only: This management console simulates moderation workflows in local state without real administrative permissions or backend authorization." />
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Pending Approvals', value: pendingJobs.length, color: 'text-amber-700' },
              { label: 'Approved Live Jobs', value: approvedJobs.length, color: 'text-[#166047]' },
              { label: 'Demo Employers', value: COMPANIES.length, color: 'text-[#073D91]' },
              { label: 'Reported Listings', value: reportedListings.length, color: 'text-[#E0113F]' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#DCE3ED] rounded-[14px] p-5 shadow-card"
              >
                <div className={`text-2xl sm:text-3xl font-extrabold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#64748B] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {renderJobsTable(pendingJobs, 'pending')}
        </div>
      )}

      {activeTab === 'pending' && renderJobsTable(pendingJobs, 'pending')}
      {activeTab === 'approved' && renderJobsTable(approvedJobs, 'approved')}
      {activeTab === 'rejected' && renderJobsTable(rejectedJobs, 'rejected')}

      {activeTab === 'seekers' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
          <h2 className="text-lg font-bold text-[#102B57] mb-4">Sample Job Seekers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEMO_CANDIDATES.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-[12px] border border-[#DCE3ED] flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-[#102B57]">{c.name}</div>
                  <div className="text-xs text-[#64748B]">
                    {c.role} · {c.location}
                  </div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'employers' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
          <h2 className="text-lg font-bold text-[#102B57] mb-4">Sample Employers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMPANIES.map((comp) => (
              <div
                key={comp.id}
                className="p-4 rounded-[12px] border border-[#DCE3ED] space-y-1"
              >
                <div className="font-bold text-[#102B57]">{comp.name}</div>
                <div className="text-xs text-[#073D91] font-semibold">{comp.industry}</div>
                <div className="text-xs text-[#64748B]">
                  {comp.location} · {comp.size}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4">
          <h2 className="text-lg font-bold text-[#102B57]">Reported Listings (Demo)</h2>
          {reportedListings.map((rep) => (
            <div
              key={rep.id}
              className="p-4 rounded-[12px] border border-[#DCE3ED] bg-[#F5F7FB] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#102B57]">{rep.jobTitle}</span>
                  <StatusBadge status={rep.status} />
                </div>
                <p className="text-sm text-[#1E293B] mt-1">{rep.reason}</p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Reported by {rep.reportedBy} · {rep.date}
                </p>
              </div>
              {rep.status === 'Open' && (
                <Button
                  size="sm"
                  variant="navy"
                  onClick={() => {
                    setReportedListings((prev) =>
                      prev.map((r) => (r.id === rep.id ? { ...r, status: 'Resolved' } : r))
                    );
                    toast.success('Demo report marked as Resolved');
                  }}
                >
                  Mark Resolved
                </Button>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'ads' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4">
          <h2 className="text-lg font-bold text-[#102B57]">
            Advertisement Placements (Demo Preview)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-[12px] border border-[#DCE3ED] bg-[#EAF1FC]">
              <div className="font-bold text-[#102B57]">Homepage Featured Banner</div>
              <p className="text-xs text-[#64748B] mt-1">
                Sample slot for Nepali training institutes and hiring drives.
              </p>
            </div>
            <div className="p-4 rounded-[12px] border border-[#DCE3ED] bg-[#F5F7FB]">
              <div className="font-bold text-[#102B57]">Job Sidebar Sponsored Spot</div>
              <p className="text-xs text-[#64748B] mt-1">
                Sample placement alongside Find Jobs results.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-3">
          <h2 className="text-lg font-bold text-[#102B57]">Events Management (Demo)</h2>
          {events.map((evt) => (
            <div
              key={evt.id}
              className="p-4 rounded-[12px] border border-[#DCE3ED] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="font-bold text-[#102B57]">{evt.title}</div>
                <div className="text-xs text-[#64748B]">
                  {evt.date} · {evt.location}
                </div>
              </div>
              <StatusBadge status="Active" />
            </div>
          ))}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4 max-w-xl">
          <h2 className="text-lg font-bold text-[#102B57]">Website Settings (Demo)</h2>
          <label className="flex items-center justify-between p-4 rounded-[12px] border border-[#DCE3ED] cursor-pointer">
            <span className="text-sm font-semibold text-[#102B57]">
              Require Admin Review for New Jobs
            </span>
            <input
              type="checkbox"
              checked={siteSettings.requireAdminReview}
              onChange={(e) => {
                setSiteSettings((prev) => ({
                  ...prev,
                  requireAdminReview: e.target.checked,
                }));
                toast.success('Demo setting updated');
              }}
              className="w-5 h-5"
            />
          </label>
          <label className="flex items-center justify-between p-4 rounded-[12px] border border-[#DCE3ED] cursor-pointer">
            <span className="text-sm font-semibold text-[#102B57]">
              Enable International Country Options
            </span>
            <input
              type="checkbox"
              checked={siteSettings.allowInternationalCountries}
              onChange={(e) => {
                setSiteSettings((prev) => ({
                  ...prev,
                  allowInternationalCountries: e.target.checked,
                }));
                toast.success('Demo setting updated');
              }}
              className="w-5 h-5"
            />
          </label>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        onClose={() => setConfirmState(null)}
        onConfirm={() => confirmState?.onConfirm()}
        title={confirmState?.title}
        message={confirmState?.message}
        confirmText={confirmState?.confirmText}
      />
    </DashboardLayout>
  );
}
