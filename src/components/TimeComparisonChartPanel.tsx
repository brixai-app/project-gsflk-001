import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { timeComparison } from '@/data/mockData';
import type { TimeComparisonPoint, MaybeConfirmedNumber } from '@/types';
import { deriveBarWidths } from '@/lib/format';
import TooltipWrap from './TooltipWrap';
import { cn } from '@/lib/utils';

export interface TimeComparisonChartPanelProps {
  data?: TimeComparisonPoint[] | null;
  title?: string;
  helper?: string;
}

type BarMeta = {
  label: string;
  color: string;
  kind: 'baseline' | 'pilot' | 'target';
};

const BAR_META: Record<string, BarMeta> = {
  'baseline-manual': {
    label: 'Baseline manual',
    color: '#1E3A8A',
    kind: 'baseline',
  },
  'pilot-ai': {
    label: 'Pilot (AI-assisted)',
    color: '#0EA5E9',
    kind: 'pilot',
  },
  'target-steady-state': {
    label: 'Target steady state',
    color: '#64748B',
    kind: 'target',
  },
};

function getValue(input: MaybeConfirmedNumber | null | undefined): number | null {
  if (!input) return null;
  if (typeof input?.value !== 'number') return null;
  if (Number.isNaN(input?.value)) return null;
  return input?.value ?? null;
}

export function TimeComparisonChartPanel(
  props: TimeComparisonChartPanelProps = {
    data: timeComparison,
    title: 'Hours per NDA across pilot phases',
    helper: '',
  },
) {
  const { data = timeComparison, title = 'Hours per NDA across pilot phases', helper = '' } = props;
  const safeData = (data ?? timeComparison) ?? [];
  const values = safeData?.map((d) => getValue(d?.hoursPerNDA) ?? 0) ?? [];
  const widths = deriveBarWidths(values);
  const hasAnyConfirmed = safeData?.some((d) => d?.hoursPerNDA?.confirmed ?? false) ?? false;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="rounded-[14px] border border-[#D6E0F0] bg-white px-6 py-6 shadow-sm"
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#0B1B3A]">
            {title ?? 'Hours per NDA across pilot phases'}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[#4B5563]">
            {helper ??
              'Illustrative comparison of average review effort per NDA. Estimated values are shown with dashed bars.'}
          </p>
        </div>
        <TooltipWrap
          content="All values are illustrative and shown in hours per NDA. Estimated points are highlighted and may change after full pilot."
        >
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D6E0F0] bg-[#F7FAFF] text-[#4B5563] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
          >
            <Info className="h-4 w-4" />
          </button>
        </TooltipWrap>
      </header>

      <div className="mt-2 space-y-4">
        {safeData?.map((point, index) => {
          const meta = BAR_META[point?.bucket] ?? BAR_META['baseline-manual'];
          const rawVal = getValue(point?.hoursPerNDA);
          const isConfirmed = point?.hoursPerNDA?.confirmed ?? false;
          const widthPct = widths?.[index] ?? 0;
          const barLabel =
            rawVal !== null ? `${rawVal.toFixed(1)} hrs / NDA` : 'Not available';
          const tooltipLabel = isConfirmed
            ? 'Confirmed measurement'
            : point?.hoursPerNDA?.note ?? 'Estimated based on limited pilot sample';
          const dashed = !isConfirmed;

          return (
            <TooltipWrap
              key={point?.bucket ?? index}
              content={`${meta?.label ?? ''}: ${barLabel}. ${tooltipLabel}`}
            >
              <div className="group flex flex-col gap-1 rounded-[10px] bg-[#F7FAFF] px-3 py-2 transition-colors hover:bg-[#EDF3FF]">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: meta?.color ?? '#1E3A8A' }}
                    />
                    <span className="font-medium text-[#0B1B3A]">
                      {meta?.label ?? ''}
                    </span>
                    {!isConfirmed ? (
                      <span className="rounded-full border border-dashed border-[#9CA3AF] px-2 py-0.5 text-[11px] text-[#4B5563]">
                        Estimate
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-[11px] text-[#4B5563]">
                    {barLabel}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="relative h-7 flex-1 rounded-full bg-white">
                    <div
                      className={cn(
                        'absolute inset-y-1 left-1 flex items-center rounded-full border transition-all duration-200',
                        'group-hover:shadow-sm',
                        dashed
                          ? 'border-dashed border-[#9CA3AF]/80 bg-[#E5E7EB]'
                          : 'border-transparent',
                      )}
                      style={{
                        width: `${widthPct ?? 0}%`,
                        backgroundColor: dashed ? '#E5E7EB' : meta?.color ?? '#1E3A8A',
                        opacity: rawVal === null ? 0.2 : 1,
                      }}
                    >
                      <div className="h-full w-full rounded-full bg-white/10" />
                    </div>
                  </div>
                  <span className="w-20 text-right text-[11px] text-[#6B7280]">
                    {point?.description ?? ''}
                  </span>
                </div>
              </div>
            </TooltipWrap>
          );
        })}
      </div>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#D6E0F0] pt-3">
        <div className="flex items-center gap-3 text-[11px] text-[#6B7280]">
          <div className="flex items-center gap-1">
            <span className="h-2 w-4 rounded-full bg-[#1E3A8A]" />
            <span>Observed hours</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-4 rounded-full bg-[#0EA5E9]" />
            <span>Pilot (AI-assisted)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-4 rounded-full bg-[#64748B]" />
            <span>Target steady state</span>
          </div>
        </div>
        <div className="text-[11px] text-[#6B7280]">
          {hasAnyConfirmed
            ? 'Mix of confirmed and estimated values. Review legend for confidence.'
            : 'All values shown are estimates for illustration only.'}
        </div>
      </footer>
    </motion.section>
  );
}

export default TimeComparisonChartPanel;