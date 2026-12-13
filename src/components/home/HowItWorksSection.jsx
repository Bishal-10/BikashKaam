import { UserPlus, SearchCheck, Send, CalendarCheck2, BriefcaseBusiness } from 'lucide-react';

const STEPS = [
  {
    step: 1,
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Register as a job seeker or employer.',
  },
  {
    step: 2,
    icon: SearchCheck,
    title: 'Post or Discover Jobs',
    description: 'Publish a vacancy or explore opportunities.',
  },
  {
    step: 3,
    icon: Send,
    title: 'Submit Applications',
    description: 'Apply using your profile and resume.',
  },
  {
    step: 4,
    icon: CalendarCheck2,
    title: 'Interview and Shortlist',
    description: 'Connect with suitable candidates.',
  },
  {
    step: 5,
    icon: BriefcaseBusiness,
    title: 'Start Working',
    description: 'Confirm the hiring process and begin your journey.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-16 bg-[#F5F7FB]">
      <div className="bk-container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#102B57]">
            How BikashKaam Works
          </h2>
          <p className="text-[15px] font-nepali font-medium text-[#64748B] mt-1">
            विकासकामले कसरी काम गर्छ?
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card hover:shadow-card-hover hover:border-[#073D91]/40 transition-all duration-200 flex flex-col items-start text-left"
              >
                <div className="w-full flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-full bg-[#102B57] text-white text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-[10px] bg-[#EAF1FC] text-[#073D91] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-[17px] font-semibold text-[#102B57] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#64748B] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
