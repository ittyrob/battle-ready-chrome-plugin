import { useState, useCallback } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../../shared/utils';
import { useStore } from '../../shared/store';

interface Props {
  text: string;
  label?: string;
  variant?: 'icon' | 'button';
}

export function CopyButton({ text, label, variant = 'icon' }: Props) {
  const [copied, setCopied] = useState(false);
  const { showToast, theme } = useStore();
  const isDark = theme === 'dark';

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      showToast('Copied!');
      setTimeout(() => setCopied(false), 1500);
    }
  }, [text, showToast]);

  if (variant === 'button') {
    return (
      <button
        onClick={handleCopy}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
          copied
            ? isDark
              ? 'bg-emerald-600/20 text-emerald-400'
              : 'bg-emerald-100 text-emerald-700'
            : isDark
            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            : 'bg-gray-100 text-slate-600 hover:bg-gray-200'
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        {label ?? (copied ? 'Copied!' : 'Copy')}
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={`p-1 rounded transition-colors ${
        copied
          ? isDark
            ? 'text-emerald-400'
            : 'text-emerald-600'
          : isDark
          ? 'text-slate-500 hover:text-slate-300'
          : 'text-slate-400 hover:text-slate-600'
      }`}
      title="Copy to clipboard"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}
