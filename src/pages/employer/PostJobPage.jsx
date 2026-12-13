import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, ArrowLeft, ArrowRight, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { DemoBanner } from '../../components/common/DemoBanner';
import {
  EDUCATION_LEVELS,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  JOB_CATEGORIES,
} from '../../data/categories';
import { COUNTRIES } from '../../data/countries';
import { useApp } from '../../context/AppContext';
import { safeStorage } from '../../utils/storage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const STEP_LABELS = [
  'Job Information',
  'Requirements',
  'Salary & Benefits',
  'Company Info',
  'Preview & Submit',
];

export function PostJobPage() {
  useDocumentTitle('Post a Job | BikashKaam', 'Post a vacancy on BikashKaam demo marketplace.');
  const [searchParams] = useSearchParams();
  const { submitNewJob, selectedCountry } = useApp();

  const savedDraft = safeStorage.get('postJobDraft', null);

  const [step, setStep] = useState(1);
  const [submittedJob, setSubmittedJob] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState(() => ({
    title: searchParams.get('title') || savedDraft?.title || '',
    category:
      searchParams.get('category') || savedDraft?.category || JOB_CATEGORIES[0].name,
    employmentType: savedDraft?.employmentType || 'Full-time',
    vacancies: savedDraft?.vacancies || 1,
    country: savedDraft?.country || selectedCountry?.name || 'Nepal',
    city: savedDraft?.city || 'Kathmandu',
    workMode: savedDraft?.workMode || 'On-site',
    description: savedDraft?.description || '',
    responsibilitiesText: savedDraft?.responsibilitiesText || '',
    qualifications: savedDraft?.qualifications || '',
    experience: savedDraft?.experience || '1–2 years',
    skillsText: savedDraft?.skillsText || '',
    education: savedDraft?.education || "Bachelor's Degree",
    salaryMin: savedDraft?.salaryMin || '25000',
    salaryMax: savedDraft?.salaryMax || '40000',
    currency: savedDraft?.currency || selectedCountry?.currency || 'NPR',
    salaryPeriod: savedDraft?.salaryPeriod || 'month',
    negotiable: savedDraft?.negotiable || false,
    benefitsText: savedDraft?.benefitsText || 'Festival Bonus, Paid Annual Leave',
    deadline: savedDraft?.deadline || '2027-01-30',
    company: savedDraft?.company || '',
    companyDescription: savedDraft?.companyDescription || '',
    contactPerson: savedDraft?.contactPerson || '',
    businessLocation: savedDraft?.businessLocation || '',
  }));

  const updateField = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'country') {
        const match = COUNTRIES.find((c) => c.name === value);
        if (match) next.currency = match.currency;
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1) {
      if (!formData.title.trim()) nextErrors.title = 'Job title is required';
      if (!formData.city.trim()) nextErrors.city = 'City is required';
      if (Number(formData.vacancies) < 1) nextErrors.vacancies = 'At least 1 vacancy required';
    }
    if (targetStep === 2) {
      if (formData.description.trim().length < 20) {
        nextErrors.description = 'Please enter at least 20 characters describing the role';
      }
      if (!formData.skillsText.trim()) {
        nextErrors.skillsText = 'Please list at least one required skill';
      }
    }
    if (targetStep === 3) {
      if (!formData.negotiable) {
        if (!formData.salaryMin || Number(formData.salaryMin) <= 0) {
          nextErrors.salaryMin = 'Enter minimum salary';
        }
        if (!formData.salaryMax || Number(formData.salaryMax) < Number(formData.salaryMin)) {
          nextErrors.salaryMax = 'Max salary must be >= Min salary';
        }
      }
      if (!formData.deadline) nextErrors.deadline = 'Please select an application deadline';
    }
    if (targetStep === 4) {
      if (!formData.company.trim()) nextErrors.company = 'Company or household name is required';
      if (!formData.contactPerson.trim()) {
        nextErrors.contactPerson = 'Contact person is required';
      }
      if (!formData.businessLocation.trim()) {
        nextErrors.businessLocation = 'Business location is required';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveDraft = () => {
    safeStorage.set('postJobDraft', formData);
    toast.success('Demo job draft saved locally!');
  };

  const handleSubmit = () => {
    const payload = {
      title: formData.title.trim(),
      company: formData.company.trim(),
      category: formData.category,
      country: formData.country,
      city: formData.city.trim(),
      salaryMin: Number(formData.salaryMin) || 0,
      salaryMax: Number(formData.salaryMax) || 0,
      currency: formData.currency,
      salaryPeriod: formData.salaryPeriod,
      negotiable: formData.negotiable,
      employmentType: formData.employmentType,
      workMode: formData.workMode,
      experience: formData.experience,
      education: formData.education,
      description: formData.description.trim(),
      responsibilities: formData.responsibilitiesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      skills: formData.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: formData.benefitsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      vacancies: Number(formData.vacancies) || 1,
      deadline: formData.deadline,
    };

    const created = submitNewJob(payload);
    safeStorage.remove('postJobDraft');
    setSubmittedJob(created);
    toast.success('Demo job submitted for review!');
  };

  if (submittedJob) {
    return (
      <MainLayout>
        <div className="bk-container py-12">
          <div className="max-w-xl mx-auto bg-white border border-[#DCE3ED] rounded-[18px] p-8 text-center shadow-card">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F7EF] text-[#166047] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h1 className="text-2xl font-bold text-[#102B57]">
              Demo Job Submitted for Review!
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Your sample listing <strong>{submittedJob.title}</strong> has been added with{' '}
              <span className="font-semibold text-amber-700">Pending Review</span> status.
              You can manage it in the Employer Dashboard or approve it in the Management Demo
              Dashboard to publish it live to Find Jobs.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/employer/dashboard"
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#102B57] text-white text-sm font-semibold inline-flex items-center justify-center"
              >
                Open Employer Dashboard
              </Link>
              <Link
                to="/admin/dashboard"
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#073D91] text-white text-sm font-semibold inline-flex items-center justify-center"
              >
                Review in Admin Demo
              </Link>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-9">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Post a Job</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Publish a professional, part-time, daily-wage, or household vacancy (100% Free Demo)
          </p>
        </div>
      </div>

      <div className="bk-container py-8 max-w-4xl">
        <div className="mb-6">
          <DemoBanner message="Demo Job Posting Wizard: Submitting this form creates a local sample listing with 'Pending Review' status." />
        </div>

        {/* Step Progress Indicator */}
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-4 sm:p-5 mb-6 shadow-card">
          <div className="grid grid-cols-5 gap-2">
            {STEP_LABELS.map((label, idx) => {
              const num = idx + 1;
              const isCompleted = step > num;
              const isCurrent = step === num;
              return (
                <div key={label} className="flex flex-col items-center text-center">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-colors ${
                      isCompleted
                        ? 'bg-[#166047] text-white'
                        : isCurrent
                          ? 'bg-[#E0113F] text-white'
                          : 'bg-[#F5F7FB] border border-[#DCE3ED] text-[#64748B]'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : num}
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] sm:text-xs font-semibold hidden sm:block ${
                      isCurrent ? 'text-[#102B57]' : 'text-[#64748B]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 sm:p-8 shadow-card">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#102B57]">Step 1: Job Information</h2>
              <Input
                label="Job Title"
                required
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. Junior Accountant, Home Cook, React Developer"
                error={errors.title}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Job Category"
                  required
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </Select>
                <Select
                  label="Employment Type"
                  required
                  value={formData.employmentType}
                  onChange={(e) => updateField('employmentType', e.target.value)}
                >
                  {EMPLOYMENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Number of Vacancies"
                  type="number"
                  min="1"
                  required
                  value={formData.vacancies}
                  onChange={(e) => updateField('vacancies', e.target.value)}
                  error={errors.vacancies}
                />
                <Select
                  label="Country"
                  required
                  value={formData.country}
                  onChange={(e) => updateField('country', e.target.value)}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </Select>
                <Input
                  label="City"
                  required
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Kathmandu"
                  error={errors.city}
                />
              </div>
              <Select
                label="Work Arrangement"
                value={formData.workMode}
                onChange={(e) => updateField('workMode', e.target.value)}
              >
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </Select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#102B57]">Step 2: Job Requirements</h2>
              <Textarea
                label="Job Description"
                required
                rows={4}
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Describe the role, work environment, and expectations..."
                error={errors.description}
              />
              <Textarea
                label="Key Responsibilities (one per line)"
                rows={3}
                value={formData.responsibilitiesText}
                onChange={(e) => updateField('responsibilitiesText', e.target.value)}
                placeholder="Prepare monthly reports&#10;Coordinate with clients"
              />
              <Input
                label="Required Qualifications"
                value={formData.qualifications}
                onChange={(e) => updateField('qualifications', e.target.value)}
                placeholder="e.g. Relevant certificate or portfolio"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Experience Level"
                  value={formData.experience}
                  onChange={(e) => updateField('experience', e.target.value)}
                >
                  {EXPERIENCE_LEVELS.map((exp) => (
                    <option key={exp} value={exp}>
                      {exp}
                    </option>
                  ))}
                </Select>
                <Select
                  label="Minimum Education"
                  value={formData.education}
                  onChange={(e) => updateField('education', e.target.value)}
                >
                  {EDUCATION_LEVELS.map((edu) => (
                    <option key={edu} value={edu}>
                      {edu}
                    </option>
                  ))}
                </Select>
              </div>
              <Input
                label="Required Skills (comma-separated)"
                required
                value={formData.skillsText}
                onChange={(e) => updateField('skillsText', e.target.value)}
                placeholder="e.g. Tally, Excel, Nepali & English"
                error={errors.skillsText}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#102B57]">Step 3: Salary and Benefits</h2>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.negotiable}
                  onChange={(e) => updateField('negotiable', e.target.checked)}
                  className="w-4 h-4 text-[#102B57]"
                />
                <span className="text-sm font-semibold text-[#102B57]">
                  Salary is Negotiable
                </span>
              </label>

              {!formData.negotiable && (
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <Input
                    label="Min Salary"
                    type="number"
                    required
                    value={formData.salaryMin}
                    onChange={(e) => updateField('salaryMin', e.target.value)}
                    error={errors.salaryMin}
                  />
                  <Input
                    label="Max Salary"
                    type="number"
                    required
                    value={formData.salaryMax}
                    onChange={(e) => updateField('salaryMax', e.target.value)}
                    error={errors.salaryMax}
                  />
                  <Select
                    label="Currency"
                    value={formData.currency}
                    onChange={(e) => updateField('currency', e.target.value)}
                  >
                    <option value="NPR">NPR</option>
                    <option value="CAD">CAD</option>
                    <option value="USD">USD</option>
                    <option value="GBP">GBP</option>
                    <option value="AUD">AUD</option>
                  </Select>
                  <Select
                    label="Frequency"
                    value={formData.salaryPeriod}
                    onChange={(e) => updateField('salaryPeriod', e.target.value)}
                  >
                    <option value="month">Per Month</option>
                    <option value="day">Per Day</option>
                    <option value="hour">Per Hour</option>
                    <option value="year">Per Year</option>
                  </Select>
                </div>
              )}

              <Input
                label="Benefits (comma-separated)"
                value={formData.benefitsText}
                onChange={(e) => updateField('benefitsText', e.target.value)}
                placeholder="e.g. Paid Leave, Meals, Festival Bonus"
              />
              <Input
                label="Application Deadline"
                type="date"
                required
                value={formData.deadline}
                onChange={(e) => updateField('deadline', e.target.value)}
                error={errors.deadline}
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#102B57]">Step 4: Company Information</h2>
              <div className="flex items-center gap-4 p-4 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3ED]">
                <div className="w-12 h-12 rounded-[12px] bg-[#102B57] text-white font-bold flex items-center justify-center">
                  {(formData.company || 'BK')
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase())
                    .join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#102B57]">
                    Company Avatar Preview
                  </div>
                  <div className="text-xs text-[#64748B]">
                    Automatically generated from your company or household name
                  </div>
                </div>
              </div>

              <Input
                label="Company or Household Name"
                required
                value={formData.company}
                onChange={(e) => updateField('company', e.target.value)}
                placeholder="e.g. Himalayan Ledger Services (Demo)"
                error={errors.company}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Contact Person"
                  required
                  value={formData.contactPerson}
                  onChange={(e) => updateField('contactPerson', e.target.value)}
                  placeholder="e.g. Sita Rana"
                  error={errors.contactPerson}
                />
                <Input
                  label="Business Location"
                  required
                  value={formData.businessLocation}
                  onChange={(e) => updateField('businessLocation', e.target.value)}
                  placeholder="e.g. Baneshwor, Kathmandu"
                  error={errors.businessLocation}
                />
              </div>
              <Textarea
                label="Company / Employer Description"
                rows={3}
                value={formData.companyDescription}
                onChange={(e) => updateField('companyDescription', e.target.value)}
                placeholder="Share a brief overview for applicants..."
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-[#102B57]">Step 5: Preview &amp; Submit</h2>
              <div className="p-5 rounded-[14px] bg-[#F5F7FB] border border-[#DCE3ED] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#073D91] uppercase">
                      {formData.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#102B57]">{formData.title}</h3>
                    <p className="text-sm font-medium text-[#64748B]">
                      {formData.company} · {formData.city}, {formData.country} ({formData.workMode})
                    </p>
                  </div>
                  <div className="text-base font-bold text-[#166047]">
                    {formData.negotiable
                      ? 'Negotiable'
                      : `${formData.currency} ${Number(formData.salaryMin).toLocaleString()}–${Number(formData.salaryMax).toLocaleString()}/${formData.salaryPeriod}`}
                  </div>
                </div>
                <p className="text-sm text-[#1E293B] leading-relaxed">{formData.description}</p>
                <div className="text-xs text-[#64748B] flex flex-wrap gap-4 pt-2 border-t border-[#DCE3ED]">
                  <span>Type: {formData.employmentType}</span>
                  <span>Vacancies: {formData.vacancies}</span>
                  <span>Experience: {formData.experience}</span>
                  <span>Deadline: {formData.deadline}</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer Navigation Buttons */}
          <div className="mt-8 pt-5 border-t border-[#F0F4FB] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>
              )}
              <Button variant="ghost" onClick={handleSaveDraft}>
                <Save className="w-4 h-4" /> Save Demo Draft
              </Button>
            </div>

            {step < 5 ? (
              <Button variant="navy" onClick={handleNext}>
                Next Step <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="crimson" onClick={handleSubmit}>
                Submit for Review
              </Button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
