import React from 'react';
import { ArrowRight, Info, Clock, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { summary as defaultSummary } from '@/data/mockData';
import type { NDAReviewSummary } from '@/types';
import { cn } from '@/lib/utils';
import TooltipWrap from './TooltipWrap';

export interface HeaderReportProps {
  summary?: NDAReviewSummary | null;
  className?: string;
}

export function HeaderReport(props: HeaderReportProps = { summary: defaultSummary, className: '' }) {
  const { summary } = props ?? {};
  const data = summary ?? defaultSummary;

  return (
    <header
      className={cn(
        'w-full border-b border-[#D6E0F0] bg-[#F7FAFF]',
        'px-4 sm:px-6 lg:px-8 pt-10 pb-8',
        'font-[Inter]',
        props?.className ?? ''
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)] items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D6E0F0] bg-white/80 px-3 py-1 text-xs text-[#4B5563]">
                <span className="h-2 w-2 rounded-full bg-[#1E3A8A]" />
                <span className="uppercase tracking-wide font-medium">
                  NDA Pilot Review – Executive Draft
                </span>
              </div>
              <div className="space-y-3">
                <h1
                  className="font-[Lora] text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-[#0B1B3A]"
                >
                  AI-assisted NDA review reduces cycle-time without increasing escalation risk.
                </h1>
                <p className="max-w-xl text-sm sm:text-base text-[#4B5563]">
                  Based on illustrative pilot data for in-scope commercial NDAs, reviewed within the
                  current policy and playbook constraints.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#4B5563]">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 border border-[#D6E0F0]">
                  <Clock className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  <span className="font-medium text-[#0B1B3A]">
                    {data?.periodLabel ?? 'Pilot period'}
                  </span>
                </div>
                <TooltipWrap
                  label="Illustrative dataset"
                  description="All figures on this dashboard are illustrative and do not reflect live production data."
                  side="bottom"
                >
                  <div className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-[#E5EDFF] text-[11px] font-medium text-[#1E3A8A] cursor-help">
                    <Info className="h-3 w-3" />
                    <span>Preview-only dataset</span>
                  </div>
                </TooltipWrap>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, ease: 'easeOut', delay: 0.05 }}
              className="mt-6 rounded-2xl border border-[#D6E0F0] bg-white px-4 py-3 sm:px-5 sm:py-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#4B5563]">
                  <BarChart3 className="h-4 w-4 text-[#1E3A8A]" />
                  <span className="uppercase">Evidence strip – pilot signal</span>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-[11px] text-[#4B5563]">
                  <span>Manual baseline</span>
                  <ArrowRight className="h-3 w-3 text-[#9CA3AF]" />
                  <span>AI-assisted pilot</span>
                </div>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(data?.evidenceStrip ?? []).slice(0, 3).map((metric) => (
                  <TooltipWrap
                    key={metric?.label ?? ''}
                    label={metric?.label ?? ''}
                    description={metric?.helper ?? ''}
                    side="top"
                    disabled={!metric?.helper}
                  >
                    <div className="group flex flex-col gap-1 rounded-xl border border-transparent bg-[#F9FBFF] px-3 py-2 hover:border-[#1E3A8A]/40 transition-colors">
                      <div className="text-[11px] font-medium uppercase tracking-wide text-[#6B7280]">
                        {metric?.label ?? ''}
                      </div>
                      <div className="font-mono text-lg text-[#0B1B3A]">
                        {metric?.value ?? '—'}
                      </div>
                      {metric?.helper ? (
                        <div className="text-[11px] text-[#6B7280] line-clamp-2">
                          {metric?.helper ?? ''}
                        </div>
                      ) : (
                        <div className="text-[11px] text-[#9CA3AF]">
                          Illustrative estimate only
                        </div>
                      )}
                    </div>
                  </TooltipWrap>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }}
            className="relative"
          >
            <div className="h-full rounded-2xl border border-[#D6E0F0] bg-white/90 p-3 sm:p-4 flex flex-col">
              <div className="flex items-center justify-between pb-2 border-b border-[#E5EDFF]">
                <div className="text-xs font-semibold tracking-wide text-[#4B5563]">
                  WORKBENCH VIEW – NDA PILOT SAMPLE
                </div>
                <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] text-[#4B5563]">
                  Screenshot · Illustrative
                </span>
              </div>
              <div className="mt-3 relative overflow-hidden rounded-xl bg-[#F3F4F9] flex-1 border border-[#E5EDFF]">
                <img
                  src="https://brixai-assets-1.s3.ap-south-1.amazonaws.com/users/gSflKACebAcpnBNqv5PcxLNdAmD3/projects/001/assets/a13cfcb3-322f-496f-b8f9-586489074eeb.png"
                  alt="Screenshot Dataset_NDA_Pilot.png"
                  crossOrigin="anonymous"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-[#6B7280]">
                <span>Representative pilot workbench view</span>
                <span className="italic">For discussion only</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default HeaderReport;