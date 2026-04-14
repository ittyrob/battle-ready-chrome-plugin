import { useEffect, useCallback } from 'react';
import { useStore } from '../shared/store';
import { SearchBar } from './components/SearchBar';
import { CardList } from './components/CardList';
import { CardViewer } from './components/CardViewer';
import { CategoryBrowser } from './components/CategoryBrowser';
import { EmptyState } from './components/EmptyState';
import { Sun, Moon, Settings, Swords } from 'lucide-react';

export default function App() {
  const {
    init,
    isLoading,
    theme,
    toggleTheme,
    searchQuery,
    searchResults,
    selectedCard,
    selectCard,
    cards,
    toastMessage,
  } = useStore();

  useEffect(() => {
    init().then(() => {
      chrome.runtime.sendMessage({ type: 'sidepanel-opened' });
    });
  }, [init]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('[data-search-input]')?.focus();
      }
      if (e.key === 'Escape') {
        if (selectedCard) {
          selectCard(null);
        } else if (searchQuery) {
          useStore.getState().setSearchQuery('');
        }
      }
    },
    [selectedCard, searchQuery, selectCard]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const isDark = theme === 'dark';
  const activeCards = cards.filter((c) => !c.isArchived);

  const openOptions = () => {
    chrome.runtime.openOptionsPage();
  };

  if (isLoading) {
    return (
      <div className={`h-screen flex items-center justify-center ${isDark ? 'bg-slate-950 text-slate-300' : 'bg-white text-slate-600'}`}>
        <div className="animate-pulse flex flex-col items-center gap-2">
          <Swords className="w-8 h-8" />
          <span className="text-sm">Loading cards...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen flex flex-col ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`flex items-center justify-between px-3 py-2 border-b ${isDark ? 'border-slate-800 bg-slate-900' : 'border-gray-200 bg-white'}`}>
        <div className="flex items-center gap-2">
          <Swords className={`w-5 h-5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
          <h1 className="text-sm font-semibold">BattleReady</h1>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-md transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-slate-500'}`}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={openOptions}
            className={`p-1.5 rounded-md transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-slate-500'}`}
            title="Settings & Card Management"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Search */}
      <SearchBar />

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {selectedCard ? (
          <CardViewer card={selectedCard} onBack={() => selectCard(null)} />
        ) : searchQuery.trim() ? (
          searchResults.length > 0 ? (
            <CardList results={searchResults} />
          ) : (
            <EmptyState type="no-results" query={searchQuery} />
          )
        ) : activeCards.length > 0 ? (
          <CategoryBrowser cards={activeCards} />
        ) : (
          <EmptyState type="no-cards" />
        )}
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
          <div className={`px-4 py-2 rounded-lg text-sm font-medium shadow-lg card-transition ${isDark ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'}`}>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
