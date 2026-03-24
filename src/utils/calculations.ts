import type { SchoolProfile, SolutionComparison, CostBreakdown, HiddenCostToggles, WholeSchoolScenario } from '../types';

export const PRICING = {
  artome: {
    m10: { platform: 5700, projector: 2200, shipping: 150 },
    s1: { platform: 3450, projector: 1100, shipping: 150 },
    x10: { platform: 8600, projector: 4500, shipping: 150 },
    annualMaintenance: { m10: 200, s1: 150, x10: 300 },
    warrantyExtension: 300,
    usefulLife: 10,
    residualValuePct: 0.10,
  },
  fixedInstall: {
    gym: {
      projector: 4500,
      screen: 2800,
      mount: 800,
      audio: 4500,
      control: 2500,
      cabling: 1800,
      laborBase: 3500,
      prevailingWagePremium: 0.35,
      architectReview: 1500,
      liftRental: 500,
      asbestosMidEstimate: 5000,
    },
    cafeteria: {
      projector: 3500,
      screen: 2200,
      mount: 600,
      audio: 3500,
      control: 2000,
      cabling: 1500,
      laborBase: 2800,
      prevailingWagePremium: 0.35,
      architectReview: 1200,
      liftRental: 500,
      asbestosMidEstimate: 4000,
    },
    annualMaintenance: 800,
    projectorReplacementYear: 5,
    projectorReplacementCost: 4500,
    screenMotorReplacementYear: 8,
    screenMotorReplacementCost: 1200,
    recalibrationCost: 500,
    usefulLife: 8,
    residualValue: 0,
  },
  ifpOnCart: {
    panel86: 5500,
    cart: 800,
    speakers: 600,
    cables: 150,
    annualMaintenance: 300,
    replacementYear: 6,
    replacementCost: 5500,
    usefulLife: 7,
  },
  ifpClassroom: {
    panel75: 3500,
    panel86: 5500,
    mount: 400,
    installation: 500,
    cabling: 200,
    annualMaintenance: 200,
    replacementYear: 7,
    replacementCost: 3500,
    usefulLife: 8,
  },
  networkDrop: 400,
  downtimeCostPerDay: 500,
  downtimeDays: 2.5,
};

export const PREVAILING_WAGE_STATES = ['CA', 'NY', 'NJ', 'MA', 'CT', 'IL', 'OH', 'PA', 'WA', 'OR'];
export const EMERGENCY_SHELTER_STATES = ['FL', 'CA'];

export const US_STATES = [
  { code: '', label: 'Select State' },
  { code: 'AL', label: 'Alabama' }, { code: 'AK', label: 'Alaska' }, { code: 'AZ', label: 'Arizona' },
  { code: 'AR', label: 'Arkansas' }, { code: 'CA', label: 'California' }, { code: 'CO', label: 'Colorado' },
  { code: 'CT', label: 'Connecticut' }, { code: 'DE', label: 'Delaware' }, { code: 'FL', label: 'Florida' },
  { code: 'GA', label: 'Georgia' }, { code: 'HI', label: 'Hawaii' }, { code: 'ID', label: 'Idaho' },
  { code: 'IL', label: 'Illinois' }, { code: 'IN', label: 'Indiana' }, { code: 'IA', label: 'Iowa' },
  { code: 'KS', label: 'Kansas' }, { code: 'KY', label: 'Kentucky' }, { code: 'LA', label: 'Louisiana' },
  { code: 'ME', label: 'Maine' }, { code: 'MD', label: 'Maryland' }, { code: 'MA', label: 'Massachusetts' },
  { code: 'MI', label: 'Michigan' }, { code: 'MN', label: 'Minnesota' }, { code: 'MS', label: 'Mississippi' },
  { code: 'MO', label: 'Missouri' }, { code: 'MT', label: 'Montana' }, { code: 'NE', label: 'Nebraska' },
  { code: 'NV', label: 'Nevada' }, { code: 'NH', label: 'New Hampshire' }, { code: 'NJ', label: 'New Jersey' },
  { code: 'NM', label: 'New Mexico' }, { code: 'NY', label: 'New York' }, { code: 'NC', label: 'North Carolina' },
  { code: 'ND', label: 'North Dakota' }, { code: 'OH', label: 'Ohio' }, { code: 'OK', label: 'Oklahoma' },
  { code: 'OR', label: 'Oregon' }, { code: 'PA', label: 'Pennsylvania' }, { code: 'RI', label: 'Rhode Island' },
  { code: 'SC', label: 'South Carolina' }, { code: 'SD', label: 'South Dakota' }, { code: 'TN', label: 'Tennessee' },
  { code: 'TX', label: 'Texas' }, { code: 'UT', label: 'Utah' }, { code: 'VT', label: 'Vermont' },
  { code: 'VA', label: 'Virginia' }, { code: 'WA', label: 'Washington' }, { code: 'WV', label: 'West Virginia' },
  { code: 'WI', label: 'Wisconsin' }, { code: 'WY', label: 'Wyoming' },
];

