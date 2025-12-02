export interface StrategyData {
  companyName: string;
  targetAudience: string;
  valueProposition: string;
}

export interface SimulationResult {
  hook: string;
  emailBody: string;
  roiAnalysis: string;
  projectedLeads: { month: string; leads: number }[];
}

export enum Section {
  HERO = 'hero',
  SERVICES = 'services',
  STRATEGY = 'strategy',
  CONTACT = 'contact',
}