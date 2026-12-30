import { formatNumber } from '@/lib/format';

interface Props {
  value: number | null;
  suffix?: string;
  /** Show without thousands separators (e.g. a year). */
  plain?: boolean;
  /** Text to show instead of a number, e.g. "Thousands". */
  text?: string;
  label: string;
}

export function StatCounter({ value, suffix = '', plain, text, label }: Props) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-latin text-4xl font-bold text-gold-light md:text-5xl" dir="ltr">
        {value === null ? (
          <span className="font-sans text-3xl md:text-4xl">{text}</span>
        ) : (
          <span className="tabular-nums">{formatNumber(value, !plain)}{suffix}</span>
        )}
      </p>
      <p className="mt-2 max-w-[12rem] text-sm text-cream/85 md:text-base">{label}</p>
    </div>
  );
}