function getFixedInstallCost(
  spaceType: 'gym' | 'cafeteria',
  profile: SchoolProfile,
): CostBreakdown {
  const p = PRICING.fixedInstall[spaceType];
  const hardware = p.projector + p.screen + p.mount + p.audio + p.control;
  const cabling = p.cabling;
  const laborBase = p.laborBase;
  const prevailingWage = profile.prevailingWage ? laborBase * p.prevailingWagePremium : 0;
  const architectReview = p.architectReview;
  const liftRental = p.liftRental;
  const asbestos = profile.buildingAge === 'pre-1980' ? p.asbestosMidEstimate : 0;
  const installation = laborBase + prevailingWage;
  const years = profile.analysisPeriod;
  const annualMaintenance = PRICING.fixedInstall.annualMaintenance * years;
  let replacements = 0;
  if (years >= PRICING.fixedInstall.projectorReplacementYear) {
    replacements += PRICING.fixedInstall.projectorReplacementCost;
  }
  if (years >= PRICING.fixedInstall.screenMotorReplacementYear) {
    replacements += PRICING.fixedInstall.screenMotorReplacementCost;
  }

  const total = hardware + cabling + installation + architectReview + liftRental + asbestos + annualMaintenance + replacements;

  return {
    hardware,
    installation,
    cabling,
    prevailingWage,
    architectReview,
    liftRental,
    asbestos,
    annualMaintenance,
    replacements,
    residualValue: 0,
    total,
  };
}

