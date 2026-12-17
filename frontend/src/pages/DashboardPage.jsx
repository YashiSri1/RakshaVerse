import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Bell,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Lock,
  MapPin,
  Navigation,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader, StatCard } from '../components/ui/Card';
import LeafletMap from '../components/ui/LeafletMap';
import Modal from '../components/ui/Modal';
import PreviewBanner from '../components/ui/PreviewBanner';
import { useApp } from '../context/useApp';
import { MODULES_META, SAMPLE_INFRASTRUCTURE, SAMPLE_ROUTES } from '../data/mockData';

const MODULE_ICONS = {
  'raksha-ai': Bot,
  silentshield: ShieldAlert,
  saferoute: MapPin,
  guardians: Users,
  campus: Building2,
  safesense: Activity,
};

const MODULE_TILES = {
  'raksha-ai': 'from-[#f6f1fc] to-[#ebe1f8] border-[#dccaf2]',
  silentshield: 'from-[#fdf1f3] to-[#fae2e8] border-[#f0cbd5]',
  saferoute: 'from-[#fef4ed] to-[#fde8dc] border-[#f4d4c3]',
  guardians: 'from-[#f6f1fc] to-[#fdf1f3] border-[#e4d2f0]',
  campus: 'from-[#fdf9f6] to-[#f3ebfc] border-[#e4d6f4]',
  safesense: 'from-[#f9f2fc] to-[#fef0e8] border-[#e7d6f1]',
};

