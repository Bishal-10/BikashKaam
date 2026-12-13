import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { INITIAL_JOBS } from '../data/jobs';
import { INITIAL_APPLICATIONS } from '../data/applications';
import { INITIAL_INTERVIEWS } from '../data/interviews';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { DEMO_CANDIDATES, DEMO_JOB_SEEKER } from '../data/jobSeekers';
import { EVENTS } from '../data/events';
import { COUNTRIES, getCountryByCode } from '../data/countries';
import { safeStorage } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [selectedCountryCode, setSelectedCountryCode] = useState(() =>
    safeStorage.get('country', 'NP')
  );
  const [language, setLanguage] = useState(() => safeStorage.get('language', 'en'));
  const [demoRole, setDemoRole] = useState(() => safeStorage.get('demoRole', null));

  const [jobs, setJobs] = useState(() => {
    const customJobs = safeStorage.get('customJobs', []);
    return [...customJobs, ...INITIAL_JOBS];
  });

  const [savedJobIds, setSavedJobIds] = useState(() =>
    safeStorage.get('savedJobIds', ['job-101', 'job-102'])
  );

  const [applications, setApplications] = useState(() =>
    safeStorage.get('applications', INITIAL_APPLICATIONS)
  );

  const [interviews, setInterviews] = useState(INITIAL_INTERVIEWS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [candidates, setCandidates] = useState(DEMO_CANDIDATES);
  const [seekerProfile, setSeekerProfile] = useState(DEMO_JOB_SEEKER);
  const [registeredEventIds, setRegisteredEventIds] = useState(() =>
    safeStorage.get('registeredEvents', [])
  );
  const [events, setEvents] = useState(EVENTS);

  const [filterPrefs, setFilterPrefs] = useState(() =>
    safeStorage.get('filterPrefs', {
      viewMode: 'grid',
      sortBy: 'newest',
    })
  );

  const [reportedListings, setReportedListings] = useState([
    {
      id: 'rep-1',
      jobId: 'job-108',
      jobTitle: 'Housekeeping & General Helper',
      reason: 'Demo Test Report: Verify payout terms before publishing.',
      reportedBy: 'Community Member (Demo)',
      status: 'Open',
      date: '2026-12-11',
    },
  ]);

  const [siteSettings, setSiteSettings] = useState({
    maintenanceBanner: false,
    requireAdminReview: true,
    allowInternationalCountries: true,
    platformFeeLabel: 'Rs. 0 (100% Free Demo)',
  });

  useEffect(() => {
    safeStorage.set('country', selectedCountryCode);
  }, [selectedCountryCode]);

  useEffect(() => {
    safeStorage.set('language', language);
  }, [language]);

  useEffect(() => {
    safeStorage.set('demoRole', demoRole);
  }, [demoRole]);

  useEffect(() => {
    safeStorage.set('savedJobIds', savedJobIds);
  }, [savedJobIds]);

  useEffect(() => {
    safeStorage.set('applications', applications);
  }, [applications]);

  useEffect(() => {
    safeStorage.set('registeredEvents', registeredEventIds);
  }, [registeredEventIds]);

  useEffect(() => {
    safeStorage.set('filterPrefs', filterPrefs);
  }, [filterPrefs]);

  useEffect(() => {
    const customJobs = jobs.filter((j) => j.isCustomDemo);
    safeStorage.set('customJobs', customJobs);
  }, [jobs]);

  const selectedCountry = useMemo(
    () => getCountryByCode(selectedCountryCode),
    [selectedCountryCode]
  );

  const toggleSaveJob = (jobId) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      toast.success(
        exists ? 'Removed from saved demo jobs' : 'Job saved to your demo bookmarks'
      );
      return next;
    });
  };

  const submitDemoApplication = ({ job, fullName, email, phone, coverLetter, resumeName }) => {
    const newApp = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: `${job.city}, ${job.country}`,
      salary: `${job.currency} ${job.salaryMin?.toLocaleString()}-${job.salaryMax?.toLocaleString()}/${job.salaryPeriod}`,
      appliedDate: '2026-12-13',
      status: 'Applied',
      applicantName: fullName,
      applicantEmail: email,
      applicantPhone: phone,
      coverLetter,
      resumeFile: resumeName || 'Demo_Resume_Not_Uploaded.pdf',
      isDemoSubmission: true,
    };
    setApplications((prev) => [newApp, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        role: 'seeker',
        title: 'Demo Application Recorded',
        message: `Your demo application for ${job.title} at ${job.company} is saved locally.`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
    return newApp;
  };

  const submitNewJob = (jobPayload) => {
    const newJob = {
      id: `job-demo-${Date.now()}`,
      ...jobPayload,
      companyLogo: (jobPayload.company || 'BK')
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join(''),
      companyColor: '#102B57',
      postedDate: '2026-12-13',
      status: 'Pending Review',
      featured: false,
      isDemo: true,
      isCustomDemo: true,
    };
    setJobs((prev) => [newJob, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        role: 'employer',
        title: 'Job Submitted for Demo Review',
        message: `"${newJob.title}" has been submitted with Pending Review status.`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
    return newJob;
  };

  const updateJobStatus = (jobId, status) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status } : job))
    );
  };

  const updateJobFields = (jobId, updates) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, ...updates } : job))
    );
  };

  const deleteJob = (jobId) => {
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  const updateCandidateStatus = (candidateId, status) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, status } : c))
    );
  };

  const registerForEvent = (eventId) => {
    if (registeredEventIds.includes(eventId)) return;
    setRegisteredEventIds((prev) => [...prev, eventId]);
    toast.success('Demo event registration confirmed!');
  };

  const markAllNotificationsRead = (role) => {
    setNotifications((prev) =>
      prev.map((n) => (!role || n.role === role ? { ...n, read: true } : n))
    );
  };

  const loginDemoUser = (role, customName) => {
    setDemoRole({
      role,
      name:
        customName ||
        (role === 'employer'
          ? 'Himalayan Ledger Demo HR'
          : role === 'admin'
            ? 'BikashKaam Demo Moderator'
            : 'Aarav Shrestha (Demo)'),
      isDemo: true,
    });
  };

  const logoutDemoUser = () => {
    setDemoRole(null);
    toast.success('Signed out of demo session');
  };

  const approvedJobs = useMemo(
    () => jobs.filter((j) => j.status === 'Approved'),
    [jobs]
  );

  const countryFilteredApprovedJobs = useMemo(() => {
    if (!selectedCountry) return approvedJobs;
    return approvedJobs.filter((j) => j.country === selectedCountry.name);
  }, [approvedJobs, selectedCountry]);

  const marketplaceStats = useMemo(() => {
    const activeJobs = approvedJobs;
    const totalVacancies = activeJobs.reduce(
      (sum, j) => sum + (Number(j.vacancies) || 1),
      0
    );
    const uniqueHirers = new Set(activeJobs.map((j) => j.company)).size;
    return {
      liveJobs: activeJobs.length,
      vacancies: totalVacancies,
      hirers: uniqueHirers,
      jobSeekers: 1240,
      categoriesCount: 18,
      jobsPublished: jobs.length,
    };
  }, [approvedJobs, jobs.length]);

  const value = {
    countries: COUNTRIES,
    selectedCountryCode,
    selectedCountry,
    setSelectedCountryCode,
    language,
    setLanguage,
    demoRole,
    loginDemoUser,
    logoutDemoUser,
    jobs,
    approvedJobs,
    countryFilteredApprovedJobs,
    savedJobIds,
    toggleSaveJob,
    applications,
    submitDemoApplication,
    submitNewJob,
    updateJobStatus,
    updateJobFields,
    deleteJob,
    interviews,
    setInterviews,
    notifications,
    markAllNotificationsRead,
    candidates,
    updateCandidateStatus,
    seekerProfile,
    setSeekerProfile,
    events,
    setEvents,
    registeredEventIds,
    registerForEvent,
    filterPrefs,
    setFilterPrefs,
    reportedListings,
    setReportedListings,
    siteSettings,
    setSiteSettings,
    marketplaceStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
