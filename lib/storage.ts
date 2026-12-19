import { DEFAULT_CHECKLIST_ITEMS } from "@/lib/defaults";
import { CheckSession, ChecklistItem, PhotoSetting } from "@/lib/types";

const ITEMS_KEY = "checkout:checklist-items";
const SESSIONS_KEY = "checkout:check-sessions";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? (JSON.parse(rawValue) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return true;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadChecklistItems(): ChecklistItem[] {
  const storedItems = readJson<ChecklistItem[] | null>(ITEMS_KEY, null);

  if (!storedItems) {
    saveChecklistItems(DEFAULT_CHECKLIST_ITEMS);
    return DEFAULT_CHECKLIST_ITEMS;
  }

  const items = isLegacyDefaultList(storedItems)
    ? DEFAULT_CHECKLIST_ITEMS
    : storedItems.map(normalizeChecklistItem);
  saveChecklistItems(items);
  return items;
}

export function saveChecklistItems(items: ChecklistItem[]) {
  writeJson(ITEMS_KEY, items);
}

export function loadSessions(): CheckSession[] {
  return readJson<CheckSession[]>(SESSIONS_KEY, []);
}

export function saveSessions(sessions: CheckSession[]) {
  return writeJson(SESSIONS_KEY, sessions);
}

export function addSession(session: CheckSession) {
  const sessions = [session, ...loadSessions()].slice(0, 20);

  if (saveSessions(sessions)) return sessions;

  const compactSessions = sessions.map((storedSession, index) =>
    index === 0
      ? storedSession
      : {
          ...storedSession,
          items: storedSession.items.map(stripPhotoFromItem)
        }
  );

  if (saveSessions(compactSessions)) return compactSessions;

  const currentSessionWithoutPhotos = {
    ...session,
    items: session.items.map(stripPhotoFromItem)
  };

  saveSessions([currentSessionWithoutPhotos]);
  return sessions;
}

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeChecklistItem(item: ChecklistItem & { photoSuggested?: boolean }) {
  const photoSetting: PhotoSetting =
    item.photoSetting ?? (item.photoSuggested ? "suggested" : "optional");

  return {
    id: item.id,
    label: item.label,
    photoSetting
  };
}

function isLegacyDefaultList(
  items: (ChecklistItem & { photoSuggested?: boolean })[]
) {
  const legacyIds = [
    "door-locked",
    "cooker-off",
    "windows-closed",
    "lights-off",
    "keys-wallet-phone"
  ];

  return (
    items.length === legacyIds.length &&
    items.every((item, index) => item.id === legacyIds[index])
  );
}

function stripPhotoFromItem(item: CheckSession["items"][number]) {
  return {
    itemId: item.itemId,
    label: item.label,
    checkedAt: item.checkedAt
  };
}
