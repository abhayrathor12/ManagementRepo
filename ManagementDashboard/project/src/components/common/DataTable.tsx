import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  filterKey?: keyof T;
  searchPlaceholder?: string;
  filterOptions?: { label: string; value: string; key: keyof T }[];
}

export default function DataTable<T extends Record<string, unknown>>({
  columns, data, pageSize = 10, searchPlaceholder = 'Search...', filterOptions,
}: DataTableProps<T>) {
  const { isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    let d = data;
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(row =>
        Object.values(row).some(v => String(v).toLowerCase().includes(q))
      );
    }
    Object.entries(filters).forEach(([key, val]) => {
      if (val) d = d.filter(row => String(row[key]) === val);
    });
    if (sortKey) {
      d = [...d].sort((a, b) => {
        const av = a[sortKey] as string | number;
        const bv = b[sortKey] as string | number;
        const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return d;
  }, [data, search, sortKey, sortDir, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const card = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const thead = isDark ? 'bg-gray-800/50 text-gray-400' : 'bg-gray-50 text-gray-500';
  const tdBorder = isDark ? 'border-gray-800' : 'border-gray-100';
  const trHover = isDark ? 'hover:bg-gray-800/50' : 'hover:bg-gray-50';
  const inputClass = isDark
    ? 'bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500 focus:ring-blue-500'
    : 'bg-white border-gray-200 text-gray-700 placeholder-gray-400 focus:ring-blue-500';

  return (
    <div className={`rounded-xl border overflow-hidden ${card}`}>
      {/* Controls */}
      <div className={`flex flex-wrap gap-2 p-3 border-b ${tdBorder}`}>
        <div className="relative flex-1 min-w-[160px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            className={`w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border outline-none focus:ring-2 ${inputClass}`}
          />
        </div>
        {filterOptions?.map(f => (
          <select
            key={String(f.key)}
            value={filters[String(f.key)] || ''}
            onChange={e => { setFilters(fv => ({ ...fv, [String(f.key)]: e.target.value })); setPage(1); }}
            className={`px-3 py-1.5 text-sm rounded-lg border outline-none focus:ring-2 ${inputClass}`}
          >
            <option value="">{f.label}</option>
            {Array.from(new Set(data.map(r => String(r[f.key])))).sort().map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className={thead}>
              {columns.map(col => (
                <th
                  key={String(col.key)}
                  className={`px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide ${col.sortable !== false ? 'cursor-pointer select-none' : ''} ${col.className || ''}`}
                  onClick={() => col.sortable !== false && handleSort(String(col.key))}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {col.sortable !== false && sortKey === String(col.key) && (
                      sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center opacity-50 text-sm">
                  No records found
                </td>
              </tr>
            ) : rows.map((row, i) => (
              <tr key={i} className={`border-t transition-colors ${tdBorder} ${trHover}`}>
                {columns.map(col => (
                  <td key={String(col.key)} className={`px-4 py-2.5 ${col.className || ''}`}>
                    {col.render ? col.render(row) : String(row[col.key as keyof T] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className={`flex items-center justify-between px-4 py-2.5 border-t text-xs ${tdBorder} ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
        <span>{filtered.length} records{search ? ' (filtered)' : ''}</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`p-1 rounded disabled:opacity-30 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <ChevronLeft size={14} />
          </button>
          <span className="px-2">{currentPage} / {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={`p-1 rounded disabled:opacity-30 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
