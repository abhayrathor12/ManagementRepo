import { ReactNode } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

export default function ChartCard({ title, subtitle, children, action, className = '' }: ChartCardProps) {
  const { isDark } = useTheme();
  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';

  return (
    <div className={`rounded-xl border p-4 md:p-5 ${card} ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>{title}</h3>
          {subtitle && <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  );
}
