import { useMemo, useState } from 'react';
import { Activity, EyeOff, Plus, TrendingDown } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import LeafletMap from '../components/ui/LeafletMap';
import PreviewBanner from '../components/ui/PreviewBanner';
import { SAMPLE_SAFESENSE_TRENDS } from '../data/mockData';
import { useApp } from '../context/useApp';
import supportingWomenImg from '../assets/images/supporting-women.jpg';

export default function SafeSensePage() {
  const { safeSenseReports, addSafeSenseReport } = useApp();
  const [form, setForm] = useState({
    category: 'Poor Street Lighting',
    area: '',
    timeWindow: '08:00 PM – 10:00 PM',
    severity: 'Medium',
    note: '',
  });
  const [errors, setErrors] = useState({});

  const heatCircles = useMemo(
    () =>
      safeSenseReports.map((r) => ({
        lat: r.lat,
        lng: r.lng,
        intensity: r.intensity,
        popup: `<strong>${r.category}</strong><br/>${r.area} (${r.severity})<br/>${r.timeWindow}`,
      })),
    [safeSenseReports]
  );

  const markers = useMemo(
    () =>
      safeSenseReports.map((r) => ({
        lat: r.lat,
        lng: r.lng,
        color: r.severity === 'High' ? '#b82d53' : r.severity === 'Medium' ? '#662e82' : '#c47488',
        radius: 6,
        popup: `<strong>${r.category}</strong><br/>${r.note}`,
      })),
    [safeSenseReports]
  );

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.area.trim().length < 3) errs.area = 'Please specify an area or landmark.';
    if (form.note.trim().length < 10) errs.note = 'Provide at least 10 characters describing the observation.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const jitterLat = 28.624 + (Math.random() - 0.5) * 0.012;
    const jitterLng = 77.216 + (Math.random() - 0.5) * 0.012;

    addSafeSenseReport({
      category: form.category,
      area: form.area.trim(),
      timeWindow: form.timeWindow,
      severity: form.severity,
      note: form.note.trim(),
      lat: Number(jitterLat.toFixed(5)),
      lng: Number(jitterLng.toFixed(5)),
    });
    setForm({
      category: 'Poor Street Lighting',
      area: '',
      timeWindow: '08:00 PM – 10:00 PM',
      severity: 'Medium',
      note: '',
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#e3d2f4] bg-white shadow-sm">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
                <Activity className="h-3.5 w-3.5" />
                Community-Powered Safety Awareness
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">SafeSense</h1>
              <p className="mt-1.5 text-sm text-[#5c436b]">
                Share anonymized neighborhood observations, inspect density heatmaps, and spot recurring infrastructure
                needs together.
              </p>
            </div>
            <div className="h-44 lg:h-full lg:col-span-5 relative">
              <img
                src={supportingWomenImg}
                alt="Women supporting each other in community conversation"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </div>

        <PreviewBanner text="Heatmap clusters and trends combine anonymized sample data with reports submitted in this session; backend public feed connects via /api/incidents/public." />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7 p-4">
            <CardHeader
              title="Community Observation Heatmap"
              subtitle="Anonymized clusters—no reporter identities are stored or shown"
            />
            <LeafletMap
              center={[28.6255, 77.2165]}
              zoom={14}
              heatCircles={heatCircles}
              markers={markers}
              heightClass="h-[360px] sm:h-[410px]"
            />
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#5c436b]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#b82d53]" /> High Severity Cluster
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#662e82]" /> Medium Severity Cluster
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#c47488]" /> Low / Informational
              </span>
            </div>
          </Card>

          <Card tone="lavender" className="lg:col-span-5">
            <CardHeader
              title="Submit Anonymized Report"
              subtitle="Help commuters and campus teams spot infrastructure gaps"
            />
            <form onSubmit={handleReportSubmit} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="ss-cat" className="block text-xs font-semibold text-[#361647]">
                  Category
                </label>
                <select
                  id="ss-cat"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
                >
                  <option>Poor Street Lighting</option>
                  <option>Isolated Stretch</option>
                  <option>Verbal Harassment</option>
                  <option>Unsafe Driving / Stalking</option>
                  <option>Transit / Waiting Area</option>
                </select>
              </div>

              <div>
                <label htmlFor="ss-area" className="block text-xs font-semibold text-[#361647]">
                  Area / Nearest Landmark
                </label>
                <input
                  id="ss-area"
                  type="text"
                  value={form.area}
                  onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
                  placeholder="e.g., Metro Gate 2 Footpath"
                  className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
                />
                {errors.area && <p className="mt-1 text-xs text-[#b82d53]">{errors.area}</p>}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ss-time" className="block text-xs font-semibold text-[#361647]">
                    Time Window
                  </label>
                  <select
                    id="ss-time"
                    value={form.timeWindow}
                    onChange={(e) => setForm((p) => ({ ...p, timeWindow: e.target.value }))}
                    className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
                  >
                    <option>Morning (6 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 6 PM)</option>
                    <option>06:00 PM – 08:00 PM</option>
                    <option>08:00 PM – 10:00 PM</option>
                    <option>Late Night (After 10 PM)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ss-sev" className="block text-xs font-semibold text-[#361647]">
                    Severity
                  </label>
                  <select
                    id="ss-sev"
                    value={form.severity}
                    onChange={(e) => setForm((p) => ({ ...p, severity: e.target.value }))}
                    className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ss-note" className="block text-xs font-semibold text-[#361647]">
                  Observation Details
                </label>
                <textarea
                  id="ss-note"
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                  placeholder="Describe what commuters should be aware of (avoid personal identifiers)..."
                  className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
                />
                {errors.note && <p className="mt-1 text-xs text-[#b82d53]">{errors.note}</p>}
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-[#e3d3f4] bg-white/90 px-3.5 py-2.5 text-[11px] text-[#5c436b]">
                <EyeOff className="h-3.5 w-3.5 text-[#662e82] shrink-0" />
                <span>Submissions are stripped of personal identifiers before appearing in trends.</span>
              </div>

              <Button type="submit" variant="purple" className="w-full" icon={Plus}>
                Publish Anonymized Report
              </Button>
            </form>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card tone="peach" className="lg:col-span-5">
            <CardHeader title="Anonymized Category Trends" subtitle="30-day sample distribution" />
            <div className="space-y-4">
              {SAMPLE_SAFESENSE_TRENDS.map((t) => (
                <div key={t.label}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#2a1735]">{t.label}</span>
                    <span className="text-[#6d527d]">
                      {t.count} reports ({t.percentage}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#662e82] via-[#c47488] to-[#f4a595]"
                      style={{ width: `${t.percentage}%` }}
                    />
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6d527d]">
                    <TrendingDown className="h-3 w-3 text-[#662e82]" />
                    {t.change}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-7">
            <CardHeader title="Recent Community Observations" subtitle="Latest anonymized entries" />
            <div className="space-y-3">
              {safeSenseReports.map((r) => (
                <div key={r.id} className="rounded-2xl border border-[#eadff5] bg-[#fdf9f6] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#2a1735]">
                      {r.category} &bull; <span className="font-medium text-[#6d527d]">{r.area}</span>
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        r.severity === 'High'
                          ? 'bg-rose-100 text-[#981f41]'
                          : r.severity === 'Medium'
                          ? 'bg-[#f6f1fc] text-[#662e82]'
                          : 'bg-[#fef0e8] text-[#9b4b38]'
                      }`}
                    >
                      {r.severity}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5c436b]">{r.note}</p>
                  <p className="mt-1.5 text-[11px] text-[#8d729d]">
                    {r.timeWindow} &bull; {r.createdAt}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
