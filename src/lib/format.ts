export type NumberLike = number | null | undefined;

export function minutesToHours(minutes: NumberLike): number | null {
  if (minutes == null || Number.isNaN(minutes)) {
    return null;
  }
  return (minutes as number) / 60;
}

export function hoursToMinutes(hours: NumberLike): number | null {
  if (hours == null || Number.isNaN(hours)) {
    return null;
  }
  return (hours as number) * 60;
}

export function roundTo(value: NumberLike, decimals: number = 1): number | null {
  if (value == null || Number.isNaN(value)) {
    return null;
  }
  const factor = 10 ** (decimals ?? 0);
  return Math.round((value as number) * factor) / factor;
}

export function formatPercentage(value: NumberLike, decimals: number = 0): string {
  const rounded = roundTo(value, decimals);
  if (rounded == null) {
    return '–';
  }
  return `${rounded.toFixed(decimals)}%`;
}

export function formatHours(value: NumberLike, decimals: number = 1): string {
  const rounded = roundTo(value, decimals);
  if (rounded == null) {
    return '–';
  }
  return `${rounded.toFixed(decimals)}h`;
}

export function formatMinutes(value: NumberLike, decimals: number = 0): string {
  const rounded = roundTo(value, decimals);
  if (rounded == null) {
    return '–';
  }
  return `${rounded.toFixed(decimals)} min`;
}

export function formatCount(value: NumberLike): string {
  if (value == null || Number.isNaN(value)) {
    return '–';
  }
  const num = Math.round(value as number);
  return num.toLocaleString();
}

export function formatMaybeConfirmedNumber(
  input: import('@/types').MaybeConfirmedNumber | null | undefined,
  opts?: {
    unit?: 'hours' | 'minutes' | 'percent' | 'count';
    decimals?: number;
    notConfirmedLabel?: string;
    includeTildeForEstimate?: boolean;
  }
): string {
  if (!input) {
    return 'Not available';
  }

  const unit = opts?.unit ?? 'count';
  const decimals = opts?.decimals ?? (unit === 'percent' ? 0 : 1);
  const notConfirmedLabel = opts?.notConfirmedLabel ?? 'Not confirmed';
  const includeTilde = opts?.includeTildeForEstimate ?? true;

  let numeric: number | null = input?.value ?? null;

  if (numeric == null || Number.isNaN(numeric)) {
    return notConfirmedLabel;
  }

  let formatted: string;

  if (unit === 'hours') {
    formatted = formatHours(numeric, decimals);
  } else if (unit === 'minutes') {
    formatted = formatMinutes(numeric, decimals);
  } else if (unit === 'percent') {
    formatted = formatPercentage(numeric, decimals);
  } else {
    formatted = formatCount(numeric);
  }

  if (!input.confirmed && includeTilde) {
    return `~${formatted}`;
  }

  return formatted;
}

export function isConfirmed(
  input: import('@/types').MaybeConfirmedNumber | null | undefined
): boolean {
  return Boolean(input?.confirmed);
}

export function getConfirmationLabel(
  input: import('@/types').MaybeConfirmedNumber | null | undefined,
  fallback: string = 'Not confirmed'
): string {
  if (!input) {
    return fallback;
  }
  if (input.confirmed) {
    return 'Confirmed';
  }
  if (input.note && input.note.trim().length > 0) {
    return input.note;
  }
  return fallback;
}

export function deriveBarWidths(values: NumberLike[]): number[] {
  if (!values || values.length === 0) {
    return [40, 60, 80];
  }

  const sanitized = values.map((v) => (v == null || Number.isNaN(v) ? 0 : (v as number)));
  const max = Math.max(...sanitized, 0);

  if (max <= 0) {
    return sanitized.map(() => 50);
  }

  return sanitized.map((v) => {
    const ratio = v / max;
    const clamped = Number.isFinite(ratio) ? Math.max(0.1, Math.min(ratio, 1)) : 0.1;
    return 30 + clamped * 60;
  });
}

export function derivePlaceholderBarWidths(count: number = 3): number[] {
  const safeCount = Math.max(1, count ?? 3);
  const basePattern = [35, 55, 75, 65, 45];
  const result: number[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    result.push(basePattern[i % basePattern.length]);
  }

  return result;
}

const format = {
  minutesToHours,
  hoursToMinutes,
  roundTo,
  formatPercentage,
  formatHours,
  formatMinutes,
  formatCount,
  formatMaybeConfirmedNumber,
  isConfirmed,
  getConfirmationLabel,
  deriveBarWidths,
  derivePlaceholderBarWidths,
};

export default format;