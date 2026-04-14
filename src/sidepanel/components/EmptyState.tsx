import { Search, Inbox } from 'lucide-react';
import { useStore } from '../../shared/store';

interface Props {
  type: 'no-results' | 'no-cards';
  query?: string;
}

export function EmptyState({ type, query }: Props) {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  if (type === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <Search className={`w-10 h-10 mb-3 ${isDark ? 'text-slate-600' : 'text-slate-300'}`} />
        <p className={`text-sm font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          No cards match "{query}"
        </p>
        <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Try different keywords or browse by category below.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <Inbox className={`w-10 h-10 mb-3 ${isDark ? 'text-slate-600' : 'text-slate-300'}`} />
      <p className={`text-sm font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        No battle cards yet
      </p>
      <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        Open Settings to create or import battle cards.
      </p>
    </div>
  );
}