export function calculateMultiPurposeComparison(profile: SchoolProfile): SolutionComparison[] {
  const totalSharedSpaces = profile.gymnasiums + profile.cafeterias + profile.mediacenters;
  const artomeUnitsNeeded = Math.ceil(totalSharedSpaces / 2);
  const fixedInstallsNeeded = totalSharedSpaces;
  const years = profile.analysisPeriod;

  // Artome M10
  const m10UnitCost = PRICING.artome.m10.platform + PRICING.artome.m10.projector + PRICING.artome.m10.shipping;
  const m10Hardware = m10UnitCost * artomeUnitsNeeded;
  const m10Maintenance = PRICING.artome.annualMaintenance.m10 * artomeUnitsNeeded * years;
  const m10Warranty = PRICING.artome.warrantyExtension * artomeUnitsNeeded * Math.max(0, years - 1);
  const m10Residual = m10Hardware * PRICING.artome.residualValuePct;
  const m10Year0 = m10Hardware;
  const m10Total = m10Hardware + m10Maintenance + m10Warranty - m10Residual;

  const artome: SolutionComparison = {
    name: 'Artome M10 Mobile Platform',
    year0: m10Year0,
    year5: m10Hardware + PRICING.artome.annualMaintenance.m10 * artomeUnitsNeeded * Math.min(5, years) + PRICING.artome.warrantyExtension * artomeUnitsNeeded * Math.min(4, years),
    year10: m10Total,
    costPerSpacePerYear: totalSharedSpaces > 0 ? m10Total / totalSharedSpaces / years : 0,
    spacesServed: totalSharedSpaces,
    unitsNeeded: artomeUnitsNeeded,
    breakdown: {
      hardware: m10Hardware,
      installation: 0,
      cabling: 0,
      prevailingWage: 0,
      architectReview: 0,
      liftRental: 0,
      asbestos: 0,
      annualMaintenance: m10Maintenance + m10Warranty,
      replacements: 0,
      residualValue: m10Residual,
      total: m10Total,
    },
  };

  // Fixed ceiling installation
  let fixedHardware = 0;
  let fixedInstallation = 0;
  let fixedCabling = 0;
  let fixedPrevailingWage = 0;
  let fixedArchitectReview = 0;
  let fixedLiftRental = 0;
  let fixedAsbestos = 0;

  for (let i = 0; i < profile.gymnasiums; i++) {
    const bd = getFixedInstallCost('gym', profile);
    fixedHardware += bd.hardware;
    fixedInstallation += bd.installation;
    fixedCabling += bd.cabling;
    fixedPrevailingWage += bd.prevailingWage;
    fixedArchitectReview += bd.architectReview;
    fixedLiftRental += bd.liftRental;
    fixedAsbestos += bd.asbestos;
  }
  for (let i = 0; i < profile.cafeterias + profile.mediacenters; i++) {
    const bd = getFixedInstallCost('cafeteria', profile);
    fixedHardware += bd.hardware;
    fixedInstallation += bd.installation;
    fixedCabling += bd.cabling;
    fixedPrevailingWage += bd.prevailingWage;
    fixedArchitectReview += bd.architectReview;
    fixedLiftRental += bd.liftRental;
    fixedAsbestos += bd.asbestos;
  }

  const fixedYear0 = fixedHardware + fixedInstallation + fixedCabling + fixedArchitectReview + fixedLiftRental + fixedAsbestos;
  const fixedMaintenance = PRICING.fixedInstall.annualMaintenance * fixedInstallsNeeded * years;
  let fixedReplacements = 0;
  if (years >= PRICING.fixedInstall.projectorReplacementYear) {
    fixedReplacements += PRICING.fixedInstall.projectorReplacementCost * fixedInstallsNeeded;
  }
  if (years >= PRICING.fixedInstall.screenMotorReplacementYear) {
    fixedReplacements += PRICING.fixedInstall.screenMotorReplacementCost * fixedInstallsNeeded;
  }
  const fixedTotal = fixedYear0 + fixedMaintenance + fixedReplacements;

  const fixedMaint5 = PRICING.fixedInstall.annualMaintenance * fixedInstallsNeeded * Math.min(5, years);
  let fixedReplace5 = 0;
  if (5 >= PRICING.fixedInstall.projectorReplacementYear) {
    fixedReplace5 += PRICING.fixedInstall.projectorReplacementCost * fixedInstallsNeeded;
  }

  const fixed: SolutionComparison = {
    name: 'Fixed Ceiling Installation',
    year0: fixedYear0,
    year5: fixedYear0 + fixedMaint5 + fixedReplace5,
    year10: fixedTotal,
    costPerSpacePerYear: totalSharedSpaces > 0 ? fixedTotal / totalSharedSpaces / years : 0,
    spacesServed: fixedInstallsNeeded,
    unitsNeeded: fixedInstallsNeeded,
    breakdown: {
      hardware: fixedHardware,
      installation: fixedInstallation,
      cabling: fixedCabling,
      prevailingWage: fixedPrevailingWage,
      architectReview: fixedArchitectReview,
      liftRental: fixedLiftRental,
      asbestos: fixedAsbestos,
      annualMaintenance: fixedMaintenance,
      replacements: fixedReplacements,
      residualValue: 0,
      total: fixedTotal,
    },
  };

  // IFP on cart
  const ifpHardware = (PRICING.ifpOnCart.panel86 + PRICING.ifpOnCart.cart + PRICING.ifpOnCart.speakers + PRICING.ifpOnCart.cables) * totalSharedSpaces;
  const ifpMaintenance = PRICING.ifpOnCart.annualMaintenance * totalSharedSpaces * years;
  let ifpReplacements = 0;
  if (years >= PRICING.ifpOnCart.replacementYear) {
    ifpReplacements += PRICING.ifpOnCart.replacementCost * totalSharedSpaces;
  }
  const ifpTotal = ifpHardware + ifpMaintenance + ifpReplacements;

  const ifpMaint5 = PRICING.ifpOnCart.annualMaintenance * totalSharedSpaces * Math.min(5, years);
  let ifpReplace5 = 0;
  if (5 >= PRICING.ifpOnCart.replacementYear) {
    ifpReplace5 += PRICING.ifpOnCart.replacementCost * totalSharedSpaces;
  }

  const ifp: SolutionComparison = {
    name: 'Large IFP on Mobile Cart',
    year0: ifpHardware,
    year5: ifpHardware + ifpMaint5 + ifpReplace5,
    year10: ifpTotal,
    costPerSpacePerYear: totalSharedSpaces > 0 ? ifpTotal / totalSharedSpaces / years : 0,
    spacesServed: totalSharedSpaces,
    unitsNeeded: totalSharedSpaces,
    breakdown: {
      hardware: ifpHardware,
      installation: 0,
      cabling: 0,
      prevailingWage: 0,
      architectReview: 0,
      liftRental: 0,
      asbestos: 0,
      annualMaintenance: ifpMaintenance,
      replacements: ifpReplacements,
      residualValue: 0,
      total: ifpTotal,
    },
  };

  return [artome, fixed, ifp];
}

