import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../layouts/MainLayout';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export function ForgotPasswordPage() {
  useDocumentTitle('Forgot Password | BikashKaam');
  const [sentEmail, setSentEmail] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = ({ email }) => {
    setSentEmail(email);
  };

  return (
    <MainLayout>
      <div className="py-12 px-4">
        <div className="max-w-[440px] mx-auto bg-white border border-[#DCE3ED] rounded-[18px] p-6 sm:p-8 shadow-card">
          {sentEmail ? (
            <div className="text-center py-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E8F7EF] text-[#166047] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h1 className="text-xl font-bold text-[#102B57]">Demo Reset Simulated</h1>
              <p className="text-sm text-[#64748B] mt-2">
                In a live system, a password recovery link would be sent to{' '}
                <strong className="text-[#102B57]">{sentEmail}</strong>. No email was sent in
                this frontend demo.
              </p>
              <Link
                to="/login"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#073D91] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" /> Return to Sign In
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-[#102B57]">Reset Password</h1>
              <p className="text-sm text-[#64748B] mt-1 mb-5">
                Enter your email address to simulate a password reset request.
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  icon={Mail}
                  required
                  placeholder="demo@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Button type="submit" variant="navy" size="lg" className="w-full">
                  Send Demo Reset Link
                </Button>
              </form>
              <div className="mt-5 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073D91] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
