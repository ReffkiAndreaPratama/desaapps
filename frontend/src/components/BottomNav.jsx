import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, ClipboardList, Newspaper, Phone, Plus } from 'lucide-react';

const navItems = [
  { path: '/',        icon: Home,          label: 'Beranda' },
  { path: '/laporan', icon: ClipboardList, label: 'Laporan' },
  null, // FAB placeholder
  { path: '/info',    icon: Newspaper,     label: 'Info' },
  { path: '/kontak',  icon: Phone,         label: 'Kontak' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on admin pages
  if (location.pathname.startsWith('/admin')) return null;

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Background bar */}
      <div className="bg-white border-t border-gray-100/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-around px-2 h-16">
          {navItems.map((item, idx) => {
            // FAB center button
            if (item === null) {
              return (
                <div key="fab" className="flex flex-col items-center relative -mt-6">
                  <button
                    onClick={() => navigate('/lapor')}
                    className="w-14 h-14 rounded-full flex items-center justify-center
                      shadow-lg shadow-blue-300/60 active:scale-95 transition-transform duration-150"
                    style={{
                      background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
                    }}
                    aria-label="Lapor"
                  >
                    <Plus size={26} className="text-white" strokeWidth={2.5} />
                  </button>
                  <span className="text-[10px] font-semibold text-blue-600 mt-1">Lapor</span>
                </div>
              );
            }

            const active = isActive(item.path);
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-0.5 min-w-[56px] py-1
                  active:scale-95 transition-transform duration-150"
              >
                <div
                  className={`w-10 h-8 flex items-center justify-center rounded-full transition-all duration-200 ${
                    active ? 'bg-blue-50' : ''
                  }`}
                >
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.5 : 1.5}
                    className={active ? 'text-blue-600' : 'text-gray-400'}
                  />
                </div>
                <span
                  className={`text-[10px] font-semibold transition-colors duration-200 ${
                    active ? 'text-blue-600' : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