export function calculateHiddenCosts(
  profile: SchoolProfile,
  toggles: HiddenCostToggles,
): { fixedTotal: number; artomeTotal: number; items: { label: string; cost: number; enabled: boolean }[] } {
  const totalSharedSpaces = profile.gymnasiums + profile.cafeterias + profile.mediacenters;
  const artomeUnitsNeeded = Math.ceil(totalSharedSpaces / 2);
  const years = profile.analysisPeriod;

  // Base Artome cost (doesn't change)
  const m10UnitCost = PRICING.artome.m10.platform + PRICING.artome.m10.projector + PRICING.artome.m10.shipping;
  const artomeTotal = m10UnitCost * artomeUnitsNeeded +
    PRICING.artome.annualMaintenance.m10 * artomeUnitsNeeded * years +
    PRICING.artome.warrantyExtension * artomeUnitsNeeded * Math.max(0, years - 1) -
    m10UnitCost * artomeUnitsNeeded * PRICING.artome.residualValuePct;

  // Fixed install base hardware
  let baseHardware = 0;
  for (let i = 0; i < profile.gymnasiums; i++) {
    const p = PRICING.fixedInstall.gym;
    baseHardware += p.projector + p.screen + p.mount + p.audio + p.control + p.cabling + p.laborBase;
  }
  for (let i = 0; i < profile.cafeterias + profile.mediacenters; i++) {
    const p = PRICING.fixedInstall.cafeteria;
    baseHardware += p.projector + p.screen + p.mount + p.audio + p.control + p.cabling + p.laborBase;
  }
  baseHardware += PRICING.fixedInstall.annualMaintenance * totalSharedSpaces * years;

  let laborTotal = 0;
  for (let i = 0; i < profile.gymnasiums; i++) laborTotal += PRICING.fixedInstall.gym.laborBase;
  for (let i = 0; i < profile.cafeterias + profile.mediacenters; i++) laborTotal += PRICING.fixedInstall.cafeteria.laborBase;

  const items: { label: string; cost: number; enabled: boolean }[] = [
    {
      label: 'Prevailing wage labor (+35%)',
      cost: laborTotal * 0.35,
      enabled: toggles.prevailingWage,
    },
    {
      label: 'Asbestos survey & abatement',
      cost: profile.gymnasiums * PRICING.fixedInstall.gym.asbestosMidEstimate +
        (profile.cafeterias + profile.mediacenters) * PRICING.fixedInstall.cafeteria.asbestosMidEstimate,
      enabled: toggles.asbestos,
    },
    {
      label: 'Architect/structural review',
      cost: totalSharedSpaces * 1500,
      enabled: toggles.architectReview,
    },
    {
      label: 'Lift/scaffold rental',
      cost: totalSharedSpaces * 500,
      enabled: toggles.liftRental,
    },
    {
      label: 'Network infrastructure drops',
      cost: totalSharedSpaces * PRICING.networkDrop,
      enabled: toggles.networkInfra,
    },
    {
      label: 'System downtime during install',
      cost: totalSharedSpaces * PRICING.downtimeCostPerDay * PRICING.downtimeDays,
      enabled: toggles.downtime,
    },
    {
      label: 'Replacement projector (Year 5)',
      cost: PRICING.fixedInstall.projectorReplacementCost * totalSharedSpaces,
      enabled: toggles.projectorReplacement,
    },
    {
      label: 'Screen motor replacement (Year 7-8)',
      cost: PRICING.fixedInstall.screenMotorReplacementCost * totalSharedSpaces,
      enabled: toggles.screenMotorReplacement,
    },
    {
      label: 'System recalibration after repairs',
      cost: PRICING.fixedInstall.recalibrationCost * totalSharedSpaces * 2,
      enabled: toggles.recalibration,
    },
  ];

  const hiddenCostTotal = items.reduce((sum, item) => sum + (item.enabled ? item.cost : 0), 0);

  return {
    fixedTotal: baseHardware + hiddenCostTotal,
    artomeTotal,
    items,
  };
}

