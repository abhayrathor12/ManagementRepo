type Status = 'Completed' | 'In Progress' | 'Open' | 'Delayed' | 'Cancelled' | 'Resolved' |
  'Active' | 'Inactive' | 'Present' | 'Absent' | 'On Leave' | 'WFH' | 'Scheduled' | 'Overdue' | string;

const statusMap: Record<string, string> = {
  Completed: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
  Resolved: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
  Active: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
  Present: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
  Scheduled: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
  'In Progress': 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  WFH: 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  Open: 'bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30',
  Pending: 'bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30',
  'On Leave': 'bg-yellow-500/15 text-yellow-400 ring-1 ring-yellow-500/30',
  Delayed: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  Absent: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  Overdue: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  Inactive: 'bg-gray-500/15 text-gray-400 ring-1 ring-gray-500/30',
  Cancelled: 'bg-gray-500/15 text-gray-400 ring-1 ring-gray-500/30',
};

const priorityMap: Record<string, string> = {
  High: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  Medium: 'bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30',
  Low: 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
};

interface StatusBadgeProps {
  status: Status;
  type?: 'status' | 'priority';
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, type = 'status', size = 'sm' }: StatusBadgeProps) {
  const map = type === 'priority' ? priorityMap : statusMap;
  const classes = map[status] || 'bg-gray-500/15 text-gray-400 ring-1 ring-gray-500/30';
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1';
  return (
    <span className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ${classes} ${sizeClass}`}>
      {status}
    </span>
  );
}
