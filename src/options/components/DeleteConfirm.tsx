import { AlertTriangle, X } from 'lucide-react';
import { useStore } from '../../shared/store';

interface Props {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirm({ title, message, onConfirm, onCancel }: Props) {
  const isDark = useStore((s) => s.theme) === 'dark';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className={`w-full max-w-md rounded-xl p-6 shadow-2xl ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-full ${isDark ? 'bg-red-500/20' : 'bg-red-100'}`}>
            <AlertTriangle className={`w-5 h-5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{title}</h3>
              <button onClick={onCancel} className={`p-1 rounded ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-100 text-slate-500'}`}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`mt-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className={`px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
