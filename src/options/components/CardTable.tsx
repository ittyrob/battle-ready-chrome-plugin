import { useState, useMemo } from 'react';
import { Pencil, Copy, Archive, Trash2, Search, ArrowUpDown, Plus } from 'lucide-react';
import type { BattleCard } from '../../shared/types';
import { useStore } from '../../shared/store';
import { DeleteConfirm } from './DeleteConfirm';
import { typeLabel, formatDate, generateId, nowISO } from '../../shared/utils';

interface Props {
  onEdit: (card: BattleCard) => void;
  onNewCard: () => void;
}

type SortKey = 'title' | 'type' | 'category' | 'lastUpdated';

export function CardTable({ onEdit, onNewCard }: Props) {
  const { cards, deleteCard, deleteCards, archiveCard, archiveCards, addCard, showToast, theme, tags: allTags } = useStore();
  const isDark = theme === 'dark';

  const [filter, setFilter] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('lastUpdated');
  const [sortAsc, setSortAsc] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState<{ ids: string[]; title: string; message: string } | null>(null);

  const activeCards = useMemo(() => {
    let list = cards.filter((c) => !c.isArchived);
    if (filter.trim()) {
      const q = filter.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.type.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'lastUpdated') {
        cmp = new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime();
      } else {
        cmp = (a[sortKey] ?? '').localeCompare(b[sortKey] ?? '');
      }
      return sortAsc ? cmp : -cmp;
    });
    return list;
  }, [cards, filter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === activeCards.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(activeCards.map((c) => c.id)));
    }
  };

  const handleDuplicate = async (card: BattleCard) => {
    const dup: BattleCard = {
      ...card,
      id: generateId(),
      title: `${card.title} (Copy)`,
      lastUpdated: nowISO(),
    };
    await addCard(dup);
    showToast('Card duplicated');
  };

  const handleDeleteSelected = () => {
    const ids = [...selected];
    setConfirmDelete({
      ids,
      title: 'Delete Selected Cards',
      message: `Are you sure you want to delete ${ids.length} card${ids.length > 1 ? 's' : ''}? This cannot be undone.`,
    });
  };

  const handleArchiveSelected = async () => {
    await archiveCards([...selected]);
    setSelected(new Set());
    showToast(`${selected.size} card${selected.size > 1 ? 's' : ''} archived`);
  };

  const confirmDeleteAction = async () => {
    if (confirmDelete) {
      if (confirmDelete.ids.length === 1) {
        await deleteCard(confirmDelete.ids[0]);
      } else {
        await deleteCards(confirmDelete.ids);
      }
      setSelected(new Set());
      showToast(`${confirmDelete.ids.length} card${confirmDelete.ids.length > 1 ? 's' : ''} deleted`);
      setConfirmDelete(null);
    }
  };

  const thClass = `px-4 py-3 text-left text-xs font-medium uppercase tracking-wide cursor-pointer select-none ${isDark ? 'text-slate-400' : 'text-slate-500'}`;
  const tdClass = `px-4 py-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`;

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        <div className={`flex items-center gap-2 flex-1 min-w-[200px] max-w-md rounded-lg px-3 py-2 ${isDark ? 'bg-slate-800' : 'bg-white border border-gray-200'}`}>
          <Search className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Filter cards..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={`w-full text-sm outline-none bg-transparent ${isDark ? 'text-slate-100 placeholder-slate-500' : 'text-slate-800 placeholder-slate-400'}`}
          />
        </div>
        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <>
              <button
                onClick={handleArchiveSelected}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg ${isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
              >
                <Archive className="w-3.5 h-3.5" />
                Archive ({selected.size})
              </button>
              <button
                onClick={handleDeleteSelected}
                className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete ({selected.size})
              </button>
            </>
          )}
          <button
            onClick={onNewCard}
            className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Plus className="w-4 h-4" />
            New Card
          </button>
        </div>
      </div>

      {/* Table */}
      <div className={`rounded-xl overflow-hidden border ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
        <table className="w-full">
          <thead className={isDark ? 'bg-slate-800/50' : 'bg-gray-50'}>
            <tr>
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  checked={activeCards.length > 0 && selected.size === activeCards.length}
                  onChange={toggleSelectAll}
                  className="rounded"
                />
              </th>
              <th className={thClass} onClick={() => toggleSort('title')}>
                <span className="flex items-center gap-1">Title <ArrowUpDown className="w-3 h-3" /></span>
              </th>
              <th className={thClass} onClick={() => toggleSort('type')}>
                <span className="flex items-center gap-1">Type <ArrowUpDown className="w-3 h-3" /></span>
              </th>
              <th className={thClass} onClick={() => toggleSort('category')}>
                <span className="flex items-center gap-1">Category <ArrowUpDown className="w-3 h-3" /></span>
              </th>
              <th className={`${thClass} hidden lg:table-cell`}>Tags</th>
              <th className={thClass} onClick={() => toggleSort('lastUpdated')}>
                <span className="flex items-center gap-1">Updated <ArrowUpDown className="w-3 h-3" /></span>
              </th>
              <th className={`${thClass} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-gray-100'}`}>
            {activeCards.map((card, i) => (
              <tr
                key={card.id}
                className={`${
                  i % 2 === 0
                    ? isDark ? 'bg-slate-900/30' : 'bg-white'
                    : isDark ? 'bg-slate-900/60' : 'bg-gray-50/50'
                } ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-gray-100/50'} transition-colors`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(card.id)}
                    onChange={() => toggleSelect(card.id)}
                    className="rounded"
                  />
                </td>
                <td className={`${tdClass} font-medium ${isDark ? '!text-slate-100' : '!text-slate-800'}`}>
                  {card.title}
                </td>
                <td className={tdClass}>{typeLabel(card.type)}</td>
                <td className={tdClass}>{card.category}</td>
                <td className={`${tdClass} hidden lg:table-cell`}>
                  <div className="flex flex-wrap gap-1">
                    {card.tags.slice(0, 3).map((t) => {
                      const tagObj = allTags.find((tg) => tg.name === t);
                      return (
                        <span
                          key={t}
                          className="text-[10px] px-1.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: tagObj ? `${tagObj.color}20` : isDark ? '#334155' : '#e2e8f0',
                            color: tagObj?.color ?? (isDark ? '#94a3b8' : '#64748b'),
                          }}
                        >
                          {t}
                        </span>
                      );
                    })}
                    {card.tags.length > 3 && (
                      <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        +{card.tags.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                <td className={tdClass}>{formatDate(card.lastUpdated)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(card)}
                      className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-200 text-slate-500'}`}
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDuplicate(card)}
                      className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-200 text-slate-500'}`}
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={async () => { await archiveCard(card.id); showToast('Card archived'); }}
                      className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-200 text-slate-500'}`}
                      title="Archive"
                    >
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setConfirmDelete({ ids: [card.id], title: 'Delete Card', message: `Delete "${card.title}"? This cannot be undone.` })}
                      className={`p-1.5 rounded ${isDark ? 'hover:bg-red-500/20 text-slate-400 hover:text-red-400' : 'hover:bg-red-100 text-slate-500 hover:text-red-600'}`}
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {activeCards.length === 0 && (
              <tr>
                <td colSpan={7} className={`px-4 py-12 text-center text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  {filter ? 'No cards match your filter.' : 'No cards yet. Create one to get started.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className={`mt-3 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        {activeCards.length} card{activeCards.length !== 1 ? 's' : ''} shown
        {cards.filter((c) => c.isArchived).length > 0 && ` · ${cards.filter((c) => c.isArchived).length} archived`}
      </p>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <DeleteConfirm
          title={confirmDelete.title}
          message={confirmDelete.message}
          onConfirm={confirmDeleteAction}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}
