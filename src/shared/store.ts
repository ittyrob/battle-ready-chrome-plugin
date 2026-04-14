import { create } from 'zustand';
import type { BattleCard, Tag } from './types';
import * as storage from './storage';
import { buildSearchIndex, searchCards } from './search';
import { seedCards, seedTags } from './seedData';
import type { FuseResult } from 'fuse.js';

interface AppState {
  cards: BattleCard[];
  tags: Tag[];
  searchQuery: string;
  searchResults: FuseResult<BattleCard>[];
  selectedCard: BattleCard | null;
  isLoading: boolean;
  theme: 'dark' | 'light';
  toastMessage: string | null;

  // Actions
  init: () => Promise<void>;
  setSearchQuery: (q: string) => void;
  selectCard: (card: BattleCard | null) => void;
  addCard: (card: BattleCard) => Promise<void>;
  updateCard: (card: BattleCard) => Promise<void>;
  deleteCard: (id: string) => Promise<void>;
  deleteCards: (ids: string[]) => Promise<void>;
  archiveCard: (id: string) => Promise<void>;
  archiveCards: (ids: string[]) => Promise<void>;
  addTag: (tag: Tag) => Promise<void>;
  updateTag: (tag: Tag) => Promise<void>;
  deleteTag: (id: string) => Promise<void>;
  importCards: (cards: BattleCard[]) => Promise<void>;
  toggleTheme: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
  refreshCards: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  cards: [],
  tags: [],
  searchQuery: '',
  searchResults: [],
  selectedCard: null,
  isLoading: true,
  theme: 'dark',
  toastMessage: null,

  init: async () => {
    const initialized = await storage.isInitialized();
    if (!initialized) {
      await storage.saveCards(seedCards);
      await storage.saveTags(seedTags);
      await storage.markInitialized();
    }

    const { cards, tags } = await storage.initFromChromeStorage();
    const finalCards = cards.length > 0 ? cards : seedCards;
    const finalTags = tags.length > 0 ? tags : seedTags;

    buildSearchIndex(finalCards);

    const saved = await chrome.storage.local.get('theme');
    const theme = saved.theme === 'light' ? 'light' : 'dark';

    set({ cards: finalCards, tags: finalTags, isLoading: false, theme });
  },

  setSearchQuery: (q: string) => {
    const results = q.trim() ? searchCards(q) : [];
    set({ searchQuery: q, searchResults: results });
  },

  selectCard: (card) => set({ selectedCard: card }),

  addCard: async (card) => {
    await storage.saveCard(card);
    const cards = await storage.getAllCards();
    buildSearchIndex(cards);
    const { searchQuery } = get();
    const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
    set({ cards, searchResults });
  },

  updateCard: async (card) => {
    await storage.saveCard(card);
    const cards = await storage.getAllCards();
    buildSearchIndex(cards);
    const { searchQuery, selectedCard } = get();
    const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
    set({
      cards,
      searchResults,
      selectedCard: selectedCard?.id === card.id ? card : selectedCard,
    });
  },

  deleteCard: async (id) => {
    await storage.deleteCard(id);
    const cards = await storage.getAllCards();
    buildSearchIndex(cards);
    const { searchQuery, selectedCard } = get();
    const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
    set({
      cards,
      searchResults,
      selectedCard: selectedCard?.id === id ? null : selectedCard,
    });
  },

  deleteCards: async (ids) => {
    await storage.deleteCards(ids);
    const cards = await storage.getAllCards();
    buildSearchIndex(cards);
    const { searchQuery } = get();
    const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
    set({ cards, searchResults, selectedCard: null });
  },

  archiveCard: async (id) => {
    const cards = get().cards;
    const card = cards.find((c) => c.id === id);
    if (card) {
      const updated = { ...card, isArchived: !card.isArchived };
      await storage.saveCard(updated);
      const all = await storage.getAllCards();
      buildSearchIndex(all);
      const { searchQuery } = get();
      const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
      set({ cards: all, searchResults });
    }
  },

  archiveCards: async (ids) => {
    const cards = get().cards;
    for (const id of ids) {
      const card = cards.find((c) => c.id === id);
      if (card) {
        await storage.saveCard({ ...card, isArchived: true });
      }
    }
    const all = await storage.getAllCards();
    buildSearchIndex(all);
    const { searchQuery } = get();
    const searchResults = searchQuery.trim() ? searchCards(searchQuery) : [];
    set({ cards: all, searchResults });
  },

  addTag: async (tag) => {
    await storage.saveTag(tag);
    const tags = await storage.getAllTags();
    set({ tags });
  },

  updateTag: async (tag) => {
    await storage.saveTag(tag);
    const tags = await storage.getAllTags();
    set({ tags });
  },

  deleteTag: async (id) => {
    const tags = get().tags;
    const tag = tags.find((t) => t.id === id);
    if (tag) {
      await storage.removeTagFromAllCards(tag.name);
      await storage.deleteTag(id);
      const [newTags, newCards] = await Promise.all([
        storage.getAllTags(),
        storage.getAllCards(),
      ]);
      buildSearchIndex(newCards);
      set({ tags: newTags, cards: newCards });
    }
  },

  importCards: async (cards) => {
    await storage.saveCards(cards);
    const all = await storage.getAllCards();
    buildSearchIndex(all);
    set({ cards: all });
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    chrome.storage.local.set({ theme: next });
    set({ theme: next });
  },

  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => {
      set((s) => (s.toastMessage === msg ? { toastMessage: null } : {}));
    }, 1500);
  },

  clearToast: () => set({ toastMessage: null }),

  refreshCards: async () => {
    const cards = await storage.getAllCards();
    const tags = await storage.getAllTags();
    buildSearchIndex(cards);
    set({ cards, tags });
  },
}));
