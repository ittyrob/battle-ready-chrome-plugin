import { useEffect, useState } from 'react';
import { useStore } from '../shared/store';
import { CardTable } from './components/CardTable';
import { CardForm } from './components/CardForm';
import { ImportExport } from './components/ImportExport';
import { TagManager } from './components/TagManager';
import { Swords, Table2, Plus, Upload, Tags, Sun, Moon } from 'lucide-react';
import type { BattleCard } from '../shared/types';

type View = 'table' | 'create' | 'edit' | 'import' | 'tags';

export default function App() {
  const { init, isLoading, theme, toggleTheme, toastMessage } = useStore();
  const [view, setView] = useState<View>('table');
  const [editCard, setEditCard] = useState<BattleCard | null>(null);

  useEffect(() => {
    init();
  }, [init]);

  const isDark = theme === 'dark';

  const handleEdit = (card: BattleCard) => {
    setEditCard(card);
    setView('edit');
  };

  const handleFormDone = () => {
    setEditCard(null);
    setView('table');
  };

  const navBtn = (v: View, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => { setView(v); setEditCard(null); }}
      className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
        view === v
          ? isDark
            ? 'bg-indigo-600/20 text-indigo-400'
            : 'bg-indigo-100 text-indigo-700'
          : isDark
          ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          : 'text-slate-500 hover:bg-gray-100 hover:text-slate-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-slate-950 text-slate-300' : 'bg-gray-50 text-slate-600'}`}>
        <div className="animate-pulse flex flex-col items-center gap-2">
          <Swords className="w-8 h-8" />
          <span className="text-sm">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`border-b ${isDark ? 'border-slate-800 bg-slate-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Swords className={`w-6 h-6 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <h1 className="text-xl font-bold">BattleReady Admin</h1>
          </div>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-slate-500'}`}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Nav */}
      <div className={`border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 flex-wrap">
          {navBtn('table', <Table2 className="w-4 h-4" />, 'All Cards')}
          {navBtn('create', <Plus className="w-4 h-4" />, 'New Card')}
          {navBtn('import', <Upload className="w-4 h-4" />, 'Import / Export')}
          {navBtn('tags', <Tags className="w-4 h-4" />, 'Tag Manager')}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {view === 'table' && <CardTable onEdit={handleEdit} onNewCard={() => setView('create')} />}
        {view === 'create' && <CardForm onDone={handleFormDone} />}
        {view === 'edit' && editCard && <CardForm card={editCard} onDone={handleFormDone} />}
        {view === 'import' && <ImportExport />}
        {view === 'tags' && <TagManager />}
      </main>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className={`px-4 py-2 rounded-lg text-sm font-medium shadow-lg ${isDark ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'}`}>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
