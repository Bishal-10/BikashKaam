import { ShieldAlert, FileText } from 'lucide-react';
import { MainLayout } from '../../layouts/MainLayout';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy (Draft Content)',
    subtitle: 'Draft placeholder document for future legal review',
    sections: [
      {
        heading: '1. Prototype Data Handling Notice',
        body: 'This website is a frontend-only demonstration of BikashKaam. No backend server, database, or external analytics pipeline receives form submissions. Harmless demo preferences such as country, language, and saved sample job IDs are stored locally in your browser via localStorage.',
      },
      {
        heading: '2. Passwords & Sensitive Documents',
        body: 'Demo login, registration, and application modals validate inputs locally and do not persist passwords, actual resumes, or identity documents.',
      },
      {
        heading: '3. Future Production Integration',
        body: 'Before launching a live recruitment platform, this draft privacy policy should be replaced with a jurisdiction-appropriate policy reviewed by legal counsel.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions (Draft Content)',
    subtitle: 'Draft placeholder document for future review',
    sections: [
      {
        heading: '1. Demonstration Scope',
        body: 'All job vacancies, employer names, candidate profiles, and events shown on this site are fictional sample records designed strictly to demonstrate user interface workflows.',
      },
      {
        heading: '2. No Employment Guarantee or Real Contracts',
        body: 'Submitting an application or posting a job in this frontend demo does not create an employment relationship, recruitment contract, or binding obligation.',
      },
      {
        heading: '3. Acceptable Marketplace Use',
        body: 'In a live marketplace deployment, employers and job seekers would be expected to provide accurate vacancy details and abide by fair labor standards.',
      },
    ],
  },
  cookies: {
    title: 'Cookie & Local Storage Policy (Draft Content)',
    subtitle: 'Draft placeholder document explaining browser storage',
    sections: [
      {
        heading: '1. Essential Demo State',
        body: 'BikashKaam uses browser localStorage solely to remember your selected country/currency, language toggle, saved sample job IDs, and demo workflow items across page refreshes.',
      },
      {
        heading: '2. Clearing Stored Demo Data',
        body: 'You may clear your browser site data or localStorage at any time to reset all demo jobs, applications, and preferences back to their initial state.',
      },
    ],
  },
  'anti-scam': {
    title: 'Anti-Scam Information & Job Seeker Safety',
    subtitle: 'Practical guidance for staying safe when exploring jobs online',
    sections: [
      {
        heading: '1. Never Pay Upfront Fees for Job Interviews or Applications',
        body: 'Legitimate opportunities on BikashKaam do not require job seekers to pay registration charges, processing fees, or security deposits to apply or attend an interview.',
      },
      {
        heading: '2. Protect Sensitive Identity Documents',
        body: 'Avoid sharing citizenship scans, passport copies, or banking PINs with unverified contacts via messaging apps before confirming a legitimate hiring process.',
      },
      {
        heading: '3. Verify Foreign & High-Salary Promises',
        body: 'Be cautious of unrealistic salary offers or urgent requests for money transfers. Always verify employer details independently before making travel or financial commitments.',
      },
    ],
  },
};

export function PolicyPage({ type = 'privacy' }) {
  const policy = POLICIES[type] || POLICIES.privacy;
  useDocumentTitle(`${policy.title} | BikashKaam`);

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">{policy.title}</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">{policy.subtitle}</p>
        </div>
      </div>

      <div className="bk-container py-10 max-w-3xl space-y-6">
        <div className="bg-[#EAF1FC] border border-[#DCE3ED] rounded-[12px] px-4 py-3 flex items-center gap-2.5 text-sm text-[#102B57]">
          {type === 'anti-scam' ? (
            <ShieldAlert className="w-5 h-5 text-[#E0113F] shrink-0" />
          ) : (
            <FileText className="w-5 h-5 text-[#073D91] shrink-0" />
          )}
          <span>
            <strong>Draft Notice:</strong> Placeholder policy text provided for frontend demo
            completeness. Not legal advice or a compliance guarantee.
          </span>
        </div>

        <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-6 sm:p-8 shadow-card space-y-6">
          {policy.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-lg font-bold text-[#102B57] mb-2">{sec.heading}</h2>
              <p className="text-[15px] text-[#1E293B] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
