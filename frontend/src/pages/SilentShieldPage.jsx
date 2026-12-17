import { useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Clock,
  EyeOff,
  Lock,
  MapPin,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import PreviewBanner from '../components/ui/PreviewBanner';
import { useApp } from '../context/useApp';

export default function SilentShieldPage() {
  const {
    consentSettings,
    updateConsent,
    locationState,
    sosState,
    triggerSosPreview,
    escalateSosPreview,
    acknowledgeSosPreview,
    resolveSosPreview,
    guardians,
    alerts,
  } = useApp();

  const [overrideLocationForSos, setOverrideLocationForSos] = useState(true);
  const isSosActive = sosState.status === 'ACTIVE' || sosState.status === 'ESCALATED';

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0cbd5] bg-[#fdf1f3] px-3.5 py-1 text-xs font-semibold text-[#981f41]">
            <Lock className="h-3.5 w-3.5" />
            Deterministic Emergency Path &bull; Zero AI Used
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">SilentShield SOS</h1>
          <p className="mt-1 text-sm text-[#5c436b]">
            Quick emergency assistance when you need it—with discreet mode, consent-first location sharing, and clear
            guardian escalation.
          </p>
        </div>

        <PreviewBanner text="SOS dispatch, acknowledgements, and escalations run in local session preview until wired to /api/alerts and FCM." />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card tone="blush" className="lg:col-span-6">
            <CardHeader
              title="Quick SOS Console"
              subtitle="One-tap deterministic alert activation"
              badge={isSosActive ? sosState.status : 'Standby'}
            />

            <div className="flex flex-col items-center rounded-3xl border border-[#f0cbd5] bg-white/85 p-6 text-center">
              <button
                type="button"
                onClick={() =>
                  isSosActive
                    ? resolveSosPreview()
                    : triggerSosPreview({
                        discreet: consentSettings.discreetSosMode,
                        includeLocationOverride: overrideLocationForSos,
                      })
                }
                className={`flex h-40 w-40 flex-col items-center justify-center rounded-full text-white transition-all duration-300 hover:scale-105 cursor-pointer ${
                  isSosActive
                    ? 'bg-emerald-600 shadow-xl shadow-emerald-600/30'
                    : 'bg-gradient-to-br from-[#c93b63] via-[#b82d53] to-[#8f1d3e] shadow-xl shadow-[#b82d53]/35 animate-sos-pulse'
                }`}
              >
                {isSosActive ? <ShieldCheck className="h-11 w-11" /> : <ShieldAlert className="h-11 w-11" />}
                <span className="mt-2 text-lg font-extrabold tracking-wide">
                  {isSosActive ? 'END / SAFE' : consentSettings.discreetSosMode ? 'SILENT SOS' : 'ACTIVATE SOS'}
                </span>
                <span className="text-[11px] opacity-90">
                  {isSosActive ? `Since ${sosState.triggeredAt}` : 'Deterministic Trigger'}
                </span>
              </button>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {!isSosActive ? (
                  <Button
                    variant="primary"
                    size="sm"
                    icon={EyeOff}
                    onClick={() =>
                      triggerSosPreview({
                        discreet: true,
                        includeLocationOverride: overrideLocationForSos,
                      })
                    }
                  >
                    Trigger Discreet Alert
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="danger"
                      size="sm"
                      icon={AlertTriangle}
                      disabled={sosState.status === 'ESCALATED'}
                      onClick={escalateSosPreview}
                    >
                      {sosState.status === 'ESCALATED' ? 'Escalated' : 'Escalate Now'}
                    </Button>
                    <Button variant="outline" size="sm" icon={CheckCircle2} onClick={resolveSosPreview}>
                      Mark Safe
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <label className="flex items-center justify-between rounded-2xl border border-[#eadff5] bg-white/90 px-4 py-3 cursor-pointer hover:bg-white">
                <div className="flex items-center gap-3">
                  <EyeOff className="h-4 w-4 text-[#662e82]" />
                  <div>
                    <p className="text-sm font-semibold text-[#2a1735]">Discreet / Silent Mode</p>
                    <p className="text-xs text-[#6d527d]">Suppress loud audio alerts when triggering SOS.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={consentSettings.discreetSosMode}
                  onChange={(e) => updateConsent({ discreetSosMode: e.target.checked })}
                  className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl border border-[#eadff5] bg-white/90 px-4 py-3 cursor-pointer hover:bg-white">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#c47488]" />
                  <div>
                    <p className="text-sm font-semibold text-[#2a1735]">Include Location During Active SOS</p>
                    <p className="text-xs text-[#6d527d]">
                      Consent: {consentSettings.locationSharingEnabled ? 'Enabled' : 'Paused unless SOS override checked'}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={overrideLocationForSos}
                  onChange={(e) => setOverrideLocationForSos(e.target.checked)}
                  className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                />
              </label>
            </div>
          </Card>

          <Card tone="lavender" className="lg:col-span-6">
            <CardHeader
              title="Guardian Acknowledgement & Escalation"
              subtitle="Live status of your trusted contact dispatch tiers"
            />

            <div className="rounded-2xl border border-[#e3d3f4] bg-white/90 p-4 text-xs text-[#5c436b] space-y-1">
              <p className="font-semibold text-[#2a1735]">Active Coordinates Snapshot</p>
              <p>
                {consentSettings.locationSharingEnabled || (isSosActive && sosState.sharedLocationIncluded)
                  ? `${locationState.coords.label} (${locationState.coords.lat}, ${locationState.coords.lng})`
                  : 'Coordinates withheld—location sharing consent is currently off.'}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {guardians.map((g) => {
                const acked = sosState.acknowledgedGuardians.includes(g.name);
                return (
                  <div
                    key={g.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e3d3f4] bg-white/90 p-3.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#361647] px-2.5 py-0.5 text-[10px] font-bold text-[#fdece4]">
                          Tier {g.priority}
                        </span>
                        <p className="text-sm font-semibold text-[#2a1735]">{g.name}</p>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6d527d]">
                        {g.relation} &bull; {g.phone}
                      </p>
                    </div>

                    {isSosActive ? (
                      acked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Acknowledged
                        </span>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          icon={BellRing}
                          onClick={() => acknowledgeSosPreview(g.name)}
                        >
                          Simulate Ack
                        </Button>
                      )
                    ) : (
                      <span className="text-xs text-[#6d527d]">{g.lastAckStatus}</span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#d8c4f0] bg-white/85 p-4 text-xs text-[#361647]">
              <div className="flex items-center gap-2 font-semibold">
                <Clock className="h-4 w-4 text-[#662e82]" />
                <span>Escalation Policy</span>
              </div>
              <p className="mt-1 text-[#5c436b]">
                If Tier-1 contacts do not acknowledge within 90 seconds, SilentShield escalates to Tier-2 contacts and
                optionally your CampusRakshak desk.
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="SilentShield Alert History" subtitle="Recent drills, check-ins, and session triggers" />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#eadff5] text-xs uppercase text-[#7d628c]">
                  <th className="py-2.5 pr-4">Alert Type</th>
                  <th className="py-2.5 pr-4">Timestamp</th>
                  <th className="py-2.5 pr-4">Location Handling</th>
                  <th className="py-2.5 pr-4">Acknowledged By</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2eafb]">
                {alerts.map((al) => (
                  <tr key={al.id} className="hover:bg-[#fdf9f6]">
                    <td className="py-3 pr-4 font-semibold text-[#2a1735]">{al.type}</td>
                    <td className="py-3 pr-4 text-xs text-[#5c436b]">{al.timestamp}</td>
                    <td className="py-3 pr-4 text-xs text-[#5c436b]">{al.locationNote}</td>
                    <td className="py-3 pr-4 text-xs text-[#5c436b]">{al.acknowledgedBy}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          al.status === 'ACTIVE' || al.status === 'ESCALATED'
                            ? 'bg-rose-100 text-[#981f41]'
                            : al.status === 'ACKNOWLEDGED'
                            ? 'bg-[#f6f1fc] text-[#662e82]'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {al.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
