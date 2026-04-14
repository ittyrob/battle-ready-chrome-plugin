import { useState } from 'react';
import { Plus, X, Eye, EyeOff } from 'lucide-react';
import type { BattleCard, ProofPoint, CardType } from '../../shared/types';
import { useStore } from '../../shared/store';
import { generateId, nowISO } from '../../shared/utils';

interface Props {
  card?: BattleCard;
  onDone: () => void;
}

const emptyCard: Omit<BattleCard, 'id' | 'lastUpdated'> = {
  type: 'objection',
  title: '',
  category: '',
  tags: [],
  competitor: '',
  objection: '',
  responseFramework: '',
  keyDifferentiators: [''],
  proofPoints: [],
  avoidSaying: [''],
  createdBy: '',
  isArchived: false,
};

export function CardForm({ card, onDone }: Props) {
  const { addCard, updateCard, showToast, theme, tags: allTags } = useStore();
  const isDark = theme === 'dark';
  const isEdit = !!card;

  const [form, setForm] = useState<Omit<BattleCard, 'id' | 'lastUpdated'>>(() =>
    card
      ? { ...card }
      : { ...emptyCard }
  );

  const [tagInput, setTagInput] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = <K extends keyof typeof form>(key: K, val: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => { const n = { ...prev }; delete n[key]; return n; });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.responseFramework.trim()) e.responseFramework = 'Response framework is required';
    if (form.keyDifferentiators.filter((d) => d.trim()).length === 0) e.keyDifferentiators = 'At least one differentiator is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const cleaned: BattleCard = {
      id: card?.id ?? generateId(),
      ...form,
      keyDifferentiators: form.keyDifferentiators.filter((d) => d.trim()),
      avoidSaying: form.avoidSaying.filter((a) => a.trim()),
      proofPoints: form.proofPoints.filter((p) => p.text.trim()),
      lastUpdated: nowISO(),
    };
    if (isEdit) {
      await updateCard(cleaned);
      showToast('Card updated');
    } else {
      await addCard(cleaned);
      showToast('Card created');
    }
    onDone();
  };

  const addDifferentiator = () => set('keyDifferentiators', [...form.keyDifferentiators, '']);
  const removeDifferentiator = (i: number) => set('keyDifferentiators', form.keyDifferentiators.filter((_, idx) => idx !== i));
  const updateDifferentiator = (i: number, val: string) => {
    const arr = [...form.keyDifferentiators];
    arr[i] = val;
    set('keyDifferentiators', arr);
  };

  const addAvoid = () => set('avoidSaying', [...form.avoidSaying, '']);
  const removeAvoid = (i: number) => set('avoidSaying', form.avoidSaying.filter((_, idx) => idx !== i));
  const updateAvoid = (i: number, val: string) => {
    const arr = [...form.avoidSaying];
    arr[i] = val;
    set('avoidSaying', arr);
  };

  const addProofPoint = () => set('proofPoints', [...form.proofPoints, { type: 'stat', text: '', source: '' }]);
  const removeProofPoint = (i: number) => set('proofPoints', form.proofPoints.filter((_, idx) => idx !== i));
  const updateProofPoint = (i: number, field: keyof ProofPoint, val: string) => {
    const arr = [...form.proofPoints];
    arr[i] = { ...arr[i], [field]: val } as ProofPoint;
    set('proofPoints', arr);
  };

  const addTag = (tag: string) => {
    const t = tag.trim().toLowerCase();
    if (t && !form.tags.includes(t)) {
      set('tags', [...form.tags, t]);
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => set('tags', form.tags.filter((t) => t !== tag));

  const existingTags = allTags.map((t) => t.name).filter((t) => !form.tags.includes(t));
  const filteredSuggestions = tagInput.trim()
    ? existingTags.filter((t) => t.includes(tagInput.toLowerCase()))
    : [];

  const inputClass = `w-full px-3 py-2 text-sm rounded-lg outline-none transition-shadow ${
    isDark
      ? 'bg-slate-800 text-slate-100 border border-slate-700 focus:ring-2 focus:ring-indigo-500/50'
      : 'bg-white text-slate-800 border border-gray-200 focus:ring-2 focus:ring-indigo-500/30'
  }`;
  const labelClass = `block text-xs font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`;
  const errorClass = 'text-xs text-red-400 mt-1';

  return (
    <div className="max-w-4xl">
      <h2 className={`text-lg font-bold mb-6 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        {isEdit ? 'Edit Card' : 'Create New Card'}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className={labelClass}>Title *</label>
            <input type="text" value={form.title} onChange={(e) => set('title', e.target.value)} className={inputClass} placeholder="e.g., vs. Salesforce or Too Expensive" />
            {errors.title && <p className={errorClass}>{errors.title}</p>}
          </div>

          {/* Type */}
          <div>
            <label className={labelClass}>Type</label>
            <select value={form.type} onChange={(e) => set('type', e.target.value as CardType)} className={inputClass}>
              <option value="competitor">Competitor</option>
              <option value="objection">Objection</option>
              <option value="feature_comparison">Feature Comparison</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className={labelClass}>Category</label>
            <input type="text" value={form.category} onChange={(e) => set('category', e.target.value)} className={inputClass} placeholder="e.g., Pricing, Competition, Timing" />
          </div>

          {/* Competitor */}
          {(form.type === 'competitor' || form.type === 'feature_comparison') && (
            <div>
              <label className={labelClass}>Competitor</label>
              <input type="text" value={form.competitor ?? ''} onChange={(e) => set('competitor', e.target.value)} className={inputClass} placeholder="e.g., Salesforce" />
            </div>
          )}

          {/* Objection */}
          {form.type === 'objection' && (
            <div>
              <label className={labelClass}>Objection (what the prospect says)</label>
              <input type="text" value={form.objection ?? ''} onChange={(e) => set('objection', e.target.value)} className={inputClass} placeholder="e.g., Your pricing is too high." />
            </div>
          )}

          {/* Created By */}
          <div>
            <label className={labelClass}>Created By</label>
            <input type="text" value={form.createdBy} onChange={(e) => set('createdBy', e.target.value)} className={inputClass} placeholder="e.g., Sales Enablement Team" />
          </div>

          {/* Tags */}
          <div>
            <label className={labelClass}>Tags</label>
            <div className="flex flex-wrap gap-1 mb-2">
              {form.tags.map((t) => {
                const tagObj = allTags.find((tg) => tg.name === t);
                return (
                  <span
                    key={t}
                    className="flex items-center gap-1 text-xs px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: tagObj ? `${tagObj.color}20` : isDark ? '#334155' : '#e2e8f0',
                      color: tagObj?.color ?? (isDark ? '#94a3b8' : '#64748b'),
                    }}
                  >
                    {t}
                    <button onClick={() => removeTag(t)} className="hover:opacity-70">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
            <div className="relative">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); }
                }}
                className={inputClass}
                placeholder="Type and press Enter to add a tag"
              />
              {filteredSuggestions.length > 0 && (
                <div className={`absolute z-10 top-full left-0 right-0 mt-1 rounded-lg shadow-lg border max-h-32 overflow-y-auto ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
                  {filteredSuggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => addTag(s)}
                      className={`w-full text-left px-3 py-1.5 text-sm ${isDark ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-100 text-slate-600'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Response Framework */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className={labelClass + ' !mb-0'}>Response Framework * (markdown supported)</label>
              <button onClick={() => setShowPreview(!showPreview)} className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'}`}>
                {showPreview ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                {showPreview ? 'Edit' : 'Preview'}
              </button>
            </div>
            {showPreview ? (
              <div
                className={`${inputClass} min-h-[200px] prose prose-sm max-w-none ${isDark ? 'prose-invert' : ''}`}
                dangerouslySetInnerHTML={{
                  __html: form.responseFramework
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.+?)\*/g, '<em>$1</em>')
                    .replace(/\n\n/g, '<br/><br/>')
                    .replace(/\n/g, '<br/>'),
                }}
              />
            ) : (
              <textarea
                value={form.responseFramework}
                onChange={(e) => set('responseFramework', e.target.value)}
                className={`${inputClass} min-h-[200px] resize-y`}
                placeholder="Write the recommended talk track here. Supports **bold** and *italics*."
              />
            )}
            {errors.responseFramework && <p className={errorClass}>{errors.responseFramework}</p>}
          </div>

          {/* Key Differentiators */}
          <div>
            <label className={labelClass}>Key Differentiators *</label>
            <div className="space-y-2">
              {form.keyDifferentiators.map((d, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={d}
                    onChange={(e) => updateDifferentiator(i, e.target.value)}
                    className={`${inputClass} flex-1`}
                    placeholder="Enter a key differentiator"
                  />
                  {form.keyDifferentiators.length > 1 && (
                    <button onClick={() => removeDifferentiator(i)} className={`p-2 rounded-lg ${isDark ? 'hover:bg-slate-700 text-slate-500' : 'hover:bg-gray-200 text-slate-400'}`}>
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button onClick={addDifferentiator} className={`mt-2 flex items-center gap-1 text-xs ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}>
              <Plus className="w-3 h-3" /> Add differentiator
            </button>
            {errors.keyDifferentiators && <p className={errorClass}>{errors.keyDifferentiators}</p>}
          </div>
        </div>
      </div>

      {/* Full-width sections */}
      <div className="mt-6 space-y-6">
        {/* Proof Points */}
        <div>
          <label className={labelClass}>Proof Points</label>
          <div className="space-y-3">
            {form.proofPoints.map((pp, i) => (
              <div key={i} className={`flex gap-3 p-3 rounded-lg ${isDark ? 'bg-slate-800/50' : 'bg-gray-50 border border-gray-200'}`}>
                <select
                  value={pp.type}
                  onChange={(e) => updateProofPoint(i, 'type', e.target.value)}
                  className={`${inputClass} w-32 shrink-0`}
                >
                  <option value="stat">Stat</option>
                  <option value="quote">Quote</option>
                  <option value="case_study">Case Study</option>
                </select>
                <input
                  type="text"
                  value={pp.text}
                  onChange={(e) => updateProofPoint(i, 'text', e.target.value)}
                  className={`${inputClass} flex-1`}
                  placeholder="Proof point text"
                />
                <input
                  type="text"
                  value={pp.source ?? ''}
                  onChange={(e) => updateProofPoint(i, 'source', e.target.value)}
                  className={`${inputClass} w-48 shrink-0`}
                  placeholder="Source (optional)"
                />
                <button onClick={() => removeProofPoint(i)} className={`p-2 rounded-lg ${isDark ? 'hover:bg-slate-700 text-slate-500' : 'hover:bg-gray-200 text-slate-400'}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={addProofPoint} className={`mt-2 flex items-center gap-1 text-xs ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}>
            <Plus className="w-3 h-3" /> Add proof point
          </button>
        </div>

        {/* Avoid Saying */}
        <div>
          <label className={labelClass}>Avoid Saying</label>
          <div className="space-y-2">
            {form.avoidSaying.map((a, i) => (
              <div key={i} className="flex gap-2">
                <input
                  type="text"
                  value={a}
                  onChange={(e) => updateAvoid(i, e.target.value)}
                  className={`${inputClass} flex-1`}
                  placeholder="Something reps should NOT say"
                />
                {form.avoidSaying.length > 1 && (
                  <button onClick={() => removeAvoid(i)} className={`p-2 rounded-lg ${isDark ? 'hover:bg-slate-700 text-slate-500' : 'hover:bg-gray-200 text-slate-400'}`}>
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button onClick={addAvoid} className={`mt-2 flex items-center gap-1 text-xs ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}>
            <Plus className="w-3 h-3" /> Add item
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-800">
        <button onClick={onDone} className={`px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}>
          Cancel
        </button>
        <button onClick={handleSubmit} className="px-6 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
          {isEdit ? 'Save Changes' : 'Create Card'}
        </button>
      </div>
    </div>
  );
}
