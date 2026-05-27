import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Star, TrendingUp, Users, Target } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import DataTable from '../components/common/DataTable';
import ProgressBar from '../components/common/ProgressBar';
import { useTheme } from '../context/ThemeContext';
import { multiSkillData, skillMatrix } from '../data/dummyData';

const skillMatrixCols = [
  { key: 'department', label: 'Department', className: 'font-medium' },
  { key: 'totalEmployees', label: 'Total Emp.' },
  { key: 'multiSkilledTarget', label: 'Target MS' },
  { key: 'multiSkilledActual', label: 'Actual MS' },
  { key: 'level1', label: 'Level 1' },
  { key: 'level2', label: 'Level 2' },
  { key: 'level3', label: 'Level 3' },
  { key: 'gap', label: 'Gap', render: (r: typeof skillMatrix[0]) => (
    <span className={r.gap > 5 ? 'text-red-400 font-medium' : r.gap > 2 ? 'text-orange-400 font-medium' : 'text-green-400 font-medium'}>{r.gap}</span>
  )},
  { key: 'progress', label: 'Achievement', render: (r: typeof skillMatrix[0]) => (
    <ProgressBar value={r.multiSkilledActual} max={r.multiSkilledTarget} color={r.multiSkilledActual >= r.multiSkilledTarget ? 'bg-green-500' : 'bg-blue-500'} />
  )},
];

const radarData = [
  { subject: 'Production', A: 82, fullMark: 100 },
  { subject: 'Quality', A: 91, fullMark: 100 },
  { subject: 'Maintenance', A: 76, fullMark: 100 },
  { subject: 'Packing', A: 68, fullMark: 100 },
  { subject: 'Stores', A: 85, fullMark: 100 },
  { subject: 'HR', A: 79, fullMark: 100 },
];

export default function MultiSkilledManpower() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const totalMS = skillMatrix.reduce((a, b) => a + b.multiSkilledActual, 0);
  const totalEmp = skillMatrix.reduce((a, b) => a + b.totalEmployees, 0);
  const totalGap = skillMatrix.reduce((a, b) => a + b.gap, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Multi-Skilled Total" value={totalMS} icon={<Star size={18} className="text-yellow-400" />} iconBg="bg-yellow-500/15" trend={4.2} />
        <KPICard title="Coverage %" value={+(totalMS / totalEmp * 100).toFixed(1)} unit="%" icon={<TrendingUp size={18} className="text-green-400" />} iconBg="bg-green-500/15" />
        <KPICard title="Level 3 Experts" value={skillMatrix.reduce((a, b) => a + b.level3, 0)} icon={<Users size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Total Skill Gap" value={totalGap} icon={<Target size={18} className="text-red-400" />} iconBg="bg-red-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Multi-Skill Distribution" subtitle="Level-wise per department">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={multiSkillData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="level1" fill="#3b82f6" name="Level 1 - Basic" stackId="a" />
              <Bar dataKey="level2" fill="#22c55e" name="Level 2 - Intermediate" stackId="a" />
              <Bar dataKey="level3" fill="#f97316" name="Level 3 - Expert" stackId="a" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Skill Coverage Radar" subtitle="Department competency score (%)">
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={gridColor} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: axisColor, fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: axisColor, fontSize: 10 }} />
              <Radar name="Coverage %" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Skill Matrix Summary" subtitle="Department-wise multi-skill status and gap analysis">
        <DataTable
          columns={skillMatrixCols as never}
          data={skillMatrix as never}
          pageSize={10}
          searchPlaceholder="Search department..."
        />
      </ChartCard>

      {/* Skill level legend */}
      <div className={`rounded-xl border p-4 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <h3 className="text-sm font-semibold mb-3">Skill Level Definitions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { level: 'Level 1', color: 'bg-blue-500', desc: 'Basic operations, can perform with supervision. Knows standard procedures.' },
            { level: 'Level 2', color: 'bg-green-500', desc: 'Independent operation, understands troubleshooting. Can train others.' },
            { level: 'Level 3', color: 'bg-orange-500', desc: 'Expert-level, can handle complex problems and develop new SOPs.' },
          ].map(l => (
            <div key={l.level} className={`p-3 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`w-3 h-3 rounded-full ${l.color}`} />
                <span className="text-sm font-semibold">{l.level}</span>
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
