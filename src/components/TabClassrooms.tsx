import type { SchoolProfile } from '../types';
import { formatCurrency, PRICING } from '../utils/calculations';

interface Props {
  profile: SchoolProfile;
}

export default function TabClassrooms({ profile }: Props) {
  const fmt = (v: number) => formatCurrency(v, profile.currency, profile.exchangeRate);
  const s1Cost = PRICING.artome.s1.platform + PRICING.artome.s1.projector + PRICING.artome.s1.shipping;

  return (
    <div className="space-y-8">
      {/* Honest framing */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
        <p className="text-sm text-blue-800">
          For dedicated classrooms, interactive flat panels offer touch interactivity that projection-based solutions don't.
          Artome's classroom value is in portable buildings, flex spaces, and shared rooms where wall mounting isn't practical.
        </p>
      </div>

      {profile.portables === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-4xl mb-4">🏫</div>
          <p className="text-lg font-medium">Your school has no portable classrooms.</p>
          <p className="text-sm mt-2">For dedicated classrooms, interactive flat panels are the standard solution.</p>
        </div>
      ) : (
        <>
          {/* Portable comparison cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Artome S1 */}
            <div className="bg-white rounded-xl shadow-md border-2 border-orange p-6 relative">
              <div className="absolute -top-3 left-4 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">For Portables</div>
              <h3 className="text-lg font-bold text-navy mb-4">Artome S1 for Portables</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Cost per portable</span><span className="font-semibold">{fmt(s1Cost)}</span></div>
                <div className="flex justify-between text-lg border-t pt-2"><span className="text-gray-700 font-medium">Total ({profile.portables} portables)</span><span className="font-bold text-navy">{fmt(s1Cost * profile.portables)}</span></div>
                <ul className="text-xs text-gray-600 space-y-1.5 mt-3">
                  <li className="flex items-start gap-2"><span className="text-success">✓</span> 80–120" projection (larger than any IFP)</li>
                  <li className="flex items-start gap-2"><span className="text-success">✓</span> Integrated audio</li>
                  <li className="flex items-start gap-2"><span className="text-success">✓</span> No wall mounting needed</li>
                  <li className="flex items-start gap-2"><span className="text-success">✓</span> Moves with the portable if relocated</li>
                </ul>
              </div>
            </div>

            {/* Reality: Nothing */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-navy mb-4">Reality: Most Portables Get Nothing</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Current AV in portables</span><span className="font-bold text-warning text-lg">$0</span></div>
                <div className="bg-red-50 border border-red-100 rounded-lg p-3 mt-3">
                  <ul className="text-xs text-red-800 space-y-1.5">
                    <li>Teachers use laptop screens or nothing</li>
                    <li>Students in portables receive inferior instruction</li>
                    <li>No collaborative visual learning possible</li>
                  </ul>
                </div>
                <p className="text-xs text-gray-500 italic mt-2">This is a coverage gap, not a cost comparison.</p>
              </div>
            </div>

            {/* IFP in Portable */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-navy mb-4">IFP in Portable (if attempted)</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">75" IFP</span><span className="font-semibold">{fmt(3500)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Mobile cart</span><span className="font-semibold">{fmt(500)}</span></div>
                <div className="flex justify-between text-lg border-t pt-2"><span className="text-gray-700 font-medium">Total per portable</span><span className="font-bold text-navy">{fmt(4000)}</span></div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-3">
                  <ul className="text-xs text-yellow-800 space-y-1.5">
                    <li>⚠️ Thin walls, limited mounting options</li>
                    <li>⚠️ Portables may be relocated — wall-mounted IFPs become stranded assets</li>
                    <li>⚠️ Can't safely wall-mount in most portables</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Coverage gap visualization */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-orange rounded-full" />
              AV Coverage Gap
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Traditional — Portables left behind</h4>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: Math.min(profile.classrooms, 20) }).map((_, i) => (
                    <div key={`c-${i}`} className="w-10 h-10 bg-navy/20 rounded border border-navy/30 flex items-center justify-center text-xs" title="Classroom with AV">
                      📺
                    </div>
                  ))}
                  {profile.classrooms > 20 && <div className="w-10 h-10 flex items-center justify-center text-xs text-gray-400">+{profile.classrooms - 20}</div>}
                  {Array.from({ length: profile.portables }).map((_, i) => (
                    <div key={`p-${i}`} className="w-10 h-10 bg-red-100 rounded border-2 border-red-300 border-dashed flex items-center justify-center text-xs" title="Portable - NO AV">
                      ❌
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">🟦 = Has AV &nbsp; 🟥 = No AV</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-3">With Artome — Every space covered</h4>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: Math.min(profile.classrooms, 20) }).map((_, i) => (
                    <div key={`c-${i}`} className="w-10 h-10 bg-navy/20 rounded border border-navy/30 flex items-center justify-center text-xs" title="Classroom with AV">
                      📺
                    </div>
                  ))}
                  {profile.classrooms > 20 && <div className="w-10 h-10 flex items-center justify-center text-xs text-gray-400">+{profile.classrooms - 20}</div>}
                  {Array.from({ length: profile.portables }).map((_, i) => (
                    <div key={`p-${i}`} className="w-10 h-10 bg-orange/20 rounded border-2 border-orange/50 flex items-center justify-center text-xs" title="Portable with Artome S1">
                      📺
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">🟦 = IFP &nbsp; 🟧 = Artome S1</p>
              </div>
            </div>
            <div className="mt-4 bg-red-50 rounded-lg p-3 text-center">
              <p className="text-sm text-red-700 font-medium">
                These {profile.portables} portable classroom{profile.portables > 1 ? 's' : ''} have zero AV capability today.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
