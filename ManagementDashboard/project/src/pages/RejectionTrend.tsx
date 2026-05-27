import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingDown, MessageSquare, ThumbsUp } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useTheme } from '../context/ThemeContext';
import { rejectionTrend, customerComplaintsTrend, machineRejection, months } from '../data/dummyData';

const customerComplaints = months.map((m, i) => ({
  id: `CC${String(i + 1).padStart(3, '0')}`,
  month: m,
  customer: ['Auto OEM A', 'Tier-1 B', 'Export C', 'Auto OEM D', 'Tier-1 E'][i % 5],
  defectType: ['Surface Finish', 'Dimensional', 'Burr', 'Assembly', 'Porosity'][i % 5],
  qty: Math.floor(2 + Math.random() * 5),
  ppm: Math.floor(200 + Math.random() * 400),
  status: ['Open', 'In Progress', 'Resolved', 'Resolved', 'In Progress'][i % 5],
  severity: ['High', 'Medium', 'Low', 'High', 'Medium'][i % 5],
}));

const machRejData = machineRejection.slice(-6);

const ccCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'month', label: 'Month' },
  { key: 'customer', label: 'Customer', className: 'font-medium' },
  { key: 'defectType', label: 'Defect Type' },
  { key: 'qty', label: 'Qty', render: (r: typeof customerComplaints[0]) => (
    <span className={`font-bold ${r.qty > 4 ? 'text-red-400' : r.qty > 2 ? 'text-orange-400' : 'text-yellow-400'}`}>{r.qty}</span>
  )},
  { key: 'ppm', label: 'PPM', render: (r: typeof customerComplaints[0]) => (
    <span className={`font-medium ${r.ppm > 400 ? 'text-red-400' : r.ppm > 250 ? 'text-orange-400' : 'text-green-400'}`}>{r.ppm}</span>
  )},
  { key: 'severity', label: 'Severity', render: (r: typeof customerComplaints[0]) => <StatusBadge status={r.severity} type="priority" /> },
  { key: 'status', label: 'Status', render: (r: typeof customerComplaints[0]) => <StatusBadge status={r.status} /> },
];

export default function RejectionTrend() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Internal Rejection %" value="1.9" unit="%" icon={<AlertCircle size={18} className="text-red-400" />} iconBg="bg-red-500/15" trend={-0.3} />
        <KPICard title="Rejection Trend" value="Improving" icon={<TrendingDown size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
        <KPICard title="Customer Complaints" value={customerComplaintsTrend.reduce((a, b) => a + b.complaints, 0)} icon={<MessageSquare size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={-15} />
        <KPICard title="Resolved Complaints" value={customerComplaintsTrend.reduce((a, b) => a + b.resolved, 0)} icon={<ThumbsUp size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Internal Rejection Trend" subtitle="Monthly rejection % vs 2% target">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={rejectionTrend}>
              <defs>
                <linearGradient id="intRej" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="rejection" stroke="#f97316" fill="url(#intRej)" strokeWidth={2} name="Rejection %" />
              <Area type="monotone" dataKey="target" stroke="#3b82f6" fill="none" strokeDasharray="5 5" strokeWidth={1.5} name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Customer Complaints Trend" subtitle="Complaints raised vs resolved">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={customerComplaintsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="complaints" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} name="Complaints" />
              <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} name="Resolved" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Machine-wise Rejection Trend" subtitle="Last 6 months by machine (%)">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={machRejData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="CNC-01" fill="#ef4444" name="CNC-01" radius={[2, 2, 0, 0]} />
            <Bar dataKey="CNC-02" fill="#f97316" name="CNC-02" radius={[2, 2, 0, 0]} />
            <Bar dataKey="VMC-03" fill="#eab308" name="VMC-03" radius={[2, 2, 0, 0]} />
            <Bar dataKey="HMC-01" fill="#3b82f6" name="HMC-01" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Customer Defect Tracker" subtitle="All customer complaints with resolution status">
        <DataTable
          columns={ccCols as never}
          data={customerComplaints as never}
          pageSize={8}
          searchPlaceholder="Search complaints..."
          filterOptions={[
            { label: 'All Status', key: 'status', value: '' },
            { label: 'All Severity', key: 'severity', value: '' },
          ]}
        />
      </ChartCard>
    </div>
  );
}
