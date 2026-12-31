"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "devansh_portfolio_shortlist_v1";

export interface ProjectCartState {
  ids: string[];
  sheetOpen: boolean;
  attachedToInquiry: boolean;
}

const SERVER_SNAPSHOT: ProjectCartState = {
  ids: [],
  sheetOpen: false,
  attachedToInquiry: false,
};

let cachedState: ProjectCartState = SERVER_SNAPSHOT;
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function hydrateFromStorageOnMount() {
  if (initializedFromStorage || typeof window === "undefined") return;
  initializedFromStorage = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const validIds = Array.from(
        new Set(parsed.filter((item): item is string => typeof item === "string"))
      );
      if (validIds.length > 0) {
        cachedState = { ...cachedState, ids: validIds };
        notifyListeners();
      }
    }
  } catch {
    // Ignore storage read errors in restricted browser contexts
  }
}

function persistIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore quota or private mode storage write errors
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!initializedFromStorage && typeof window !== "undefined") {
    queueMicrotask(hydrateFromStorageOnMount);
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    try {
      const nextIds = event.newValue ? (JSON.parse(event.newValue) as unknown) : [];
      if (Array.isArray(nextIds)) {
        const clean = Array.from(
          new Set(nextIds.filter((item): item is string => typeof item === "string"))
        );
        cachedState = { ...cachedState, ids: clean };
        notifyListeners();
      }
    } catch {
      // Ignore malformed external updates
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): ProjectCartState {
  return cachedState;
}

function getServerSnapshot(): ProjectCartState {
  return SERVER_SNAPSHOT;
}

export const projectCartActions = {
  toggleProject(projectId: string) {
    const exists = cachedState.ids.includes(projectId);
    const nextIds = exists
      ? cachedState.ids.filter((id) => id !== projectId)
      : [...cachedState.ids, projectId];
    cachedState = { ...cachedState, ids: nextIds };
    persistIds(nextIds);
    notifyListeners();
  },

  addProjects(projectIds: string[]) {
    const nextIds = Array.from(new Set([...cachedState.ids, ...projectIds]));
    cachedState = { ...cachedState, ids: nextIds };
    persistIds(nextIds);
    notifyListeners();
  },

  removeProject(projectId: string) {
    const nextIds = cachedState.ids.filter((id) => id !== projectId);
    cachedState = {
      ...cachedState,
      ids: nextIds,
      attachedToInquiry: nextIds.length > 0 ? cachedState.attachedToInquiry : false,
    };
    persistIds(nextIds);
    notifyListeners();
  },

  clearCart() {
    cachedState = { ...cachedState, ids: [], attachedToInquiry: false };
    persistIds([]);
    notifyListeners();
  },

  openSheet() {
    if (cachedState.sheetOpen) return;
    cachedState = { ...cachedState, sheetOpen: true };
    notifyListeners();
  },

  closeSheet() {
    if (!cachedState.sheetOpen) return;
    cachedState = { ...cachedState, sheetOpen: false };
    notifyListeners();
  },

  toggleSheet() {
    cachedState = { ...cachedState, sheetOpen: !cachedState.sheetOpen };
    notifyListeners();
  },

  attachToInquiry() {
    cachedState = { ...cachedState, sheetOpen: false, attachedToInquiry: true };
    notifyListeners();
  },

  detachFromInquiry() {
    if (!cachedState.attachedToInquiry) return;
    cachedState = { ...cachedState, attachedToInquiry: false };
    notifyListeners();
  },
};

export function useProjectCart() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    selectedIds: state.ids,
    count: state.ids.length,
    sheetOpen: state.sheetOpen,
    attachedToInquiry: state.attachedToInquiry,
    ...projectCartActions,
  };
}
