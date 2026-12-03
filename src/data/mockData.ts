import {
  NDAPilotDashboardData,
  MaybeConfirmedNumber,
  TimeComparisonPoint,
  NDAReviewSummary,
  KPIEntity,
  KRIEntity,
  FindingsRisksSummary,
} from '@/types';

const confirmed = (value: number): MaybeConfirmedNumber => ({
  value,
  confirmed: true,
});

const estimated = (value: number, note?: string): MaybeConfirmedNumber => ({
  value,
  confirmed: false,
  note,
});

export const summary: NDAReviewSummary = {
  reportTitle: 'NDA Pilot Review – Legal Operations Dashboard',
  periodLabel: 'Pilot window: last 6 weeks (illustrative data)',
  totalNDAs: estimated(186, 'Volume approximated from contract intake logs'),
  inScopeNDAs: confirmed(132),
  outOfScopeNDAs: estimated(54, 'Marketing/vendor NDAs excluded from pilot scope'),
  automatedShare: estimated(68, 'Share of in-scope NDAs touched by AI assistant (%)'),
  executiveSummary:
    'AI-assisted NDA review reduced average cycle-time while keeping residual AI risk within an acceptable, monitored band for a limited pilot.',
  evidenceStrip: [
    {
      label: 'Manual baseline cycle-time',
      value: '5.6 hrs / NDA',
      helper: 'Pre‑pilot average across simple vendor NDAs',
    },
    {
      label: 'Pilot AI cycle-time',
      value: '2.1 hrs / NDA',
      helper: 'Includes Legal spot‑checks and escalations',
    },
    {
      label: 'Escalation rate',
      value: '24%',
      helper: 'NDAs routed to senior counsel during pilot',
    },
  ],
  categoryBreakdown: [
    {
      category: 'Vendor / SaaS',
      percentage: confirmed(52),
      description: 'Repeatable low‑complexity NDAs; strongest automation fit.',
    },
    {
      category: 'Strategic Partnerships',
      percentage: estimated(18, 'Boundary between partnership and JV NDAs can blur'),
      description: 'Higher exposure; more human intervention preserved.',
    },
    {
      category: 'Talent / HR',
      percentage: confirmed(15),
      description: 'Standard templates; minimal negotiation expected.',
    },
    {
      category: 'Other',
      percentage: estimated(15, 'Residual categories incl. R&D and advisory NDAs'),
      description: 'Kept mostly manual given atypical clause sets.',
    },
  ],
};

export const timeComparison: TimeComparisonPoint[] = [
  {
    bucket: 'baseline-manual',
    hoursPerNDA: estimated(5.6, 'Aggregated from last two quarters pre‑pilot'),
    description: 'Manual-only review with ad‑hoc playbook usage.',
  },
  {
    bucket: 'pilot-ai',
    hoursPerNDA: confirmed(2.1),
    description: 'AI-assisted drafting plus targeted Legal review.',
  },
  {
    bucket: 'target-steady-state',
    hoursPerNDA: estimated(1.4, 'Target assumes tightened playbooks and routing'),
    description: 'Aspirational state with clearer triage rules and self‑serve.',
  },
];

export const kpis: KPIEntity[] = [
  {
    id: 'kpi-cycle-time',
    label: 'Avg. review cycle-time',
    kind: 'cycle-time',
    value: estimated(62, 'Measured in minutes per in‑scope NDA'),
    unit: 'minutes / NDA',
    benchmark: estimated(125, 'Historic manual-only baseline'),
    trend: 'down',
    confidence: 'medium',
    status: 'in-scope',
    definition:
      'Elapsed time from NDA intake to Legal sign‑off or return to business owner for signature.',
  },
  {
    id: 'kpi-volume',
    label: 'NDAs processed in pilot',
    kind: 'volume',
    value: confirmed(132),
    unit: 'NDAs',
    benchmark: estimated(90, 'Typical 6‑week NDA demand range'),
    trend: 'up',
    confidence: 'high',
    status: 'in-scope',
    definition:
      'Count of NDAs where AI assistant contributed to drafting, redlining, or risk flagging.',
  },
  {
    id: 'kpi-escalation-rate',
    label: 'Escalation rate to senior counsel',
    kind: 'escalation-rate',
    value: confirmed(24),
    unit: '% of NDAs',
    benchmark: estimated(31, 'Historic manual escalation rate'),
    trend: 'down',
    confidence: 'medium',
    status: 'in-scope',
    definition:
      'Share of NDAs routed to senior counsel based on clause complexity, counterparty, or AI uncertainty.',
  },
  {
    id: 'kpi-self-serve',
    label: 'Business self-serve completion',
    kind: 'self-serve-rate',
    value: estimated(37, 'Self‑serve where Legal only performed sampled QA'),
    unit: '% of NDAs',
    benchmark: estimated(10, 'Manual template-only workflow baseline'),
    trend: 'up',
    confidence: 'low',
    status: 'deferred',
    definition:
      'Portion of NDAs completed by business users on guided rails without live Legal drafting.',
  },
  {
    id: 'kpi-variance',
    label: 'Turnaround time variance',
    kind: 'turnaround-variance',
    value: estimated(1.8, 'Standard deviation in hours'),
    unit: 'hrs (σ)',
    benchmark: estimated(3.4, 'Pre‑pilot variability'),
    trend: 'down',
    confidence: 'medium',
    status: 'in-scope',
    definition:
      'Observed variability in turnaround times across the NDA population, indicating predictability.',
  },
];

