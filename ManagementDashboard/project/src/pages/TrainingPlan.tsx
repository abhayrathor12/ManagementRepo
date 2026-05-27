import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GraduationCap, CheckCircle2, Clock, XCircle } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { trainingAdherence, trainingRecords, months } from '../data/dummyData';

const monthlyAdherence = months.map((m) => ({
  month: m,
  planned: 10 + Math.floor(Math.random() * 3),
  completed: 6 + Math.floor(Math.random() * 4),
  adherence: +(65 + Math.random() * 25).toFixed(1),
}));

const trainingCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'topic', label: 'Topic', className: 'font-medium min-w-[120px]' },
  { key: 'department', label: 'Department' },
  { key: 'trainer', label: 'Trainer' },
  { key: 'planned', label: 'Planned' },
  { key: 'actual', label: 'Actual' },
  { key: 'participants', label: 'Participants' },
  { key: 'score', label: 'Score', render: (r: typeof trainingRecords[0]) => (
    r.score === '-' ? <span className="opacity-40">—</span> :
    <span className={`font-medium ${parseInt(r.score) >= 80 ? 'text-green-400' : parseInt(r.score) >= 70 ? 'text-orange-400' : 'text-red-400'}`}>{r.score}</span>
  )},
  { key: 'status', label: 'Status', render: (r: typeof trainingRecords[0]) => <StatusBadge status={r.status} /> },
];

export default function TrainingPlan() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const totalPlanned = trainingRecords.length;
  const completed = trainingRecords.filter(t => t.status === 'Completed').length;
  const pending = trainingRecords.filter(t => t.status === 'Pending').length;
  const cancelled = trainingRecords.filter(t => t.status === 'Cancelled').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Planned" value={totalPlanned} icon={<GraduationCap size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Completed" value={completed} icon={<CheckCircle2 size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={8.5} />
        <KPICard title="Pending" value={pending} icon={<Clock size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
        <KPICard title="Cancelled" value={cancelled} icon={<XCircle size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Monthly Training Adherence" subtitle="Planned vs Completed sessions">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyAdherence}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="planned" fill={isDark ? '#334155' : '#e2e8f0'} name="Planned" radius={[3, 3, 0, 0]} />
              <Bar dataKey="completed" fill="#3b82f6" name="Completed" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Adherence Rate Trend" subtitle="Monthly training completion %">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyAdherence}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="adherence" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} name="Adherence %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Department-wise Training Adherence" subtitle="Planned vs completed by department">
        <div className="space-y-3">
          {trainingAdherence.map(d => (
            <div key={d.department} className="flex items-center gap-4">
              <span className={`text-sm w-24 shrink-0 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{d.department}</span>
              <ProgressBar
                value={d.completed}
                max={d.planned}
                color={d.completed / d.planned >= 0.8 ? 'bg-green-500' : d.completed / d.planned >= 0.6 ? 'bg-orange-500' : 'bg-red-500'}
                height="h-3"
              />
              <span className="text-xs text-right w-16 shrink-0 opacity-70">{d.completed}/{d.planned}</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <ChartCard title="Training Register" subtitle="All training sessions with status and scores">
        <DataTable
          columns={trainingCols as never}
          data={trainingRecords as never}
          pageSize={8}
          searchPlaceholder="Search trainings..."
          filterOptions={[
            { label: 'All Departments', key: 'department', value: '' },
            { label: 'All Status', key: 'status', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
