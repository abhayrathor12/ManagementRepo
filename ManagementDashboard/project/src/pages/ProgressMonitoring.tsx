import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { progressMonitoring, months, departments } from '../data/dummyData';

const monthlyProgress = months.map((m, i) => ({
  month: m,
  completionRate: +(70 + Math.sin(i * 0.5) * 10 + Math.random() * 5).toFixed(1),
  target: 80,
  delayed: Math.floor(Math.random() * 4),
}));

const deptScore = departments.map((d) => ({
  department: d.slice(0, 4),
  score: +(75 + Math.random() * 20).toFixed(1),
  items: 10 + Math.floor(Math.random() * 8),
}));

const heatmapData: Array<Record<string, string | number>> = departments.map(dept => ({
  dept,
  ...months.reduce((acc, m) => ({
    ...acc,
    [m]: +(60 + Math.random() * 35).toFixed(0),
  }), {} as Record<string, number>),
}));

const progressCols = [
  { key: 'department', label: 'Department', className: 'font-medium' },
  { key: 'reviewer', label: 'Reviewer' },
  { key: 'totalItems', label: 'Total Items' },
  { key: 'completed', label: 'Completed', render: (r: typeof progressMonitoring[0]) => (
    <span className="text-green-400 font-medium">{r.completed}</span>
  )},
  { key: 'delayed', label: 'Delayed', render: (r: typeof progressMonitoring[0]) => (
    <span className={r.delayed > 0 ? 'text-red-400 font-medium' : 'text-green-400'}>{r.delayed}</span>
  )},
  { key: 'score', label: 'Score', render: (r: typeof progressMonitoring[0]) => (
    <span className={`font-bold ${r.score >= 90 ? 'text-green-400' : r.score >= 75 ? 'text-blue-400' : 'text-orange-400'}`}>{r.score}%</span>
  )},
  { key: 'trend', label: 'Trend MoM', render: (r: typeof progressMonitoring[0]) => (
    <span className={r.trend.startsWith('+') ? 'text-green-400 font-medium' : 'text-red-400 font-medium'}>{r.trend}%</span>
  )},
  { key: 'progress', label: 'Achievement', render: (r: typeof progressMonitoring[0]) => (
    <div className="min-w-[100px]">
      <ProgressBar value={r.completed} max={r.totalItems} color={r.completed / r.totalItems >= 0.85 ? 'bg-green-500' : r.completed / r.totalItems >= 0.7 ? 'bg-blue-500' : 'bg-orange-500'} />
    </div>
  )},
];

function getHeatColor(val: number, isDark: boolean) {
  if (val >= 90) return isDark ? 'bg-green-500/70 text-green-100' : 'bg-green-500 text-white';
  if (val >= 75) return isDark ? 'bg-blue-500/60 text-blue-100' : 'bg-blue-500 text-white';
  if (val >= 60) return isDark ? 'bg-orange-500/60 text-orange-100' : 'bg-orange-400 text-white';
  return isDark ? 'bg-red-500/60 text-red-100' : 'bg-red-500 text-white';
}

export default function ProgressMonitoring() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';

  const avgScore = (progressMonitoring.reduce((a, b) => a + b.score, 0) / progressMonitoring.length).toFixed(1);
  const totalDelayed = progressMonitoring.reduce((a, b) => a + b.delayed, 0);
  const totalCompleted = progressMonitoring.reduce((a, b) => a + b.completed, 0);
  const totalItems = progressMonitoring.reduce((a, b) => a + b.totalItems, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Overall Score" value={avgScore} unit="%" icon={<Activity size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" trend={2.3} />
        <KPICard title="Items Completed" value={totalCompleted} icon={<CheckCircle2 size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
        <KPICard title="Delayed Activities" value={totalDelayed} icon={<AlertCircle size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
        <KPICard title="Completion Rate" value={+(totalCompleted / totalItems * 100).toFixed(1)} unit="%" icon={<TrendingUp size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={1.8} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Monthly Review Completion Trend" subtitle="Overall completion % vs 80% target">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="completionRate" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} name="Completion %" />
              <Line type="monotone" dataKey="target" stroke="#22c55e" strokeDasharray="5 5" strokeWidth={1.5} dot={false} name="Target 80%" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Team Performance Score" subtitle="Department-wise review scores">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={deptScore}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`]} />
              <Bar dataKey="score" name="Score %" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Heatmap */}
      <div className={`rounded-xl border p-4 md:p-5 ${card}`}>
        <h3 className="text-sm font-semibold mb-1">Progress Heatmap</h3>
        <p className={`text-xs mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Monthly completion % by department</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className={`text-left py-1.5 pr-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Dept</th>
                {months.map(m => (
                  <th key={m} className={`text-center py-1.5 px-1 font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{m.slice(0, 3)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map(row => (
                <tr key={row.dept}>
                  <td className="py-1 pr-3 font-medium whitespace-nowrap">{row.dept}</td>
                  {months.map(m => (
                    <td key={m} className="py-1 px-1">
                      <div className={`rounded text-center py-1 px-0.5 font-semibold ${getHeatColor(Number(row[m]), isDark)}`}>
                        {row[m]}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center gap-4 mt-3">
          {[
            { label: '≥90% Excellent', color: 'bg-green-500' },
            { label: '75-89% Good', color: 'bg-blue-500' },
            { label: '60-74% Average', color: 'bg-orange-400' },
            { label: '<60% Poor', color: 'bg-red-500' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded ${l.color}`} />
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      <ChartCard title="Department Progress Summary" subtitle="Monthly review tracker with delayed activities">
        <DataTable
          columns={progressCols as never}
          data={progressMonitoring as never}
          pageSize={10}
          searchPlaceholder="Search departments..."
        />
      </ChartCard>
    </div>
  );
}
