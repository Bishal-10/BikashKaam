import { Link } from 'react-router-dom';
import { LogOut, X } from 'lucide-react';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';

export function DashboardSidebar({
  items,
  activeTab,
  onSelectTab,
  onLogout,
  roleLabel,
  mobileOpen,
  onCloseMobile,
}) {
  const sidebarBody = (
    <div className="flex flex-col h-full bg-white border-r border-[#DCE3ED]">
      <div className="px-5 py-4 border-b border-[#DCE3ED] flex items-center justify-between">
        <Link to="/" className="inline-flex items-center">
          <BikashKaamCompactLogo className="w-[120px] h-auto" />
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close dashboard navigation"
            className="lg:hidden min-w-[40px] min-h-[40px] rounded-full bg-[#F5F7FB] text-[#102B57] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-5 py-3 border-b border-[#F0F4FB] bg-[#F5F7FB]">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF1FC] text-[#073D91]">
          {roleLabel}
        </span>
      </div>

      <nav aria-label="Dashboard sidebar" className="flex-1 p-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] flex items-center justify-between text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-[#102B57] text-white'
                  : 'text-[#1E293B] hover:bg-[#EAF1FC] hover:text-[#102B57]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    isActive ? 'bg-[#E0113F] text-white' : 'bg-[#EAF1FC] text-[#073D91]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#DCE3ED]">
        <button
          type="button"
          onClick={onLogout}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] flex items-center gap-2.5 text-sm font-semibold text-[#BD0D32] hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout (Demo)</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[260px] shrink-0">{sidebarBody}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#0B234A]/50" onClick={onCloseMobile} />
          <div className="relative z-10 w-[270px] h-full">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
