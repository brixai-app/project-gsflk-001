import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { findingsAndRisks } from '@/data/mockData';
import type { FindingsRisksSummary, LegalFinding, AIRisk } from '@/types';
import { formatMaybeConfirmedNumber } from '@/lib/format';
import { cn } from '@/lib/utils';

export interface FindingsRisksPanelProps {
  data?: FindingsRisksSummary | null;
}

const severityTone: Record<string, string> = {
  low: 'bg-green-50 text-green-800 border-green-200',
  moderate: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  high: 'bg-orange-50 text-orange-800 border-orange-200',
  critical: 'bg-red-50 text-red-800 border-red-200',
};

const likelihoodLabel: Record<string, string> = {
  rare: 'Rare',
  possible: 'Possible',
  likely: 'Likely',
};

const containerVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

function Pill({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        'bg-slate-50 text-slate-700 border-slate-200',
        className,
      )}
    >
      {children}
    </span>
  );
}

function LegalFindingItem({ item }: { item: LegalFinding }) {
  const severityClass = severityTone[item?.impact ?? 'moderate'] ?? severityTone.moderate;
  return (
    <li className="rounded-[14px] border border-[#D6E0F0] bg-white px-4 py-3 transition hover:border-[#1E3A8A]/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-serif text-sm font-semibold text-[#0B1B3A]">
          {item?.title ?? 'Finding'}
        </h4>
        <div className="flex flex-wrap items-center gap-2">
          <Pill className={severityClass}>
            <AlertTriangle className="mr-1 h-3 w-3" />
            <span className="capitalize">{item?.impact ?? 'moderate'}</span>
          </Pill>
          <Pill>
            <span className="mr-1 text-[10px] uppercase tracking-wide text-[#4B5563]">
              Affected
            </span>
            <span className="font-mono text-xs text-[#0B1B3A]">
              {formatMaybeConfirmedNumber(item?.affectedVolume, {
                unit: 'count',
                includeTildeForEstimate: true,
              })}
            </span>
          </Pill>
          <Pill>
            <span className="mr-1 text-[10px] uppercase tracking-wide text-[#4B5563]">
              Owner
            </span>
            <span className="text-xs text-[#0B1B3A]">{item?.owner ?? 'Legal'}</span>
          </Pill>
        </div>
      </div>
      <p className="mt-1 text-xs text-[#4B5563]">{item?.summary ?? ''}</p>
      <p className="mt-2 text-xs font-medium text-[#0B1B3A]">
        Recommended action:{' '}
        <span className="font-normal text-[#4B5563]">
          {item?.recommendation ?? ''}
        </span>
      </p>
    </li>
  );
}

function AIRiskItem({ item }: { item: AIRisk }) {
  const severityClass = severityTone[item?.severity ?? 'moderate'] ?? severityTone.moderate;
  const likelihoodText = likelihoodLabel[item?.likelihood ?? 'possible'] ?? 'Possible';
  return (
    <li className="rounded-[14px] border border-[#D6E0F0] bg-slate-50 px-4 py-3 transition hover:border-[#1E3A8A]/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-serif text-sm font-semibold text-[#0B1B3A]">
          {item?.title ?? 'AI risk'}
        </h4>
        <div className="flex flex-wrap items-center gap-2">
          <Pill className={severityClass}>
            <AlertCircle className="mr-1 h-3 w-3" />
            <span className="capitalize">{item?.severity ?? 'moderate'}</span>
          </Pill>
          <Pill>
            <span className="mr-1 text-[10px] uppercase tracking-wide text-[#4B5563]">
              Likelihood
            </span>
            <span className="text-xs text-[#0B1B3A]">{likelihoodText}</span>
          </Pill>
        </div>
      </div>
      <p className="mt-1 text-xs text-[#4B5563]">{item?.description ?? ''}</p>
      <p className="mt-2 text-xs font-medium text-[#0B1B3A]">
        Mitigation:{' '}
        <span className="font-normal text-[#4B5563]">
          {item?.mitigation ?? ''}
        </span>
      </p>
    </li>
  );
}

export function FindingsRisksPanel(props: FindingsRisksPanelProps) {
  const data: FindingsRisksSummary = props?.data ?? findingsAndRisks;
  const legal = data?.legalFindings ?? [];
  const risks = data?.aiRisks ?? [];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mt-10 rounded-[18px] border border-[#D6E0F0] bg-[#F7FAFF] px-6 py-6"
    >
      <div className="flex flex-col gap-3 border-b border-dashed border-[#D6E0F0]/80 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#0B1B3A]">
              Legal Findings & AI Risk Posture
            </h3>
            <p className="mt-1 max-w-3xl text-sm text-[#4B5563]">
              {data?.narrativeOverview ??
                'Early pilot data indicates meaningful efficiency upside with contained but non-trivial legal and AI risk exposures.'}
            </p>
          </div>
          <div className="rounded-[12px] border border-[#D6E0F0] bg-white px-3 py-2 text-xs text-[#4B5563]">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5 text-[#1E3A8A]" />
              <span className="font-medium text-[#0B1B3A]">
                Recommendation
              </span>
            </div>
            <p className="mt-1">
              Allocate a small budget and targeted lawyer time to validate escalations and sampled low-risk NDAs before any scale-up decision.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-sm font-semibold text-[#0B1B3A]">
              Legal review findings
            </h4>
            <span className="text-xs text-[#4B5563]">
              {legal?.length ?? 0} illustrative items
            </span>
          </div>
          <ul className="space-y-2">
            {legal?.map((item) => (
              <LegalFindingItem key={item?.id ?? String(item?.title ?? '')} item={item} />
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-dashed border-[#D6E0F0]/80 pt-4 lg:border-l lg:border-t-0 lg:pl-6">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-sm font-semibold text-[#0B1B3A]">
              AI-specific risks
            </h4>
            <span className="text-xs text-[#4B5563]">
              {risks?.length ?? 0} illustrative items
            </span>
          </div>
          <ul className="space-y-2">
            {risks?.map((item) => (
              <AIRiskItem key={item?.id ?? String(item?.title ?? '')} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}

export default FindingsRisksPanel;