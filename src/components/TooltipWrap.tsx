import React from 'react';
import * as React from 'react';
// [auto-quarantined uninstalled package "@radix-ui/react-tooltip"] import * as Tooltip from '@radix-ui/react-tooltip';
const Tooltip: any = typeof Proxy !== 'undefined' ? new Proxy((() => null) as any, { get: () => Tooltip, apply: () => null }) : (() => null);
import { cn } from '@/lib/utils';

export interface TooltipWrapProps {
  label?: string;
  description?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  delayDuration?: number;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
  children?: React.ReactNode;
}

export function TooltipWrap(props: TooltipWrapProps = {}) {
  const {
    label = '',
    description = '',
    side = 'top',
    align = 'center',
    delayDuration = 180,
    disabled = false,
    className = '',
    contentClassName = '',
    children = null,
  } = props;

  const hasContent = (label ?? '').trim().length > 0 || (description ?? '').trim().length > 0;

  if (!hasContent || disabled) {
    return (
      <span className={cn('inline-flex items-center', className)}>
        {children}
      </span>
    );
  }

  return (
    <Tooltip.Provider delayDuration={delayDuration}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            type="button"
            className={cn(
              'inline-flex items-center focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7FAFF]',
              'disabled:cursor-default disabled:opacity-60',
              className
            )}
          >
            {children}
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side={side}
            align={align}
            sideOffset={8}
            className={cn(
              'z-50 max-w-xs rounded-[14px] border border-[#D6E0F0] bg-white px-3 py-2',
              'shadow-sm text-sm leading-snug text-[#0B1B3A]',
              'data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0',
              'data-[state=delayed-open]:slide-in-from-bottom-1',
              contentClassName
            )}
          >
            {label ? (
              <p className="font-medium text-[13px] leading-snug text-[#0B1B3A]">
                {label}
              </p>
            ) : null}
            {description ? (
              <p className="mt-0.5 text-[12px] leading-snug text-[#4B5563]">
                {description}
              </p>
            ) : null}
            <Tooltip.Arrow className="fill-white" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export default TooltipWrap;