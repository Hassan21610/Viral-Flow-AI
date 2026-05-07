export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-950/80">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
