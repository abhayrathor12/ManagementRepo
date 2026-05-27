import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon: ReactNode;
  iconBg: string;
  subtitle?: string;
  highlight?: boolean;
}

export default function KPICard({ title, value, unit, trend, icon, iconBg, subtitle, highlight }: KPICardProps) {
  const { isDark } = useTheme();

  const card = isDark
    ? `bg-gray-900 border-gray-800 ${highlight ? 'ring-1 ring-blue-500/40' : ''}`
    : `bg-white border-gray-200 ${highlight ? 'ring-1 ring-blue-500/30' : ''}`;

  const trendColor = trend === undefined ? '' : trend > 0 ? 'text-green-400' : trend < 0 ? 'text-red-400' : 'text-gray-400';
  const TrendIcon = trend === undefined ? null : trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;

  return (
    <div className={`rounded-xl border p-4 flex flex-col gap-3 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${card}`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{title}</span>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div>
        <div className="flex items-end gap-1">
          <span className="text-2xl font-bold leading-none">{value}</span>
          {unit && <span className={`text-sm mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{unit}</span>}
        </div>
        {(trend !== undefined || subtitle) && (
          <div className={`flex items-center gap-1.5 mt-1.5 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {TrendIcon && trend !== undefined && (
              <span className={`flex items-center gap-0.5 ${trendColor}`}>
                <TrendIcon size={12} />
                {Math.abs(trend)}%
              </span>
            )}
            <span>{subtitle || 'vs last month'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
