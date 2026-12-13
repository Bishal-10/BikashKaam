import { Link } from 'react-router-dom';
import { MainLayout } from '../../layouts/MainLayout';
import { Accordion } from '../../components/common/Accordion';
import { FAQ_ITEMS } from './HelpPage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function FaqPage() {
  useDocumentTitle('Frequently Asked Questions | BikashKaam');

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">Frequently Asked Questions</h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Quick answers about using BikashKaam
          </p>
        </div>
      </div>

      <div className="bk-container py-10 max-w-3xl space-y-6">
        <Accordion items={FAQ_ITEMS} />
        <div className="bg-white border border-[#DCE3ED] rounded-[14px] p-5 text-center text-sm text-[#64748B]">
          Still have questions?{' '}
          <Link to="/contact" className="font-bold text-[#073D91] hover:underline">
            Send a demo message via Contact Us
          </Link>
          .
        </div>
      </div>
    </MainLayout>
  );
}
