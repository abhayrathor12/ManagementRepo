import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieLabelRenderProps } from 'recharts';
import { RefreshCw, AlertCircle, CheckCircle2, Calendar } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useTheme } from '../context/ThemeContext';
import { refresherData, departments } from '../data/dummyData';

const deptRefresherData = departments.map(d => ({
  department: d.slice(0, 4),
  scheduled: Math.floor(3 + Math.random() * 3),
  completed: Math.floor(2 + Math.random() * 3),
  overdue: Math.floor(Math.random() * 2),
}));

const statusPie = [
  { name: 'Completed', value: refresherData.filter(r => r.status === 'Completed').length, color: '#22c55e' },
  { name: 'Scheduled', value: refresherData.filter(r => r.status === 'Scheduled').length, color: '#3b82f6' },
  { name: 'Overdue', value: refresherData.filter(r => r.status === 'Overdue').length, color: '#ef4444' },
  { name: 'Cancelled', value: refresherData.filter(r => r.status === 'Cancelled').length, color: '#94a3b8' },
];

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
  if (!cx || !cy || !midAngle || !innerRadius || !outerRadius || !percent) return null;
  if (Number(percent) < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const r = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
  const x = Number(cx) + r * Math.cos(-Number(midAngle) * RADIAN);
  const y = Number(cy) + r * Math.sin(-Number(midAngle) * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(Number(percent) * 100).toFixed(0)}%`}</text>;
};

const refresherCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'topic', label: 'Topic', className: 'font-medium' },
  { key: 'department', label: 'Department' },
  { key: 'frequency', label: 'Frequency' },
  { key: 'lastDone', label: 'Last Done' },
  { key: 'nextDue', label: 'Next Due', render: (r: typeof refresherData[0]) => (
    <span className={r.status === 'Overdue' ? 'text-red-400 font-medium' : ''}>{r.nextDue}</span>
  )},
  { key: 'participants', label: 'Participants' },
  { key: 'status', label: 'Status', render: (r: typeof refresherData[0]) => <StatusBadge status={r.status} /> },
];

export default function RefresherTrainings() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const completed = refresherData.filter(r => r.status === 'Completed').length;
  const overdue = refresherData.filter(r => r.status === 'Overdue').length;
  const scheduled = refresherData.filter(r => r.status === 'Scheduled').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Refreshers" value={refresherData.length} icon={<RefreshCw size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Completed" value={completed} icon={<CheckCircle2 size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
        <KPICard title="Overdue" value={overdue} icon={<AlertCircle size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
        <KPICard title="Upcoming" value={scheduled} icon={<Calendar size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Department-wise Refresher Status" subtitle="Scheduled vs Completed vs Overdue">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={deptRefresherData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="scheduled" fill="#3b82f6" name="Scheduled" radius={[3, 3, 0, 0]} />
              <Bar dataKey="completed" fill="#22c55e" name="Completed" radius={[3, 3, 0, 0]} />
              <Bar dataKey="overdue" fill="#ef4444" name="Overdue" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Refresher Status Distribution" subtitle="Overall breakdown">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} labelLine={false} label={renderLabel}>
                {statusPie.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {overdue > 0 && (
        <div className={`rounded-xl border p-4 ${isDark ? 'bg-red-500/10 border-red-500/30' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={16} className="text-red-400" />
            <span className="text-sm font-semibold text-red-400">Overdue Refresher Trainings — Immediate Action Required</span>
          </div>
          <div className="space-y-1.5">
            {refresherData.filter(r => r.status === 'Overdue').map(r => (
              <div key={r.id} className={`flex items-center justify-between text-sm p-2 rounded-lg ${isDark ? 'bg-red-500/10' : 'bg-red-100'}`}>
                <span>{r.topic}</span>
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{r.department} &bull; Due: {r.nextDue}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <ChartCard title="Refresher Training Register" subtitle="All refresher sessions with schedule and status">
        <DataTable
          columns={refresherCols as never}
          data={refresherData as never}
          pageSize={8}
          searchPlaceholder="Search trainings..."
          filterOptions={[
            { label: 'All Departments', key: 'department', value: '' },
            { label: 'All Status', key: 'status', value: '' },
            { label: 'All Frequency', key: 'frequency', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
