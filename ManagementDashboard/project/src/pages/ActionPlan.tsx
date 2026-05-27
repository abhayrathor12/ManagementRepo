import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieLabelRenderProps } from 'recharts';
import { ClipboardList, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { actionPlans, actionPlanDonut } from '../data/dummyData';

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
  if (!cx || !cy || !midAngle || !innerRadius || !outerRadius || !percent) return null;
  if (Number(percent) < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const r = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
  const x = Number(cx) + r * Math.cos(-Number(midAngle) * RADIAN);
  const y = Number(cy) + r * Math.sin(-Number(midAngle) * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(Number(percent) * 100).toFixed(0)}%`}</text>;
};

const priorityData = [
  { priority: 'High', count: actionPlans.filter(a => a.priority === 'High').length },
  { priority: 'Medium', count: actionPlans.filter(a => a.priority === 'Medium').length },
  { priority: 'Low', count: actionPlans.filter(a => a.priority === 'Low').length },
];

const actionCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'problem', label: 'Problem', className: 'min-w-[180px] font-medium' },
  { key: 'rootCause', label: 'Root Cause', className: 'min-w-[160px]' },
  { key: 'owner', label: 'Owner' },
  { key: 'target', label: 'Target Date' },
  { key: 'priority', label: 'Priority', render: (r: typeof actionPlans[0]) => <StatusBadge status={r.priority} type="priority" /> },
  { key: 'status', label: 'Status', render: (r: typeof actionPlans[0]) => <StatusBadge status={r.status} /> },
  { key: 'completion', label: 'Progress', render: (r: typeof actionPlans[0]) => (
    <div className="min-w-[100px]">
      <ProgressBar value={r.completion} color={r.completion === 100 ? 'bg-green-500' : r.status === 'Delayed' ? 'bg-red-500' : 'bg-blue-500'} />
    </div>
  )},
];

export default function ActionPlan() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const open = actionPlans.filter(a => a.status === 'Open').length;
  const inProgress = actionPlans.filter(a => a.status === 'In Progress').length;
  const delayed = actionPlans.filter(a => a.status === 'Delayed').length;
  const completed = actionPlans.filter(a => a.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Open" value={open} icon={<ClipboardList size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
        <KPICard title="In Progress" value={inProgress} icon={<Clock size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Delayed" value={delayed} icon={<AlertCircle size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
        <KPICard title="Completed" value={completed} icon={<CheckCircle2 size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={8} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Action Plan Status Breakdown" subtitle="Overall distribution">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={actionPlanDonut} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} labelLine={false} label={renderLabel}>
                {actionPlanDonut.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Action Plans by Priority" subtitle="High / Medium / Low breakdown">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="priority" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" name="Count" radius={[4, 4, 0, 0]}>
                {priorityData.map((d, i) => (
                  <Cell key={i} fill={d.priority === 'High' ? '#ef4444' : d.priority === 'Medium' ? '#f97316' : '#22c55e'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Delayed Actions Alert */}
      {delayed > 0 && (
        <div className={`rounded-xl border p-4 ${isDark ? 'bg-red-500/10 border-red-500/30' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={16} className="text-red-400" />
            <span className="text-sm font-semibold text-red-400">Delayed Action Plans — Escalation Required</span>
          </div>
          <div className="space-y-2">
            {actionPlans.filter(a => a.status === 'Delayed').map(a => (
              <div key={a.id} className={`flex items-center justify-between p-2.5 rounded-lg ${isDark ? 'bg-red-500/10' : 'bg-red-100'}`}>
                <div>
                  <p className="text-sm font-medium">{a.problem}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Owner: {a.owner} &bull; Target: {a.target}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={a.priority} type="priority" />
                  <span className="text-sm font-bold text-red-400">{a.completion}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ChartCard title="Action Plan Tracker" subtitle="All strategic action plans with progress">
        <DataTable
          columns={actionCols as never}
          data={actionPlans as never}
          pageSize={8}
          searchPlaceholder="Search action plans..."
          filterOptions={[
            { label: 'All Status', key: 'status', value: '' },
            { label: 'All Priority', key: 'priority', value: '' },
            { label: 'All Owners', key: 'owner', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
