import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { MainLayout } from '../../layouts/MainLayout';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';
import { Button } from '../../components/common/Button';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function AdminLoginPage() {
  useDocumentTitle('Management Demo Login | BikashKaam');
  const navigate = useNavigate();
  const { loginDemoUser } = useApp();

  const handleEnterAdminDemo = () => {
    loginDemoUser('admin', 'BikashKaam Demo Moderator');
    toast.success('Opened Management Demo Dashboard');
    navigate('/admin/dashboard');
  };

  return (
    <MainLayout>
      <div className="py-12 px-4">
        <div className="max-w-[480px] mx-auto bg-white border border-[#DCE3ED] rounded-[18px] p-6 sm:p-8 shadow-card">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <BikashKaamCompactLogo className="w-[140px] h-auto" />
            </div>
            <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF1FC] text-[#073D91] flex items-center justify-center mb-3">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold text-[#102B57]">
              BikashKaam Management
            </h1>
            <p className="text-sm font-nepali text-[#E0113F] font-semibold mt-0.5">
              विकासकाम व्यवस्थापन (डेमो)
            </p>
          </div>

          <div className="mt-5 bg-[#EAF1FC] border border-[#DCE3ED] rounded-[12px] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#102B57]">
            <Info className="w-4 h-4 text-[#073D91] shrink-0 mt-0.5" />
            <span>
              <strong>Visual Demo Interface Only:</strong> No real administrative
              authentication, permissions, or backend data access exist in this frontend
              prototype.
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <Button
              variant="royal"
              size="lg"
              className="w-full"
              onClick={handleEnterAdminDemo}
            >
              <span>Enter Management Demo Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Link
              to="/"
              className="w-full min-h-[44px] rounded-full border border-[#DCE3ED] text-[#102B57] text-sm font-semibold flex items-center justify-center hover:bg-[#F5F7FB] transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
