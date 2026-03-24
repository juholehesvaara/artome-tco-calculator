import { useState, useMemo } from 'react';
import type { SchoolProfile, HiddenCostToggles } from '../types';
import { calculateHiddenCosts, formatCurrency } from '../utils/calculations';
import AnimatedNumber from './AnimatedNumber';

interface Props {
  profile: SchoolProfile;
}

export default function TabHiddenCosts({ profile }: Props) {
  const [toggles, setToggles] = useState<HiddenCostToggles>({
    prevailingWage: profile.prevailingWage,
    asbestos: profile.buildingAge === 'pre-1980',
    architectReview: true,
    liftRental: true,
    networkInfra: false,
    downtime: false,
    projectorReplacement: profile.analysisPeriod >= 5,
    screenMotorReplacement: profile.analysisPeriod >= 8,
    recalibration: false,
  });

  const result = useMemo(() => calculateHiddenCosts(profile, toggles), [profile, toggles]);
  const fmt = (v: number) => formatCurrency(v, profile.currency, profile.exchangeRate);

  const savings = result.fixedTotal - result.artomeTotal;
  const savingsPct = result.fixedTotal > 0 ? Math.round((savings / result.fixedTotal) * 100) : 0;

  const toggleKey = (key: keyof HiddenCostToggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleItems: { key: keyof HiddenCostToggles; label: string; description: string }[] = [
    { key: 'prevailingWage', label: 'Prevailing wage labor', description: 'Adds 35% to installation labor in applicable states' },
    { key: 'asbestos', label: 'Asbestos survey & abatement', description: 'Pre-1980 buildings: $2,000–$15,000 per space' },
    { key: 'architectReview', label: 'Architect/structural review', description: '$1,500 per ceiling-mounted system' },
    { key: 'liftRental', label: 'Lift/scaffold rental', description: '$500 per installation' },
    { key: 'networkInfra', label: 'Network infrastructure', description: 'Dedicated AV network drops: $300–$500 per location' },
    { key: 'downtime', label: 'System downtime during installation', description: '2–3 days per space' },
    { key: 'projectorReplacement', label: 'Replacement projector at Year 5', description: '$4,500 per space' },
    { key: 'screenMotorReplacement', label: 'Screen motor replacement at Year 7-8', description: '$1,200 per space' },
    { key: 'recalibration', label: 'System recalibration after repairs', description: '$500 per incident' },
  ];

  const enabledCount = Object.values(toggles).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
        <p className="text-sm text-blue-800">
          Most AV quotes only show hardware costs. Toggle the hidden costs below to see their impact on the total.
          The Artome price stays the same — it has no installation, structural, or lifecycle replacement costs.
        </p>
      </div>

      {/* Toggle switches */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          Hidden Cost Factors
          <span className="text-xs text-gray-400 font-normal ml-2">{enabledCount} of {toggleItems.length} enabled</span>
        </h3>
        <div className="space-y-4">
          {toggleItems.map(({ key, label, description }, idx) => {
            const item = result.items[idx];
            return (
              <div key={key} className={`flex items-center gap-4 p-3 rounded-lg transition-all ${toggles[key] ? 'bg-orange/5 border border-orange/20' : 'bg-gray-50 border border-transparent'}`}>
                <button
                  type="button"
                  onClick={() => toggleKey(key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${toggles[key] ? 'bg-orange' : 'bg-gray-300'}`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${toggles[key] ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                  <p className="text-xs text-gray-400">{description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className={`text-sm font-bold ${toggles[key] ? 'text-warning' : 'text-gray-300'}`}>
                    +{fmt(item?.cost || 0)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual gap */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          Cost Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">Fixed Installation TCO</p>
            <p className="text-3xl font-bold text-navy">
              <AnimatedNumber value={result.fixedTotal} formatter={fmt} />
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">Artome TCO</p>
            <p className="text-3xl font-bold text-orange">
              <AnimatedNumber value={result.artomeTotal} formatter={fmt} />
            </p>
          </div>
        </div>
        {/* Visual bar comparison */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Fixed Installation</span>
              <span>{fmt(result.fixedTotal)}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
              <div className="h-full bg-navy rounded-full transition-all duration-700" style={{ width: '100%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Artome</span>
              <span>{fmt(result.artomeTotal)}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
              <div
                className="h-full bg-orange rounded-full transition-all duration-700"
                style={{ width: `${result.fixedTotal > 0 ? Math.max(5, (result.artomeTotal / result.fixedTotal) * 100) : 50}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky comparison bar */}
      <div className="sticky bottom-0 bg-navy text-white rounded-xl p-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <span>Artome: <strong className="text-orange">{fmt(result.artomeTotal)}</strong></span>
          <span className="text-white/30">vs.</span>
          <span>Fixed: <strong>{fmt(result.fixedTotal)}</strong></span>
          <span className="text-white/30">—</span>
          <span>You save <strong className="text-success text-lg"><AnimatedNumber value={savings} formatter={fmt} /></strong> ({savingsPct}%)</span>
        </div>
      </div>
    </div>
  );
}
