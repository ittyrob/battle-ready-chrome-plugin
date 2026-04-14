import { ArrowLeft, AlertTriangle, BarChart3, Quote, BookOpen } from 'lucide-react';
import type { BattleCard } from '../../shared/types';
import { useStore } from '../../shared/store';
import { CopyButton } from './CopyButton';
import { formatDate, cardToPlainText, getTypeBadgeColor, getTypeBadgeColorLight, typeLabel } from '../../shared/utils';

interface Props {
  card: BattleCard;
  onBack: () => void;
}

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="px-1 py-0.5 rounded bg-slate-700/50 text-xs">$1</code>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');
}

function proofPointIcon(type: string) {
  switch (type) {
    case 'stat':
      return <BarChart3 className="w-3 h-3" />;
    case 'quote':
      return <Quote className="w-3 h-3" />;
    case 'case_study':
      return <BookOpen className="w-3 h-3" />;
    default:
      return null;
  }
}

function proofPointLabel(type: string) {
  switch (type) {
    case 'stat': return 'Stat';
    case 'quote': return 'Quote';
    case 'case_study': return 'Case Study';
    default: return type;
  }
}

export function CardViewer({ card, onBack }: Props) {
  const { theme, tags: allTags } = useStore();
  const isDark = theme === 'dark';
  const badge = isDark ? getTypeBadgeColor(card.type) : getTypeBadgeColorLight(card.type);

  const sectionClass = `rounded-lg p-3 ${isDark ? 'bg-slate-800/40' : 'bg-white border border-gray-200'}`;
  const sectionHeaderClass = `flex items-center justify-between mb-2`;
  const sectionTitleClass = `text-xs font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`;

  return (
    <div className="p-3 space-y-3 pb-8">
      {/* Back button */}
      <button
        onClick={onBack}
        className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'} transition-colors`}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to results
      </button>

      {/* Header */}
      <div className={sectionClass}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                {typeLabel(card.type)}
              </span>
              <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                Updated {formatDate(card.lastUpdated)}
              </span>
            </div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {card.title}
            </h2>
            <div className="flex flex-wrap gap-1 mt-2">
              {card.tags.map((t) => {
                const tagObj = allTags.find((tg) => tg.name === t);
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
          </div>
          <CopyButton text={cardToPlainText(card)} variant="button" label="Copy All" />
        </div>
      </div>

      {/* Objection */}
      {card.objection && (
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <span className={sectionTitleClass}>The Objection</span>
            <CopyButton text={card.objection} />
          </div>
          <p className={`text-sm italic ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            "{card.objection}"
          </p>
        </div>
      )}

      {/* Recommended Response */}
      <div className={sectionClass}>
        <div className={sectionHeaderClass}>
          <span className={sectionTitleClass}>Recommended Response</span>
          <CopyButton text={card.responseFramework} />
        </div>
        <div
          className={`text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}
          dangerouslySetInnerHTML={{ __html: renderMarkdown(card.responseFramework) }}
        />
      </div>

      {/* Key Differentiators */}
      {card.keyDifferentiators.length > 0 && (
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <span className={sectionTitleClass}>Key Differentiators</span>
            <CopyButton text={card.keyDifferentiators.map((d) => `• ${d}`).join('\n')} />
          </div>
          <ul className={`space-y-1.5 border-l-2 pl-3 ${isDark ? 'border-indigo-500/30' : 'border-indigo-300'}`}>
            {card.keyDifferentiators.map((d, i) => (
              <li key={i} className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Proof Points */}
      {card.proofPoints.length > 0 && (
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <span className={sectionTitleClass}>Proof Points</span>
            <CopyButton
              text={card.proofPoints
                .map((p) => `[${proofPointLabel(p.type)}] ${p.text}${p.source ? ` — ${p.source}` : ''}`)
                .join('\n')}
            />
          </div>
          <div className="space-y-2">
            {card.proofPoints.map((pp, i) => (
              <div key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <span
                  className={`shrink-0 flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded mt-0.5 ${
                    pp.type === 'stat'
                      ? isDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-cyan-100 text-cyan-700'
                      : pp.type === 'quote'
                      ? isDark ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'
                      : isDark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  {proofPointIcon(pp.type)}
                  {proofPointLabel(pp.type)}
                </span>
                <div>
                  <span>{pp.text}</span>
                  {pp.source && (
                    <span className={`text-xs block mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      — {pp.source}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Avoid Saying */}
      {card.avoidSaying.length > 0 && (
        <div className={`rounded-lg p-3 ${isDark ? 'bg-red-500/5 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
          <div className={sectionHeaderClass}>
            <span className={`flex items-center gap-1.5 ${sectionTitleClass} ${isDark ? '!text-red-400' : '!text-red-600'}`}>
              <AlertTriangle className="w-3.5 h-3.5" />
              Avoid Saying
            </span>
            <CopyButton text={card.avoidSaying.map((a) => `✗ ${a}`).join('\n')} />
          </div>
          <ul className="space-y-1.5">
            {card.avoidSaying.map((a, i) => (
              <li key={i} className={`text-sm flex items-start gap-2 ${isDark ? 'text-red-300/80' : 'text-red-700'}`}>
                <span className="shrink-0 mt-0.5">✗</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
