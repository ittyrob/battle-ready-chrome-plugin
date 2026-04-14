export function generateId(): string {
  return crypto.randomUUID();
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function nowISO(): string {
  return new Date().toISOString();
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

export function cardToPlainText(card: import('./types').BattleCard): string {
  const lines: string[] = [];
  lines.push(card.title);
  lines.push('='.repeat(card.title.length));
  lines.push('');

  lines.push(`Type: ${card.type.replace('_', ' ')}`);
  lines.push(`Category: ${card.category}`);
  if (card.tags.length) lines.push(`Tags: ${card.tags.join(', ')}`);
  if (card.competitor) lines.push(`Competitor: ${card.competitor}`);
  lines.push('');

  if (card.objection) {
    lines.push('THE OBJECTION');
    lines.push('===');
    lines.push(`"${card.objection}"`);
    lines.push('');
  }

  lines.push('RECOMMENDED RESPONSE');
  lines.push('===');
  lines.push(card.responseFramework);
  lines.push('');

  if (card.keyDifferentiators.length) {
    lines.push('KEY DIFFERENTIATORS');
    lines.push('===');
    card.keyDifferentiators.forEach((d) => lines.push(`• ${d}`));
    lines.push('');
  }

  if (card.proofPoints.length) {
    lines.push('PROOF POINTS');
    lines.push('===');
    card.proofPoints.forEach((p) => {
      const badge = p.type === 'stat' ? '[Stat]' : p.type === 'quote' ? '[Quote]' : '[Case Study]';
      lines.push(`${badge} ${p.text}${p.source ? ` — ${p.source}` : ''}`);
    });
    lines.push('');
  }

  if (card.avoidSaying.length) {
    lines.push('AVOID SAYING');
    lines.push('===');
    card.avoidSaying.forEach((a) => lines.push(`✗ ${a}`));
  }

  return lines.join('\n');
}

export function truncate(str: string, len: number): string {
  if (str.length <= len) return str;
  return str.slice(0, len).trimEnd() + '…';
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getTypeBadgeColor(type: string): { bg: string; text: string } {
  switch (type) {
    case 'competitor':
      return { bg: 'bg-blue-500/20', text: 'text-blue-400' };
    case 'objection':
      return { bg: 'bg-amber-500/20', text: 'text-amber-400' };
    case 'feature_comparison':
      return { bg: 'bg-emerald-500/20', text: 'text-emerald-400' };
    default:
      return { bg: 'bg-gray-500/20', text: 'text-gray-400' };
  }
}

export function getTypeBadgeColorLight(type: string): { bg: string; text: string } {
  switch (type) {
    case 'competitor':
      return { bg: 'bg-blue-100', text: 'text-blue-700' };
    case 'objection':
      return { bg: 'bg-amber-100', text: 'text-amber-700' };
    case 'feature_comparison':
      return { bg: 'bg-emerald-100', text: 'text-emerald-700' };
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-700' };
  }
}

export function typeLabel(type: string): string {
  switch (type) {
    case 'competitor': return 'Competitor';
    case 'objection': return 'Objection';
    case 'feature_comparison': return 'Feature Comparison';
    default: return type;
  }
}
