import { Bell, Palette, Database, Users, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { isDark, toggleTheme } = useTheme();
  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inputClass = isDark ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-gray-50 border-gray-300 text-gray-700';
  const sectionClass = isDark ? 'text-gray-400' : 'text-gray-500';

  const sections = [
    {
      icon: <Palette size={16} />, title: 'Appearance',
      settings: [
        { label: 'Theme', description: 'Switch between dark and light mode', control: (
          <button onClick={toggleTheme} className={`relative w-12 h-6 rounded-full transition-colors ${isDark ? 'bg-blue-600' : 'bg-gray-300'}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${isDark ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        )},
        { label: 'Dashboard Layout', description: 'Compact or expanded card view', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            <option>Expanded</option>
            <option>Compact</option>
          </select>
        )},
      ],
    },
    {
      icon: <Bell size={16} />, title: 'Notifications',
      settings: [
        { label: 'Alert Threshold – Absenteeism', description: 'Notify when absenteeism exceeds value', control: (
          <div className="flex items-center gap-2">
            <input type="number" defaultValue={8} className={`w-20 px-2 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`} />
            <span className={`text-sm ${sectionClass}`}>%</span>
          </div>
        )},
        { label: 'Alert Threshold – Rejection Rate', description: 'Notify when rejection exceeds value', control: (
          <div className="flex items-center gap-2">
            <input type="number" defaultValue={2} className={`w-20 px-2 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`} />
            <span className={`text-sm ${sectionClass}`}>%</span>
          </div>
        )},
        { label: 'Email Notifications', description: 'Send daily digest to management', control: (
          <button className={`relative w-12 h-6 rounded-full transition-colors bg-blue-600`}>
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white shadow" />
          </button>
        )},
      ],
    },
    {
      icon: <Database size={16} />, title: 'Data & Reports',
      settings: [
        { label: 'Default Month', description: 'Month shown on dashboard load', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            {['January','February','March','April','May','June','July','August','September','October','November','December'].map(m => (
              <option key={m}>{m}</option>
            ))}
          </select>
        )},
        { label: 'Export Format', description: 'Default report export format', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            <option>PDF</option>
            <option>Excel</option>
            <option>CSV</option>
          </select>
        )},
        { label: 'Auto Refresh Interval', description: 'Dashboard data refresh frequency', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            <option>30 seconds</option>
            <option>1 minute</option>
            <option>5 minutes</option>
            <option>Manual only</option>
          </select>
        )},
      ],
    },
    {
      icon: <Users size={16} />, title: 'User Profile',
      settings: [
        { label: 'Display Name', description: 'Name shown in the dashboard header', control: (
          <input type="text" defaultValue="G. Mehta" className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`} />
        )},
        { label: 'Role', description: 'Your management role', control: (
          <input type="text" defaultValue="General Manager" className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`} />
        )},
        { label: 'Plant', description: 'Manufacturing plant / site', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            <option>Plant A – Pune</option>
            <option>Plant B – Nashik</option>
            <option>Plant C – Aurangabad</option>
          </select>
        )},
      ],
    },
    {
      icon: <Shield size={16} />, title: 'Access & Security',
      settings: [
        { label: 'Session Timeout', description: 'Auto logout after inactivity', control: (
          <select className={`px-3 py-1.5 text-sm rounded-lg border outline-none ${inputClass}`}>
            <option>30 minutes</option>
            <option>1 hour</option>
            <option>4 hours</option>
            <option>Never</option>
          </select>
        )},
        { label: 'Audit Log', description: 'Track all user actions', control: (
          <button className={`relative w-12 h-6 rounded-full transition-colors bg-blue-600`}>
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white shadow" />
          </button>
        )},
      ],
    },
  ];

  return (
    <div className="space-y-4 max-w-3xl">
      {sections.map(section => (
        <div key={section.title} className={`rounded-xl border p-4 md:p-5 ${card}`}>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-blue-400">{section.icon}</span>
            <h3 className="text-sm font-semibold">{section.title}</h3>
          </div>
          <div className="space-y-4">
            {section.settings.map(s => (
              <div key={s.label} className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{s.label}</p>
                  <p className={`text-xs mt-0.5 ${sectionClass}`}>{s.description}</p>
                </div>
                <div className="shrink-0">{s.control}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          Save Settings
        </button>
        <button className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'}`}>
          Reset to Default
        </button>
      </div>
    </div>
  );
}
