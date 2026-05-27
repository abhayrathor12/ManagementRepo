import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, FunnelChart, Funnel, LabelList } from 'recharts';
import { Layers, AlertOctagon, ArrowRight } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import { useTheme } from '../context/ThemeContext';

const causeData = [
  { cause: 'Man', issues: 28, resolved: 22, color: '#3b82f6' },
  { cause: 'Machine', issues: 42, resolved: 31, color: '#f97316' },
  { cause: 'Material', issues: 19, resolved: 16, color: '#22c55e' },
  { cause: 'Method', issues: 33, resolved: 25, color: '#eab308' },
  { cause: 'Measurement', issues: 14, resolved: 12, color: '#06b6d4' },
  { cause: 'Environment', issues: 8, resolved: 7, color: '#ec4899' },
];

const ishikawaData = [
  { category: 'Man', causes: ['Skill gap', 'Training pending', 'Fatigue', 'Absenteeism'] },
  { category: 'Machine', causes: ['Worn tooling', 'PM overdue', 'Vibration', 'Fixture wear'] },
  { category: 'Material', causes: ['Supplier quality', 'Storage issue', 'Wrong grade', 'Moisture'] },
  { category: 'Method', causes: ['SOP deviation', 'Old method', 'Incorrect feed', 'Wrong sequence'] },
  { category: 'Measurement', causes: ['Gauge error', 'Calibration due', 'Wrong MSA', 'User error'] },
  { category: 'Environment', causes: ['Dust/debris', 'Temperature', 'Humidity', 'Vibration'] },
];

const funnelData = [
  { name: 'Total Issues Raised', value: 144, fill: '#ef4444' },
  { name: 'Root Cause Identified', value: 118, fill: '#f97316' },
  { name: 'Action Assigned', value: 97, fill: '#eab308' },
  { name: 'Action Implemented', value: 79, fill: '#22c55e' },
  { name: 'Verified Closed', value: 63, fill: '#3b82f6' },
];

export default function ManagementCause() {
  const { isDark } = useTheme();
  const tooltipStyle = { backgroundColor: isDark ? '#1e293b' : '#fff', border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`, borderRadius: 8, color: isDark ? '#e2e8f0' : '#1e293b' };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const subCard = isDark ? 'bg-gray-800' : 'bg-gray-50';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <KPICard title="Total Root Causes" value={causeData.reduce((a, b) => a + b.issues, 0)} icon={<Layers size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <KPICard title="Top Category" value="Machine" icon={<AlertOctagon size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" subtitle="42 issues" />
        <KPICard title="Resolution Rate" value="85" unit="%" icon={<ArrowRight size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={3.1} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="6M Root Cause Analysis" subtitle="Issues raised vs resolved per category">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={causeData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="cause" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="issues" fill="#ef4444" name="Issues" radius={[3, 3, 0, 0]} />
              <Bar dataKey="resolved" fill="#22c55e" name="Resolved" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Problem Resolution Funnel" subtitle="Issue lifecycle stages">
          <ResponsiveContainer width="100%" height={260}>
            <FunnelChart>
              <Tooltip contentStyle={tooltipStyle} />
              <Funnel dataKey="value" data={funnelData} isAnimationActive>
                <LabelList position="insideRight" fill="#fff" stroke="none" dataKey="name" style={{ fontSize: 11, fontWeight: 600 }} />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Ishikawa / Fishbone summary */}
      <div className={`rounded-xl border p-4 md:p-5 ${card}`}>
        <h3 className="text-sm font-semibold mb-4">Ishikawa (Fishbone) Cause Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ishikawaData.map(cat => (
            <div key={cat.category} className={`p-3 rounded-lg ${subCard}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-sm font-semibold">{cat.category}</span>
              </div>
              <ul className="space-y-1">
                {cat.causes.map(c => (
                  <li key={c} className={`text-xs flex items-center gap-1.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    <ArrowRight size={10} className="shrink-0 text-blue-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Why table */}
      <div className={`rounded-xl border p-4 md:p-5 ${card}`}>
        <h3 className="text-sm font-semibold mb-4">5-Why Analysis — Top Issue</h3>
        <div className={`p-3 rounded-lg mb-3 ${isDark ? 'bg-red-500/10 border border-red-500/30' : 'bg-red-50 border border-red-200'}`}>
          <p className="text-sm font-medium text-red-400">Problem: High rejection rate on CNC-01 (2.8%)</p>
        </div>
        <div className="space-y-2">
          {[
            { why: 'Why 1', answer: 'Bore diameter was found oversize by 0.03mm' },
            { why: 'Why 2', answer: 'Cutting tool was worn beyond acceptable limit' },
            { why: 'Why 3', answer: 'Tool change schedule was not followed' },
            { why: 'Why 4', answer: 'Tool life tracking system was not updated' },
            { why: 'Why 5', answer: 'No formal tool life monitoring process was defined' },
          ].map((item, i) => (
            <div key={i} className={`flex items-start gap-3 p-2.5 rounded-lg ${subCard}`}>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${i < 4 ? 'bg-orange-500/20 text-orange-400' : 'bg-red-500/20 text-red-400'}`}>{item.why}</span>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item.answer}</p>
            </div>
          ))}
        </div>
        <div className={`mt-3 p-3 rounded-lg ${isDark ? 'bg-green-500/10 border border-green-500/30' : 'bg-green-50 border border-green-200'}`}>
          <p className="text-xs font-semibold text-green-400">Root Cause: No formal tool life monitoring process. Countermeasure: Implement tool life tracking system with alerts.</p>
        </div>
      </div>
    </div>
  );
}