export function calculateWholeSchool(profile: SchoolProfile): WholeSchoolScenario[] {
  const years = profile.analysisPeriod;
  const totalSpaces = profile.classrooms + profile.portables + profile.gymnasiums + profile.cafeterias + profile.mediacenters + profile.conferenceRooms + (profile.outdoorSpaces ? 1 : 0);
  const totalSharedSpaces = profile.gymnasiums + profile.cafeterias + profile.mediacenters;

  // Scenario 1: Traditional
  const trad_classroomHW = profile.classrooms * (PRICING.ifpClassroom.panel75 + PRICING.ifpClassroom.mount + PRICING.ifpClassroom.installation + PRICING.ifpClassroom.cabling);
  const trad_classroomMaint = profile.classrooms * PRICING.ifpClassroom.annualMaintenance * years;
  let trad_classroomReplace = 0;
  if (years >= PRICING.ifpClassroom.replacementYear) {
    trad_classroomReplace = profile.classrooms * PRICING.ifpClassroom.replacementCost;
  }

  let trad_sharedHW = 0;
  let trad_sharedInstall = 0;
  for (let i = 0; i < profile.gymnasiums; i++) {
    const p = PRICING.fixedInstall.gym;
    trad_sharedHW += p.projector + p.screen + p.mount + p.audio + p.control;
    trad_sharedInstall += p.cabling + p.laborBase + (profile.prevailingWage ? p.laborBase * p.prevailingWagePremium : 0) + p.architectReview + p.liftRental + (profile.buildingAge === 'pre-1980' ? p.asbestosMidEstimate : 0);
  }
  for (let i = 0; i < profile.cafeterias + profile.mediacenters; i++) {
    const p = PRICING.fixedInstall.cafeteria;
    trad_sharedHW += p.projector + p.screen + p.mount + p.audio + p.control;
    trad_sharedInstall += p.cabling + p.laborBase + (profile.prevailingWage ? p.laborBase * p.prevailingWagePremium : 0) + p.architectReview + p.liftRental + (profile.buildingAge === 'pre-1980' ? p.asbestosMidEstimate : 0);
  }
  const trad_sharedMaint = PRICING.fixedInstall.annualMaintenance * totalSharedSpaces * years;
  let trad_sharedReplace = 0;
  if (years >= PRICING.fixedInstall.projectorReplacementYear) trad_sharedReplace += PRICING.fixedInstall.projectorReplacementCost * totalSharedSpaces;
  if (years >= PRICING.fixedInstall.screenMotorReplacementYear) trad_sharedReplace += PRICING.fixedInstall.screenMotorReplacementCost * totalSharedSpaces;

  const trad_year0 = trad_classroomHW + trad_sharedHW + trad_sharedInstall;
  const trad_classroomTotal = trad_classroomHW + trad_classroomMaint + trad_classroomReplace;
  const trad_sharedTotal = trad_sharedHW + trad_sharedInstall + trad_sharedMaint + trad_sharedReplace;
  const trad_total = trad_classroomTotal + trad_sharedTotal;
  const trad_spacesWithAV = profile.classrooms + totalSharedSpaces;

  const traditional: WholeSchoolScenario = {
    name: 'Traditional',
    year0: trad_year0,
    year5: trad_year0 + profile.classrooms * PRICING.ifpClassroom.annualMaintenance * 5 + PRICING.fixedInstall.annualMaintenance * totalSharedSpaces * 5 + (5 >= PRICING.fixedInstall.projectorReplacementYear ? PRICING.fixedInstall.projectorReplacementCost * totalSharedSpaces : 0),
    year10: trad_total,
    spacesWithAV: trad_spacesWithAV,
    totalSpaces,
    coveragePct: totalSpaces > 0 ? Math.round((trad_spacesWithAV / totalSpaces) * 100) : 0,
    avgCostPerSpacePerYear: trad_spacesWithAV > 0 ? trad_total / trad_spacesWithAV / years : 0,
    classroomCost: trad_classroomTotal,
    sharedSpaceCost: trad_sharedTotal,
    portableCost: 0,
    installationCost: trad_sharedInstall + profile.classrooms * PRICING.ifpClassroom.installation,
    maintenanceCost: trad_classroomMaint + trad_sharedMaint,
    replacementCost: trad_classroomReplace + trad_sharedReplace,
  };

  // Scenario 2: Artome Hybrid (IFPs for classrooms, Artome for shared + portables)
  const hybrid_artomeUnits = Math.ceil(totalSharedSpaces / 2);
  const m10Cost = PRICING.artome.m10.platform + PRICING.artome.m10.projector + PRICING.artome.m10.shipping;
  const s1Cost = PRICING.artome.s1.platform + PRICING.artome.s1.projector + PRICING.artome.s1.shipping;

  const hybrid_sharedHW = m10Cost * hybrid_artomeUnits;
  const hybrid_sharedMaint = (PRICING.artome.annualMaintenance.m10 * hybrid_artomeUnits + PRICING.artome.warrantyExtension * hybrid_artomeUnits) * years;
  const hybrid_portableHW = s1Cost * profile.portables;
  const hybrid_portableMaint = (PRICING.artome.annualMaintenance.s1 * profile.portables + PRICING.artome.warrantyExtension * profile.portables) * years;
  const hybrid_classroomHW = trad_classroomHW;
  const hybrid_classroomMaint = trad_classroomMaint;
  const hybrid_classroomReplace = trad_classroomReplace;

  const hybrid_year0 = hybrid_classroomHW + hybrid_sharedHW + hybrid_portableHW;
  const hybrid_total = hybrid_classroomHW + hybrid_classroomMaint + hybrid_classroomReplace + hybrid_sharedHW + hybrid_sharedMaint + hybrid_portableHW + hybrid_portableMaint - (hybrid_sharedHW + hybrid_portableHW) * PRICING.artome.residualValuePct;
  const hybrid_spacesWithAV = profile.classrooms + totalSharedSpaces + profile.portables + (profile.outdoorSpaces ? 1 : 0);

  const hybrid: WholeSchoolScenario = {
    name: 'Artome Hybrid',
    badge: 'Recommended',
    year0: hybrid_year0,
    year5: hybrid_year0 + hybrid_classroomMaint * (5 / years) + (PRICING.artome.annualMaintenance.m10 * hybrid_artomeUnits + PRICING.artome.warrantyExtension * hybrid_artomeUnits) * 5 + (PRICING.artome.annualMaintenance.s1 * profile.portables + PRICING.artome.warrantyExtension * profile.portables) * 5,
    year10: hybrid_total,
    spacesWithAV: hybrid_spacesWithAV,
    totalSpaces,
    coveragePct: totalSpaces > 0 ? Math.round((hybrid_spacesWithAV / totalSpaces) * 100) : 0,
    avgCostPerSpacePerYear: hybrid_spacesWithAV > 0 ? hybrid_total / hybrid_spacesWithAV / years : 0,
    classroomCost: hybrid_classroomHW + hybrid_classroomMaint + hybrid_classroomReplace,
    sharedSpaceCost: hybrid_sharedHW + hybrid_sharedMaint,
    portableCost: hybrid_portableHW + hybrid_portableMaint,
    installationCost: profile.classrooms * PRICING.ifpClassroom.installation,
    maintenanceCost: hybrid_classroomMaint + hybrid_sharedMaint + hybrid_portableMaint,
    replacementCost: hybrid_classroomReplace,
  };

  // Scenario 3: Full Artome
  const full_classroomHW = s1Cost * profile.classrooms;
  const full_classroomMaint = (PRICING.artome.annualMaintenance.s1 * profile.classrooms + PRICING.artome.warrantyExtension * profile.classrooms) * years;
  const full_sharedHW = hybrid_sharedHW;
  const full_sharedMaint = hybrid_sharedMaint;
  const full_portableHW = hybrid_portableHW;
  const full_portableMaint = hybrid_portableMaint;

  const full_year0 = full_classroomHW + full_sharedHW + full_portableHW;
  const full_total = full_classroomHW + full_classroomMaint + full_sharedHW + full_sharedMaint + full_portableHW + full_portableMaint - (full_classroomHW + full_sharedHW + full_portableHW) * PRICING.artome.residualValuePct;
  const full_spacesWithAV = profile.classrooms + totalSharedSpaces + profile.portables + (profile.outdoorSpaces ? 1 : 0);

  const fullArtome: WholeSchoolScenario = {
    name: 'Full Artome',
    year0: full_year0,
    year5: full_year0 + (PRICING.artome.annualMaintenance.s1 * profile.classrooms + PRICING.artome.warrantyExtension * profile.classrooms) * 5 + (PRICING.artome.annualMaintenance.m10 * hybrid_artomeUnits + PRICING.artome.warrantyExtension * hybrid_artomeUnits) * 5 + (PRICING.artome.annualMaintenance.s1 * profile.portables + PRICING.artome.warrantyExtension * profile.portables) * 5,
    year10: full_total,
    spacesWithAV: full_spacesWithAV,
    totalSpaces,
    coveragePct: totalSpaces > 0 ? Math.round((full_spacesWithAV / totalSpaces) * 100) : 0,
    avgCostPerSpacePerYear: full_spacesWithAV > 0 ? full_total / full_spacesWithAV / years : 0,
    classroomCost: full_classroomHW + full_classroomMaint,
    sharedSpaceCost: full_sharedHW + full_sharedMaint,
    portableCost: full_portableHW + full_portableMaint,
    installationCost: 0,
    maintenanceCost: full_classroomMaint + full_sharedMaint + full_portableMaint,
    replacementCost: 0,
  };

  return [traditional, hybrid, fullArtome];
}

export function formatCurrency(amount: number, currency: 'USD' | 'EUR' = 'USD', exchangeRate = 0.92): string {
  const value = currency === 'EUR' ? amount * exchangeRate : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getDefaultProfile(): SchoolProfile {
  return {
    schoolName: '',
    state: '',
    schoolType: '',
    classrooms: 30,
    portables: 4,
    gymnasiums: 1,
    cafeterias: 1,
    mediacenters: 1,
    conferenceRooms: 2,
    outdoorSpaces: false,
    buildingAge: 'post-2000',
    constructionType: 'mixed',
    prevailingWage: false,
    emergencyShelter: false,
    analysisPeriod: 10,
    currency: 'USD',
    exchangeRate: 0.92,
  };
}
