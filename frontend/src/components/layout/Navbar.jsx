import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShieldAlert, Sparkles, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import { useApp } from '../../context/useApp';

export default function Navbar({ onToggleSidebar, isAppShell = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { sosState, user } = useApp();

  if (isAppShell) {
    return (
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#eadff5] bg-[#fdf9f6]/90 px-4 sm:px-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Open navigation menu"
            className="rounded-xl p-2 text-[#4c2164] hover:bg-[#f6f1fc] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="lg:hidden">
            <BrandLogo to="/dashboard" darkText size="sm" />
          </div>
          <div className="hidden lg:flex items-center gap-2.5 text-xs font-medium text-[#6d527d]">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            <span>Personal Safety Companion</span>
            <span className="text-[#cbb2ea]">/</span>
            <span className="font-semibold text-[#2a1735] capitalize">
              {pathname.replace('/', '').replace('-', ' ') || 'Dashboard'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {sosState.status === 'ACTIVE' || sosState.status === 'ESCALATED' ? (
            <Link
              to="/silentshield"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#b82d53] px-3.5 py-1.5 text-xs font-bold text-white shadow-md animate-pulse"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>SOS {sosState.status}</span>
            </Link>
          ) : (
            <Link to="/silentshield">
              <Button variant="danger" size="sm" icon={ShieldAlert}>
                Quick SOS
              </Button>
            </Link>
          )}

          <Link
            to="/profile"
            className="flex items-center gap-2.5 rounded-full border border-[#e3d3f4] bg-white px-2.5 py-1.5 shadow-xs transition-all hover:border-[#662e82]/40 hover:bg-[#f6f1fc]"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#662e82] to-[#c47488] text-xs font-bold text-white">
              {user.fullName
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="hidden sm:block text-left leading-tight pr-1">
              <p className="text-xs font-semibold text-[#2a1735]">{user.fullName}</p>
              <p className="text-[10px] text-[#7d628c]">Profile &amp; Consent</p>
            </div>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#eadff5]/80 bg-[#fdf9f6]/90 text-[#2a1735] backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo to="/" darkText />

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4c2164]">
          <a href="#modules" className="transition-colors hover:text-[#b34d68]">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-[#b34d68]">
            How It Works
          </a>
          <a href="#about" className="transition-colors hover:text-[#b34d68]">
            Community
          </a>
          <a href="#contact" className="transition-colors hover:text-[#b34d68]">
            Contact
          </a>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f6f1fc] px-3.5 py-1.5 text-xs font-semibold text-[#662e82] border border-[#d8c4f0] transition-colors hover:bg-[#ebe1f8]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="purple" size="sm">
              Get Started
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-xl p-2 text-[#4c2164] hover:bg-[#f6f1fc] md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#eadff5] bg-[#fdf9f6] px-4 py-4 md:hidden animate-fade-in-up">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#361647]">
            <a href="#modules" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#662e82]">
              Features
            </a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#662e82]">
              How It Works
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#662e82]">
              About &amp; Community
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#662e82]">
              Contact
            </a>
            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="py-1 font-semibold text-[#662e82]">
              Open Safety Dashboard
            </Link>
            <div className="mt-2 flex gap-2.5">
              <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Link to="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="purple" size="sm" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
