import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Lightbulb, Award, Target } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { months } from '../data/dummyData';

const improvements = [
  { id: 'IAP001', area: 'OEE Improvement', initiative: 'Reduce changeover time by 30%', method: 'SMED', dept: 'Production', owner: 'Amit K.', baseline: '72%', target: '85%', current: '79%', savings: '₹4.2L', status: 'In Progress', completion: 60 },
  { id: 'IAP002', area: 'Quality', initiative: '5S implementation in Quality Lab', method: '5S', dept: 'Quality', owner: 'Priya P.', baseline: '3S', target: '5S', current: '4S', savings: '₹1.1L', status: 'In Progress', completion: 75 },
  { id: 'IAP003', area: 'Energy Saving', initiative: 'LED conversion in plant area', method: 'Kaizen', dept: 'Maintenance', owner: 'Deepak J.', baseline: '85kWh', target: '60kWh', current: '68kWh', savings: '₹2.8L', status: 'Completed', completion: 100 },
  { id: 'IAP004', area: 'Inventory', initiative: 'Reduce WIP inventory by 20%', method: 'Kanban', dept: 'Stores', owner: 'Kavita R.', baseline: '₹12L', target: '₹9.6L', current: '₹10.8L', savings: '₹1.2L', status: 'In Progress', completion: 50 },
  { id: 'IAP005', area: 'Safety', initiative: 'Zero LTI for 6 months', method: 'BBS', dept: 'All', owner: 'Suresh I.', baseline: '3 LTI', target: '0 LTI', current: '0 LTI', savings: '-', status: 'Completed', completion: 100 },
  { id: 'IAP006', area: 'Rejection', initiative: 'Reduce rejection on CNC line', method: 'Six Sigma', dept: 'Quality', owner: 'Pooja M.', baseline: '2.8%', target: '1.5%', current: '2.1%', savings: '₹3.5L', status: 'In Progress', completion: 45 },
  { id: 'IAP007', area: 'Delivery', initiative: 'Improve on-time delivery to 98%', method: 'TOC', dept: 'Production', owner: 'Raj M.', baseline: '91%', target: '98%', current: '95%', savings: '-', status: 'In Progress', completion: 65 },
  { id: 'IAP008', area: 'Cost', initiative: 'Reduce scrap material cost', method: 'Value Analysis', dept: 'Quality', owner: 'Arun D.', baseline: '₹8L', target: '₹5L', current: '₹6.2L', savings: '₹1.8L', status: 'Delayed', completion: 35 },
];

const savingsTrend = months.map((m) => ({
  month: m,
  savings: +(1.5 + Math.random() * 2.5).toFixed(1),
  target: 2.5,
}));

const impCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'area', label: 'Area', className: 'font-medium' },
  { key: 'initiative', label: 'Initiative', className: 'min-w-[180px]' },
  { key: 'method', label: 'Method', render: (r: typeof improvements[0]) => (
    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs font-medium">{r.method}</span>
  )},
  { key: 'dept', label: 'Dept' },
  { key: 'owner', label: 'Owner' },
  { key: 'baseline', label: 'Baseline' },
  { key: 'target', label: 'Target' },
  { key: 'current', label: 'Current' },
  { key: 'savings', label: 'Savings' },
  { key: 'status', label: 'Status', render: (r: typeof improvements[0]) => <StatusBadge status={r.status} /> },
  { key: 'completion', label: 'Progress', render: (r: typeof improvements[0]) => (
    <div className="min-w-[80px]">
      <ProgressBar value={r.completion} color={r.completion === 100 ? 'bg-green-500' : r.status === 'Delayed' ? 'bg-red-500' : 'bg-blue-500'} />
    </div>
  )},
];

export default function ImprovementActionPlan() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const totalSavings = '₹14.6L';
  const completed = improvements.filter(i => i.status === 'Completed').length;
  const inProgress = improvements.filter(i => i.status === 'In Progress').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Initiatives" value={improvements.length} icon={<Lightbulb size={18} className="text-yellow-400" />} iconBg="bg-yellow-500/15" />
        <KPICard title="Completed" value={completed} icon={<Award size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={15} />
        <KPICard title="In Progress" value={inProgress} icon={<TrendingUp size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Total Savings" value={totalSavings} icon={<Target size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Monthly Cost Savings Trend" subtitle="Actual savings vs ₹2.5L target (Lakhs)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={savingsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₹${v}L`]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="savings" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} name="Savings (₹L)" />
              <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeDasharray="5 5" strokeWidth={1.5} dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Improvement by Area" subtitle="Initiative count per focus area">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { area: 'Quality', count: improvements.filter(i => i.area === 'Quality' || i.area === 'Rejection').length },
              { area: 'OEE', count: improvements.filter(i => i.area === 'OEE Improvement').length },
              { area: 'Cost', count: improvements.filter(i => i.area === 'Cost' || i.area === 'Energy Saving').length },
              { area: 'Safety', count: improvements.filter(i => i.area === 'Safety').length },
              { area: 'Delivery', count: improvements.filter(i => i.area === 'Delivery').length },
              { area: 'Inventory', count: improvements.filter(i => i.area === 'Inventory').length },
            ]} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis type="number" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis dataKey="area" type="category" tick={{ fill: axisColor, fontSize: 11 }} width={65} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="#3b82f6" name="Initiatives" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Improvement Action Plan Register" subtitle="All initiatives with baseline, target, current status and savings">
        <DataTable
          columns={impCols as never}
          data={improvements as never}
          pageSize={8}
          searchPlaceholder="Search initiatives..."
          filterOptions={[
            { label: 'All Departments', key: 'dept', value: '' },
            { label: 'All Status', key: 'status', value: '' },
            { label: 'All Methods', key: 'method', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
