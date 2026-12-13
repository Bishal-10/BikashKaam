import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Search, LifeBuoy, ShieldAlert, Briefcase, Users, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { Accordion } from '../../components/common/Accordion';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const FAQ_ITEMS = [
  {
    category: 'General',
    question: 'Is BikashKaam free for job seekers and employers?',
    answer:
      'Yes. In this BikashKaam marketplace concept, job seekers never pay registration fees or commissions, and employers can post vacancies free of charge.',
  },
  {
    category: 'Job Seekers',
    question: 'How do I apply for a job in this demo?',
    answer:
      'Open any job listing from Find Jobs, click View Details, and press Apply Now to open the demo application modal. Your sample submission is saved to your Job Seeker Dashboard.',
  },
  {
    category: 'Employers',
    question: 'What happens after I submit a job posting?',
    answer:
      'New job postings receive "Pending Review" status and appear in your Employer Dashboard as well as the Management Demo Dashboard. Approving a listing there publishes it to the live Find Jobs page.',
  },
  {
    category: 'Safety',
    question: 'Are the jobs and companies listed here real?',
    answer:
      'No. All 40+ job listings, companies, profiles, and metrics in this application are fictional sample records created for frontend demonstration only.',
  },
  {
    category: 'General',
    question: 'How does the Country & Currency selector work?',
    answer:
      'Selecting Nepal, Canada, United States, United Kingdom, or Australia filters homepage listings and displays salaries in each country’s native currency without fake conversions.',
  },
];

const ticketSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  topic: z.string().min(1, 'Please select a category'),
  details: z.string().min(15, 'Please describe your issue (15+ characters)'),
});

export function HelpPage() {
  useDocumentTitle('Help & Support | BikashKaam');
  const [search, setSearch] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: { topic: 'Job Seeker Support' },
  });

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase())
  );

  const onSubmit = () => {
    setTicketSent(true);
    toast.success('Demo support ticket created!');
    reset();
  };

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Help &amp; Support</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Search common questions or submit a simulated support ticket
          </p>
        </div>
      </div>

      <div className="bk-container py-10 space-y-10">
        {/* Support Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, title: 'For Job Seekers', desc: 'Applying, saving jobs & profiles' },
            { icon: Briefcase, title: 'For Employers', desc: 'Posting vacancies & shortlisting' },
            { icon: ShieldAlert, title: 'Safety & Anti-Scam', desc: 'Spotting suspicious offers' },
            { icon: LifeBuoy, title: 'Demo Guide', desc: 'How local browser state works' },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="bg-white border border-[#DCE3ED] rounded-[14px] p-5 shadow-card"
              >
                <div className="w-10 h-10 rounded-[10px] bg-[#EAF1FC] text-[#073D91] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-[#102B57]">{cat.title}</h2>
                <p className="text-xs text-[#64748B] mt-1">{cat.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Searchable FAQ */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-[#102B57] text-center">
            Frequently Asked Questions
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search help articles..."
              aria-label="Search FAQs"
              className="w-full h-[46px] pl-10 pr-4 rounded-[12px] border border-[#D9DEE7] bg-white text-sm"
            />
          </div>
          {filteredFaqs.length > 0 ? (
            <Accordion items={filteredFaqs} />
          ) : (
            <div className="bg-white border border-[#DCE3ED] rounded-[14px] p-6 text-center text-sm text-[#64748B]">
              No matching help items found for &ldquo;{search}&rdquo;.
            </div>
          )}
        </div>

        {/* Demo Support Ticket Form */}
        <div className="max-w-2xl mx-auto bg-white border border-[#DCE3ED] rounded-[16px] p-6 sm:p-8 shadow-card">
          <h2 className="text-xl font-bold text-[#102B57] mb-1">
            Submit a Support Ticket (Demo)
          </h2>
          <p className="text-sm text-[#64748B] mb-5">
            Simulate contacting BikashKaam support. No real ticket or email is transmitted.
          </p>

          {ticketSent ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-[#166047] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#102B57]">
                Demo Ticket Submitted
              </h3>
              <p className="text-sm text-[#64748B] mt-1">
                Reference #BK-DEMO-2026 recorded locally.
              </p>
              <Button className="mt-4" variant="outline" onClick={() => setTicketSent(false)}>
                Create Another Ticket
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Your Name"
                  required
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email Address"
                  type="email"
                  required
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>
              <Select label="Support Category" required {...register('topic')}>
                <option value="Job Seeker Support">Job Seeker Support</option>
                <option value="Employer Support">Employer Support</option>
                <option value="Report Suspicious Listing">Report Suspicious Listing</option>
                <option value="General Feedback">General Feedback</option>
              </Select>
              <Textarea
                label="Describe Your Question"
                required
                rows={4}
                error={errors.details?.message}
                {...register('details')}
              />
              <Button type="submit" variant="navy">
                Submit Demo Ticket
              </Button>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