export default function DashboardPage() {
  const {
    user,
    consentSettings,
    updateConsent,
    locationState,
    requestLiveLocation,
    sosState,
    triggerSosPreview,
    resolveSosPreview,
    guardians,
    alerts,
  } = useApp();

  const [sosModalOpen, setSosModalOpen] = useState(false);
  const isSosActive = sosState.status === 'ACTIVE' || sosState.status === 'ESCALATED';

  const mapPolylines = useMemo(
    () => [
      {
        coordinates: SAMPLE_ROUTES[0].coordinates,
        color: '#662e82',
        selected: true,
        label: SAMPLE_ROUTES[0].name,
      },
    ],
    []
  );

  const mapMarkers = useMemo(() => {
    const userDot = {
      lat: locationState.coords.lat,
      lng: locationState.coords.lng,
      color: '#b82d53',
      radius: 9,
      popup: `<strong>Your Location</strong><br/>${locationState.coords.label}`,
    };
    const infraDots = SAMPLE_INFRASTRUCTURE.slice(0, 3).map((inf) => ({
      lat: inf.lat,
      lng: inf.lng,
      color: '#662e82',
      radius: 6,
      popup: `<strong>${inf.name}</strong><br/>${inf.category}`,
    }));
    return [userDot, ...infraDots];
  }, [locationState.coords]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <PreviewBanner />

        {/* Personalized Welcome & Sculpted SOS Companion */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#e3d2f4] bg-gradient-to-br from-[#4d2065] via-[#662e82] to-[#9b5073] p-6 sm:p-8 text-white shadow-[0_22px_55px_-20px_rgba(76,33,100,0.4)] lg:col-span-7 flex flex-col justify-between">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#fdece4]/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#fdf9f6] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#fdece4]" />
                  <span>Your Freedom. Your Safety. Your Power.</span>
                </span>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  <span>{user.hostelBlock}</span>
                </Link>
              </div>

              <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back,{' '}
                <span className="font-serif-editorial italic font-semibold text-[#fdece4]">
                  {user.fullName.split(' ')[0]}
                </span>
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#f2e5fb]">
                Your companion for confident everyday journeys at {user.campus}. Location sharing remains off until you
                explicitly enable consent.
              </p>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              <Link to="/saferoute">
                <Button variant="cyan" size="md" icon={Compass}>
                  Explore SafeRoute
                </Button>
              </Link>
              <Link to="/raksha-ai">
                <Button variant="outlineLight" size="md" icon={Bot}>
                  Ask Raksha AI
                </Button>
              </Link>
            </div>
          </div>

          {/* Large Attractive SOS Trigger */}
          <Card
            tone="blush"
            className="lg:col-span-5 flex flex-col items-center justify-center text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#efc2ce] bg-white px-3.5 py-1 text-xs font-semibold text-[#981f41]">
              <Lock className="h-3 w-3" />
              Deterministic SOS &bull; Zero AI Delay
            </span>

            <button
              type="button"
              onClick={() => (isSosActive ? resolveSosPreview() : setSosModalOpen(true))}
              className={`mt-5 flex h-36 w-36 flex-col items-center justify-center rounded-full text-white transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#e8a8ba] cursor-pointer ${
                isSosActive
                  ? 'bg-emerald-600 shadow-xl shadow-emerald-600/30'
                  : 'bg-gradient-to-br from-[#c93b63] via-[#b82d53] to-[#8f1d3e] shadow-xl shadow-[#b82d53]/35 animate-sos-pulse'
              }`}
            >
              <ShieldAlert className="h-10 w-10" />
              <span className="mt-1.5 text-lg font-extrabold tracking-wide">
                {isSosActive ? 'MARK SAFE' : 'SOS'}
              </span>
              <span className="text-[11px] font-medium opacity-90">
                {isSosActive ? `Status: ${sosState.status}` : 'Tap for Assistance'}
              </span>
            </button>

            <p className="mt-4 max-w-xs text-xs text-[#5c436b]">
              {isSosActive
                ? `Alert active since ${sosState.triggeredAt}. Tap above to close or manage in SilentShield.`
                : 'Immediately notifies your primary Guardian Circle with optional consent location.'}
            </p>
            <Link
              to="/silentshield"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#662e82] hover:text-[#b34d68]"
            >
              <span>SilentShield Controls</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>
        </div>

        {/* Safety Journey Overview */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Safety Journey"
            value={isSosActive ? sosState.status : 'Calm & Ready'}
            hint={isSosActive ? 'Emergency workflow active' : 'All systems on standby'}
            icon={ShieldCheck}
            tone={isSosActive ? 'rose' : 'emerald'}
          />
          <StatCard
            label="Location Consent"
            value={consentSettings.locationSharingEnabled ? 'Active' : 'Private'}
            hint={
              consentSettings.locationSharingEnabled
                ? `Auto-expires in ${consentSettings.autoExpireMinutes}m`
                : 'Opt-in required to share'
            }
            icon={MapPin}
            tone="cyan"
          />
          <StatCard
            label="Trusted Circle"
            value={guardians.length}
            hint={`${guardians.filter((g) => g.locationAccess).length} permitted for live share`}
            icon={Users}
            tone="purple"
          />
          <StatCard
            label="Recent Alerts"
            value={alerts.length}
            hint="Drills & check-ins logged"
            icon={Bell}
            tone="navy"
          />
        </div>

        {/* Interactive Map Preview + Current Location + Trusted Contacts */}
        <div className="grid gap-6 lg:grid-cols-12">
          <Card tone="lavender" className="lg:col-span-7">
            <CardHeader
              title="Interactive Map & Current Location"
              subtitle="Live corridor preview with nearby public safety points"
              badge={locationState.isLiveGps ? 'Live GPS' : 'Sample Preview'}
              action={
                <Link to="/saferoute">
                  <Button variant="outline" size="sm">
                    Full Map
                  </Button>
                </Link>
              }
            />

            <LeafletMap
              center={[28.6245, 77.215]}
              zoom={13}
              polylines={mapPolylines}
              markers={mapMarkers}
              heightClass="h-60 sm:h-64"
            />

            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#e3d3f4] bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#662e82]" />
                <div>
                  <p className="text-sm font-semibold text-[#2a1735]">{locationState.coords.label}</p>
                  <p className="text-xs text-[#6d527d]">
                    Lat: {locationState.coords.lat} &bull; Lng: {locationState.coords.lng} (&plusmn;
                    {locationState.coords.accuracyMeters}m)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-xs font-medium text-[#361647] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentSettings.locationSharingEnabled}
                    onChange={(e) => updateConsent({ locationSharingEnabled: e.target.checked })}
                    className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                  />
                  <span>Consent Active</span>
                </label>

                <Button
                  variant="outline"
                  size="sm"
                  icon={MapPin}
                  disabled={locationState.isFetching}
                  onClick={requestLiveLocation}
                >
                  {locationState.isFetching ? 'Locating...' : 'Use Browser GPS'}
                </Button>
              </div>
            </div>
            {locationState.error && (
              <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                {locationState.error}
              </p>
            )}
          </Card>

          {/* Trusted Contacts & Profile Summary */}
          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader
                title="Trusted Contacts"
                subtitle="People notified when you ask for support"
                action={
                  <Link to="/guardians">
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </Link>
                }
              />
              <div className="space-y-3">
                {guardians.slice(0, 3).map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#eadff5] bg-[#fdf9f6] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#662e82] to-[#c47488] text-xs font-bold text-white">
                        P{g.priority}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2a1735]">
                          {g.name} <span className="text-xs font-normal text-[#7d628c]">({g.relation})</span>
                        </p>
                        <p className="text-xs text-[#6d527d]">{g.phone}</p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        g.locationAccess
                          ? 'bg-[#f6f1fc] text-[#662e82] border border-[#d8c4f0]'
                          : 'bg-[#fef0e8] text-[#9b4b38] border border-[#f4d4c3]'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {g.locationAccess ? 'Location On' : 'Alert Only'}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card tone="peach">
              <CardHeader
                title="Recent Notifications"
                subtitle="Your safety timeline"
                action={
                  <Link to="/silentshield" className="text-xs font-semibold text-[#662e82] hover:text-[#b34d68]">
                    View all
                  </Link>
                }
              />
              <div className="space-y-2.5">
                {alerts.slice(0, 3).map((al) => (
                  <div key={al.id} className="rounded-2xl border border-white bg-white/90 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#2a1735]">{al.type}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          al.status === 'ACTIVE' || al.status === 'ESCALATED'
                            ? 'bg-rose-100 text-[#981f41]'
                            : al.status === 'ACKNOWLEDGED'
                            ? 'bg-[#f6f1fc] text-[#662e82]'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {al.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6d527d]">{al.timestamp}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Quick-Access Module Cards */}
        <Card>
          <CardHeader
            title="Your Safety Companion Suite"
            subtitle="Jump directly into any RakshaVerse feature"
            action={
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#662e82]">
                <HeartHandshake className="h-4 w-4 text-[#c47488]" />
                6 Modules Ready
              </span>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES_META.map((mod) => {
              const Icon = MODULE_ICONS[mod.id] || ShieldCheck;
              return (
                <Link
                  key={mod.id}
                  to={mod.path}
                  className={`group flex items-start gap-3.5 rounded-2xl border bg-gradient-to-br p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    MODULE_TILES[mod.id] || 'from-white to-[#f6f1fc] border-[#e4d6f4]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#361647] text-white transition-transform group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#2a1735] group-hover:text-[#662e82]">{mod.name}</p>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8d729d] group-hover:text-[#662e82]" />
                    </div>
                    <p className="mt-1 text-xs text-[#5c436b]">{mod.shortDesc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Deterministic SOS Modal */}
      <Modal
        isOpen={sosModalOpen}
        onClose={() => setSosModalOpen(false)}
        title="Confirm SilentShield SOS"
        subtitle="Deterministic emergency path—never depends on AI."
      >
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#f0cbd5] bg-[#fdf1f3] p-4 text-xs text-[#5c162b]">
            <p className="font-semibold">Immediate Safety Notice</p>
            <p className="mt-1 leading-relaxed">
              This triggers the SilentShield alert flow in your session preview. If you are in immediate physical
              danger, please call local emergency services (112 / 1091).
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-2.5">
            <Button variant="outline" onClick={() => setSosModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                triggerSosPreview({ discreet: true });
                setSosModalOpen(false);
              }}
            >
              Silent SOS
            </Button>
            <Button
              variant="danger"
              icon={ShieldAlert}
              onClick={() => {
                triggerSosPreview({ discreet: false });
                setSosModalOpen(false);
              }}
            >
              Activate Standard SOS
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
