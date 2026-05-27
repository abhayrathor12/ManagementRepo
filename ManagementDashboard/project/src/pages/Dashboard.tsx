import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { PieLabelRenderProps } from 'recharts';
import {
  Users, UserCheck, UserX, TrendingDown, Zap, ClipboardList,
  GraduationCap, AlertTriangle, Activity, Calendar, CheckCircle2, Clock
} from 'lucide-react';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import { useTheme } from '../context/ThemeContext';
import {
  kpiData, absenteeTrend, attritionData, deptManpower,
  rejectionTrend, customerComplaintsTrend, trainingAdherence,
  multiSkillData, actionPlanDonut, recentActivities, upcomingTrainings
} from '../data/dummyData';

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
  if (!cx || !cy || !midAngle || !innerRadius || !outerRadius || !percent) return null;
  if (Number(percent) < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const r = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
  const x = Number(cx) + r * Math.cos(-Number(midAngle) * RADIAN);
  const y = Number(cy) + r * Math.sin(-Number(midAngle) * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(Number(percent) * 100).toFixed(0)}%`}</text>;
};

export default function Dashboard() {
  const { isDark } = useTheme();
  const tooltipStyle = {
    backgroundColor: isDark ? '#1e293b' : '#fff',
    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
    borderRadius: 8,
    color: isDark ? '#e2e8f0' : '#1e293b',
  };
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const axisColor = isDark ? '#64748b' : '#94a3b8';

  const activityIcon: Record<string, React.ReactNode> = {
    alert: <AlertTriangle size={14} />,
    check: <CheckCircle2 size={14} />,
    calendar: <Calendar size={14} />,
    warning: <AlertTriangle size={14} />,
    user: <Users size={14} />,
  };
  const activityColor: Record<string, string> = {
    alert: 'text-red-400 bg-red-500/10',
    success: 'text-green-400 bg-green-500/10',
    info: 'text-blue-400 bg-blue-500/10',
    warning: 'text-orange-400 bg-orange-500/10',
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <KPICard title="Total Employees" value={kpiData.totalEmployees} icon={<Users size={18} className="text-blue-400" />} iconBg="bg-blue-500/15" trend={1.2} subtitle="vs last month" />
        <KPICard title="Present Today" value={kpiData.presentToday} icon={<UserCheck size={18} className="text-green-400" />} iconBg="bg-green-500/15" trend={0.8} />
        <KPICard title="Absentee %" value={kpiData.absenteePercent} unit="%" icon={<UserX size={18} className="text-red-400" />} iconBg="bg-red-500/15" trend={-0.5} />
        <KPICard title="Attrition %" value={kpiData.attritionPercent} unit="%" icon={<TrendingDown size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={-0.3} />
        <KPICard title="Multi-Skill Coverage" value={kpiData.productionEfficiency} unit="%" icon={<Zap size={18} className="text-yellow-400" />} iconBg="bg-yellow-500/15" trend={2.1} highlight />
        <KPICard title="Open Action Plans" value={kpiData.openActionPlans} icon={<ClipboardList size={18} className="text-orange-400" />} iconBg="bg-orange-500/15" trend={-2} />
        <KPICard title="Training Adherence" value={kpiData.trainingCompletion} unit="%" icon={<GraduationCap size={18} className="text-cyan-400" />} iconBg="bg-cyan-500/15" trend={3.5} />
        <KPICard title="Internal Rejection %" value={kpiData.defectRate} unit="%" icon={<AlertTriangle size={18} className="text-red-400" />} iconBg="bg-red-500/15" trend={-0.4} />
      </div>

      {/* Row 1: Line + Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Monthly Absenteeism Trend" subtitle="Actual vs Target (%)">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={absenteeTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="absentee" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} name="Absentee %" />
              <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Attrition Trend" subtitle="Voluntary vs Involuntary">
          <ResponsiveContainer width="100%" height={220}>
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

      {/* Row 2: Pie + Area + Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ChartCard title="Department Manpower" subtitle="Distribution by headcount">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={deptManpower} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} labelLine={false} label={renderLabel}>
                {deptManpower.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Internal Rejection Trend" subtitle="Monthly rejection % vs target">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={rejectionTrend}>
              <defs>
                <linearGradient id="rejGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="rejection" stroke="#ef4444" fill="url(#rejGrad)" strokeWidth={2} name="Rejection %" />
              <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeDasharray="5 5" strokeWidth={1.5} dot={false} name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Action Plan Status" subtitle="Overall completion breakdown">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={actionPlanDonut} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} labelLine={false} label={renderLabel}>
                {actionPlanDonut.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 3: Multi-skill + Customer complaints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Multi-Skill Manpower" subtitle="Level-wise distribution per department">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={multiSkillData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="department" tick={{ fill: axisColor, fontSize: 11 }} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="level1" fill="#3b82f6" name="Level 1" stackId="a" />
              <Bar dataKey="level2" fill="#22c55e" name="Level 2" stackId="a" />
              <Bar dataKey="level3" fill="#f97316" name="Level 3" stackId="a" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Customer Complaints Trend" subtitle="Monthly complaints vs resolved">
          <ResponsiveContainer width="100%" height={220}>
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

      {/* Row 4: Activity + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Recent Activity" subtitle="Latest system events">
          <div className="space-y-2">
            {recentActivities.map(a => (
              <div key={a.id} className={`flex items-start gap-3 p-2.5 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <span className={`p-1.5 rounded-md shrink-0 ${activityColor[a.type]}`}>
                  {activityIcon[a.icon]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug">{a.message}</p>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Upcoming Trainings" subtitle="Scheduled sessions this month">
          <div className="space-y-2">
            {upcomingTrainings.map(t => (
              <div key={t.id} className={`flex items-center gap-3 p-2.5 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <div className={`w-9 h-9 rounded-lg flex flex-col items-center justify-center shrink-0 bg-blue-600`}>
                  <span className="text-white text-xs font-bold leading-none">{t.date.split('-')[2]}</span>
                  <span className="text-blue-200 text-[9px] leading-none mt-0.5">Jun</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-tight">{t.topic}</p>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.dept} &bull; {t.trainer}</p>
                </div>
                <Clock size={14} className="opacity-40 shrink-0" />
              </div>
            ))}
          </div>
          <div className={`mt-3 p-3 rounded-lg border ${isDark ? 'border-orange-500/30 bg-orange-500/10' : 'border-orange-200 bg-orange-50'}`}>
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-orange-400" />
              <span className="text-xs font-medium text-orange-400">Training adherence this month: <strong>{kpiData.trainingCompletion}%</strong></span>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Training adherence bar */}
      <ChartCard title="Training Plan vs Adherence" subtitle="Department-wise completion">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={trainingAdherence} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
            <XAxis type="number" tick={{ fill: axisColor, fontSize: 11 }} />
            <YAxis dataKey="department" type="category" tick={{ fill: axisColor, fontSize: 11 }} width={80} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="planned" fill={isDark ? '#334155' : '#e2e8f0'} name="Planned" radius={[0, 3, 3, 0]} />
            <Bar dataKey="completed" fill="#3b82f6" name="Completed" radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
