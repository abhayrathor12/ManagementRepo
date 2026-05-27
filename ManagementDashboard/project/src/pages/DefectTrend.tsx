import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieLabelRenderProps } from 'recharts';
import { AlertTriangle, TrendingDown, CheckCircle2, Wrench } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useTheme } from '../context/ThemeContext';
import { months, defectRootCause } from '../data/dummyData';

const defectCategoryData = [
  { name: 'Dimensional', value: 42, color: '#ef4444' },
  { name: 'Surface Finish', value: 28, color: '#f97316' },
  { name: 'Burr', value: 35, color: '#eab308' },
  { name: 'Porosity', value: 18, color: '#3b82f6' },
  { name: 'Assembly', value: 15, color: '#22c55e' },
  { name: 'Other', value: 11, color: '#94a3b8' },
];

const defectTrendData = months.map((m) => ({
  month: m,
  dimensional: Math.floor(5 + Math.random() * 8),
  surfaceFinish: Math.floor(3 + Math.random() * 6),
  burr: Math.floor(4 + Math.random() * 7),
  porosity: Math.floor(1 + Math.random() * 4),
}));

const ppmTrend = months.map((m, i) => ({
  month: m,
  ppm: Math.floor(350 + Math.sin(i * 0.5) * 100 + Math.random() * 80),
  target: 500,
}));

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
  if (!cx || !cy || !midAngle || !innerRadius || !outerRadius || !percent) return null;
  if (Number(percent) < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const r = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
  const x = Number(cx) + r * Math.cos(-Number(midAngle) * RADIAN);
  const y = Number(cy) + r * Math.sin(-Number(midAngle) * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(Number(percent) * 100).toFixed(0)}%`}</text>;
};

const defectCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'category', label: 'Category' },
  { key: 'description', label: 'Description', className: 'min-w-[140px]' },
  { key: 'root', label: 'Root Cause', className: 'min-w-[140px]' },
  { key: 'machine', label: 'Machine' },
  { key: 'count', label: 'Count', render: (r: typeof defectRootCause[0]) => (
    <span className={`font-bold ${r.count > 30 ? 'text-red-400' : r.count > 15 ? 'text-orange-400' : 'text-yellow-400'}`}>{r.count}</span>
  )},
  { key: 'action', label: 'Action Taken', className: 'min-w-[160px]' },
  { key: 'status', label: 'Status', render: (r: typeof defectRootCause[0]) => <StatusBadge status={r.status} /> },
];

export default function DefectTrend() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const totalDefects = defectRootCause.reduce((a, b) => a + b.count, 0);
  const resolved = defectRootCause.filter(d => d.status === 'Resolved').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Defects (YTD)" value={totalDefects} icon={<AlertTriangle size={18} className="text-red-400" />} iconBg="bg-red-500/15" trend={-8.2} />
        <KPICard title="Defect Rate %" value="2.3" unit="%" icon={<TrendingDown size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={-0.4} />
        <KPICard title="Resolved Issues" value={resolved} icon={<CheckCircle2 size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
        <KPICard title="Current PPM" value="412" icon={<Wrench size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" trend={-12.5} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Defect Category Distribution" subtitle="Pareto by defect type">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={defectCategoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} labelLine={false} label={renderLabel}>
                {defectCategoryData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="PPM Trend" subtitle="Monthly parts per million vs 500 target">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={ppmTrend}>
              <defs>
                <linearGradient id="ppmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="ppm" stroke="#ef4444" fill="url(#ppmGrad)" strokeWidth={2} name="PPM" />
              <Area type="monotone" dataKey="target" stroke="#3b82f6" fill="none" strokeDasharray="5 5" strokeWidth={1.5} name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Monthly Defect Category Trend" subtitle="Category-wise monthly breakdown">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={defectTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="dimensional" fill="#ef4444" name="Dimensional" stackId="a" />
            <Bar dataKey="surfaceFinish" fill="#f97316" name="Surface Finish" stackId="a" />
            <Bar dataKey="burr" fill="#eab308" name="Burr" stackId="a" />
            <Bar dataKey="porosity" fill="#3b82f6" name="Porosity" stackId="a" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Defect Root Cause Analysis" subtitle="Detailed breakdown with corrective actions">
        <DataTable
          columns={defectCols as never}
          data={defectRootCause as never}
          pageSize={8}
          searchPlaceholder="Search defects..."
          filterOptions={[
            { label: 'All Categories', key: 'category', value: '' },
            { label: 'All Status', key: 'status', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
