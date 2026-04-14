import type { FuseResult } from 'fuse.js';
import type { BattleCard } from '../../shared/types';
import { useStore } from '../../shared/store';
import { truncate, getTypeBadgeColor, getTypeBadgeColorLight, typeLabel } from '../../shared/utils';

interface Props {
  results: FuseResult<BattleCard>[];
}

export function CardList({ results }: Props) {
  const { selectCard, theme, tags } = useStore();
  const isDark = theme === 'dark';

  const getMatchingTags = (result: FuseResult<BattleCard>) => {
    const matchedKeys = result.matches?.map((m) => m.key) ?? [];
    if (matchedKeys.includes('tags')) {
      return result.item.tags;
    }
    return [];
  };

  return (
    <div className="p-2 space-y-1">
      <div className={`px-2 py-1 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        {results.length} result{results.length !== 1 ? 's' : ''}
      </div>
      {results.map((result) => {
        const card = result.item;
        const badge = isDark ? getTypeBadgeColor(card.type) : getTypeBadgeColorLight(card.type);
        const highlightedTags = getMatchingTags(result);
        return (
          <button
            key={card.id}
            onClick={() => selectCard(card)}
            className={`w-full text-left p-3 rounded-lg card-transition ${
              isDark
                ? 'hover:bg-slate-800/80 active:bg-slate-800'
                : 'hover:bg-gray-100 active:bg-gray-200 border border-transparent hover:border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className={`text-sm font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {card.title}
              </h3>
              <span className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                {typeLabel(card.type)}
              </span>
            </div>
            <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              {card.category}
            </div>
            <p className={`text-xs mt-1.5 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {truncate(card.responseFramework.replace(/[*#_`]/g, ''), 80)}
            </p>
            {highlightedTags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {highlightedTags.map((t) => {
                  const tagObj = tags.find((tg) => tg.name === t);
                  return (
                    <span
                      key={t}
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: tagObj ? `${tagObj.color}20` : isDark ? '#334155' : '#e2e8f0',
                        color: tagObj?.color ?? (isDark ? '#94a3b8' : '#64748b'),
                      }}
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
