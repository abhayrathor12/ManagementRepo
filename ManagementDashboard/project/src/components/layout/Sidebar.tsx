import { useState } from 'react';
import {
  LayoutDashboard, Users, AlertTriangle,
  GraduationCap, ClipboardList, Activity, X,
  ChevronDown, ChevronRight
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../public/logo.png';

type Page =
  | 'dashboard' | 'manpower' | 'absenteeism' | 'multiskill'
  | 'defect' | 'rejection' | 'mgmt-cause'
  | 'training-plan' | 'train-trainers' | 'refresher'
  | 'action-plan' | 'improvement-plan' | 'progress';

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  page?: Page;
  icon: React.ReactNode;
  children?: { label: string; page: Page }[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', page: 'dashboard', icon: <LayoutDashboard size={18} /> },
  {
    label: 'HR Analytics', icon: <Users size={18} />,
    children: [
      { label: 'Man Power Planning', page: 'manpower' },
      { label: 'Absenteeism & Attrition', page: 'absenteeism' },
      { label: 'Multi Skilled Manpower', page: 'multiskill' },
    ],
  },
  {
    label: 'Quality Analytics', icon: <AlertTriangle size={18} />,
    children: [
      { label: 'Defect Trend & Cause', page: 'defect' },
      { label: 'Rejection & Customer Defect', page: 'rejection' },
      // { label: 'Management Cause', page: 'mgmt-cause' },
    ],
  },
  {
    label: 'Training', icon: <GraduationCap size={18} />,
    children: [
      { label: 'Training Plan vs Adherence', page: 'training-plan' },
      { label: 'Train the Trainers', page: 'train-trainers' },
      // { label: 'Refresher Trainings', page: 'refresher' },
    ],
  },
  {
    label: 'Action Plans', icon: <ClipboardList size={18} />,
    children: [
      { label: 'Action Plan (Strategy)', page: 'action-plan' },
      // { label: 'Improvement Action Plan', page: 'improvement-plan' },
    ],
  },
  { label: 'Progress Monitoring', page: 'progress', icon: <Activity size={18} /> },
];

export default function Sidebar({ activePage, onNavigate, mobileOpen, onClose }: SidebarProps) {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState<string[]>(['HR Analytics', 'Quality Analytics']);

  const toggle = (label: string) => {
    setExpanded(e => e.includes(label) ? e.filter(x => x !== label) : [...e, label]);
  };

  const isChildActive = (item: NavItem) =>
    item.children?.some(c => c.page === activePage) ?? false;

  const base = isDark
    ? 'bg-gray-900 border-gray-800 text-gray-100'
    : 'bg-white border-gray-200 text-gray-900';

  const activeClass = isDark
    ? 'bg-blue-600 text-white'
    : 'bg-blue-600 text-white';

  const hoverClass = isDark
    ? 'hover:bg-gray-800 text-gray-300 hover:text-white'
    : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900';

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={onClose} />
      )}
      <aside className={`
        fixed top-0 left-0 z-30 h-full w-64 flex flex-col border-r
        transition-transform duration-300 ease-in-out
        ${base}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className={`relative flex items-center justify-center px-5 py-4 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <img
            src={logo}
            alt="TechnoViz Automation"
            className="max-h-12 w-auto max-w-full object-contain"
          />
          <button onClick={onClose} className={`lg:hidden absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-md ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navItems.map(item => (
            <div key={item.label}>
              {item.page ? (
                <button
                  onClick={() => { onNavigate(item.page!); onClose(); }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-150
                    ${activePage === item.page ? activeClass : hoverClass}
                  `}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {item.label}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => toggle(item.label)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                      transition-all duration-150
                      ${isChildActive(item) ? (isDark ? 'text-blue-400' : 'text-blue-600') : hoverClass}
                    `}
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span className="flex-1 text-left">{item.label}</span>
                    {expanded.includes(item.label) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>
                  {expanded.includes(item.label) && (
                    <div className="ml-4 mt-0.5 space-y-0.5 border-l-2 border-gray-700 pl-3">
                      {item.children?.map(child => (
                        <button
                          key={child.page}
                          onClick={() => { onNavigate(child.page); onClose(); }}
                          className={`
                            w-full text-left px-3 py-2 rounded-lg text-xs font-medium
                            transition-all duration-150
                            ${activePage === child.page ? activeClass : hoverClass}
                          `}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className={`px-4 py-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
              GM
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">G. Mehta</div>
              <div className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>General Manager</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export type { Page };
