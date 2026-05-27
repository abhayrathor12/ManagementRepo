import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, UserPlus, UserMinus, Briefcase } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { employeeList, manpowerPlan, monthlyStrengthTrend } from '../data/dummyData';

const columns = [
  { key: 'department', label: 'Department' },
  { key: 'sanctioned', label: 'Sanctioned' },
  { key: 'actual', label: 'Actual' },
  { key: 'vacant', label: 'Vacant', render: (r: typeof manpowerPlan[0]) => (
    <span className={r.vacant > 5 ? 'text-red-400 font-medium' : 'text-orange-400'}>{r.vacant}</span>
  )},
  { key: 'contract', label: 'Contract' },
  { key: 'fill', label: 'Fill Rate', render: (r: typeof manpowerPlan[0]) => (
    <ProgressBar value={r.actual} max={r.sanctioned} color={r.actual / r.sanctioned > 0.9 ? 'bg-green-500' : 'bg-orange-500'} />
  )},
];

const empColumns = [
  { key: 'id', label: 'Emp ID', className: 'font-mono text-xs' },
  { key: 'name', label: 'Name', className: 'font-medium' },
  { key: 'department', label: 'Department' },
  { key: 'designation', label: 'Designation' },
  { key: 'shift', label: 'Shift', render: (r: typeof employeeList[0]) => (
    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs font-medium">{r.shift}</span>
  )},
];

export default function ManpowerPlanning() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const total = manpowerPlan.reduce((a, b) => a + b.actual, 0);
  const sanctioned = manpowerPlan.reduce((a, b) => a + b.sanctioned, 0);
  const vacant = manpowerPlan.reduce((a, b) => a + b.vacant, 0);
  const contract = manpowerPlan.reduce((a, b) => a + b.contract, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Sanctioned" value={sanctioned} icon={<Briefcase size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Actual Strength" value={total} icon={<Users size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={0.8} />
        <KPICard title="Vacant Positions" value={vacant} icon={<UserMinus size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
        <KPICard title="Contract Workers" value={contract} icon={<UserPlus size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Department-wise Manpower" subtitle="Sanctioned vs Actual vs Contract">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={manpowerPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 10 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="sanctioned" fill={isDark ? '#334155' : '#e2e8f0'} name="Sanctioned" radius={[3, 3, 0, 0]} />
              <Bar dataKey="actual" fill="#3b82f6" name="Actual" radius={[3, 3, 0, 0]} />
              <Bar dataKey="contract" fill="#f97316" name="Contract" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Strength Trend" subtitle="Actual vs Sanctioned strength">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyStrengthTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="sanctioned" stroke={isDark ? '#475569' : '#94a3b8'} strokeDasharray="5 5" strokeWidth={2} dot={false} name="Sanctioned" />
              <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} name="Actual" />
              <Line type="monotone" dataKey="contract" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} name="Contract" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Manpower Fill Rate by Department">
        <DataTable
          columns={columns as never}
          data={manpowerPlan as never}
          pageSize={10}
          searchPlaceholder="Search department..."
        />
      </ChartCard>

      <ChartCard title="Employee Directory" subtitle="All employees with department and shift info">
        <DataTable
          columns={empColumns as never}
          data={employeeList as never}
          pageSize={8}
          searchPlaceholder="Search employees..."
          filterOptions={[
            { label: 'All Departments', key: 'department', value: '' },
            { label: 'All Shifts', key: 'shift', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
