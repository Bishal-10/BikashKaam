import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { DemoBanner } from '../../components/common/DemoBanner';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export function LoginPage() {
  useDocumentTitle('Sign In | BikashKaam', 'Sign in to your BikashKaam demo account.');
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'employer' ? 'employer' : 'seeker';

  const [role, setRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { loginDemoUser } = useApp();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = () => {
    loginDemoUser(role);
    toast.success(`Signed in as Demo ${role === 'employer' ? 'Employer' : 'Job Seeker'}`);
    navigate(role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
  };

  const handleDemoUser = (selectedRole) => {
    loginDemoUser(selectedRole);
    toast.success(
      `Entered Demo ${selectedRole === 'employer' ? 'Employer' : 'Job Seeker'} Dashboard`
    );
    navigate(selectedRole === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
  };

  return (
    <MainLayout>
      <div className="py-10 sm:py-14 px-4">
        <div className="max-w-[460px] mx-auto bg-white border border-[#DCE3ED] rounded-[18px] p-6 sm:p-8 shadow-card">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <BikashKaamCompactLogo className="w-[140px] h-auto" />
            </div>
            <h1 className="text-2xl font-bold text-[#102B57]">Welcome Back</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Sign in to manage your job search or hiring workflow
            </p>
          </div>

          <div className="mb-5">
            <DemoBanner message="Simulated Auth: No credentials are transmitted or saved. Use any sample input or click Continue as Demo User below." />
          </div>

          {/* Role Selector */}
          <div
            className="grid grid-cols-2 gap-2 p-1 bg-[#F5F7FB] border border-[#DCE3ED] rounded-[12px] mb-5"
            role="tablist"
            aria-label="Account role"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'seeker'}
              onClick={() => setRole('seeker')}
              className={`min-h-[42px] rounded-[9px] text-sm font-semibold transition-colors ${
                role === 'seeker'
                  ? 'bg-[#102B57] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#102B57]'
              }`}
            >
              Job Seeker
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'employer'}
              onClick={() => setRole('employer')}
              className={`min-h-[42px] rounded-[9px] text-sm font-semibold transition-colors ${
                role === 'employer'
                  ? 'bg-[#E0113F] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#102B57]'
              }`}
            >
              Employer
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              required
              placeholder="demo.user@example.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-[#102B57] mb-1.5"
              >
                Password <span className="text-[#E0113F]">*</span>
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter demo password (6+ chars)"
                  className={`w-full min-h-[46px] pl-10 pr-11 rounded-[10px] border bg-white text-[15px] text-[#1E293B] focus:border-[#073D91] focus:outline-none ${
                    errors.password ? 'border-[#E0113F]' : 'border-[#D9DEE7]'
                  }`}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#64748B] hover:text-[#102B57]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-[#E0113F]" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer text-[#1E293B]">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#D9DEE7] text-[#102B57]"
                  {...register('rememberMe')}
                />
                <span>Remember Me</span>
              </label>
              <Link
                to="/forgot-password"
                className="font-semibold text-[#073D91] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              variant={role === 'employer' ? 'crimson' : 'navy'}
              size="lg"
              className="w-full"
            >
              Sign In as {role === 'employer' ? 'Employer' : 'Job Seeker'}
            </Button>
          </form>

          {/* Instant Demo Access */}
          <div className="mt-5 pt-5 border-t border-[#DCE3ED] space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-center text-[#64748B]">
              Quick Demo Access (No Password Required)
            </p>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => handleDemoUser(role)}
            >
              <Sparkles className="w-4 h-4 text-[#E0113F]" />
              Continue as Demo {role === 'employer' ? 'Employer' : 'Job Seeker'}
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-bold text-[#073D91] hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
