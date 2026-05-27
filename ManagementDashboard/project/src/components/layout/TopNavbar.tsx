import { useState } from 'react';
import { Menu, Bell, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface TopNavbarProps {
  title: string;
  onMenuToggle: () => void;
}

const alerts = [
  { id: 1, text: 'Internal rejection above target on CTQ-WLD-02', type: 'error', time: '5m' },
  { id: 2, text: 'Training TRN108 — Access ID interlink due this week', type: 'warning', time: '1h' },
  { id: 3, text: 'AP004 — PDI leak test action plan completed', type: 'success', time: '2h' },
];

export default function TopNavbar({ title, onMenuToggle }: TopNavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const [showNotif, setShowNotif] = useState(false);

  const base = isDark ? 'bg-gray-900 border-gray-800 text-gray-100' : 'bg-white border-gray-200 text-gray-900';
  const btnBase = isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-600';

  return (
    <header className={`fixed top-0 left-0 right-0 z-20 lg:left-64 border-b h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 ${base}`}>
      <div className="flex items-center gap-3 min-w-0 justify-self-start">
        <button onClick={onMenuToggle} className={`p-2 rounded-lg lg:hidden shrink-0 ${btnBase}`}>
          <Menu size={20} />
        </button>
        <h2 className="text-base font-semibold truncate">{title}</h2>
      </div>

      <h1 className="text-lg font-semibold whitespace-nowrap text-center justify-self-center">
        Management Dashboard
      </h1>

      <div className="flex items-center gap-2 justify-self-end">
        <button onClick={toggleTheme} className={`p-2 rounded-lg ${btnBase}`}>
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <div className="relative">
          <button
            onClick={() => setShowNotif(s => !s)}
            className={`p-2 rounded-lg relative ${btnBase}`}
          >
            <Bell size={16} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {showNotif && (
            <div className={`absolute right-0 top-full mt-2 w-72 rounded-xl shadow-2xl border z-50 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <div className={`px-4 py-3 border-b font-medium text-sm ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                Notifications
              </div>
              {alerts.map(a => (
                <div key={a.id} className={`px-4 py-3 flex items-start gap-3 border-b last:border-0 ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
                  <span className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${a.type === 'error' ? 'bg-red-500' : a.type === 'warning' ? 'bg-orange-500' : 'bg-green-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{a.text}</p>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{a.time} ago</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
