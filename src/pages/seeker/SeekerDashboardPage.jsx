import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Search,
  FileText,
  Bookmark,
  CalendarCheck,
  Bell,
  Settings,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Textarea } from '../../components/common/Textarea';
import { DemoBanner } from '../../components/common/DemoBanner';
import { EmptyState } from '../../components/common/EmptyState';
import { JobCard } from '../../components/jobs/JobCard';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDisplayDate } from '../../utils/formatters';

export function SeekerDashboardPage() {
  useDocumentTitle('Job Seeker Dashboard | BikashKaam');
  const navigate = useNavigate();
  const {
    demoRole,
    logoutDemoUser,
    seekerProfile,
    setSeekerProfile,
    applications,
    savedJobIds,
    approvedJobs,
    interviews,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [newSkill, setNewSkill] = useState('');
  const [emailAlerts, setEmailAlerts] = useState(true);

  const seekerNotifications = notifications.filter((n) => n.role === 'seeker');
  const unreadCount = seekerNotifications.filter((n) => !n.read).length;

  const savedJobs = approvedJobs.filter((j) => savedJobIds.includes(j.id));
  const shortlistedCount = applications.filter((a) => a.status === 'Shortlisted').length;
  const recommendedJobs = approvedJobs.slice(0, 3);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'browse', label: 'Browse Jobs', icon: Search },
    { id: 'applications', label: 'My Applications', icon: FileText, badge: applications.length },
    { id: 'saved', label: 'Saved Jobs', icon: Bookmark, badge: savedJobs.length },
    { id: 'interviews', label: 'Interviews', icon: CalendarCheck, badge: interviews.length },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    logoutDemoUser();
    navigate('/');
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    toast.success('Demo profile updated in local session!');
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!seekerProfile.skills.includes(trimmed)) {
      setSeekerProfile((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setNewSkill('');
  };

  return (
    <DashboardLayout
      title="Job Seeker Dashboard"
      roleLabel="Job Seeker · Demo Mode"
      userName={demoRole?.name || seekerProfile.name}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={(tab) => {
        if (tab === 'browse') {
          navigate('/jobs');
          return;
        }
        setActiveTab(tab);
      }}
      onLogout={handleLogout}
      unreadCount={unreadCount}
      onOpenNotifications={() => setActiveTab('notifications')}
    >
      <div className="mb-6">
        <DemoBanner message="Job Seeker Demo Workspace: Applications, profile edits, and saved jobs are simulated in local state for demonstration." />
      </div>

      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Welcome Card */}
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#102B57]">
                Namaste, {demoRole?.name || seekerProfile.name}
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                {seekerProfile.headline} · {seekerProfile.city}, {seekerProfile.country}
              </p>
            </div>
            <div className="w-full md:w-[260px]">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#102B57]">Profile Completion</span>
                <span className="text-[#166047]">{seekerProfile.profileCompletion}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#EAF1FC] overflow-hidden">
                <div
                  className="h-full bg-[#073D91] rounded-full"
                  style={{ width: `${seekerProfile.profileCompletion}%` }}
                />
              </div>
            </div>
          </div>

          {/* 4 Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Applications', value: applications.length, color: 'text-[#102B57]' },
              { label: 'Shortlisted', value: shortlistedCount, color: 'text-purple-700' },
              { label: 'Scheduled Interviews', value: interviews.length, color: 'text-[#073D91]' },
              { label: 'Saved Jobs', value: savedJobs.length, color: 'text-[#E0113F]' },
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

          {/* Recent Activity */}
          <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#102B57]">Recent Application Activity</h3>
              <button
                type="button"
                onClick={() => setActiveTab('applications')}
                className="text-sm font-semibold text-[#073D91] hover:underline"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3ED]"
                >
                  <div>
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="font-semibold text-[#102B57] hover:text-[#073D91]"
                    >
                      {app.jobTitle}
                    </Link>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {app.company} · Applied {formatDisplayDate(app.appliedDate)}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Jobs */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#102B57]">Recommended Sample Jobs</h3>
              <Link to="/jobs" className="text-sm font-semibold text-[#073D91] hover:underline">
                Explore All
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <form
          onSubmit={handleProfileSave}
          className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-[#F0F4FB]">
            <div className="w-16 h-16 rounded-full bg-[#102B57] text-white text-xl font-bold flex items-center justify-center shrink-0">
              {seekerProfile.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102B57]">{seekerProfile.name}</h2>
              <p className="text-sm text-[#64748B]">{seekerProfile.headline}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={seekerProfile.name}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, name: e.target.value }))
              }
            />
            <Input
              label="Headline / Target Role"
              value={seekerProfile.headline}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, headline: e.target.value }))
              }
            />
            <Input
              label="Email Address"
              value={seekerProfile.email}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, email: e.target.value }))
              }
            />
            <Input
              label="Phone Number"
              value={seekerProfile.phone}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
            <Input
              label="Expected Salary"
              value={seekerProfile.expectedSalary}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, expectedSalary: e.target.value }))
              }
            />
            <Input
              label="Preferred Location"
              value={seekerProfile.preferredLocation}
              onChange={(e) =>
                setSeekerProfile((prev) => ({ ...prev, preferredLocation: e.target.value }))
              }
            />
          </div>

          <Textarea
            label="About / Bio"
            rows={3}
            value={seekerProfile.bio}
            onChange={(e) =>
              setSeekerProfile((prev) => ({ ...prev, bio: e.target.value }))
            }
          />

          {/* Skills */}
          <div>
            <label className="block text-sm font-semibold text-[#102B57] mb-2">Skills</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {seekerProfile.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF1FC] text-[#073D91] text-sm font-medium"
                >
                  {skill}
                  <button
                    type="button"
                    aria-label={`Remove ${skill}`}
                    onClick={() =>
                      setSeekerProfile((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((s) => s !== skill),
                      }))
                    }
                    className="hover:text-[#E0113F]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a skill..."
                className="flex-1 h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm"
              />
              <Button type="button" variant="outline" size="sm" onClick={handleAddSkill}>
                <Plus className="w-4 h-4" /> Add
              </Button>
            </div>
          </div>

          {/* Education & Work Experience Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3ED]">
              <h3 className="text-sm font-bold text-[#102B57] mb-2">
                Educational Qualifications
              </h3>
              {seekerProfile.education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <p className="font-semibold text-[#1E293B]">{edu.degree}</p>
                  <p className="text-xs text-[#64748B]">
                    {edu.institution} · {edu.year}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3ED]">
              <h3 className="text-sm font-bold text-[#102B57] mb-2">Work Experience</h3>
              {seekerProfile.workHistory.map((exp) => (
                <div key={exp.id} className="text-sm">
                  <p className="font-semibold text-[#1E293B]">{exp.role}</p>
                  <p className="text-xs text-[#64748B]">
                    {exp.company} · {exp.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages & Resume */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#102B57] mb-1.5">
                Languages
              </label>
              <div className="flex flex-wrap gap-2">
                {seekerProfile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full bg-[#E8F7EF] text-[#166047] text-xs font-semibold"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="block text-sm font-semibold text-[#102B57] mb-1.5">
                Resume Selection (Demo Only)
              </span>
              <label className="flex items-center justify-between gap-2 border border-dashed border-[#D9DEE7] rounded-[10px] p-3 bg-[#F5F7FB] cursor-pointer text-sm">
                <span className="truncate font-medium text-[#1E293B]">
                  {seekerProfile.resumeName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#073D91]">
                  <Upload className="w-3.5 h-3.5" /> Change
                </span>
                <input
                  type="file"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setSeekerProfile((prev) => ({ ...prev, resumeName: f.name }));
                      toast.success('Demo resume filename updated (not uploaded)');
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" variant="navy">
              Save Demo Profile
            </Button>
          </div>
        </form>
      )}

      {activeTab === 'applications' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
          <h2 className="text-lg font-bold text-[#102B57] mb-4">My Demo Applications</h2>
          {applications.length === 0 ? (
            <EmptyState
              title="No demo applications yet"
              description="Browse jobs and submit a demo application to track status updates here."
              actionLabel="Browse Jobs"
              onAction={() => navigate('/jobs')}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#DCE3ED] text-[#64748B] text-xs uppercase">
                    <th className="py-3 pr-4">Job Title</th>
                    <th className="py-3 pr-4">Company</th>
                    <th className="py-3 pr-4">Applied Date</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F4FB]">
                  {applications.map((app) => (
                    <tr key={app.id}>
                      <td className="py-3.5 pr-4 font-semibold text-[#102B57]">
                        {app.jobTitle}
                      </td>
                      <td className="py-3.5 pr-4 text-[#1E293B]">{app.company}</td>
                      <td className="py-3.5 pr-4 text-[#64748B]">
                        {formatDisplayDate(app.appliedDate)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="py-3.5">
                        <Link
                          to={`/jobs/${app.jobId}`}
                          className="text-[#073D91] font-semibold hover:underline"
                        >
                          View Job
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#102B57]">Saved Jobs ({savedJobs.length})</h2>
          {savedJobs.length === 0 ? (
            <EmptyState
              title="No saved jobs"
              description="Bookmark jobs while browsing so you can compare and apply later."
              actionLabel="Find Jobs"
              onAction={() => navigate('/jobs')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'interviews' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#102B57]">Scheduled Interviews (Demo)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {interviews.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-[#102B57]">{item.jobTitle}</h3>
                    <p className="text-sm text-[#64748B]">{item.company}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <div className="text-sm text-[#1E293B] space-y-1 pt-2 border-t border-[#F0F4FB]">
                  <div>
                    <strong>Date &amp; Time:</strong> {formatDisplayDate(item.date)} at {item.time}
                  </div>
                  <div>
                    <strong>Format:</strong> {item.mode}
                  </div>
                  <div>
                    <strong>Interviewer:</strong> {item.interviewer}
                  </div>
                  <p className="text-xs text-[#64748B] pt-1">{item.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#102B57]">Notifications</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                markAllNotificationsRead('seeker');
                toast.success('All seeker notifications marked as read');
              }}
            >
              Mark all read
            </Button>
          </div>
          <div className="space-y-3">
            {seekerNotifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-[12px] border ${
                  n.read
                    ? 'bg-white border-[#DCE3ED]'
                    : 'bg-[#EAF1FC] border-[#073D91]/30'
                }`}
              >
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
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card space-y-4 max-w-xl">
          <h2 className="text-lg font-bold text-[#102B57]">Demo Account Preferences</h2>
          <label className="flex items-center justify-between p-4 rounded-[12px] border border-[#DCE3ED] cursor-pointer">
            <div>
              <div className="font-semibold text-sm text-[#102B57]">
                Job Match Alerts (Simulated)
              </div>
              <div className="text-xs text-[#64748B]">
                Toggle simulated notification preference in this browser session.
              </div>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => {
                setEmailAlerts(e.target.checked);
                toast.success('Demo preference updated');
              }}
              className="w-5 h-5 text-[#102B57]"
            />
          </label>
        </div>
      )}
    </DashboardLayout>
  );
}
