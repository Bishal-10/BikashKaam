import { useState } from 'react';
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';

export function DashboardLayout({
  title,
  roleLabel,
  userName,
  sidebarItems,
  activeTab,
  onSelectTab,
  onLogout,
  unreadCount,
  onOpenNotifications,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F5F7FB]">
      <DashboardSidebar
        items={sidebarItems}
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        onLogout={onLogout}
        roleLabel={roleLabel}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title={title}
          userName={userName}
          unreadCount={unreadCount}
          onOpenMobileSidebar={() => setMobileOpen(true)}
          onOpenNotifications={onOpenNotifications}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1180px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
