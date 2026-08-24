// store/ui.store.ts

import { create } from "zustand";

export type ViewMode = "grid" | "list";

export type SortOption =
  | "updated"
  | "created"
  | "title"
  | "oldest";

interface UIStore {
  searchQuery: string;
  viewMode: ViewMode;
  sortBy: SortOption;

  setSearchQuery: (query: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setSortBy: (sort: SortOption) => void;
  clearSearch: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  searchQuery: "",
  viewMode: "grid",
  sortBy: "updated",

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  setViewMode: (mode) => {
    set({ viewMode: mode });
  },

  setSortBy: (sort) => {
    set({ sortBy: sort });
  },

  clearSearch: () => {
    set({ searchQuery: "" });
  },
}));