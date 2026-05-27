interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
  height?: string;
  animated?: boolean;
}

export default function ProgressBar({ value, max = 100, color = 'bg-blue-500', showLabel = true, height = 'h-2', animated = true }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 bg-gray-700/30 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} rounded-full ${color} ${animated ? 'transition-all duration-700 ease-out' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && <span className="text-xs font-medium w-10 text-right opacity-70">{Math.round(pct)}%</span>}
    </div>
  );
}
