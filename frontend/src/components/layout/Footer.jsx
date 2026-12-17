import { Link } from 'react-router-dom';
import { Globe, Mail, Share2 } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ compact = false }) {
  if (compact) {
    return (
      <footer className="border-t border-[#eadff5] bg-white/80 px-4 py-4 text-xs text-[#6d527d] sm:px-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p>
            <span className="font-semibold text-[#361647]">RakshaVerse</span> &mdash; Your Freedom. Your Safety. Your
            Power.
          </p>
          <p>SafeRoute provides informational context and does not guarantee personal safety.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#4c2164]/40 bg-gradient-to-b from-[#2b123a] to-[#1e0b29] text-[#eadff7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo to="/" darkText={false} showTagline size="lg" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#d9c7ea]">
              A thoughtful women&apos;s safety companion designed around freedom, trust, and everyday confidence—uniting
              deterministic SOS, consent-first location sharing, infrastructure-aware routes, and community care.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f3ebfc] transition-colors hover:bg-[#c47488] hover:border-[#c47488]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f3ebfc] transition-colors hover:bg-[#c47488] hover:border-[#c47488]"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#about"
                aria-label="Community Web"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f3ebfc] transition-colors hover:bg-[#c47488] hover:border-[#c47488]"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="mailto:care@rakshaverse.example"
                aria-label="Email RakshaVerse"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f3ebfc] transition-colors hover:bg-[#c47488] hover:border-[#c47488]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f3d5df]">Quick Links</h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#d9c7ea]">
              <li><a href="#modules" className="hover:text-white transition-colors">Explore Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f3d5df]">Ecosystem Features</h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#d9c7ea]">
              <li><Link to="/raksha-ai" className="hover:text-white transition-colors">Raksha AI</Link></li>
              <li><Link to="/silentshield" className="hover:text-white transition-colors">SilentShield</Link></li>
              <li><Link to="/saferoute" className="hover:text-white transition-colors">SafeRoute</Link></li>
              <li><Link to="/guardians" className="hover:text-white transition-colors">Guardian Circle</Link></li>
              <li><Link to="/campus" className="hover:text-white transition-colors">CampusRakshak</Link></li>
              <li><Link to="/safesense" className="hover:text-white transition-colors">SafeSense</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f3d5df]">Account &amp; Privacy</h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#d9c7ea]">
              <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">Privacy Policy &amp; Consent</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Safety Dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#cbb5df] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} RakshaVerse. Built for freedom, consent, and everyday confidence.</p>
          <p>In an immediate life-threatening emergency, always contact local emergency services (112 / 1091).</p>
        </div>
      </div>
    </footer>
  );
}
