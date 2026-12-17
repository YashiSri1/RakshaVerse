import { useMemo, useState } from 'react';
import { Building2, CheckCircle2, PhoneCall, Plus, Shield, Wrench } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import PreviewBanner from '../components/ui/PreviewBanner';
import { SAMPLE_CAMPUS_RESOURCES, SAMPLE_CAMPUS_ZONES } from '../data/mockData';
import { useApp } from '../context/useApp';
import campusPathwayImg from '../assets/images/campus-pathway.jpg';

export default function CampusRakshakPage() {
  const { user, campusIncidents, addCampusIncident } = useApp();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Infrastructure / Lighting',
    zone: SAMPLE_CAMPUS_ZONES[0].name,
    severity: 'Medium',
  });
  const [errors, setErrors] = useState({});

  const filteredIncidents = useMemo(() => {
    if (statusFilter === 'ALL') return campusIncidents;
    return campusIncidents.filter((item) => item.status === statusFilter);
  }, [campusIncidents, statusFilter]);

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.title.trim().length < 6) errs.title = 'Please describe the issue (at least 6 characters).';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    addCampusIncident({
      title: form.title.trim(),
      category: form.category,
      zone: form.zone,
      severity: form.severity,
    });
    setForm({
      title: '',
      category: 'Infrastructure / Lighting',
      zone: SAMPLE_CAMPUS_ZONES[0].name,
      severity: 'Medium',
    });
    setReportModalOpen(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Campus Visual Header */}
        <div className="relative overflow-hidden rounded-[2rem] border border-[#e3d2f4] bg-white shadow-sm">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
                <Building2 className="h-3.5 w-3.5" />
                {user.campus} &bull; {user.hostelBlock}
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">CampusRakshak</h1>
              <p className="mt-1.5 text-sm text-[#5c436b]">
                A safer and more connected campus environment—monitor hostel zones, lighting updates, and verified
                campus helplines.
              </p>
              <div className="mt-5">
                <Button variant="purple" icon={Plus} onClick={() => setReportModalOpen(true)}>
                  Report Campus Issue
                </Button>
              </div>
            </div>

            <div className="h-48 lg:h-full lg:col-span-5 relative">
              <img
                src={campusPathwayImg}
                alt="Sunlit university campus walkway"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </div>

        <PreviewBanner text="Campus zones, incident records, and helpline contacts use sample campus data alongside your session reports." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_CAMPUS_ZONES.map((zone) => (
            <Card key={zone.id} hover tone="lavender" className="p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-[#2a1735]">{zone.name}</p>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    zone.lights === 'Operational'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {zone.lights}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5c436b]">{zone.status}</p>
              <p className="mt-3 text-[11px] font-semibold text-[#662e82]">
                Security personnel: {zone.activeGuards}
              </p>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader
              title="Campus Incident Tracker"
              subtitle="Filter and monitor reported campus & hostel safety issues"
              action={
                <select
                  aria-label="Filter incidents by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-full border border-[#decff0] bg-[#fdf9f6] px-3.5 py-1.5 text-xs font-semibold text-[#361647] focus:border-[#662e82] focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="VERIFIED">Verified</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              }
            />

            <div className="space-y-3">
              {filteredIncidents.map((inc) => (
                <div key={inc.id} className="rounded-2xl border border-[#eadff5] bg-[#fdf9f6] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-bold text-[#2a1735]">{inc.title}</p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        inc.status === 'RESOLVED' || inc.status === 'VERIFIED'
                          ? 'bg-emerald-100 text-emerald-700'
                          : inc.status === 'IN_PROGRESS'
                          ? 'bg-[#f6f1fc] text-[#662e82]'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inc.status}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#5c436b]">
                    <span className="inline-flex items-center gap-1">
                      <Wrench className="h-3.5 w-3.5 text-[#662e82]" />
                      {inc.category}
                    </span>
                    <span>Zone: {inc.zone}</span>
                    <span>Severity: {inc.severity}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#8d729d]">{inc.reportedAt}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card tone="peach" className="lg:col-span-5">
            <CardHeader
              title="Emergency Resources & Helplines"
              subtitle="Direct verified campus and national response contacts"
            />
            <div className="space-y-3">
              {SAMPLE_CAMPUS_RESOURCES.map((res) => (
                <div
                  key={res.name}
                  className="rounded-2xl border border-white bg-white/90 p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#662e82]" />
                    <div>
                      <p className="text-sm font-semibold text-[#2a1735]">{res.name}</p>
                      <p className="mt-0.5 text-xs font-medium text-[#b34d68]">{res.contact}</p>
                      <p className="mt-0.5 text-[11px] text-[#6d527d]">{res.availability}</p>
                    </div>
                  </div>
                  <PhoneCall className="h-4 w-4 shrink-0 text-[#8d729d]" />
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <p>
                Night shuttle escort from Central Library to Hostel Blocks runs every 20 minutes between 08:30 PM and
                01:00 AM.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Report Campus Safety Issue"
        subtitle="Log lighting outages, access concerns, or patrol requests for your campus."
      >
        <form onSubmit={handleReportSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="cmp-title" className="block text-xs font-semibold text-[#361647]">
              Issue Summary
            </label>
            <input
              id="cmp-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g., Gate 3 floodlight not turning on after 7 PM"
              className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
            />
            {errors.title && <p className="mt-1 text-xs text-[#b82d53]">{errors.title}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cmp-cat" className="block text-xs font-semibold text-[#361647]">
                Category
              </label>
              <select
                id="cmp-cat"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
              >
                <option>Infrastructure / Lighting</option>
                <option>Access Control</option>
                <option>Escort Request</option>
                <option>Harassment / Conduct</option>
              </select>
            </div>

            <div>
              <label htmlFor="cmp-sev" className="block text-xs font-semibold text-[#361647]">
                Severity
              </label>
              <select
                id="cmp-sev"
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
            <label htmlFor="cmp-zone" className="block text-xs font-semibold text-[#361647]">
              Campus Zone
            </label>
            <select
              id="cmp-zone"
              value={form.zone}
              onChange={(e) => setForm((p) => ({ ...p, zone: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
            >
              {SAMPLE_CAMPUS_ZONES.map((z) => (
                <option key={z.id} value={z.name}>
                  {z.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setReportModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="purple">
              Submit Report
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
