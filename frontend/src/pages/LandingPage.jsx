import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import { MODULES_META } from '../data/mockData';
import { useApp } from '../context/useApp';

import heroWalkingImg from '../assets/images/hero-walking-freely.jpeg';
import communityWomenImg from '../assets/images/community-women-together.jpg';
import travelJourneyImg from '../assets/images/travel-phone-journey.jpg';
import campusPathwayImg from '../assets/images/campus-pathway.jpg';
import supportingWomenImg from '../assets/images/supporting-women.jpg';

const MODULE_ICONS = {
  'raksha-ai': Bot,
  silentshield: ShieldAlert,
  saferoute: MapPin,
  guardians: Users,
  campus: Building2,
  safesense: Activity,
};

const MODULE_CARD_THEMES = {
  'raksha-ai': {
    surface: 'bg-gradient-to-br from-[#f6f1fc] via-white to-[#ebe1f8] border-[#dccaf2]',
    iconBox: 'bg-[#662e82] text-white shadow-md shadow-[#662e82]/20',
    badge: 'bg-white/90 text-[#5a2575] border-[#d8c4f0]',
    preview: (
      <div className="mt-4 rounded-2xl border border-[#e3d3f4] bg-white/85 p-3 text-xs text-[#4a2f59]">
        <p className="font-semibold text-[#361647]">&ldquo;Evening commute tips?&rdquo;</p>
        <p className="mt-1 text-[11px] text-[#6d527d]">
          3 calm steps prepared &bull; Guidance stays separate from SOS.
        </p>
      </div>
    ),
  },
  silentshield: {
    surface: 'bg-gradient-to-br from-[#fdf1f3] via-white to-[#fae2e8] border-[#f0cbd5]',
    iconBox: 'bg-gradient-to-br from-[#b82d53] to-[#981f41] text-white shadow-md shadow-[#b82d53]/25',
    badge: 'bg-white/90 text-[#981f41] border-[#efc2ce]',
    preview: (
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#f2ced8] bg-white/85 px-3.5 py-2.5 text-xs">
        <span className="font-semibold text-[#6f1c35]">Deterministic SOS Ready</span>
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </div>
    ),
  },
  saferoute: {
    surface: 'bg-gradient-to-br from-[#fef4ed] via-white to-[#fde8dc] border-[#f4d4c3]',
    iconBox: 'bg-gradient-to-br from-[#c47488] to-[#8f4c69] text-white shadow-md shadow-[#c47488]/20',
    badge: 'bg-white/90 text-[#7d3b4d] border-[#f1d1c4]',
    preview: (
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#f3d8cb] bg-white/85 px-3.5 py-2.5 text-xs text-[#4a2f59]">
        <span className="font-semibold">Well-Lit Corridor A</span>
        <span className="rounded-full bg-[#fef0e8] px-2.5 py-0.5 text-[11px] font-semibold text-[#9b4b38]">
          4 Infra Points
        </span>
      </div>
    ),
  },
  guardians: {
    surface: 'bg-gradient-to-br from-[#3a184d] via-[#4d2266] to-[#662e82] border-[#662e82] text-white',
    iconBox: 'bg-white/15 text-[#f7e7ef] ring-1 ring-white/25',
    badge: 'bg-white/15 text-[#f9e8f1] border-white/20',
    dark: true,
    preview: (
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white backdrop-blur-sm">
        <div className="flex -space-x-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e5d4fa] text-[10px] font-bold text-[#361647] ring-2 ring-[#4d2266]">
            MS
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fdece4] text-[10px] font-bold text-[#361647] ring-2 ring-[#4d2266]">
            RV
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f4ccd8] text-[10px] font-bold text-[#361647] ring-2 ring-[#4d2266]">
            KR
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#f2e4fc]">3 Guardians Connected</span>
      </div>
    ),
  },
  campus: {
    surface: 'bg-gradient-to-br from-[#fdf9f6] via-white to-[#f6f1fc] border-[#e4d6f4]',
    iconBox: 'bg-[#4c2164] text-white shadow-md shadow-[#4c2164]/20',
    badge: 'bg-[#f6f1fc] text-[#4c2164] border-[#d8c4f0]',
    preview: (
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#e7daf5] bg-white/85 flex items-center gap-3 p-2">
        <img
          src={campusPathwayImg}
          alt="Sunlit modern campus walkway"
          className="h-11 w-14 rounded-xl object-cover shrink-0"
        />
        <div className="text-[11px] leading-snug text-[#4a2f59]">
          <p className="font-semibold text-[#2a1735]">Hostel Escort &amp; Zones</p>
          <p className="text-[#6d527d]">24/7 verified campus resources</p>
        </div>
      </div>
    ),
  },
  safesense: {
    surface: 'bg-gradient-to-br from-[#f8f1fc] via-[#fdf9f6] to-[#fdf0f3] border-[#e4d3f2]',
    iconBox: 'bg-gradient-to-br from-[#7c4dff] to-[#b34d68] text-white shadow-md shadow-[#7c4dff]/20',
    badge: 'bg-white/90 text-[#5a2575] border-[#d8c4f0]',
    preview: (
      <div className="mt-4 rounded-2xl border border-[#e5d6f4] bg-white/85 p-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#4a2f59]">
          <span>Community Observations</span>
          <span className="text-[#662e82]">Anonymized</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f2eafb]">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#7c4dff] via-[#c47488] to-[#f4a595]" />
        </div>
      </div>
    ),
  },
};

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Your Circle & Consent',
    desc: 'Invite trusted family, friends, or hostel wardens and decide exactly when location sharing is active.',
  },
  {
    step: '02',
    title: 'Move with Route & Campus Clarity',
    desc: 'Preview well-lit avenues, nearby hospitals, transit hubs, and anonymized community awareness on SafeRoute.',
  },
  {
    step: '03',
    title: 'Immediate Support Without Delay',
    desc: 'SilentShield activates deterministically in one tap—never waiting on AI—notifying your trusted network.',
  },
  {
    step: '04',
    title: 'Everyday Confidence with Raksha AI',
    desc: 'Get calm preventive travel tips, structured summaries, and report categorization whenever you want it.',
  },
];

