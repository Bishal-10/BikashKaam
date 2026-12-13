import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Megaphone, Sparkles, Layout } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const enquirySchema = z.object({
  organization: z.string().min(2, 'Please enter your business or organization name'),
  email: z.string().email('Please enter a valid email address'),
  placement: z.string().min(1, 'Select a placement option'),
  message: z.string().min(15, 'Please share a brief campaign goal'),
});

export function AdvertisePage() {
  useDocumentTitle('Advertise With Us | BikashKaam');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { placement: 'Homepage Featured Sponsor' },
  });

  const onSubmit = () => {
    setSubmitted(true);
    toast.success('Demo advertising enquiry recorded!');
    reset();
  };

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Advertise With Us</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Promote training institutes, recruitment drives, and local Nepali services across
            BikashKaam (Demo Showcase)
          </p>
        </div>
      </div>

      <div className="bk-container py-10 space-y-10">
        {/* Placement Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Layout,
              title: 'Homepage Featured Banner',
              desc: 'High-visibility placement beneath the Latest Jobs showcase for major hiring drives.',
              tag: 'Demo Slot A',
            },
            {
              icon: Sparkles,
              title: 'Highlighted Job Boost',
              desc: 'Pin your urgent job vacancies near the top of category search results.',
              tag: 'Demo Slot B',
            },
            {
              icon: Megaphone,
              title: 'Training & Event Spotlight',
              desc: 'Promote skill workshops, language classes, and career fairs to active seekers.',
              tag: 'Demo Slot C',
            },
          ].map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.title}
                className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-[12px] bg-[#EAF1FC] text-[#073D91] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F5F7FB] border border-[#DCE3ED] text-xs font-semibold text-[#64748B]">
                    {opt.tag}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#102B57]">{opt.title}</h2>
                <p className="text-sm text-[#64748B] mt-2 leading-relaxed">{opt.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Sample Banner Preview */}
        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 shadow-card">
          <h2 className="text-lg font-bold text-[#102B57] mb-3">
            Sample Banner Preview
          </h2>
          <div className="rounded-[14px] bg-gradient-to-r from-[#102B57] to-[#073D91] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold mb-2">
                Sample Sponsored Partner
              </span>
              <h3 className="text-xl font-bold">
                Himalayan Vocational Training Institute (Demo)
              </h3>
              <p className="text-sm text-slate-200 mt-1">
                Enroll in practical electrician, plumbing, and digital office skills batches in
                Kathmandu &amp; Pokhara.
              </p>
            </div>
            <span className="px-5 py-2.5 rounded-full bg-[#E0113F] text-white text-sm font-semibold shrink-0 text-center">
              Sample CTA Button
            </span>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="max-w-2xl mx-auto bg-white border border-[#DCE3ED] rounded-[16px] p-6 sm:p-8 shadow-card">
          <h2 className="text-xl font-bold text-[#102B57] mb-1">
            Advertising Enquiry (Demo)
          </h2>
          <p className="text-sm text-[#64748B] mb-5">
            Submit a simulated campaign enquiry below.
          </p>

          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-[#166047] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#102B57]">
                Demo Enquiry Received!
              </h3>
              <p className="text-sm text-[#64748B] mt-1">
                Thank you for testing the BikashKaam advertising form. No external email was
                sent.
              </p>
              <Button className="mt-4" variant="outline" onClick={() => setSubmitted(false)}>
                Send Another Demo Enquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Business or Organization Name"
                required
                placeholder="e.g. Everest Skills Academy"
                error={errors.organization?.message}
                {...register('organization')}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Contact Email"
                  type="email"
                  required
                  placeholder="marketing@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Select
                  label="Placement Option"
                  required
                  error={errors.placement?.message}
                  {...register('placement')}
                >
                  <option value="Homepage Featured Sponsor">Homepage Featured Sponsor</option>
                  <option value="Highlighted Job Boost">Highlighted Job Boost</option>
                  <option value="Training & Event Spotlight">Training &amp; Event Spotlight</option>
                </Select>
              </div>
              <Textarea
                label="Campaign Details"
                required
                rows={4}
                placeholder="Tell us about your target cities and promotion dates..."
                error={errors.message?.message}
                {...register('message')}
              />
              <Button type="submit" variant="crimson">
                Submit Demo Enquiry
              </Button>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
