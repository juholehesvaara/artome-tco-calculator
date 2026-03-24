import { useMemo, useState } from 'react';
import type { SchoolProfile } from '../types';
import { calculateWholeSchool, calculateMultiPurposeComparison, formatCurrency } from '../utils/calculations';
import { EXTERNAL_LINKS } from '../utils/constants';

interface Props {
  profile: SchoolProfile;
  onBack: () => void;
}

export default function Summary({ profile, onBack }: Props) {
  const scenarios = useMemo(() => calculateWholeSchool(profile), [profile]);
  const multiPurpose = useMemo(() => calculateMultiPurposeComparison(profile), [profile]);
  const [showMethodology, setShowMethodology] = useState(false);

  const hybrid = scenarios[1];
  const traditional = scenarios[0];
  const fmt = (v: number) => formatCurrency(v, profile.currency, profile.exchangeRate);
  const years = profile.analysisPeriod;

  const savings = (years === 10 ? traditional.year10 : traditional.year5) - (years === 10 ? hybrid.year10 : hybrid.year5);
  const savingsPct = (years === 10 ? traditional.year10 : traditional.year5) > 0
    ? Math.round((savings / (years === 10 ? traditional.year10 : traditional.year5)) * 100)
    : 0;

  const totalSharedSpaces = profile.gymnasiums + profile.cafeterias + profile.mediacenters;
  const fixedInstallDays = totalSharedSpaces * 2.5;

  const handleShare = () => {
    const data = btoa(JSON.stringify(profile));
    const url = `${window.location.origin}${window.location.pathname}?config=${data}`;
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between no-print">
        <button onClick={onBack} className="text-sm text-navy hover:text-orange transition-colors flex items-center gap-1">
          ← Back to Results
        </button>
        <span className="text-sm font-medium text-gray-600">Summary & Export</span>
        <div />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Executive Summary */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-orange rounded-full" />
            <h2 className="text-2xl font-bold text-navy">Executive Summary</h2>
          </div>
          {profile.schoolName && (
            <p className="text-gray-500 mb-4">Prepared for: <strong className="text-navy">{profile.schoolName}</strong></p>
          )}
          <p className="text-gray-600 mb-6">
            Based on your school's {profile.classrooms} classrooms, {profile.portables} portables, and {totalSharedSpaces} shared spaces, here's the bottom line:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-orange/5 border border-orange/20 rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Recommended Approach</p>
              <p className="text-xl font-bold text-navy">Artome Hybrid</p>
            </div>
            <div className="bg-light-gray rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{years}-Year Total Investment</p>
              <p className="text-xl font-bold text-navy">{fmt(years === 10 ? hybrid.year10 : hybrid.year5)}</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Savings vs. Traditional</p>
              <p className="text-xl font-bold text-success">{fmt(savings)} ({savingsPct}%)</p>
            </div>
            <div className="bg-light-gray rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Additional Spaces Covered</p>
              <p className="text-xl font-bold text-navy">{profile.portables + (profile.outdoorSpaces ? 1 : 0)}</p>
              <p className="text-xs text-gray-500">portables{profile.outdoorSpaces ? ' + outdoor' : ''}</p>
            </div>
          </div>

          <div className="bg-navy text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-white/60">Installation Disruption</p>
              <p className="text-2xl font-bold">0 days</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/60">vs. fixed installations</p>
              <p className="text-2xl font-bold text-orange">{Math.round(fixedInstallDays)} days</p>
            </div>
          </div>
        </div>

        {/* Multi-purpose quick stats */}
        {totalSharedSpaces > 0 && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange rounded-full" />
              <h3 className="text-xl font-bold text-navy">Multi-Purpose Space Savings</h3>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-gray-500">Artome ({years}yr)</p>
                <p className="text-lg font-bold text-orange">{fmt(multiPurpose[0].year10)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Fixed ({years}yr)</p>
                <p className="text-lg font-bold text-navy">{fmt(multiPurpose[1].year10)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Savings</p>
                <p className="text-lg font-bold text-success">{fmt(multiPurpose[1].year10 - multiPurpose[0].year10)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Export buttons */}
        <div className="flex flex-wrap gap-3 justify-center no-print">
          <button
            onClick={handlePrint}
            className="bg-navy hover:bg-navy/90 text-white font-medium px-6 py-3 rounded-lg transition-all flex items-center gap-2"
          >
            📄 Export PDF
          </button>
          <button
            onClick={handleShare}
            className="bg-white border border-gray-300 hover:border-orange text-gray-700 font-medium px-6 py-3 rounded-lg transition-all flex items-center gap-2"
          >
            🔗 Share with a Colleague
          </button>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center no-print">
          <h3 className="text-2xl font-bold text-navy mb-2">Ready to see Artome in your space?</h3>
          <p className="text-gray-500 mb-6">Take the next step toward smarter AV for your school.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={EXTERNAL_LINKS.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange hover:bg-orange/90 text-white font-bold px-8 py-3 rounded-lg transition-all"
            >
              Schedule a Live Demo
            </a>
            <a
              href={EXTERNAL_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-navy hover:bg-navy/90 text-white font-medium px-8 py-3 rounded-lg transition-all"
            >
              Talk to a Sales Representative
            </a>
            <a
              href={EXTERNAL_LINKS.products}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 hover:border-navy text-gray-700 font-medium px-8 py-3 rounded-lg transition-all"
            >
              Download Product Specifications
            </a>
          </div>
        </div>

        {/* Methodology */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden no-print">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="w-full px-8 py-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 bg-orange rounded-full" />
              <h3 className="text-lg font-bold text-navy">Methodology & Assumptions</h3>
            </div>
            <span className="text-gray-400 text-xl">{showMethodology ? '−' : '+'}</span>
          </button>
          {showMethodology && (
            <div className="px-8 pb-6 text-sm text-gray-600 space-y-3 border-t">
              <div className="pt-4">
                <h4 className="font-semibold text-navy mb-2">Hardware Pricing</h4>
                <p>Artome pricing based on 2024-2025 US MSRP. Fixed installation pricing based on industry average quotes from multiple AV integrators. IFP pricing from leading manufacturer MSRPs.</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-2">Installation Costs</h4>
                <p>Labor rates based on national averages for commercial AV installation. Prevailing wage premium of 35% applied for applicable states. Asbestos estimates based on mid-range abatement costs for ceiling disturbance.</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-2">Maintenance & Lifecycle</h4>
                <p>Annual maintenance estimates include lamp replacement, filter cleaning, calibration for fixed systems. Artome maintenance includes annual inspection and cleaning. Replacement timelines based on manufacturer-rated useful life.</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-2">Multi-Space Sharing</h4>
                <p>Artome M10 units can serve up to 2 spaces (moved between as needed). This ratio is based on typical school scheduling where shared spaces are rarely in simultaneous AV use.</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-2">Residual Value</h4>
                <p>Artome products retain approximately 10% residual value at end of the analysis period based on portability and condition. Fixed installations have $0 residual value as they cannot be economically relocated.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
