import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SchoolProfile } from '../types';
import { calculateMultiPurposeComparison, formatCurrency } from '../utils/calculations';
import AnimatedNumber from './AnimatedNumber';

interface Props {
  profile: SchoolProfile;
}

export default function TabMultiPurpose({ profile }: Props) {
  const solutions = useMemo(() => calculateMultiPurposeComparison(profile), [profile]);
  const [artome, fixed, ifp] = solutions;
  const years = profile.analysisPeriod;
  const totalSharedSpaces = profile.gymnasiums + profile.cafeterias + profile.mediacenters;
  const fmt = (v: number) => formatCurrency(v, profile.currency, profile.exchangeRate);

  const savings = fixed.year10 - artome.year10;
  const savingsPct = fixed.year10 > 0 ? Math.round((savings / fixed.year10) * 100) : 0;

  const barData = [
    { name: 'Year 0', Artome: artome.year0, Fixed: fixed.year0, 'IFP Cart': ifp.year0 },
    { name: 'Year 5', Artome: artome.year5, Fixed: fixed.year5, 'IFP Cart': ifp.year5 },
    ...(years === 10 ? [{ name: 'Year 10', Artome: artome.year10, Fixed: fixed.year10, 'IFP Cart': ifp.year10 }] : []),
  ];

  const waterfallData = [
    { name: 'Hardware', value: fixed.breakdown.hardware, fill: '#154358' },
    { name: 'Cabling', value: fixed.breakdown.cabling, fill: '#1e5a75' },
    { name: 'Labor', value: fixed.breakdown.installation, fill: '#2a7a9e' },
    ...(fixed.breakdown.prevailingWage > 0 ? [{ name: 'Prevailing\nWage', value: fixed.breakdown.prevailingWage, fill: '#3a9bc4' }] : []),
    { name: 'Structural\nReview', value: fixed.breakdown.architectReview, fill: '#5bb5d5' },
    ...(fixed.breakdown.asbestos > 0 ? [{ name: 'Asbestos', value: fixed.breakdown.asbestos, fill: '#EF4444' }] : []),
    { name: 'Maintenance', value: fixed.breakdown.annualMaintenance, fill: '#6B7280' },
    { name: 'Artome\nTotal', value: artome.breakdown.total, fill: '#ECAA1D' },
  ];

  const spaceList = [
    ...(profile.gymnasiums > 0 ? [`${profile.gymnasiums} gym${profile.gymnasiums > 1 ? 's' : ''}`] : []),
    ...(profile.cafeterias > 0 ? [`${profile.cafeterias} cafeteria${profile.cafeterias > 1 ? 's' : ''}`] : []),
    ...(profile.mediacenters > 0 ? [`${profile.mediacenters} media center${profile.mediacenters > 1 ? 's' : ''}`] : []),
  ].join(', ');

  if (totalSharedSpaces === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-lg">Your school has no shared multi-purpose spaces configured.</p>
        <p className="text-sm mt-2">Adjust your spaces on the input screen to see comparisons.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero comparison cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Artome M10 */}
        <div className="bg-white rounded-xl shadow-md border-2 border-orange p-6 relative">
          <div className="absolute -top-3 left-4 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">Best Value</div>
          <h3 className="text-lg font-bold text-navy mb-4">Artome M10 Mobile Platform</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Hardware</span><span className="font-semibold">{fmt(artome.breakdown.hardware)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Installation</span><span className="font-semibold text-success">$0</span></div>
            <div className="border-t pt-2 flex justify-between"><span className="text-gray-500">Year 1 Total</span><span className="font-bold">{fmt(artome.year0)}</span></div>
            <div className="flex justify-between text-lg"><span className="text-gray-700 font-medium">{years}-Year TCO</span><span className="font-bold text-navy"><AnimatedNumber value={artome.year10} formatter={fmt} /></span></div>
            <div className="bg-light-gray rounded-lg p-3 mt-3">
              <p className="text-xs text-gray-600">Serves your {spaceList} with <strong>{artome.unitsNeeded} unit{artome.unitsNeeded > 1 ? 's' : ''}</strong></p>
              <p className="text-xs text-gray-500 mt-1">Effective: {fmt(artome.costPerSpacePerYear)}/space/year</p>
            </div>
          </div>
        </div>

        {/* Fixed Ceiling */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-navy mb-4">Fixed Ceiling Installation</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Hardware</span><span className="font-semibold">{fmt(fixed.breakdown.hardware)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Installation</span><span className="font-semibold text-warning">{fmt(fixed.breakdown.installation + fixed.breakdown.cabling + fixed.breakdown.architectReview + fixed.breakdown.liftRental + fixed.breakdown.asbestos + fixed.breakdown.prevailingWage)}</span></div>
            <div className="border-t pt-2 flex justify-between"><span className="text-gray-500">Year 1 Total</span><span className="font-bold">{fmt(fixed.year0)}</span></div>
            <div className="flex justify-between text-lg"><span className="text-gray-700 font-medium">{years}-Year TCO</span><span className="font-bold text-navy"><AnimatedNumber value={fixed.year10} formatter={fmt} /></span></div>
            <div className="bg-light-gray rounded-lg p-3 mt-3">
              <p className="text-xs text-gray-600"><strong>{fixed.unitsNeeded} separate installations</strong> needed (1 per space)</p>
              <p className="text-xs text-gray-500 mt-1">Effective: {fmt(fixed.costPerSpacePerYear)}/space/year</p>
            </div>
          </div>
        </div>

        {/* IFP on Cart */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-navy mb-4">Large IFP on Mobile Cart</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Hardware</span><span className="font-semibold">{fmt(ifp.breakdown.hardware)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Installation</span><span className="font-semibold text-success">$0</span></div>
            <div className="border-t pt-2 flex justify-between"><span className="text-gray-500">Year 1 Total</span><span className="font-bold">{fmt(ifp.year0)}</span></div>
            <div className="flex justify-between text-lg"><span className="text-gray-700 font-medium">{years}-Year TCO</span><span className="font-bold text-navy"><AnimatedNumber value={ifp.year10} formatter={fmt} /></span></div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-3">
              <p className="text-xs text-yellow-800">⚠️ 86" screen visible to ~40 people — insufficient for gymnasium assemblies of 200+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Savings callout */}
      {savings > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <p className="text-lg text-gray-700">
            By choosing Artome for your <strong>{totalSharedSpaces} multi-purpose spaces</strong>, you save{' '}
            <span className="text-2xl font-bold text-success"><AnimatedNumber value={savings} formatter={fmt} /></span>{' '}
            over {years} years compared to fixed installations — a <span className="font-bold text-success">{savingsPct}%</span> reduction.
          </p>
        </div>
      )}

      {/* Bar Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          Cumulative Cost Comparison
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={barData} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => fmt(Number(v))} />
            <Legend />
            <Bar dataKey="Artome" fill="#ECAA1D" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Fixed" fill="#154358" radius={[4, 4, 0, 0]} />
            <Bar dataKey="IFP Cart" fill="#6B7280" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Waterfall Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          Cost Breakdown: Fixed Installation vs. Artome
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={waterfallData} barCategoryGap="15%">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
            <YAxis tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => fmt(Number(v))} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {waterfallData.map((entry, idx) => (
                <rect key={idx} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Multi-Space Multiplier */}
      {totalSharedSpaces >= 2 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
            <div className="w-1 h-5 bg-orange rounded-full" />
            Multi-Space Multiplier
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h4 className="font-bold text-navy mb-3">Traditional Approach</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {Array.from({ length: totalSharedSpaces }).map((_, i) => (
                  <div key={i} className="w-16 h-16 bg-navy/10 border-2 border-navy/30 rounded-lg flex items-center justify-center text-xs text-navy font-medium">
                    Install {i + 1}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                <strong>{totalSharedSpaces} separate fixed installations</strong>
              </p>
              <p className="text-xl font-bold text-navy mt-2">{fmt(fixed.year10)}</p>
            </div>
            <div className="bg-orange/5 rounded-xl p-6 border-2 border-orange/30">
              <h4 className="font-bold text-navy mb-3">Artome Approach</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {Array.from({ length: artome.unitsNeeded }).map((_, i) => (
                  <div key={i} className="w-16 h-16 bg-orange/20 border-2 border-orange/50 rounded-lg flex items-center justify-center text-xs text-orange font-bold">
                    M10 #{i + 1}
                  </div>
                ))}
                <div className="flex items-center text-sm text-gray-500 ml-2">→ serves {totalSharedSpaces} spaces</div>
              </div>
              <p className="text-sm text-gray-600">
                <strong>{artome.unitsNeeded} Artome M10 unit{artome.unitsNeeded > 1 ? 's' : ''}</strong> serve {totalSharedSpaces} spaces
              </p>
              <p className="text-xl font-bold text-orange mt-2">{fmt(artome.year10)}</p>
            </div>
          </div>
          <div className="text-center mt-6 bg-green-50 rounded-lg p-4">
            <p className="text-lg font-bold text-success">
              You save {fmt(savings)} ({savingsPct}%)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
