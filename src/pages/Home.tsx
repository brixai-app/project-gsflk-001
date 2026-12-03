import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import HeaderReport from '@/components/HeaderReport';
import NDASummaryPanel from '@/components/NDASummaryPanel';
import TimeComparisonChartPanel from '@/components/TimeComparisonChartPanel';
import { KpiGridSection, KriGridSection } from '@/components/KpiKriPanels';
import FindingsRisksPanel from '@/components/FindingsRisksPanel';
import mockData, { summary, timeComparison, kpis, kris, findingsAndRisks } from '@/data/mockData';

export function Home(): JSX.Element {
  useEffect(() => {
    toast.info('Preview mode: data is illustrative and app is not published.', {
      duration: 6000,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F7FAFF] text-[#0B1B3A] font-[Inter]">
      <Toaster richColors position="top-center" />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm"
        >
          <HeaderReport summary={summary ?? mockData?.summary} className="rounded-[14px]" />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-6"
        >
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm">
            <NDASummaryPanel data={summary ?? mockData?.summary} />
          </div>
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm p-5 flex flex-col gap-4">
            <TimeComparisonChartPanel
              data={timeComparison ?? mockData?.timeComparison}
              title="Manual vs AI review time"
              helper="Illustrative hours per NDA across baseline, pilot AI, and target steady state."
            />
            <div className="rounded-[12px] border border-dashed border-[#D6E0F0] bg-[#F7FAFF] p-3">
              <p className="text-xs text-[#4B5563] leading-snug">
                Chart is illustrative only. Underlying metrics remain client-side; no data is transmitted or persisted.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm">
            <KpiGridSection
              title="Pilot KPIs"
              helper="Cycle time, automation share, and escalation behaviour observed during the NDA pilot."
              data={kpis ?? mockData?.kpis}
            />
          </div>
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm">
            <KriGridSection
              title="Pilot KRIs"
              helper="Early risk indicators for clause deviations, approval breaches, and data handling."
              data={kris ?? mockData?.kris}
            />
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 items-start"
        >
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm">
            <FindingsRisksPanel data={findingsAndRisks ?? mockData?.findingsAndRisks} />
          </div>
          <div className="bg-white rounded-[14px] border border-[#D6E0F0] shadow-sm overflow-hidden">
            <div className="border-b border-[#D6E0F0] px-5 py-3 flex items-center justify-between">
              <div>
                <h2 className="font-[Lora] text-base font-semibold text-[#0B1B3A]">
                  Pilot dataset snapshot
                </h2>
                <p className="text-xs text-[#4B5563]">
                  Static NDA corpus view for illustration only. Not connected to production systems.
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-[#D6E0F0] px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#4B5563] bg-[#F7FAFF]">
                Read-only
              </span>
            </div>
            <div className="relative">
              <img
                src="https://brixai-assets-1.s3.ap-south-1.amazonaws.com/users/gSflKACebAcpnBNqv5PcxLNdAmD3/projects/001/assets/a13cfcb3-322f-496f-b8f9-586489074eeb.png"
                alt="Screenshot Dataset_NDA_Pilot.png"
                crossOrigin="anonymous"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm border border-[#D6E0F0] rounded-full px-3 py-1">
                <p className="text-[10px] text-[#4B5563]">
                  Screenshot: non-production NDA pilot workspace (illustrative).
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.footer
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.2 }}
          className="border-t border-dashed border-[#D6E0F0] pt-6 mt-4"
        >
          <div className="bg-[#EFF3FB] border border-[#D6E0F0] rounded-[14px] px-4 py-4">
            <p className="text-[11px] leading-relaxed text-[#4B5563]">
              This dashboard is a preview environment. All figures and screenshots are illustrative and
              may not reflect live contracting behaviour. No NDA content is stored or transmitted
              beyond the client session. For formal decision-making, rely on validated reports
              issued by Legal and Data teams.
            </p>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}

export default Home;