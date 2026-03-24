import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SchoolProfile } from '../types';
import { calculateWholeSchool, formatCurrency } from '../utils/calculations';
import AnimatedNumber from './AnimatedNumber';

interface Props {
  profile: SchoolProfile;
}

export default function TabWholeSchool({ profile }: Props) {
  const scenarios = useMemo(() => calculateWholeSchool(profile), [profile]);
  const years = profile.analysisPeriod;
  const fmt = (v: number) => formatCurrency(v, profile.currency, profile.exchangeRate);

  const stackedData = scenarios.map(s => ({
    name: s.name,
    'Classroom AV': s.classroomCost,
    'Shared Space AV': s.sharedSpaceCost,
    'Portable AV': s.portableCost,
    'Installation': s.installationCost,
    'Maintenance': s.maintenanceCost,
    'Replacements': s.replacementCost,
  }));

  return (
    <div className="space-y-8">
      {/* Scenario cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {scenarios.map((s, idx) => (
          <div key={s.name} className={`bg-white rounded-xl shadow-md p-6 relative ${s.badge ? 'border-2 border-orange' : 'border border-gray-200'}`}>
            {s.badge && (
              <div className="absolute -top-3 left-4 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">{s.badge}</div>
            )}
            <h3 className="text-lg font-bold text-navy mb-1">{s.name}</h3>
            <p className="text-xs text-gray-400 mb-4">
              {idx === 0 && 'IFPs for classrooms, fixed AV for shared, nothing for portables'}
              {idx === 1 && 'IFPs for classrooms, Artome for shared + portables'}
              {idx === 2 && 'Artome S1 for classrooms, M10 for shared, S1 for portables'}
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Year 0 Investment</span><span className="font-semibold">{fmt(s.year0)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">5-Year TCO</span><span className="font-semibold">{fmt(s.year5)}</span></div>
              <div className="flex justify-between text-lg border-t pt-2"><span className="text-gray-700 font-medium">{years}-Year TCO</span><span className="font-bold text-navy"><AnimatedNumber value={years === 10 ? s.year10 : s.year5} formatter={fmt} /></span></div>
              <div className="border-t pt-3 mt-3 space-y-1">
                <div className="flex justify-between text-xs"><span className="text-gray-500">Spaces with AV</span><span className="font-medium">{s.spacesWithAV} / {s.totalSpaces}</span></div>
                <div className="flex justify-between text-xs"><span className="text-gray-500">Coverage</span><span className="font-medium">{s.coveragePct}%</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className={`h-2 rounded-full transition-all duration-700 ${s.coveragePct === 100 ? 'bg-success' : 'bg-orange'}`} style={{ width: `${s.coveragePct}%` }} />
                </div>
                <div className="flex justify-between text-xs mt-2"><span className="text-gray-500">Avg cost/space/year</span><span className="font-medium">{fmt(s.avgCostPerSpacePerYear)}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stacked bar chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          Cost Distribution by Category
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={stackedData} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => fmt(Number(v))} />
            <Legend />
            <Bar dataKey="Classroom AV" stackId="a" fill="#154358" />
            <Bar dataKey="Shared Space AV" stackId="a" fill="#ECAA1D" />
            <Bar dataKey="Portable AV" stackId="a" fill="#10B981" />
            <Bar dataKey="Installation" stackId="a" fill="#6B7280" />
            <Bar dataKey="Maintenance" stackId="a" fill="#9CA3AF" />
            <Bar dataKey="Replacements" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Coverage comparison */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
          <div className="w-1 h-5 bg-orange rounded-full" />
          AV Coverage Comparison
        </h3>
        <div className="space-y-4">
          {scenarios.map(s => (
            <div key={s.name} className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700 w-32 shrink-0">{s.name}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-3 ${s.coveragePct === 100 ? 'bg-success' : 'bg-navy/70'}`}
                  style={{ width: `${s.coveragePct}%` }}
                >
                  <span className="text-xs font-bold text-white">{s.coveragePct}%</span>
                </div>
              </div>
              <span className="text-xs text-gray-500 w-20 shrink-0 text-right">{s.spacesWithAV}/{s.totalSpaces} spaces</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-orange/5 border-2 border-orange/30 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <div className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full shrink-0">Recommended</div>
          <div>
            <h4 className="font-bold text-navy">Artome Hybrid Approach</h4>
            <p className="text-sm text-gray-600 mt-2">
              The Artome Hybrid approach delivers complete AV coverage at the lowest {years}-year cost by using the right technology for each space type.
              Interactive flat panels where teachers need touch interactivity, and Artome mobile platforms where flexibility and large-format display matter most.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