export const kris: KRIEntity[] = [
  {
    id: 'kri-deviation',
    label: 'Material deviation from playbook',
    kind: 'deviation-risk',
    severity: 'moderate',
    likelihood: 'possible',
    indicatorValue: estimated(7, 'Share of NDAs with at least one non‑approved deviation'),
    threshold: estimated(10, 'Management tolerance for pilot phase'),
    status: 'in-scope',
    confidence: 'medium',
    definition:
      'Percentage of NDAs finalized with departures from approved fallback positions without explicit Legal approval.',
    mitigationNote:
      'Tighten deviation logging in the AI interface and require explicit counsel acknowledgement on out‑of‑playbook terms.',
  },
  {
    id: 'kri-clause-exposure',
    label: 'High-exposure clause reliance on AI',
    kind: 'clause-exposure',
    severity: 'high',
    likelihood: 'possible',
    indicatorValue: estimated(19, 'NDAs where AI drafted core liability or IP clauses'),
    threshold: estimated(15, 'Preferred ceiling until clause library matures'),
    status: 'in-scope',
    confidence: 'low',
    definition:
      'Count of NDAs where AI-generated language touched liability caps, indemnities, or IP ownership without redrafting by counsel.',
    mitigationNote:
      'Restrict AI suggestions for high‑exposure clauses to redlines on pre‑approved templates only.',
  },
  {
    id: 'kri-approval-breach',
    label: 'Deviation from approval matrix',
    kind: 'approval-breach',
    severity: 'low',
    likelihood: 'rare',
    indicatorValue: confirmed(1),
    threshold: estimated(0, 'Target is zero outside of controlled test cases'),
    status: 'in-scope',
    confidence: 'high',
    definition:
      'Instances where sign‑off occurred without the correct approver level per the NDA approval matrix.',
    mitigationNote:
      'Introduce blocking checks in workflow before signature routing and strengthen metadata sync with HR/Finance.',
  },
  {
    id: 'kri-data-leakage',
    label: 'Potential data leakage surface',
    kind: 'data-leakage',
    severity: 'critical',
    likelihood: 'rare',
    indicatorValue: estimated(3, 'Third‑party tools with access to NDA text'),
    threshold: estimated(1, 'Legal risk appetite for external processing locations'),
    status: 'deferred',
    confidence: 'low',
    definition:
      'Number of distinct external services touching NDA text, including logging, analytics, and model providers.',
    mitigationNote:
      'Consolidate processing to vetted providers, harden logging retention, and run Privacy review before any scale‑up.',
  },
];

export const findingsAndRisks: FindingsRisksSummary = {
  narrativeOverview:
    'Within the constrained pilot scope, AI assistance improved speed and consistency for low‑complexity NDAs, while exposing manageable but non‑trivial risks around clause-level reliance and data handling that must be actively governed before any scale decision.',
  legalFindings: [
    {
      id: 'finding-01',
      title: 'Cycle-time gains realized without material spike in escalations',
      summary:
        'The pilot achieved a meaningful reduction in average cycle-time with escalation rates remaining within historic ranges, suggesting AI is absorbing routine work rather than merely re‑routing it.',
      impact: 'moderate',
      affectedVolume: estimated(96, 'Low‑complexity in‑scope NDAs most impacted'),
      recommendation:
        'Formalize eligibility rules for AI-assisted review and codify which NDA archetypes remain manual‑only.',
      owner: 'Legal Operations',
    },
    {
      id: 'finding-02',
      title: 'Playbook adherence generally strong, but deviation logging incomplete',
      summary:
        'Most NDAs followed the standardized playbook, though a minority of negotiated deviations were not consistently tagged, complicating downstream risk review.',
      impact: 'high',
      affectedVolume: estimated(14, 'Illustrative subset with undocumented deviations'),
      recommendation:
        'Mandate structured capture of every deviation within the AI workflow and schedule quarterly sampling by senior counsel.',
      owner: 'Commercial Legal',
    },
  ],
  aiRisks: [
    {
      id: 'ai-risk-01',
      title: 'Over-reliance on AI for high-exposure clauses',
      description:
        'In several NDAs, AI suggestions influenced liability and indemnity standards before counsel intervention, increasing the risk of subtle drafting drift from preferred positions.',
      severity: 'high',
      likelihood: 'possible',
      mitigation:
        'Lock critical clauses to approved templates, restrict AI to commentary, and introduce targeted training for reviewers on AI limitation awareness.',
    },
    {
      id: 'ai-risk-02',
      title: 'Unclear end-to-end data processing map',
      description:
        'Pilot telemetry indicates multiple external services touched NDA text, but a consolidated, system-of-record view of data flows is not yet in place.',
      severity: 'critical',
      likelihood: 'rare',
      mitigation:
        'Complete a formal data protection impact assessment, rationalize vendors, and implement contractual and technical controls before expansion.',
    },
  ],
};

export const mockData: NDAPilotDashboardData = {
  summary,
  timeComparison,
  kpis,
  kris,
  findingsAndRisks,
};

export default mockData;
export const categories = (mockData as any)?.categories ?? [];
