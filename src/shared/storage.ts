import { openDB, type IDBPDatabase } from 'idb';
import type { BattleCard, Tag } from './types';

const DB_NAME = 'battleready';
const DB_VERSION = 1;
const CARDS_STORE = 'cards';
const TAGS_STORE = 'tags';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(CARDS_STORE)) {
          db.createObjectStore(CARDS_STORE, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(TAGS_STORE)) {
          db.createObjectStore(TAGS_STORE, { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

// --- Cards ---

export async function getAllCards(): Promise<BattleCard[]> {
  const db = await getDB();
  return db.getAll(CARDS_STORE);
}

export async function getCard(id: string): Promise<BattleCard | undefined> {
  const db = await getDB();
  return db.get(CARDS_STORE, id);
}

export async function saveCard(card: BattleCard): Promise<void> {
  const db = await getDB();
  await db.put(CARDS_STORE, card);
  await syncCardToChrome(card);
}

export async function saveCards(cards: BattleCard[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(CARDS_STORE, 'readwrite');
  for (const card of cards) {
    tx.store.put(card);
  }
  await tx.done;
  await syncAllCardsToChrome();
}

export async function deleteCard(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(CARDS_STORE, id);
  await syncAllCardsToChrome();
}

export async function deleteCards(ids: string[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(CARDS_STORE, 'readwrite');
  for (const id of ids) {
    tx.store.delete(id);
  }
  await tx.done;
  await syncAllCardsToChrome();
}

// --- Tags ---

export async function getAllTags(): Promise<Tag[]> {
  const db = await getDB();
  return db.getAll(TAGS_STORE);
}

export async function saveTag(tag: Tag): Promise<void> {
  const db = await getDB();
  await db.put(TAGS_STORE, tag);
  await syncAllTagsToChrome();
}

export async function deleteTag(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(TAGS_STORE, id);
  await syncAllTagsToChrome();
}

export async function saveTags(tags: Tag[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(TAGS_STORE, 'readwrite');
  for (const tag of tags) {
    tx.store.put(tag);
  }
  await tx.done;
  await syncAllTagsToChrome();
}

// --- Chrome Storage Sync Layer ---

async function syncCardToChrome(card: BattleCard): Promise<void> {
  const all = await getAllCards();
  await chrome.storage.local.set({ cards: all });
}

async function syncAllCardsToChrome(): Promise<void> {
  const all = await getAllCards();
  await chrome.storage.local.set({ cards: all });
}

async function syncAllTagsToChrome(): Promise<void> {
  const all = await getAllTags();
  await chrome.storage.local.set({ tags: all });
}

// --- Seed / Init ---

export async function isInitialized(): Promise<boolean> {
  const result = await chrome.storage.local.get('initialized');
  return result.initialized === true;
}

export async function markInitialized(): Promise<void> {
  await chrome.storage.local.set({ initialized: true });
}

export async function initFromChromeStorage(): Promise<{ cards: BattleCard[]; tags: Tag[] }> {
  const db = await getDB();
  let cards = await db.getAll(CARDS_STORE);
  let tags = await db.getAll(TAGS_STORE);

  if (cards.length === 0) {
    const result = await chrome.storage.local.get(['cards', 'tags']);
    if (result.cards?.length) {
      const tx = db.transaction(CARDS_STORE, 'readwrite');
      for (const c of result.cards) tx.store.put(c);
      await tx.done;
      cards = result.cards;
    }
    if (result.tags?.length) {
      const tx = db.transaction(TAGS_STORE, 'readwrite');
      for (const t of result.tags) tx.store.put(t);
      await tx.done;
      tags = result.tags;
    }
  }

  return { cards, tags };
}

// --- Remove tag from all cards ---

export async function removeTagFromAllCards(tagName: string): Promise<void> {
  const cards = await getAllCards();
  const updated = cards.filter((c) => c.tags.includes(tagName));
  for (const card of updated) {
    card.tags = card.tags.filter((t) => t !== tagName);
  }
  if (updated.length) {
    await saveCards(updated);
  }
}
