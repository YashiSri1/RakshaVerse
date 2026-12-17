import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  Bot,
  Building2,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  MapPin,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import { useApp } from '../../context/useApp';

const NAV_ITEMS = [
  { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { label: 'SilentShield SOS', path: '/silentshield', icon: ShieldAlert },
  { label: 'SafeRoute', path: '/saferoute', icon: MapPin },
  { label: 'Guardian Circle', path: '/guardians', icon: Users },
  { label: 'Raksha AI', path: '/raksha-ai', icon: Bot },
  { label: 'CampusRakshak', path: '/campus', icon: Building2 },
  { label: 'SafeSense', path: '/safesense', icon: Activity },
  { label: 'Profile & Settings', path: '/profile', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { logout } = useApp();

  const handleLogout = async () => {
    await logout();
    onClose();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#240f30]/40 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#e7daf5] bg-gradient-to-b from-[#fdf9f6] via-[#f8f3fd] to-[#fdf2f4] text-[#2a1735] transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#eadff5] px-5">
          <BrandLogo to="/" darkText />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-xl p-1.5 text-[#6d527d] hover:bg-[#ebe1f8] lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-4">
          <div className="rounded-2xl border border-[#e3d3f4] bg-white/80 p-3.5 shadow-xs">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#662e82]">
              <HeartHandshake className="h-3.5 w-3.5 text-[#c47488]" />
              <span>Your Freedom. Your Power.</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#6d527d]">
              Consent-first protection crafted for confident everyday journeys.
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 pb-4">
          {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#5a2575] to-[#7c3f99] text-white shadow-md shadow-[#662e82]/25'
                    : 'text-[#4a2f59] hover:bg-white hover:text-[#2a1735] hover:shadow-xs'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#eadff5] p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#662e82] transition-colors hover:bg-white cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-[#c47488]" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
