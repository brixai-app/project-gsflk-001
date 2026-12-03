export type ConfirmedNumber = {
  value: number;
  confirmed: true;
};

export type EstimatedNumber = {
  value: number;
  confirmed: false;
  note?: string;
};

export type MaybeConfirmedNumber = ConfirmedNumber | EstimatedNumber;

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export type TrendDirection = 'up' | 'down' | 'flat';

export type NDAStatus = 'in-scope' | 'out-of-scope' | 'deferred';

export type RiskSeverity = 'low' | 'moderate' | 'high' | 'critical';

export type RiskLikelihood = 'rare' | 'possible' | 'likely';

export type KPIKind =
  | 'cycle-time'
  | 'volume'
  | 'escalation-rate'
  | 'self-serve-rate'
  | 'turnaround-variance';

export type KRIKind =
  | 'deviation-risk'
  | 'clause-exposure'
  | 'approval-breach'
  | 'data-leakage';

export type TimeBucket = 'baseline-manual' | 'pilot-ai' | 'target-steady-state';

export interface TimeComparisonPoint {
  bucket: TimeBucket;
  hoursPerNDA: MaybeConfirmedNumber;
  description?: string;
}

export interface EvidenceStripMetric {
  label: string;
  value: string;
  helper?: string;
}

export interface NDACategoryBreakdown {
  category: string;
  percentage: MaybeConfirmedNumber;
  description?: string;
}

export interface NDAReviewSummary {
  reportTitle: string;
  periodLabel: string;
  totalNDAs: MaybeConfirmedNumber;
  inScopeNDAs: MaybeConfirmedNumber;
  outOfScopeNDAs: MaybeConfirmedNumber;
  automatedShare: MaybeConfirmedNumber;
  executiveSummary: string;
  evidenceStrip: EvidenceStripMetric[];
  categoryBreakdown: NDACategoryBreakdown[];
}

export interface KPIEntity {
  id: string;
  label: string;
  kind: KPIKind;
  value: MaybeConfirmedNumber;
  unit: string;
  benchmark?: MaybeConfirmedNumber;
  trend?: TrendDirection;
  confidence: ConfidenceLevel;
  status: NDAStatus;
  definition: string;
}

export interface KRIEntity {
  id: string;
  label: string;
  kind: KRIKind;
  severity: RiskSeverity;
  likelihood: RiskLikelihood;
  indicatorValue: MaybeConfirmedNumber;
  threshold?: MaybeConfirmedNumber;
  status: NDAStatus;
  confidence: ConfidenceLevel;
  definition: string;
  mitigationNote?: string;
}

export interface LegalFinding {
  id: string;
  title: string;
  summary: string;
  impact: RiskSeverity;
  affectedVolume: MaybeConfirmedNumber;
  recommendation: string;
  owner: string;
}

export interface AIRisk {
  id: string;
  title: string;
  description: string;
  severity: RiskSeverity;
  likelihood: RiskLikelihood;
  mitigation: string;
}

export interface FindingsRisksSummary {
  narrativeOverview: string;
  legalFindings: LegalFinding[];
  aiRisks: AIRisk[];
}

export interface NDAPilotDashboardData {
  summary: NDAReviewSummary;
  timeComparison: TimeComparisonPoint[];
  kpis: KPIEntity[];
  kris: KRIEntity[];
  findingsAndRisks: FindingsRisksSummary;
}

export type { NDAPilotDashboardData as default };