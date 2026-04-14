import { useRef, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { useStore } from '../../shared/store';

export function SearchBar() {
  const { searchQuery, setSearchQuery, theme } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const isDark = theme === 'dark';

  useEffect(() => {
    // Auto-focus on mount
    inputRef.current?.focus();
  }, []);

  const handleChange = useCallback(
    (value: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setSearchQuery(value);
      }, 200);
    },
    [setSearchQuery]
  );

  const handleClear = () => {
    setSearchQuery('');
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <div className={`px-3 py-2 border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
      <div className={`relative flex items-center rounded-lg ${isDark ? 'bg-slate-800/50' : 'bg-white border border-gray-200'}`}>
        <Search className={`absolute left-3 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
        <input
          ref={inputRef}
          data-search-input
          type="text"
          placeholder="Search battle cards... ( / )"
          defaultValue={searchQuery}
          onChange={(e) => handleChange(e.target.value)}
          className={`w-full pl-9 pr-8 py-2 text-sm rounded-lg outline-none transition-shadow ${
            isDark
              ? 'bg-transparent text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50'
              : 'bg-transparent text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/30'
          }`}
        />
        {searchQuery && (
          <button
            onClick={handleClear}
            className={`absolute right-2 p-1 rounded ${isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
