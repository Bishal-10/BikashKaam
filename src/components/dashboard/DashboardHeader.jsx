import { Link } from 'react-router-dom';
import { Menu, Bell, ArrowLeft } from 'lucide-react';

export function DashboardHeader({
  title,
  userName,
  unreadCount = 0,
  onOpenMobileSidebar,
  onOpenNotifications,
}) {
  return (
    <header className="bg-white border-b border-[#DCE3ED] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open sidebar"
          className="lg:hidden min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DCE3ED] flex items-center justify-center text-[#102B57]"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg sm:text-xl font-bold text-[#102B57] truncate">{title}</h1>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/"
          className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full border border-[#DCE3ED] text-xs font-semibold text-[#102B57] hover:bg-[#F5F7FB] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Marketplace
        </Link>

        {onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="View notifications"
            className="relative min-w-[42px] min-h-[42px] rounded-full border border-[#DCE3ED] flex items-center justify-center text-[#102B57] hover:bg-[#F5F7FB]"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E0113F] text-white text-[11px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        )}

        <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#DCE3ED]">
          <div className="w-9 h-9 rounded-full bg-[#102B57] text-white text-xs font-bold flex items-center justify-center">
            {userName?.slice(0, 2).toUpperCase() || 'BK'}
          </div>
          <span className="text-sm font-semibold text-[#102B57] max-w-[160px] truncate">
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
}
