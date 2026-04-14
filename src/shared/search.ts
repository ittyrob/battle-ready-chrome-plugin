import Fuse, { type IFuseOptions, type FuseResult } from 'fuse.js';
import type { BattleCard } from './types';

const fuseOptions: IFuseOptions<BattleCard> = {
  threshold: 0.4,
  includeScore: true,
  includeMatches: true,
  keys: [
    { name: 'title', weight: 2 },
    { name: 'objection', weight: 2 },
    { name: 'tags', weight: 1.5 },
    { name: 'responseFramework', weight: 1 },
    { name: 'keyDifferentiators', weight: 1 },
    { name: 'category', weight: 1 },
    { name: 'competitor', weight: 1.5 },
  ],
};

let fuseInstance: Fuse<BattleCard> | null = null;

export function buildSearchIndex(cards: BattleCard[]): void {
  const active = cards.filter((c) => !c.isArchived);
  fuseInstance = new Fuse(active, fuseOptions);
}

export function searchCards(query: string): FuseResult<BattleCard>[] {
  if (!fuseInstance) return [];
  if (!query.trim()) return [];
  return fuseInstance.search(query);
}

export function getSearchInstance(): Fuse<BattleCard> | null {
  return fuseInstance;
}
