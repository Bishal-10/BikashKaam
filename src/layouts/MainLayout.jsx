import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
