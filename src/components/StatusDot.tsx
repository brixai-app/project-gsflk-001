import * as React from 'react';
// [auto-quarantined uninstalled package "@radix-ui/react-tooltip"] import * as Tooltip from '@radix-ui/react-tooltip';
const Tooltip: any = typeof Proxy !== 'undefined' ? new Proxy((() => null) as any, { get: () => Tooltip, apply: () => null }) : (() => null);
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StatusTone = 'success' | 'warning' | 'error' | 'neutral';

export interface StatusDotProps {
  tone?: StatusTone;
  label?: string;
  description?: string;
  thresholdLabel?: string;
  className?: string;
  showIcon?: boolean;
}

function getColors(tone: StatusTone) {
  switch (tone) {
    case 'success':
      return {
        dot: 'bg-emerald-500 border-emerald-600',
        text: 'text-emerald-700',
      };
    case 'warning':
      return {
        dot: 'bg-amber-400 border-amber-500',
        text: 'text-amber-700',
      };
    case 'error':
      return {
        dot: 'bg-red-500 border-red-600',
        text: 'text-red-700',
      };
    default:
      return {
        dot: 'bg-slate-300 border-slate-400',
        text: 'text-slate-600',
      };
  }
}

export function StatusDot(props: StatusDotProps = {}) {
  const {
    tone = 'neutral',
    label = 'Status',
    description = '',
    thresholdLabel = '',
    className = '',
    showIcon = true,
  } = props;

  const colors = getColors(tone);
  const hasTooltip = Boolean(description || thresholdLabel);

  const content = (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-[#D6E0F0] bg-white/80 px-2.5 py-1',
        'text-xs font-medium text-[#4B5563]',
        className
      )}
      aria-label={label}
    >
      <span
        className={cn(
          'h-2.5 w-2.5 rounded-full border',
          'shadow-[0_0_0_1px_rgba(15,23,42,0.04)]',
          colors.dot
        )}
      />
      <span className={cn('truncate', colors.text)}>{label}</span>
      {hasTooltip && showIcon ? (
        <Info className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
      ) : null}
    </div>
  );

  if (!hasTooltip) {
    return content;
  }

  return (
    <Tooltip.Provider delayDuration={80}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{content}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="top"
            align="center"
            sideOffset={6}
            className={cn(
              'max-w-xs rounded-[10px] border border-[#D6E0F0] bg-white px-3 py-2',
              'shadow-sm text-xs leading-relaxed text-[#0B1B3A] z-50'
            )}
          >
            {thresholdLabel ? (
              <p className="mb-1.5 font-semibold">{thresholdLabel}</p>
            ) : null}
            {description ? (
              <p className="text-[11px] text-[#4B5563]">{description}</p>
            ) : null}
            <Tooltip.Arrow className="fill-white" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export default StatusDot;