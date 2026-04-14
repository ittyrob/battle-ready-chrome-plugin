import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import type { Tag } from '../../shared/types';
import { useStore } from '../../shared/store';
import { DeleteConfirm } from './DeleteConfirm';
import { generateId } from '../../shared/utils';

export function TagManager() {
  const { tags, cards, addTag, updateTag, deleteTag, showToast, theme } = useStore();
  const isDark = theme === 'dark';

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('#6366f1');
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState('#6366f1');
  const [deleteConfirm, setDeleteConfirm] = useState<Tag | null>(null);

  const activeCards = cards.filter((c) => !c.isArchived);

  const tagUsageCount = (name: string) => activeCards.filter((c) => c.tags.includes(name)).length;

  const handleCreate = async () => {
    if (!newName.trim()) return;
    if (tags.some((t) => t.name.toLowerCase() === newName.trim().toLowerCase())) {
      showToast('Tag already exists');
      return;
    }
    await addTag({ id: generateId(), name: newName.trim().toLowerCase(), color: newColor });
    showToast('Tag created');
    setNewName('');
    setNewColor('#6366f1');
  };

  const startEdit = (tag: Tag) => {
    setEditingId(tag.id);
    setEditName(tag.name);
    setEditColor(tag.color);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = async () => {
    if (!editingId || !editName.trim()) return;
    const oldTag = tags.find((t) => t.id === editingId);
    if (!oldTag) return;

    // If name changed, update all cards with old name
    if (oldTag.name !== editName.trim().toLowerCase()) {
      // Handled by updating the tag and cards will reference by name
      // We need to update cards that use the old name
      const cardsToUpdate = activeCards.filter((c) => c.tags.includes(oldTag.name));
      for (const card of cardsToUpdate) {
        const updatedCard = {
          ...card,
          tags: card.tags.map((t) => (t === oldTag.name ? editName.trim().toLowerCase() : t)),
        };
        await useStore.getState().updateCard(updatedCard);
      }
    }

    await updateTag({ id: editingId, name: editName.trim().toLowerCase(), color: editColor });
    showToast('Tag updated');
    setEditingId(null);
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    await deleteTag(deleteConfirm.id);
    showToast(`Tag "${deleteConfirm.name}" deleted`);
    setDeleteConfirm(null);
  };

  const colors = ['#6366f1', '#3b82f6', '#06b6d4', '#14b8a6', '#22c55e', '#84cc16', '#f59e0b', '#f97316', '#ef4444', '#ec4899', '#a855f7', '#64748b'];

  const inputClass = `px-3 py-2 text-sm rounded-lg outline-none ${
    isDark
      ? 'bg-slate-800 text-slate-100 border border-slate-700 focus:ring-2 focus:ring-indigo-500/50'
      : 'bg-white text-slate-800 border border-gray-200 focus:ring-2 focus:ring-indigo-500/30'
  }`;

  return (
    <div className="max-w-2xl">
      <h2 className={`text-lg font-bold mb-6 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Tag Manager</h2>

      {/* Create new tag */}
      <div className={`p-4 rounded-xl border mb-6 ${isDark ? 'border-slate-800 bg-slate-900/30' : 'border-gray-200 bg-white'}`}>
        <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Create New Tag</h3>
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              className={`${inputClass} w-full`}
              placeholder="e.g., pricing"
            />
          </div>
          <div>
            <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Color</label>
            <div className="flex gap-1">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setNewColor(c)}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${newColor === c ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <button
            onClick={handleCreate}
            disabled={!newName.trim()}
            className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Create
          </button>
        </div>
      </div>

      {/* Tag list */}
      <div className={`rounded-xl border overflow-hidden ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
        <table className="w-full">
          <thead className={isDark ? 'bg-slate-800/50' : 'bg-gray-50'}>
            <tr>
              <th className={`px-4 py-3 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Tag</th>
              <th className={`px-4 py-3 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Color</th>
              <th className={`px-4 py-3 text-left text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Used By</th>
              <th className={`px-4 py-3 text-right text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Actions</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-gray-100'}`}>
            {tags.map((tag) => (
              <tr key={tag.id} className={isDark ? 'hover:bg-slate-800/30' : 'hover:bg-gray-50'}>
                <td className="px-4 py-3">
                  {editingId === tag.id ? (
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className={`${inputClass} w-full`} autoFocus />
                  ) : (
                    <span
                      className="text-sm px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: `${tag.color}20`, color: tag.color }}
                    >
                      {tag.name}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {editingId === tag.id ? (
                    <div className="flex gap-1">
                      {colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => setEditColor(c)}
                          className={`w-5 h-5 rounded-full border-2 ${editColor === c ? 'border-white' : 'border-transparent'}`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full" style={{ backgroundColor: tag.color }} />
                  )}
                </td>
                <td className={`px-4 py-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {tagUsageCount(tag.name)} card{tagUsageCount(tag.name) !== 1 ? 's' : ''}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    {editingId === tag.id ? (
                      <>
                        <button onClick={saveEdit} className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-emerald-400' : 'hover:bg-gray-200 text-emerald-600'}`}>
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={cancelEdit} className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-200 text-slate-500'}`}>
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(tag)} className={`p-1.5 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-200 text-slate-500'}`}>
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(tag)}
                          className={`p-1.5 rounded ${isDark ? 'hover:bg-red-500/20 text-slate-400 hover:text-red-400' : 'hover:bg-red-100 text-slate-500 hover:text-red-600'}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {tags.length === 0 && (
              <tr>
                <td colSpan={4} className={`px-4 py-8 text-center text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  No tags created yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {deleteConfirm && (
        <DeleteConfirm
          title="Delete Tag"
          message={`Delete "${deleteConfirm.name}"? This will remove it from ${tagUsageCount(deleteConfirm.name)} card${tagUsageCount(deleteConfirm.name) !== 1 ? 's' : ''}.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}
