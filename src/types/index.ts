export interface SchoolProfile {
  schoolName: string;
  state: string;
  schoolType: string;
  classrooms: number;
  portables: number;
  gymnasiums: number;
  cafeterias: number;
  mediacenters: number;
  conferenceRooms: number;
  outdoorSpaces: boolean;
  buildingAge: 'pre-1980' | '1980-2000' | 'post-2000';
  constructionType: 'concrete' | 'wood' | 'steel' | 'mixed';
  prevailingWage: boolean;
  emergencyShelter: boolean;
  analysisPeriod: 5 | 10;
  currency: 'USD' | 'EUR';
  exchangeRate: number;
}

export interface CostBreakdown {
  hardware: number;
  installation: number;
  cabling: number;
  prevailingWage: number;
  architectReview: number;
  liftRental: number;
  asbestos: number;
  annualMaintenance: number;
  replacements: number;
  residualValue: number;
  total: number;
}

export interface SolutionComparison {
  name: string;
  year0: number;
  year5: number;
  year10: number;
  costPerSpacePerYear: number;
  spacesServed: number;
  unitsNeeded: number;
  breakdown: CostBreakdown;
}

export interface HiddenCostToggles {
  prevailingWage: boolean;
  asbestos: boolean;
  architectReview: boolean;
  liftRental: boolean;
  networkInfra: boolean;
  downtime: boolean;
  projectorReplacement: boolean;
  screenMotorReplacement: boolean;
  recalibration: boolean;
}

export interface WholeSchoolScenario {
  name: string;
  badge?: string;
  year0: number;
  year5: number;
  year10: number;
  spacesWithAV: number;
  totalSpaces: number;
  coveragePct: number;
  avgCostPerSpacePerYear: number;
  classroomCost: number;
  sharedSpaceCost: number;
  portableCost: number;
  installationCost: number;
  maintenanceCost: number;
  replacementCost: number;
}
