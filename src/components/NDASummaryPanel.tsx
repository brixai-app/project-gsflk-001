import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Info } from 'lucide-react';
import type { NDAReviewSummary, MaybeConfirmedNumber } from '@/types';
import { formatMaybeConfirmedNumber, getConfirmationLabel } from '@/lib/format';
import { summary as defaultSummary } from '@/data/mockData';
import StatusDot from './StatusDot';
import TooltipWrap from './TooltipWrap';
import { cn } from '@/lib/utils';

export interface NDASummaryPanelProps {
  data?: NDAReviewSummary | null;
}

function valueText(
  input: MaybeConfirmedNumber | null | undefined,
  unit?: 'count' | 'percent'
): string {
  if (!input) return 'Not confirmed';
  const unitKey = unit === 'percent' ? 'percent' : 'count';
  return formatMaybeConfirmedNumber(input, {
    unit: unitKey,
    notConfirmedLabel: 'Not confirmed',
    includeTildeForEstimate: true,
  });
}

function ConfirmationBadge({ value }: { value?: MaybeConfirmedNumber | null }) {
  const label = getConfirmationLabel(value, 'Not confirmed');
  const isConfirmed = value?.confirmed ?? false;
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1',
        'border-[#D6E0F0] bg-[#F7FAFF]'
      )}
    >
      <StatusDot
        status={isConfirmed ? 'in-scope' : 'deferred'}
        size="sm"
      />
      <span className="text-xs font-medium text-[#0B1B3A]">{label}</span>
    </div>
  );
}

function MetricBlock({
  label,
  value,
  helper,
  unit,
  accent,
}: {
  label: string;
  value?: MaybeConfirmedNumber | null;
  helper?: string;
  unit?: 'count' | 'percent';
  accent?: 'primary' | 'muted';
}) {
  const display = valueText(value, unit);
  const isConfirmed = value?.confirmed ?? false;
  const accentClass =
    accent === 'primary'
      ? 'text-[#1E3A8A]'
      : 'text-[#0B1B3A]';

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-[#4B5563]">
          {label}
        </p>
        {helper ? (
          <TooltipWrap content={helper}>
            <button
              type="button"
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#D6E0F0] bg-white"
            >
              <Info className="h-3 w-3 text-[#4B5563]" />
            </button>
          </TooltipWrap>
        ) : null}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span
            className={cn(
              'font-mono text-2xl font-semibold leading-none',
              accentClass
            )}
          >
            {display}
          </span>
          {!isConfirmed ? (
            <TooltipWrap content={getConfirmationLabel(value, 'Not confirmed')}>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-900">
                <AlertCircle className="h-3 w-3" />
                Est.
              </span>
            </TooltipWrap>
          ) : null}
        </div>
        <ConfirmationBadge value={value} />
      </div>
    </div>
  );
}

export function NDASummaryPanel(props: NDASummaryPanelProps = { data: defaultSummary }) {
  const data = props?.data ?? defaultSummary;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="rounded-[14px] border border-[#D6E0F0] bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3 border-b border-[#D6E0F0]/60 pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                NDA Pilot Review
              </p>
              <h1 className="font-[Lora] text-2xl font-semibold text-[#0B1B3A]">
                {data?.reportTitle ?? 'NDA Pilot Review Dashboard'}
              </h1>
              <p className="text-xs text-[#4B5563]">
                {data?.periodLabel ?? 'Reporting period not confirmed'}
              </p>
            </div>
            <TooltipWrap content="Illustrative executive-level snapshot of the NDA AI pilot. All values are mocked for preview only.">
              <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#D6E0F0] bg-[#F7FAFF] px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#1E3A8A]" />
                <span className="text-xs font-medium text-[#0B1B3A]">
                  Preview – Illustrative Data Only
                </span>
              </div>
            </TooltipWrap>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-[#4B5563]">
            {data?.executiveSummary ??
              'Executive summary not confirmed. This panel will surface the NDA pilot’s observed impact and residual legal questions.'}
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[2fr,1.4fr]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricBlock
                label="Total NDAs Reviewed"
                value={data?.totalNDAs}
                unit="count"
                helper="Total NDAs touched during the pilot period, irrespective of channel or outcome."
                accent="primary"
              />
              <MetricBlock
                label="In-Scope NDAs"
                value={data?.inScopeNDAs}
                unit="count"
                helper="NDAs that met the agreed pilot in-scope definition."
              />
              <MetricBlock
                label="Out-of-Scope / Deferred"
                value={data?.outOfScopeNDAs}
                unit="count"
                helper="NDAs that were routed outside the pilot scope or deferred."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-[2fr,1.2fr]">
              <MetricBlock
                label="Automated Share"
                value={data?.automatedShare}
                unit="percent"
                helper="Share of in-scope NDAs materially processed by the AI workflow."
                accent="primary"
              />
              <div className="rounded-[12px] border border-[#D6E0F0]/80 bg-[#F7FAFF] p-3">
                <p className="mb-1 text-xs font-medium text-[#4B5563]">
                  Projection marker
                </p>
                <p className="text-xs text-[#4B5563]">
                  Where values are estimated, they reflect Legal&apos;s conservative
                  projection for a scaled version of the pilot. All numbers remain
                  non-binding and illustrative.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[12px] border border-[#D6E0F0]/80 bg-[#F7FAFF] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-wide text-[#4B5563]">
                Evidence strip
              </p>
              <span className="text-[11px] text-[#4B5563]">
                Manual vs AI handling, escalation and variance signals
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {data?.evidenceStrip?.map((metric, idx) => (
                <div
                  key={metric?.label ?? `metric-${idx}`}
                  className="flex items-baseline justify-between gap-3 rounded-[10px] bg-white/70 px-3 py-2 transition hover:bg-white"
                >
                  <div className="flex items-center gap-2">
                    <StatusDot status="in-scope" size="xs" />
                    <p className="text-xs font-medium text-[#0B1B3A]">
                      {metric?.label ?? 'Not confirmed'}
                    </p>
                    {metric?.helper ? (
                      <TooltipWrap content={metric.helper}>
                        <Info className="h-3 w-3 text-[#4B5563]" />
                      </TooltipWrap>
                    ) : null}
                  </div>
                  <p className="font-mono text-sm font-semibold text-[#1E3A8A]">
                    {metric?.value ?? 'Not confirmed'}
                  </p>
                </div>
              )) ?? (
                <p className="text-xs text-[#4B5563]">
                  Evidence metrics not confirmed for this preview.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default NDASummaryPanel;