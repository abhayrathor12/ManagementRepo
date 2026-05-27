import {
  Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { UserX, TrendingDown, Users, AlertCircle } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useTheme } from '../context/ThemeContext';
import { absenteeTrend, attritionData, attritionSummary, employeeList, departments } from '../data/dummyData';

const deptAbsenteeism = departments.map(d => ({
  department: d,
  jan: +(6 + Math.random() * 4).toFixed(1),
  feb: +(6 + Math.random() * 4).toFixed(1),
  mar: +(6 + Math.random() * 4).toFixed(1),
  avg: +(7 + Math.random() * 3).toFixed(1),
}));

const attendanceCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'name', label: 'Employee', className: 'font-medium' },
  { key: 'department', label: 'Department' },
  { key: 'designation', label: 'Designation' },
  { key: 'shift', label: 'Shift', render: (r: typeof employeeList[0]) => (
    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs font-mono">{r.shift}</span>
  )},
  { key: 'status', label: 'Status', render: (r: typeof employeeList[0]) => <StatusBadge status={r.status} /> },
  { key: 'attendance', label: 'Attend. %', render: (r: typeof employeeList[0]) => (
    <span className={`font-medium ${r.attendance < 90 ? 'text-red-400' : r.attendance < 95 ? 'text-orange-400' : 'text-green-400'}`}>{r.attendance}%</span>
  )},
];

const attritionCols = [
  { key: 'month', label: 'Month' },
  { key: 'joined', label: 'Joined', render: (r: typeof attritionSummary[0]) => <span className="text-green-400 font-medium">+{r.joined}</span> },
  { key: 'resigned', label: 'Resigned', render: (r: typeof attritionSummary[0]) => <span className="text-orange-400 font-medium">{r.resigned}</span> },
  { key: 'terminated', label: 'Terminated', render: (r: typeof attritionSummary[0]) => <span className="text-red-400 font-medium">{r.terminated}</span> },
  { key: 'net', label: 'Net', render: (r: typeof attritionSummary[0]) => (
    <span className={r.net >= 0 ? 'text-green-400 font-medium' : 'text-red-400 font-medium'}>{r.net >= 0 ? '+' : ''}{r.net}</span>
  )},
  { key: 'attritionRate', label: 'Attrition %', render: (r: typeof attritionSummary[0]) => (
    <span className={`font-medium ${r.attritionRate > 4 ? 'text-red-400' : r.attritionRate > 3 ? 'text-orange-400' : 'text-green-400'}`}>{r.attritionRate}%</span>
  )},
];

export default function AbsenteeismAttrition() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Avg Absenteeism" value="8.0" unit="%" icon={<UserX size={18} className="text-red-400" />} iconBg="bg-red-500/15" trend={-0.5} />
        <KPICard title="Monthly Attrition" value="3.2" unit="%" icon={<TrendingDown size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={-0.3} />
        <KPICard title="YTD Resigned" value={attritionSummary.reduce((a, b) => a + b.resigned, 0)} icon={<Users size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Long Absentees" value={employeeList.filter(e => e.status === 'Absent').length} icon={<AlertCircle size={18} className="text-yellow-400" />} iconBg="bg-yellow-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Absenteeism Trend" subtitle="Monthly % vs 6% target">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={absenteeTrend}>
              <defs>
                <linearGradient id="absGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="absentee" stroke="#f97316" fill="url(#absGrad)" strokeWidth={2} name="Absentee %" />
              <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeDasharray="5 5" strokeWidth={1.5} dot={false} name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Attrition Trend" subtitle="Voluntary vs Involuntary separations">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={attritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="voluntary" fill="#f97316" name="Voluntary" radius={[3, 3, 0, 0]} />
              <Bar dataKey="involuntary" fill="#ef4444" name="Involuntary" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Department-wise Absenteeism" subtitle="Monthly overview">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={deptAbsenteeism}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 10 }} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="jan" fill="#3b82f6" name="Jan" radius={[2, 2, 0, 0]} />
            <Bar dataKey="feb" fill="#22c55e" name="Feb" radius={[2, 2, 0, 0]} />
            <Bar dataKey="mar" fill="#f97316" name="Mar" radius={[2, 2, 0, 0]} />
            <Bar dataKey="avg" fill="#a855f7" name="Avg" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Attendance Register" subtitle="Today's employee attendance status">
        <DataTable
          columns={attendanceCols as never}
          data={employeeList as never}
          pageSize={8}
          searchPlaceholder="Search employee..."
          filterOptions={[
            { label: 'All Departments', key: 'department', value: '' },
            { label: 'All Status', key: 'status', value: '' },
          ]}
        />
      </ChartCard>

      <ChartCard title="Attrition Summary" subtitle="Monthly headcount movement">
        <DataTable columns={attritionCols as never} data={attritionSummary as never} pageSize={12} searchPlaceholder="Search month..." />
      </ChartCard>
    </div>
  );
}
