import { useState } from 'react';
import type { SchoolProfile } from '../types';
import TabMultiPurpose from './TabMultiPurpose';
import TabClassrooms from './TabClassrooms';
import TabWholeSchool from './TabWholeSchool';
import TabHiddenCosts from './TabHiddenCosts';

interface Props {
  profile: SchoolProfile;
  onViewSummary: () => void;
  onBack: () => void;
}

const TABS = [
  { id: 'multi', label: 'Multi-Purpose Spaces', shortLabel: 'Multi-Purpose' },
  { id: 'classrooms', label: 'Classrooms', shortLabel: 'Classrooms' },
  { id: 'whole', label: 'Whole School View', shortLabel: 'Whole School' },
  { id: 'hidden', label: 'Hidden Costs Explorer', shortLabel: 'Hidden Costs' },
] as const;

type TabId = typeof TABS[number]['id'];

export default function ResultsDashboard({ profile, onViewSummary, onBack }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('multi');

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-navy hover:text-orange transition-colors flex items-center gap-1">
          ← Edit Inputs
        </button>
        {profile.schoolName && <span className="text-sm font-medium text-gray-600">{profile.schoolName}</span>}
        <button onClick={onViewSummary} className="bg-orange hover:bg-orange/90 text-white font-medium text-sm px-5 py-2 rounded-lg transition-all">
          View Summary →
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 overflow-x-auto">
        <div className="flex max-w-6xl mx-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-orange text-orange'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="animate-fadeIn">
          {activeTab === 'multi' && <TabMultiPurpose profile={profile} />}
          {activeTab === 'classrooms' && <TabClassrooms profile={profile} />}
          {activeTab === 'whole' && <TabWholeSchool profile={profile} />}
          {activeTab === 'hidden' && <TabHiddenCosts profile={profile} />}
        </div>
      </div>
    </div>
  );
}
