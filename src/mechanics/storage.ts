import type { SaveState } from "../types";

const STORAGE_KEY = "aethoria_save";

export function saveGameRaw(state: SaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* storage full or unavailable */ }
}

export function loadGameRaw(): SaveState | null {
  try {
    const r = localStorage.getItem(STORAGE_KEY);
    return r ? JSON.parse(r) as SaveState : null;
  } catch {
    return null;
  }
}

export function deleteSaveRaw(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* ignore */ }
}

export function hasSaveRaw(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}
