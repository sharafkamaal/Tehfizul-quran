export function ProgressBar({ value, label }: { value: number; label: string }) {
  const progress = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      aria-label={label}
      className="h-2.5 w-full overflow-hidden rounded-full bg-gold/20"
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-primary-700 to-primary rtl:bg-gradient-to-l"
        style={{ width: `${Math.max(progress, 2)}%` }}
      />
    </div>
  );
}
