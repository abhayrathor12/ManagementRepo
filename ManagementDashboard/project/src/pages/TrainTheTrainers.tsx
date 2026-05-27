import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Award, BookOpen, Star, Users } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { trainerData } from '../data/dummyData';

const trainerPerformance = trainerData.map(t => ({
  name: t.name.split('.')[1]?.trim() || t.name,
  score: t.avgScore,
  sessions: t.sessionsCompleted,
}));

const certificationData = [
  { category: 'Quality Tools', certified: 3, pending: 2 },
  { category: 'Safety', certified: 4, pending: 1 },
  { category: 'Technical', certified: 2, pending: 3 },
  { category: 'Soft Skills', certified: 2, pending: 2 },
  { category: 'ISO/TS', certified: 3, pending: 1 },
];

const trainerCols = [
  { key: 'id', label: 'ID', className: 'font-mono text-xs' },
  { key: 'name', label: 'Trainer', className: 'font-semibold' },
  { key: 'department', label: 'Department' },
  { key: 'certifications', label: 'Certifications', render: (r: typeof trainerData[0]) => (
    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs font-bold">{r.certifications}</span>
  )},
  { key: 'sessionsPlanned', label: 'Planned' },
  { key: 'sessionsCompleted', label: 'Completed' },
  { key: 'adherence', label: 'Adherence', render: (r: typeof trainerData[0]) => (
    <ProgressBar value={r.sessionsCompleted} max={r.sessionsPlanned} color={r.sessionsCompleted / r.sessionsPlanned >= 0.8 ? 'bg-green-500' : 'bg-orange-500'} />
  )},
  { key: 'avgScore', label: 'Avg Score', render: (r: typeof trainerData[0]) => (
    <span className={`font-bold ${r.avgScore >= 85 ? 'text-green-400' : r.avgScore >= 75 ? 'text-orange-400' : 'text-red-400'}`}>{r.avgScore}%</span>
  )},
  { key: 'status', label: 'Status', render: (r: typeof trainerData[0]) => <StatusBadge status={r.status} /> },
];

export default function TrainTheTrainers() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';

  const totalSessions = trainerData.reduce((a, b) => a + b.sessionsCompleted, 0);
  const avgScore = Math.round(trainerData.reduce((a, b) => a + b.avgScore, 0) / trainerData.length);
  const totalCerts = trainerData.reduce((a, b) => a + b.certifications, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Active Trainers" value={trainerData.filter(t => t.status === 'Active').length} icon={<Users size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Sessions Delivered" value={totalSessions} icon={<BookOpen size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={12} />
        <KPICard title="Avg Training Score" value={avgScore} unit="%" icon={<Star size={18} className="text-yellow-400" />} iconBg="bg-yellow-500/15" />
        <KPICard title="Total Certifications" value={totalCerts} icon={<Award size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Trainer Performance Score" subtitle="Average score by trainer">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={trainerPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Avg Score']} />
              <Bar dataKey="score" name="Score %" radius={[4, 4, 0, 0]}>
                {trainerPerformance.map((_, i) => (
                  <Cell key={i} fill={['#3b82f6', '#22c55e', '#f97316', '#eab308', '#06b6d4'][i % 5]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Certification Coverage" subtitle="Certified vs Pending by subject area">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={certificationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis type="number" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis dataKey="category" type="category" tick={{ fill: axisColor, fontSize: 11 }} width={90} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="certified" fill="#22c55e" name="Certified" radius={[0, 3, 3, 0]} />
              <Bar dataKey="pending" fill="#f97316" name="Pending" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Trainer cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trainerData.map(t => (
          <div key={t.id} className={`rounded-xl border p-4 ${card}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.department}</p>
              </div>
              <div className="ml-auto"><StatusBadge status={t.status} /></div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: 'Certs', value: t.certifications, color: 'text-blue-400' },
                { label: 'Sessions', value: `${t.sessionsCompleted}/${t.sessionsPlanned}`, color: 'text-green-400' },
                { label: 'Score', value: `${t.avgScore}%`, color: t.avgScore >= 85 ? 'text-green-400' : 'text-orange-400' },
              ].map(item => (
                <div key={item.label} className={`text-center p-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <p className={`text-sm font-bold ${item.color}`}>{item.value}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{item.label}</p>
                </div>
              ))}
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>Session Adherence</span>
                <span className="font-medium">{Math.round(t.sessionsCompleted / t.sessionsPlanned * 100)}%</span>
              </div>
              <ProgressBar value={t.sessionsCompleted} max={t.sessionsPlanned} color={t.sessionsCompleted / t.sessionsPlanned >= 0.8 ? 'bg-green-500' : 'bg-orange-500'} showLabel={false} />
            </div>
          </div>
        ))}
      </div>

      <ChartCard title="Trainer Register">
        <DataTable
          columns={trainerCols as never}
          data={trainerData as never}
          pageSize={10}
          searchPlaceholder="Search trainers..."
          filterOptions={[{ label: 'All Departments', key: 'department', value: '' }]}
        />
      </ChartCard>
    </div>
  );
}