export default function LandingPage() {
  const { notify } = useApp();
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (contactForm.message.trim().length < 10) {
      errs.message = 'Message should be at least 10 characters.';
    }

    setContactErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setContactSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
    notify({
      title: 'Message received',
      message: 'Thank you for reaching out. Your inquiry was validated in this frontend preview.',
      variant: 'success',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf9f6] text-[#2a1735]">
      <Navbar />

      {/* Warm Editorial Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fdf9f6] via-[#f6f1fc] to-[#fdeee6] animate-gradient-aura border-b border-[#eadff5]">
        {/* Ambient soft glowing blobs */}
        <div
          className="pointer-events-none absolute -top-24 -left-16 h-96 w-96 rounded-full bg-[#e6d2fa]/55 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-0 h-[28rem] w-[28rem] rounded-full bg-[#f8d7df]/55 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8c4f0] bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#5a2575] shadow-xs backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#c47488]" />
              <span>Your Freedom. Your Safety. Your Power.</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#2a1735] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Walk Freely.{' '}
              <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#662e82] via-[#9e4770] to-[#c47488] bg-clip-text text-transparent">
                Live Fearlessly.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5c436b] sm:text-lg">
              Your safety companion for every journey. Stay connected, feel confident, and take control of your safety
              with RakshaVerse.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#modules">
                <Button variant="purple" size="xl" iconRight={ArrowRight}>
                  Explore RakshaVerse
                </Button>
              </a>
              <Link to="/register">
                <Button variant="outline" size="xl">
                  Get Started
                </Button>
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#5c436b]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#662e82]" /> Deterministic SOS (Zero AI delay)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#c47488]" /> Consent-first location sharing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-[#662e82]" /> OpenStreetMap route clarity
              </span>
            </div>
          </motion.div>

          {/* Hero Photograph + Floating Glassmorphic Safety Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#e7d6f7] via-white to-[#fadcd6] p-3 shadow-[0_25px_70px_-20px_rgba(76,33,100,0.28)]">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src={heroWalkingImg}
                  alt="Confident woman walking freely down a sunlit, well-lit city avenue"
                  className="h-[340px] w-full object-cover object-center sm:h-[430px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1735]/35 via-transparent to-transparent" />
              </div>

              {/* Floating Top-Left Trusted Contact Card */}
              <div className="animate-float-slow glass-surface absolute -left-2 top-6 hidden sm:flex items-center gap-3 rounded-2xl border border-white/70 px-4 py-3 shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#662e82] to-[#c47488] text-white">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2a1735]">Guardian Circle Active</p>
                  <p className="text-[11px] text-[#6d527d]">Meera &amp; Riya &bull; Consent Verified</p>
                </div>
              </div>

              {/* Floating Bottom-Right Live Safety Companion Card */}
              <div className="glass-surface mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-2xl border border-white/80 p-4 shadow-xl sm:w-72">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-[#2a1735]">Evening Journey Companion</span>
                  </div>
                  <span className="rounded-full bg-[#f6f1fc] px-2 py-0.5 text-[10px] font-semibold text-[#662e82]">
                    SafeRoute
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#5c436b]">
                  Well-Lit Avenue &bull; 4 public safety points within 400m
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#eadff5] pt-2.5">
                  <span className="text-[11px] font-semibold text-[#981f41]">SilentShield on standby</span>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#662e82] hover:text-[#b34d68]"
                  >
                    Open <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Six Distinct Feature Cards */}
      <section id="modules" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-4 py-1 text-xs font-semibold text-[#662e82]">
            <Shield className="h-3.5 w-3.5 text-[#c47488]" />
            Six Empowering Modules
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2a1735] sm:text-4xl">
            Thoughtfully crafted for{' '}
            <span className="font-serif-editorial italic font-semibold text-[#662e82]">every step</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5c436b]">
            Each RakshaVerse capability works seamlessly together—giving you calm clarity before you leave, support in
            transit, and instant help when needed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES_META.map((mod, idx) => {
            const Icon = MODULE_ICONS[mod.id] || Shield;
            const theme = MODULE_CARD_THEMES[mod.id] || MODULE_CARD_THEMES['raksha-ai'];

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group flex flex-col justify-between rounded-3xl border p-6 shadow-[0_14px_38px_-18px_rgba(54,22,71,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-18px_rgba(102,46,130,0.28)] ${theme.surface}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${theme.iconBox}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${theme.badge}`}>
                      {mod.badge}
                    </span>
                  </div>

                  <h3 className={`mt-5 text-xl font-bold ${theme.dark ? 'text-white' : 'text-[#2a1735]'}`}>
                    {mod.name}
                  </h3>
                  <p className={`mt-1.5 text-sm font-medium ${theme.dark ? 'text-[#f4e8fc]' : 'text-[#361647]'}`}>
                    {mod.shortDesc}
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed ${theme.dark ? 'text-[#dfc8ef]' : 'text-[#6d527d]'}`}>
                    {mod.detail}
                  </p>

                  {theme.preview}
                </div>

                <Link
                  to={mod.path}
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5 ${
                    theme.dark ? 'text-[#fdece4] hover:text-white' : 'text-[#662e82] hover:text-[#b34d68]'
                  }`}
                >
                  <span>Explore feature</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section with Editorial Photography */}
      <section
        id="how-it-works"
        className="border-y border-[#eadff5] bg-gradient-to-br from-[#f7f1fc] via-[#fdf9f6] to-[#fdf1f3] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ecc4d0] bg-white px-3.5 py-1 text-xs font-semibold text-[#981f41]">
                Calm by Design
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#2a1735] sm:text-4xl">
                Designed to feel reassuring,{' '}
                <span className="font-serif-editorial italic font-semibold text-[#662e82]">never overwhelming</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c436b]">
                Whether walking across campus at dusk or commuting home across the city, RakshaVerse adapts quietly to
                your routine.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="overflow-hidden rounded-3xl border border-white shadow-md">
                  <img
                    src={travelJourneyImg}
                    alt="Woman checking route calmly on her phone during city travel"
                    className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-3xl border border-white shadow-md mt-5">
                  <img
                    src={campusPathwayImg}
                    alt="Welcoming sunlit college campus pathway"
                    className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-[#e6d7f4] bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#662e82] to-[#c47488] text-xs font-bold text-white shadow-sm">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#2a1735]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c436b]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About & Community Section */}
      <section id="about" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 relative">
            <div className="grid gap-4 sm:grid-cols-12 items-end">
              <div className="sm:col-span-7 overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
                <img
                  src={communityWomenImg}
                  alt="Two women walking together happily down a sunlit street"
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
                <img
                  src={supportingWomenImg}
                  alt="Women supporting and encouraging each other outdoors"
                  className="h-56 sm:h-64 w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-2xl border border-[#e3d3f4] bg-white/95 px-5 py-3.5 shadow-lg backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="h-5 w-5 text-[#c47488]" />
                <div>
                  <p className="text-xs font-bold text-[#2a1735]">Built with Women &amp; Campuses</p>
                  <p className="text-[11px] text-[#6d527d]">Consent-based sharing &bull; Anonymized insights</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
              About &amp; Community
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2a1735] sm:text-4xl leading-tight">
              &ldquo;Safety is not about limiting freedom.{' '}
              <span className="font-serif-editorial italic font-semibold text-[#662e82]">
                It&apos;s about making freedom possible.&rdquo;
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5c436b]">
              True empowerment means stepping out without second-guessing your route or feeling watched. RakshaVerse
              connects personal safety tools, trusted family and friends, infrastructure-aware maps, and community
              awareness into one warm, respectful space.
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e7daf5] bg-white p-4">
                <p className="text-sm font-bold text-[#2a1735]">You Hold the Keys</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6d527d]">
                  Location sharing never activates silently without your explicit consent and automatic time expiry.
                </p>
              </div>
              <div className="rounded-2xl border border-[#f2d2db] bg-[#fdf4f6] p-4">
                <p className="text-sm font-bold text-[#2a1735]">Honest Route Clarity</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6d527d]">
                  SafeRoute highlights available infrastructure and community context—without overpromising.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Campus Onboarding */}
      <section id="contact" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2.25rem] border border-[#e5d7f4] bg-gradient-to-br from-[#f7f0fc] via-white to-[#fdeee6] p-6 sm:p-10 lg:grid-cols-12 shadow-[0_20px_60px_-25px_rgba(76,33,100,0.2)]">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#662e82] border border-[#d8c4f0]">
                Get in Touch
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">
                Bring RakshaVerse to your campus or community
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c436b]">
                Have questions about CampusRakshak onboarding, partnerships, or privacy design? Send us a note.
              </p>
            </div>

            <div className="mt-8 space-y-3 text-sm text-[#4a2f59]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#662e82] shadow-xs">
                  <Mail className="h-4 w-4" />
                </div>
                <span>care@rakshaverse.example</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#c47488] shadow-xs">
                  <Phone className="h-4 w-4" />
                </div>
                <span>National Helplines: 1091 / 112 (24/7)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-[#eadff5] bg-white/95 p-6 shadow-sm">
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#361647]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Priya Nair"
                    className="mt-1.5 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-4 py-2.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#662e82]/15"
                  />
                  {contactErrors.name && <p className="mt-1 text-xs text-[#b82d53]">{contactErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#361647]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="priya@university.edu"
                    className="mt-1.5 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-4 py-2.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#662e82]/15"
                  />
                  {contactErrors.email && <p className="mt-1 text-xs text-[#b82d53]">{contactErrors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#361647]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share how your campus or community would like to collaborate..."
                  className="mt-1.5 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-4 py-2.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#662e82]/15"
                />
                {contactErrors.message && <p className="mt-1 text-xs text-[#b82d53]">{contactErrors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[#6d527d]">We respect your privacy and never share contact details.</p>
                <Button type="submit" variant="purple" icon={Send}>
                  Send Message
                </Button>
              </div>

              {contactSubmitted && (
                <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                  Thank you! Your message passed validation and was recorded in this preview session.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
