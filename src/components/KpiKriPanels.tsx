import React from 'react';
import { motion } from 'framer-motion';
import { kpis, kris } from '@/data/mockData';
import { formatMaybeConfirmedNumber } from '@/lib/format';
import { KPIEntity, KRIEntity, RiskSeverity, RiskLikelihood, NDAStatus, ConfidenceLevel } from '@/types';
import StatusDot from './StatusDot';
import TooltipWrap from './TooltipWrap';

type BasePanelProps = {
  title?: string;
  helper?: string;
};

const panelVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const valueFont = 'font-mono tabular-nums';

const confidenceLabel = (level: ConfidenceLevel): string => {
  if (level === 'high') return 'High confidence';
  if (level === 'medium') return 'Medium confidence';
  return 'Low confidence';
};

const statusLabel = (status: NDAStatus): string => {
  if (status === 'in-scope') return 'In-scope for pilot';
  if (status === 'out-of-scope') return 'Out of scope';
  return 'Deferred';
};

const severityColor = (severity: RiskSeverity): string => {
  if (severity === 'critical') return 'text-red-700';
  if (severity === 'high') return 'text-red-600';
  if (severity === 'moderate') return 'text-amber-600';
  return 'text-emerald-600';
};

const likelihoodLabel = (likelihood: RiskLikelihood): string => {
  if (likelihood === 'likely') return 'Likely';
  if (likelihood === 'possible') return 'Possible';
  return 'Rare';
};

interface KpiCardProps {
  item?: KPIEntity | null;
}

function KpiCard(props: KpiCardProps = { item: null }) {
  const metric = props?.item;
  if (!metric) return null;
  const mainValue = formatMaybeConfirmedNumber(metric?.value, {
    unit: metric?.unit === '%' ? 'percent' : metric?.unit === 'hrs' ? 'hours' : 'count',
    includeTildeForEstimate: true,
  });
  const benchmark = metric?.benchmark
    ? formatMaybeConfirmedNumber(metric?.benchmark, {
        unit: metric?.unit === '%' ? 'percent' : metric?.unit === 'hrs' ? 'hours' : 'count',
      })
    : null;
  const tooltipContent = `${metric?.definition ?? ''} • ${statusLabel(metric?.status)} • ${confidenceLabel(
    metric?.confidence,
  )}`;
  return (
    <TooltipWrap content={tooltipContent ?? ''}>
      <div className="group rounded-[14px] border border-[#D6E0F0] bg-white/80 px-4 py-4 transition-colors hover:border-[#1E3A8A]">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#4B5563]">{metric?.label ?? ''}</p>
            <p className="mt-0.5 text-[11px] text-[#6B7280]">{metric?.kind ?? ''}</p>
          </div>
          <StatusDot status={metric?.status ?? 'in-scope'} />
        </div>
        <div className="mb-3 flex items-baseline gap-2">
          <span className={`text-xl text-[#0B1B3A] ${valueFont}`}>{mainValue ?? '-'}</span>
          <span className="rounded-full bg-[#EFF4FF] px-2 py-0.5 text-[11px] text-[#4B5563]">
            {confidenceLabel(metric?.confidence ?? 'medium')}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
          <span>{benchmark ? `Benchmark ${benchmark}` : 'No benchmark'}</span>
          <span className="capitalize">{metric?.trend ?? 'flat'} trend</span>
        </div>
      </div>
    </TooltipWrap>
  );
}

interface KriCardProps {
  item?: KRIEntity | null;
}

function KriCard(props: KriCardProps = { item: null }) {
  const risk = props?.item;
  if (!risk) return null;
  const indicator = formatMaybeConfirmedNumber(risk?.indicatorValue, {
    unit: risk?.kind === 'data-leakage' ? 'count' : 'percent',
    includeTildeForEstimate: true,
  });
  const threshold = risk?.threshold
    ? formatMaybeConfirmedNumber(risk?.threshold, {
        unit: risk?.kind === 'data-leakage' ? 'count' : 'percent',
      })
    : null;
  const tooltipContent = `${risk?.definition ?? ''} • Severity ${risk?.severity ?? ''} • ${likelihoodLabel(
    risk?.likelihood ?? 'possible',
  )}`;
  return (
    <TooltipWrap content={tooltipContent ?? ''}>
      <div className="group rounded-[14px] border border-[#D6E0F0] bg-white/80 px-4 py-4 transition-colors hover:border-[#1E3A8A]">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#4B5563]">{risk?.label ?? ''}</p>
            <p className={`mt-0.5 text-[11px] ${severityColor(risk?.severity ?? 'low')}`}>
              {risk?.severity ?? ''} • {likelihoodLabel(risk?.likelihood ?? 'possible')}
            </p>
          </div>
          <StatusDot status={risk?.status ?? 'in-scope'} />
        </div>
        <div className="mb-3 flex items-baseline gap-2">
          <span className={`text-xl text-[#0B1B3A] ${valueFont}`}>{indicator ?? '-'}</span>
          <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] text-[#92400E]">
            {threshold ? `Threshold ${threshold}` : 'No threshold set'}
          </span>
        </div>
        <div className="text-[11px] text-[#6B7280]">
          <p className="line-clamp-2">{risk?.mitigationNote ?? 'Mitigation approach under refinement.'}</p>
        </div>
      </div>
    </TooltipWrap>
  );
}

export interface KpiGridSectionProps extends BasePanelProps {}

export function KpiGridSection(props: KpiGridSectionProps = { title: 'Pilot KPIs', helper: '' }) {
  const title = props?.title ?? 'Pilot KPIs';
  const helper =
    props?.helper ??
    'Operational indicators for NDA throughput and AI-enabled efficiency during the pilot window (illustrative).';
  return (
    <motion.section
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="rounded-[18px] border border-[#D6E0F0] bg-[#F9FBFF] px-6 py-6"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="font-['Lora'] text-lg font-semibold text-[#0B1B3A]">{title}</h2>
          <p className="mt-1 text-xs text-[#4B5563]">{helper}</p>
        </div>
        <p className="text-[11px] text-[#6B7280]">All metrics are illustrative, not audited.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {(kpis ?? []).slice(0, 3).map((item) => (
          <KpiCard key={item?.id ?? ''} item={item} />
        ))}
      </div>
    </motion.section>
  );
}

export interface KriGridSectionProps extends BasePanelProps {}

export function KriGridSection(props: KriGridSectionProps = { title: 'Pilot KRIs', helper: '' }) {
  const title = props?.title ?? 'Pilot KRIs';
  const helper =
    props?.helper ??
    'Key risk indicators focused on clause exposure, approval hygiene, and AI-related leakage (illustrative).';
  return (
    <motion.section
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.25, ease: 'easeOut', delay: 0.05 }}
      className="rounded-[18px] border border-[#D6E0F0] bg-[#F9FBFF] px-6 py-6"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="font-['Lora'] text-lg font-semibold text-[#0B1B3A]">{title}</h2>
          <p className="mt-1 text-xs text-[#4B5563]">{helper}</p>
        </div>
        <p className="text-[11px] text-[#6B7280]">Risk thresholds are indicative only.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {(kris ?? []).slice(0, 3).map((item) => (
          <KriCard key={item?.id ?? ''} item={item} />
        ))}
      </div>
    </motion.section>
  );
}

export default KpiGridSection;