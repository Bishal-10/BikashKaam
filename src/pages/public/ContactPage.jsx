import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { Input } from '../../components/common/Input';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { DemoBanner } from '../../components/common/DemoBanner';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject is required'),
  message: z.string().min(15, 'Please write a message of at least 15 characters'),
});

export function ContactPage() {
  useDocumentTitle('Contact Us | BikashKaam');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = () => {
    setSubmitted(true);
    toast.success('Demo contact message submitted!');
    reset();
  };

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Contact Us</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Send feedback or questions through our simulated contact form
          </p>
        </div>
      </div>

      <div className="bk-container py-10 max-w-3xl space-y-6">
        <DemoBanner message="Demo Contact Page: No real email delivery, phone numbers, or physical office addresses are published in this prototype." />

        <div className="bg-white border border-[#DCE3ED] rounded-[18px] p-6 sm:p-8 shadow-card">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E8F7EF] text-[#166047] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-[#102B57]">
                Demo Message Confirmed
              </h2>
              <p className="text-sm text-[#64748B] mt-2 max-w-md mx-auto">
                Your contact message was validated and confirmed in the browser UI. No external
                message was sent.
              </p>
              <Button className="mt-5" variant="navy" onClick={() => setSubmitted(false)}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex items-center gap-2 text-[#102B57] font-bold text-lg pb-2 border-b border-[#F0F4FB]">
                <MessageSquare className="w-5 h-5 text-[#E0113F]" />
                <span>Send a Message</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  required
                  placeholder="Your name"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email Address"
                  type="email"
                  icon={Mail}
                  required
                  placeholder="name@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>

              <Input
                label="Subject"
                required
                placeholder="How can we help?"
                error={errors.subject?.message}
                {...register('subject')}
              />

              <Textarea
                label="Message"
                required
                rows={5}
                placeholder="Write your message here..."
                error={errors.message?.message}
                {...register('message')}
              />

              <Button type="submit" variant="crimson" size="lg">
                Submit Demo Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
