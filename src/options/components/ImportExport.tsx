import { useState, useRef } from 'react';
import { Download, Upload, FileJson, FileSpreadsheet, AlertTriangle } from 'lucide-react';
import type { BattleCard } from '../../shared/types';
import { useStore } from '../../shared/store';
import { generateId, nowISO } from '../../shared/utils';

export function ImportExport() {
  const { cards, importCards, showToast, theme } = useStore();
  const isDark = theme === 'dark';
  const fileInputRef = useRef<HTMLInputElement>(null);
  const csvInputRef = useRef<HTMLInputElement>(null);

  const [importPreview, setImportPreview] = useState<BattleCard[] | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [mergeConflicts, setMergeConflicts] = useState<{ card: BattleCard; action: 'replace' | 'skip' }[]>([]);

  const activeCards = cards.filter((c) => !c.isArchived);

  // --- Export JSON ---
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(activeCards, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `battleready-cards-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${activeCards.length} cards as JSON`);
  };

  // --- Export CSV ---
  const exportCSV = () => {
    const headers = ['title', 'type', 'category', 'tags', 'competitor', 'objection', 'responseFramework', 'keyDifferentiators', 'avoidSaying', 'createdBy'];
    const rows = activeCards.map((c) => [
      csvEscape(c.title),
      csvEscape(c.type),
      csvEscape(c.category),
      csvEscape(c.tags.join(';')),
      csvEscape(c.competitor ?? ''),
      csvEscape(c.objection ?? ''),
      csvEscape(c.responseFramework),
      csvEscape(c.keyDifferentiators.join(';')),
      csvEscape(c.avoidSaying.join(';')),
      csvEscape(c.createdBy),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `battleready-cards-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${activeCards.length} cards as CSV`);
  };

  function csvEscape(val: string): string {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  }

  // --- Import JSON ---
  const handleJSONImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (!Array.isArray(data)) {
          setImportErrors(['File must contain a JSON array of battle cards.']);
          return;
        }
        const errors: string[] = [];
        const valid: BattleCard[] = [];
        data.forEach((item: unknown, i: number) => {
          const card = item as Record<string, unknown>;
          if (!card.title || typeof card.title !== 'string') {
            errors.push(`Card ${i + 1}: missing or invalid title`);
            return;
          }
          if (!card.type || !['competitor', 'objection', 'feature_comparison'].includes(card.type as string)) {
            errors.push(`Card ${i + 1}: invalid type "${card.type}"`);
            return;
          }
          if (!card.responseFramework || typeof card.responseFramework !== 'string') {
            errors.push(`Card ${i + 1}: missing responseFramework`);
            return;
          }
          valid.push({
            id: (card.id as string) ?? generateId(),
            type: card.type as BattleCard['type'],
            title: card.title as string,
            category: (card.category as string) ?? '',
            tags: Array.isArray(card.tags) ? card.tags : [],
            competitor: (card.competitor as string) ?? undefined,
            objection: (card.objection as string) ?? undefined,
            responseFramework: card.responseFramework as string,
            keyDifferentiators: Array.isArray(card.keyDifferentiators) ? card.keyDifferentiators : [],
            proofPoints: Array.isArray(card.proofPoints) ? card.proofPoints : [],
            avoidSaying: Array.isArray(card.avoidSaying) ? card.avoidSaying : [],
            lastUpdated: (card.lastUpdated as string) ?? nowISO(),
            createdBy: (card.createdBy as string) ?? '',
            isArchived: false,
          });
        });

        setImportErrors(errors);
        if (valid.length > 0) {
          // Check for merge conflicts
          const conflicts = valid
            .map((c) => {
              const existing = activeCards.find((e) => e.title === c.title && e.type === c.type);
              return existing ? { card: c, action: 'replace' as const } : null;
            })
            .filter(Boolean) as typeof mergeConflicts;
          setMergeConflicts(conflicts);
          setImportPreview(valid);
        }
      } catch {
        setImportErrors(['Invalid JSON file. Please check the format.']);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // --- Import CSV ---
  const handleCSVImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = ev.target?.result as string;
        const lines = parseCSV(text);
        if (lines.length < 2) {
          setImportErrors(['CSV must have a header row and at least one data row.']);
          return;
        }
        const headers = lines[0].map((h) => h.trim().toLowerCase());
        const titleIdx = headers.indexOf('title');
        const typeIdx = headers.indexOf('type');
        const categoryIdx = headers.indexOf('category');
        const tagsIdx = headers.indexOf('tags');
        const competitorIdx = headers.indexOf('competitor');
        const objectionIdx = headers.indexOf('objection');
        const responseIdx = headers.indexOf('responseframework');
        const diffIdx = headers.indexOf('keydifferentiators');
        const avoidIdx = headers.indexOf('avoidsaying');
        const authorIdx = headers.indexOf('createdby');

        if (titleIdx === -1 || typeIdx === -1) {
          setImportErrors(['CSV must have "title" and "type" columns.']);
          return;
        }

        const errors: string[] = [];
        const valid: BattleCard[] = [];

        for (let i = 1; i < lines.length; i++) {
          const row = lines[i];
          if (row.length === 0 || (row.length === 1 && !row[0].trim())) continue;
          const title = row[titleIdx]?.trim();
          const type = row[typeIdx]?.trim();
          if (!title) { errors.push(`Row ${i + 1}: missing title`); continue; }
          if (!['competitor', 'objection', 'feature_comparison'].includes(type)) {
            errors.push(`Row ${i + 1}: invalid type "${type}"`);
            continue;
          }
          valid.push({
            id: generateId(),
            type: type as BattleCard['type'],
            title,
            category: row[categoryIdx]?.trim() ?? '',
            tags: tagsIdx >= 0 ? (row[tagsIdx] ?? '').split(';').map((t) => t.trim()).filter(Boolean) : [],
            competitor: competitorIdx >= 0 ? row[competitorIdx]?.trim() || undefined : undefined,
            objection: objectionIdx >= 0 ? row[objectionIdx]?.trim() || undefined : undefined,
            responseFramework: responseIdx >= 0 ? row[responseIdx]?.trim() ?? '' : '',
            keyDifferentiators: diffIdx >= 0 ? (row[diffIdx] ?? '').split(';').map((d) => d.trim()).filter(Boolean) : [],
            avoidSaying: avoidIdx >= 0 ? (row[avoidIdx] ?? '').split(';').map((a) => a.trim()).filter(Boolean) : [],
            proofPoints: [],
            lastUpdated: nowISO(),
            createdBy: authorIdx >= 0 ? row[authorIdx]?.trim() ?? '' : '',
            isArchived: false,
          });
        }

        setImportErrors(errors);
        if (valid.length > 0) {
          const conflicts = valid
            .map((c) => {
              const existing = activeCards.find((e) => e.title === c.title && e.type === c.type);
              return existing ? { card: c, action: 'replace' as const } : null;
            })
            .filter(Boolean) as typeof mergeConflicts;
          setMergeConflicts(conflicts);
          setImportPreview(valid);
        }
      } catch {
        setImportErrors(['Failed to parse CSV file.']);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  function parseCSV(text: string): string[][] {
    const rows: string[][] = [];
    let current: string[] = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          current.push(field);
          field = '';
        } else if (ch === '\n' || (ch === '\r' && text[i + 1] === '\n')) {
          current.push(field);
          field = '';
          rows.push(current);
          current = [];
          if (ch === '\r') i++;
        } else {
          field += ch;
        }
      }
    }
    if (field || current.length > 0) {
      current.push(field);
      rows.push(current);
    }
    return rows;
  }

  const handleConfirmImport = async () => {
    if (!importPreview) return;
    const skipTitles = new Set(
      mergeConflicts.filter((c) => c.action === 'skip').map((c) => `${c.card.title}::${c.card.type}`)
    );
    const toImport = importPreview.filter((c) => !skipTitles.has(`${c.title}::${c.type}`));
    // For replace conflicts, ensure the imported card gets the existing card's ID
    const finalCards = toImport.map((c) => {
      const existing = activeCards.find((e) => e.title === c.title && e.type === c.type);
      return existing ? { ...c, id: existing.id } : c;
    });
    await importCards(finalCards);
    showToast(`Imported ${finalCards.length} cards`);
    setImportPreview(null);
    setMergeConflicts([]);
    setImportErrors([]);
  };

  const cancelImport = () => {
    setImportPreview(null);
    setMergeConflicts([]);
    setImportErrors([]);
  };

  const sectionClass = `p-6 rounded-xl border ${isDark ? 'border-slate-800 bg-slate-900/30' : 'border-gray-200 bg-white'}`;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Export */}
      <div className={sectionClass}>
        <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          <Download className="w-4 h-4 inline mr-2" />
          Export Cards
        </h3>
        <p className={`text-xs mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Download all {activeCards.length} active cards.
        </p>
        <div className="flex gap-3">
          <button onClick={exportJSON} className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}>
            <FileJson className="w-4 h-4" />
            Export JSON
          </button>
          <button onClick={exportCSV} className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}>
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Import */}
      <div className={sectionClass}>
        <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          <Upload className="w-4 h-4 inline mr-2" />
          Import Cards
        </h3>
        <p className={`text-xs mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Upload a JSON or CSV file. For CSV, use semicolons to separate multiple values in tags, differentiators, and avoid-saying columns.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}
          >
            <FileJson className="w-4 h-4" />
            Import JSON
          </button>
          <button
            onClick={() => csvInputRef.current?.click()}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            Import CSV
          </button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleJSONImport} />
          <input ref={csvInputRef} type="file" accept=".csv" className="hidden" onChange={handleCSVImport} />
        </div>
      </div>

      {/* Import Errors */}
      {importErrors.length > 0 && (
        <div className={`p-4 rounded-xl border ${isDark ? 'border-amber-500/30 bg-amber-500/5' : 'border-amber-300 bg-amber-50'}`}>
          <div className={`flex items-center gap-2 mb-2 text-sm font-medium ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
            <AlertTriangle className="w-4 h-4" />
            Validation Warnings
          </div>
          <ul className={`text-xs space-y-1 ${isDark ? 'text-amber-300/70' : 'text-amber-600'}`}>
            {importErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Import Preview */}
      {importPreview && (
        <div className={sectionClass}>
          <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            Import Preview — {importPreview.length} cards
          </h3>

          {/* Merge conflicts */}
          {mergeConflicts.length > 0 && (
            <div className={`mb-4 p-3 rounded-lg ${isDark ? 'bg-amber-500/10' : 'bg-amber-50'}`}>
              <p className={`text-xs font-medium mb-2 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                {mergeConflicts.length} card{mergeConflicts.length > 1 ? 's' : ''} already exist:
              </p>
              {mergeConflicts.map((conflict, i) => (
                <div key={i} className="flex items-center justify-between gap-2 py-1">
                  <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {conflict.card.title} ({conflict.card.type})
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const next = [...mergeConflicts];
                        next[i] = { ...next[i], action: 'replace' };
                        setMergeConflicts(next);
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded ${
                        conflict.action === 'replace'
                          ? isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                          : isDark ? 'bg-slate-700 text-slate-400' : 'bg-gray-100 text-slate-500'
                      }`}
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => {
                        const next = [...mergeConflicts];
                        next[i] = { ...next[i], action: 'skip' };
                        setMergeConflicts(next);
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded ${
                        conflict.action === 'skip'
                          ? isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                          : isDark ? 'bg-slate-700 text-slate-400' : 'bg-gray-100 text-slate-500'
                      }`}
                    >
                      Skip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Card list preview */}
          <div className={`rounded-lg border overflow-hidden ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
            <table className="w-full">
              <thead className={isDark ? 'bg-slate-800/50' : 'bg-gray-50'}>
                <tr>
                  <th className={`px-3 py-2 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Title</th>
                  <th className={`px-3 py-2 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Type</th>
                  <th className={`px-3 py-2 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Category</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-slate-700' : 'divide-gray-100'}`}>
                {importPreview.slice(0, 20).map((card, i) => (
                  <tr key={i} className={isDark ? 'hover:bg-slate-800/30' : 'hover:bg-gray-50'}>
                    <td className={`px-3 py-2 text-sm ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{card.title}</td>
                    <td className={`px-3 py-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{card.type}</td>
                    <td className={`px-3 py-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{card.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {importPreview.length > 20 && (
              <p className={`px-3 py-2 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                ...and {importPreview.length - 20} more
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button onClick={cancelImport} className={`px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}>
              Cancel
            </button>
            <button onClick={handleConfirmImport} className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
              Import All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
