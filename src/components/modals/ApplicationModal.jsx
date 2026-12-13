import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, FileText, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import { Modal } from './Modal';
import { Input } from '../common/Input';
import { Textarea } from '../common/Textarea';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';

const applicationSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid contact phone number'),
  coverLetter: z
    .string()
    .min(20, 'Please write a brief note (at least 20 characters) explaining your interest'),
});

export function ApplicationModal({ isOpen, onClose, job }) {
  const { submitDemoApplication, seekerProfile } = useApp();
  const [selectedFileName, setSelectedFileName] = useState('Aarav_Shrestha_Demo_CV.pdf');
  const [submittedApp, setSubmittedApp] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: seekerProfile.name,
      email: seekerProfile.email,
      phone: seekerProfile.phone,
      coverLetter: '',
    },
  });

  if (!job) return null;

  const onSubmit = (values) => {
    const app = submitDemoApplication({
      job,
      ...values,
      resumeName: selectedFileName,
    });
    setSubmittedApp(app);
    toast.success('Demo application submitted!');
  };

  const handleClose = () => {
    setSubmittedApp(null);
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={submittedApp ? 'Demo Application Submitted' : `Apply for ${job.title}`}
      subtitle={submittedApp ? undefined : `${job.company} · ${job.city}, ${job.country}`}
    >
      {submittedApp ? (
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F7EF] text-[#166047] flex items-center justify-center mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-xl font-bold text-[#102B57]">Application Recorded (Demo)</h3>
          <p className="text-sm text-[#64748B] mt-2 max-w-md mx-auto">
            Your fictional demo application for <strong>{job.title}</strong> at{' '}
            <strong>{job.company}</strong> has been saved to your Job Seeker Dashboard. No
            files or personal records were transmitted to an external server.
          </p>
          <div className="mt-6 bg-[#F5F7FB] border border-[#DCE3ED] rounded-[12px] p-4 text-left text-sm space-y-1">
            <div>
              <span className="text-[#64748B]">Applicant:</span>{' '}
              <span className="font-semibold text-[#102B57]">{submittedApp.applicantName}</span>
            </div>
            <div>
              <span className="text-[#64748B]">Resume Attached (Demo):</span>{' '}
              <span className="font-semibold text-[#102B57]">{submittedApp.resumeFile}</span>
            </div>
            <div>
              <span className="text-[#64748B]">Status:</span>{' '}
              <span className="font-semibold text-[#073D91]">{submittedApp.status}</span>
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <Button variant="navy" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="bg-[#EAF1FC] border border-[#DCE3ED] rounded-[10px] px-3.5 py-2.5 text-xs text-[#102B57]">
            Simulated Demo Form: Pre-filled with fictional sample details. Files selected here
            are never uploaded or stored permanently.
          </div>

          <Input
            label="Full Name"
            required
            placeholder="e.g. Aarav Shrestha"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Email Address"
              type="email"
              required
              placeholder="name@example.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Phone Number"
              required
              placeholder="+977 980-0000123"
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>

          <Textarea
            label="Cover Letter / Short Introduction"
            required
            rows={4}
            placeholder="Briefly share your relevant skills, availability, and why you fit this role..."
            error={errors.coverLetter?.message}
            {...register('coverLetter')}
          />

          <div>
            <label className="block text-sm font-semibold text-[#102B57] mb-1.5">
              Resume Selection (Demo Only)
            </label>
            <label className="flex items-center justify-between gap-3 border border-dashed border-[#D9DEE7] hover:border-[#073D91] rounded-[10px] p-3.5 cursor-pointer bg-[#F5F7FB] transition-colors">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-5 h-5 text-[#073D91] shrink-0" />
                <span className="text-sm font-medium text-[#1E293B] truncate">
                  {selectedFileName}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#073D91] bg-white border border-[#DCE3ED] rounded-full px-3 py-1.5 shrink-0">
                <Upload className="w-3.5 h-3.5" />
                Choose File
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setSelectedFileName(file.name);
                  }
                }}
              />
            </label>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="crimson">
              Submit Demo Application
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
