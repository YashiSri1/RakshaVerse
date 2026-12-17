import { useMemo, useState } from 'react';
import { AlertCircle, Building, Hospital, MapPin, Navigation, Shield } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import LeafletMap from '../components/ui/LeafletMap';
import PreviewBanner from '../components/ui/PreviewBanner';
import { SAMPLE_INFRASTRUCTURE, SAMPLE_ROUTES } from '../data/mockData';
import { useApp } from '../context/useApp';

export default function SafeRoutePage() {
  const { notify } = useApp();
  const [origin, setOrigin] = useState('Central Metro Interchange');
  const [destination, setDestination] = useState('Northbridge Campus Main Gate');
  const [selectedRouteId, setSelectedRouteId] = useState(SAMPLE_ROUTES[0].id);
  const [showInfra, setShowInfra] = useState(true);

  const selectedRoute = useMemo(
    () => SAMPLE_ROUTES.find((r) => r.id === selectedRouteId) || SAMPLE_ROUTES[0],
    [selectedRouteId]
  );

  const polylines = useMemo(
    () =>
      SAMPLE_ROUTES.map((r) => ({
        coordinates: r.coordinates,
        color:
          r.id === 'route-well-lit'
            ? '#662e82'
            : r.id === 'route-campus-link'
            ? '#c47488'
            : '#8d729d',
        selected: r.id === selectedRouteId,
        dashed: r.id === 'route-shortcut',
        label: `${r.name} (${r.duration})`,
      })),
    [selectedRouteId]
  );

  const markers = useMemo(() => {
    const endpoints = [
      {
        lat: 28.6342,
        lng: 77.2195,
        color: '#361647',
        radius: 9,
        popup: `<strong>Origin:</strong> ${origin}`,
      },
      {
        lat: 28.6165,
        lng: 77.2118,
        color: '#c47488',
        radius: 9,
        popup: `<strong>Destination:</strong> ${destination}`,
      },
    ];

    if (!showInfra) return endpoints;

    const infraMarkers = SAMPLE_INFRASTRUCTURE.map((inf) => ({
      lat: inf.lat,
      lng: inf.lng,
      color:
        inf.category === 'Hospital'
          ? '#b82d53'
          : inf.category === 'Police Station'
          ? '#662e82'
          : '#8f68d9',
      radius: 7,
      popup: `<strong>${inf.name}</strong><br/>${inf.category} &bull; ${inf.hours}`,
    }));

    return [...endpoints, ...infraMarkers];
  }, [origin, destination, showInfra]);

  const handlePlanSubmit = (e) => {
    e.preventDefault();
    notify({
      title: 'Corridor comparison updated',
      message: 'Showing OpenStreetMap routes with nearby public infrastructure.',
      variant: 'info',
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4d4c3] bg-[#fef0e8] px-3.5 py-1 text-xs font-semibold text-[#9b4b38]">
            <MapPin className="h-3.5 w-3.5" />
            OpenStreetMap + Leaflet
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">SafeRoute Explorer</h1>
          <p className="mt-1 text-sm text-[#5c436b]">
            Explore routes with useful safety information—highlighting public infrastructure and community reports.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-xs sm:text-sm text-amber-950">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p>
            <span className="font-bold">Important Disclaimer:</span> SafeRoute suggestions are informational navigation
            aids based on available public infrastructure and anonymized community reports.{' '}
            <span className="font-semibold">Routes never guarantee personal safety.</span> Always exercise personal
            judgment and contact 112 in emergencies.
          </p>
        </div>

        <PreviewBanner text="Corridor overlays use sample coordinates alongside live OpenStreetMap tiles; public resources connect via /api/resources." />

        <Card tone="peach">
          <form onSubmit={handlePlanSubmit} className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label htmlFor="route-origin" className="block text-xs font-semibold text-[#361647]">
                Origin
              </label>
              <input
                id="route-origin"
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-[#e7d2c6] bg-white px-4 py-2.5 text-sm focus:border-[#662e82] focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <label htmlFor="route-dest" className="block text-xs font-semibold text-[#361647]">
                Destination
              </label>
              <input
                id="route-dest"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-[#e7d2c6] bg-white px-4 py-2.5 text-sm focus:border-[#662e82] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex items-center gap-2 pb-2.5">
              <input
                id="toggle-infra"
                type="checkbox"
                checked={showInfra}
                onChange={(e) => setShowInfra(e.target.checked)}
                className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
              />
              <label htmlFor="toggle-infra" className="text-xs font-medium text-[#361647] cursor-pointer">
                Public Infra
              </label>
            </div>

            <div className="md:col-span-2">
              <Button type="submit" variant="purple" className="w-full" icon={Navigation}>
                Compare
              </Button>
            </div>
          </form>
        </Card>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Card className="p-3 sm:p-4">
              <LeafletMap
                center={[28.6255, 77.2165]}
                zoom={14}
                polylines={polylines}
                markers={markers}
                heightClass="h-[380px] sm:h-[440px]"
              />
              <div className="mt-3 flex flex-wrap items-center gap-4 px-1 text-xs text-[#5c436b]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#662e82]" /> Police Post / Help Desk
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b82d53]" /> 24/7 Hospital
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8f68d9]" /> Transit / Campus Booth
                </span>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <Card tone="lavender">
              <CardHeader title="Suggested Corridors" subtitle="Select a corridor to inspect on the map" />
              <div className="space-y-3">
                {SAMPLE_ROUTES.map((route) => {
                  const active = route.id === selectedRouteId;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => setSelectedRouteId(route.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#662e82] bg-white shadow-sm'
                          : 'border-[#e4d6f4] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#2a1735]">{route.name}</p>
                        <span className="shrink-0 rounded-full bg-[#361647] px-2.5 py-0.5 text-[11px] font-semibold text-[#fdece4]">
                          {route.duration} &bull; {route.distance}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#5c436b]">{route.summary}</p>
                      <div className="mt-2.5 flex flex-wrap gap-2 text-[11px]">
                        <span className="rounded-full bg-[#fdf9f6] px-2.5 py-0.5 border border-[#eadff5] text-[#4a2f59]">
                          {route.lighting}
                        </span>
                        <span className="rounded-full bg-[#f6f1fc] px-2.5 py-0.5 border border-[#d8c4f0] text-[#662e82]">
                          {route.infraCount} infra points
                        </span>
                        <span className="rounded-full bg-[#fdf1f3] px-2.5 py-0.5 text-[#981f41]">
                          {route.recentReports} reports
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card>
              <CardHeader
                title="Nearby Public Infrastructure"
                subtitle={`Highlighted along ${selectedRoute.name}`}
              />
              <div className="space-y-2.5">
                {SAMPLE_INFRASTRUCTURE.map((inf) => (
                  <div
                    key={inf.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#eadff5] bg-[#fdf9f6] px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      {inf.category === 'Hospital' ? (
                        <Hospital className="h-4 w-4 text-[#b82d53] shrink-0" />
                      ) : inf.category === 'Police Station' ? (
                        <Shield className="h-4 w-4 text-[#662e82] shrink-0" />
                      ) : (
                        <Building className="h-4 w-4 text-[#c47488] shrink-0" />
                      )}
                      <div>
                        <p className="font-semibold text-[#2a1735]">{inf.name}</p>
                        <p className="text-[#6d527d]">{inf.category} &bull; {inf.hours}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium text-[#7d628c]">{inf.distance}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
