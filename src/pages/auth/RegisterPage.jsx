import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Button } from '../../components/common/Button';
import { DemoBanner } from '../../components/common/DemoBanner';
import { COUNTRIES } from '../../data/countries';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().min(7, 'Please enter a valid phone number'),
    country: z.string().min(1, 'Please select a country'),
    city: z.string().min(2, 'Please enter your city'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Please confirm your password'),
    terms: z.literal(true, {
      errorMap: () => ({ message: 'Please accept the demo terms & conditions' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export function RegisterPage() {
  useDocumentTitle('Create Account | BikashKaam', 'Register a demo account on BikashKaam.');
  const [role, setRole] = useState('seeker');
  const navigate = useNavigate();
  const { loginDemoUser } = useApp();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      country: 'Nepal',
      city: 'Kathmandu',
      terms: false,
    },
  });

  const onSubmit = (values) => {
    // Do NOT persist passwords in localStorage; only set harmless demo role & display name
    loginDemoUser(role, `${values.fullName} (Demo)`);
    toast.success('Demo account created! Redirecting to dashboard...');
    navigate(role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
  };

  return (
    <MainLayout>
      <div className="py-10 sm:py-12 px-4">
        <div className="max-w-[540px] mx-auto bg-white border border-[#DCE3ED] rounded-[18px] p-6 sm:p-8 shadow-card">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <BikashKaamCompactLogo className="w-[140px] h-auto" />
            </div>
            <h1 className="text-2xl font-bold text-[#102B57]">Create Your Account</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Join Nepal&apos;s recruitment &amp; hiring marketplace
            </p>
          </div>

          <div className="mb-5">
            <DemoBanner message="Frontend Demo Registration: Passwords are validated in the form only and are never saved or transmitted." />
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5F7FB] border border-[#DCE3ED] rounded-[12px] mb-5">
            <button
              type="button"
              onClick={() => setRole('seeker')}
              className={`min-h-[42px] rounded-[9px] text-sm font-semibold transition-colors ${
                role === 'seeker'
                  ? 'bg-[#102B57] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#102B57]'
              }`}
            >
              I am a Job Seeker
            </button>
            <button
              type="button"
              onClick={() => setRole('employer')}
              className={`min-h-[42px] rounded-[9px] text-sm font-semibold transition-colors ${
                role === 'employer'
                  ? 'bg-[#E0113F] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#102B57]'
              }`}
            >
              I am an Employer
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label={role === 'employer' ? 'Contact Person / Company Name' : 'Full Name'}
              required
              placeholder="e.g. Sita Gurung"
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
                placeholder="+977 980-0000000"
                error={errors.phone?.message}
                {...register('phone')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Country"
                required
                error={errors.country?.message}
                {...register('country')}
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
                placeholder="e.g. Kathmandu"
                error={errors.city?.message}
                {...register('city')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                required
                placeholder="Minimum 6 characters"
                error={errors.password?.message}
                {...register('password')}
              />
              <Input
                label="Confirm Password"
                type="password"
                required
                placeholder="Repeat password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer text-sm text-[#1E293B]">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 rounded border-[#D9DEE7] text-[#102B57]"
                  {...register('terms')}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="text-[#073D91] font-semibold underline">
                    Terms &amp; Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy-policy" className="text-[#073D91] font-semibold underline">
                    Privacy Policy
                  </Link>{' '}
                  (Demo Draft).
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1 text-xs font-medium text-[#E0113F]" role="alert">
                  {errors.terms.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant={role === 'employer' ? 'crimson' : 'navy'}
              size="lg"
              className="w-full"
            >
              Register Demo Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#073D91] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
