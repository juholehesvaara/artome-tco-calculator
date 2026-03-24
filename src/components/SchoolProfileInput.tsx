import { useState, useEffect } from 'react';
import type { SchoolProfile } from '../types';
import { US_STATES, PREVAILING_WAGE_STATES, EMERGENCY_SHELTER_STATES, getDefaultProfile } from '../utils/calculations';
import { SCHOOL_TYPES } from '../utils/constants';

interface Props {
  onSubmit: (profile: SchoolProfile) => void;
}

function Slider({ label, value, onChange, min, max, suffix }: {
  label: string; value: number; onChange: (v: number) => void; min: number; max: number; suffix?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <label className="text-gray-700 font-medium">{label}</label>
        <span className="text-navy font-bold text-lg">{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange, description }: {
  label: string; checked: boolean; onChange: (v: boolean) => void; description?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${checked ? 'bg-orange' : 'bg-gray-200'}`}
      >
        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
      <div>
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
      </div>
    </div>
  );
}

export default function SchoolProfileInput({ onSubmit }: Props) {
  const [profile, setProfile] = useState<SchoolProfile>(getDefaultProfile);

  const update = <K extends keyof SchoolProfile>(key: K, val: SchoolProfile[K]) => {
    setProfile(p => ({ ...p, [key]: val }));
  };

  useEffect(() => {
    if (profile.state) {
      update('prevailingWage', PREVAILING_WAGE_STATES.includes(profile.state));
      update('emergencyShelter', EMERGENCY_SHELTER_STATES.includes(profile.state));
    }
  }, [profile.state]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero section */}
      <div className="bg-navy text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          What does AV really cost your school?
        </h1>
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
          Compare mobile vs. fixed AV solutions across your actual spaces — including the costs most vendors don't mention.
        </p>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto w-full px-4 py-12 space-y-10 flex-1">
        {/* School Information */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-orange rounded-full" />
            <h2 className="text-xl font-bold text-navy">School Information</h2>
            <span className="text-xs text-gray-400 ml-2">Optional</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">School/District Name</label>
              <input
                type="text"
                value={profile.schoolName}
                onChange={e => update('schoolName', e.target.value)}
                placeholder="e.g., Lincoln USD"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange/50 focus:border-orange outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <select
                value={profile.state}
                onChange={e => update('state', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange/50 focus:border-orange outline-none text-sm bg-white"
              >
                {US_STATES.map(s => <option key={s.code} value={s.code}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">School Type</label>
              <select
                value={profile.schoolType}
                onChange={e => update('schoolType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange/50 focus:border-orange outline-none text-sm bg-white"
              >
                {SCHOOL_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Your Spaces */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-orange rounded-full" />
            <h2 className="text-xl font-bold text-navy">Your Spaces</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Slider label="Dedicated Classrooms" value={profile.classrooms} onChange={v => update('classrooms', v)} min={5} max={60} />
            <Slider label="Portable/Modular Classrooms" value={profile.portables} onChange={v => update('portables', v)} min={0} max={30} />
            <Slider label="Gymnasiums" value={profile.gymnasiums} onChange={v => update('gymnasiums', v)} min={0} max={3} />
            <Slider label="Cafeterias/MPRs" value={profile.cafeterias} onChange={v => update('cafeterias', v)} min={0} max={3} />
            <Slider label="Media Centers/Libraries" value={profile.mediacenters} onChange={v => update('mediacenters', v)} min={0} max={2} />
            <Slider label="Conference/Meeting Rooms" value={profile.conferenceRooms} onChange={v => update('conferenceRooms', v)} min={0} max={6} />
          </div>
          <div className="mt-6">
            <Toggle label="Use outdoor spaces for learning/events?" checked={profile.outdoorSpaces} onChange={v => update('outdoorSpaces', v)} />
          </div>
        </section>

        {/* Building Characteristics */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-orange rounded-full" />
            <h2 className="text-xl font-bold text-navy">Building Characteristics</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Building Age</label>
              <div className="flex flex-wrap gap-3">
                {(['pre-1980', '1980-2000', 'post-2000'] as const).map(age => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => update('buildingAge', age)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${profile.buildingAge === age ? 'bg-orange text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {age === 'pre-1980' ? 'Pre-1980' : age === '1980-2000' ? '1980–2000' : 'Post-2000'}
                  </button>
                ))}
              </div>
              {profile.buildingAge === 'pre-1980' && (
                <p className="text-xs text-warning mt-2">Pre-1980 buildings may require asbestos survey and abatement before ceiling installation.</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Construction Type</label>
              <div className="flex flex-wrap gap-3">
                {([['concrete', 'Concrete Block/Masonry'], ['wood', 'Wood Frame'], ['steel', 'Steel Frame'], ['mixed', 'Mixed']] as const).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => update('constructionType', val)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${profile.constructionType === val ? 'bg-orange text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <Toggle
              label="State requires prevailing wage for school installations?"
              checked={profile.prevailingWage}
              onChange={v => update('prevailingWage', v)}
              description={profile.state && PREVAILING_WAGE_STATES.includes(profile.state) ? `Auto-set based on ${profile.state} state requirements` : undefined}
            />
            <Toggle
              label="Gymnasiums used as community emergency shelters?"
              checked={profile.emergencyShelter}
              onChange={v => update('emergencyShelter', v)}
            />
          </div>
        </section>

        {/* Analysis Period */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-orange rounded-full" />
            <h2 className="text-xl font-bold text-navy">Analysis Period</h2>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                type="button"
                onClick={() => update('analysisPeriod', 5)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${profile.analysisPeriod === 5 ? 'bg-orange text-white shadow' : 'text-gray-600'}`}
              >
                5-Year
              </button>
              <button
                type="button"
                onClick={() => update('analysisPeriod', 10)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${profile.analysisPeriod === 10 ? 'bg-orange text-white shadow' : 'text-gray-600'}`}
              >
                10-Year
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => update('currency', 'USD')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${profile.currency === 'USD' ? 'bg-navy text-white shadow' : 'text-gray-600'}`}
                >
                  USD
                </button>
                <button
                  type="button"
                  onClick={() => update('currency', 'EUR')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${profile.currency === 'EUR' ? 'bg-navy text-white shadow' : 'text-gray-600'}`}
                >
                  EUR
                </button>
              </div>
              {profile.currency === 'EUR' && (
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-500">Rate:</span>
                  <input
                    type="number"
                    value={profile.exchangeRate}
                    onChange={e => update('exchangeRate', parseFloat(e.target.value) || 0.92)}
                    step={0.01}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center pt-6 pb-8">
          <button
            onClick={() => onSubmit(profile)}
            className="bg-orange hover:bg-orange/90 text-white font-bold text-lg px-12 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Calculate My Costs →
          </button>
        </div>
      </div>
    </div>
  );
}
