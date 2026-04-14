import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { BattleCard } from '../../shared/types';
import { useStore } from '../../shared/store';
import { getTypeBadgeColor, getTypeBadgeColorLight, typeLabel, truncate } from '../../shared/utils';

interface Props {
  cards: BattleCard[];
}

type Tab = 'category' | 'type' | 'all';

export function CategoryBrowser({ cards }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('category');
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const { selectCard, theme } = useStore();
  const isDark = theme === 'dark';

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const tabClass = (tab: Tab) =>
    `px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
      activeTab === tab
        ? isDark
          ? 'bg-indigo-600/20 text-indigo-400'
          : 'bg-indigo-100 text-indigo-700'
        : isDark
        ? 'text-slate-400 hover:text-slate-200'
        : 'text-slate-500 hover:text-slate-700'
    }`;

  const cardButton = (card: BattleCard) => {
    const badge = isDark ? getTypeBadgeColor(card.type) : getTypeBadgeColorLight(card.type);
    return (
      <button
        key={card.id}
        onClick={() => selectCard(card)}
        className={`w-full text-left p-2.5 rounded-md card-transition ${
          isDark ? 'hover:bg-slate-700/50' : 'hover:bg-gray-100'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className={`text-sm ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{card.title}</span>
          <span className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded ${badge.bg} ${badge.text}`}>
            {typeLabel(card.type)}
          </span>
        </div>
        <p className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          {truncate(card.responseFramework.replace(/[*#_`]/g, ''), 60)}
        </p>
      </button>
    );
  };

  // Group by category
  const byCategory = cards.reduce<Record<string, BattleCard[]>>((acc, c) => {
    (acc[c.category] ??= []).push(c);
    return acc;
  }, {});

  // Group by type
  const byType = cards.reduce<Record<string, BattleCard[]>>((acc, c) => {
    (acc[c.type] ??= []).push(c);
    return acc;
  }, {});

  // Unique categories and types for "All" tab filters
  const categories = [...new Set(cards.map((c) => c.category))].sort();
  const types: BattleCard['type'][] = ['competitor', 'objection', 'feature_comparison'];

  const filteredAll = cards
    .filter((c) => !typeFilter || c.type === typeFilter)
    .filter((c) => !categoryFilter || c.category === categoryFilter)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="p-2">
      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-lg mb-3 ${isDark ? 'bg-slate-800/50' : 'bg-gray-100'}`}>
        <button className={tabClass('category')} onClick={() => setActiveTab('category')}>
          By Category
        </button>
        <button className={tabClass('type')} onClick={() => setActiveTab('type')}>
          By Type
        </button>
        <button className={tabClass('all')} onClick={() => setActiveTab('all')}>
          All Cards
        </button>
      </div>

      {/* By Category - Accordion */}
      {activeTab === 'category' && (
        <div className="space-y-1">
          {Object.entries(byCategory)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([cat, catCards]) => {
              const isOpen = expandedGroups.has(cat);
              return (
                <div key={cat}>
                  <button
                    onClick={() => toggleGroup(cat)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-md transition-colors ${
                      isDark ? 'hover:bg-slate-800/60' : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                      ) : (
                        <ChevronRight className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                      )}
                      <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                        {cat}
                      </span>
                    </div>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${isDark ? 'bg-slate-700 text-slate-400' : 'bg-gray-200 text-slate-500'}`}>
                      {catCards.length}
                    </span>
                  </button>
                  {isOpen && (
                    <div className={`ml-4 pl-2 border-l ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
                      {catCards.map(cardButton)}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      )}

      {/* By Type - Sections */}
      {activeTab === 'type' && (
        <div className="space-y-4">
          {types.map((t) => {
            const typeCards = byType[t] ?? [];
            if (typeCards.length === 0) return null;
            const badge = isDark ? getTypeBadgeColor(t) : getTypeBadgeColorLight(t);
            return (
              <div key={t}>
                <div className="flex items-center gap-2 mb-2 px-2">
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                    {typeLabel(t)}
                  </span>
                  <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    {typeCards.length} card{typeCards.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div>{typeCards.map(cardButton)}</div>
              </div>
            );
          })}
        </div>
      )}

      {/* All Cards */}
      {activeTab === 'all' && (
        <div>
          {/* Filters */}
          <div className="flex flex-wrap gap-1 mb-3">
            <button
              onClick={() => { setTypeFilter(null); setCategoryFilter(null); }}
              className={`text-[10px] px-2 py-1 rounded-full font-medium transition-colors ${
                !typeFilter && !categoryFilter
                  ? isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                  : isDark ? 'bg-slate-800 text-slate-400 hover:text-slate-200' : 'bg-gray-100 text-slate-500 hover:text-slate-700'
              }`}
            >
              All
            </button>
            {types.map((t) => {
              const badge = isDark ? getTypeBadgeColor(t) : getTypeBadgeColorLight(t);
              return (
                <button
                  key={t}
                  onClick={() => { setTypeFilter(typeFilter === t ? null : t); setCategoryFilter(null); }}
                  className={`text-[10px] px-2 py-1 rounded-full font-medium transition-colors ${
                    typeFilter === t ? `${badge.bg} ${badge.text}` : isDark ? 'bg-slate-800 text-slate-400 hover:text-slate-200' : 'bg-gray-100 text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {typeLabel(t)}
                </button>
              );
            })}
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategoryFilter(categoryFilter === cat ? null : cat); setTypeFilter(null); }}
                className={`text-[10px] px-2 py-1 rounded-full font-medium transition-colors ${
                  categoryFilter === cat
                    ? isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                    : isDark ? 'bg-slate-800 text-slate-400 hover:text-slate-200' : 'bg-gray-100 text-slate-500 hover:text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="space-y-0.5">
            {filteredAll.map(cardButton)}
            {filteredAll.length === 0 && (
              <p className={`text-sm text-center py-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                No cards match this filter.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
