import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { HistoryItem } from "@/types";

interface UserState {
  username: string;
  avatar: string;
  isLogin: boolean;
  membership: "guest" | "normal" | "vip";
  points: number;
  favorites: { stories: string[]; battles: string[] };
  history: HistoryItem[];
  login: (username: string) => void;
  logout: () => void;
  upgradeToVip: () => void;
  toggleFavoriteStory: (id: string) => void;
  toggleFavoriteBattle: (id: string) => void;
  addHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      username: "",
      avatar: "",
      isLogin: false,
      membership: "guest",
      points: 0,
      favorites: { stories: [], battles: [] },
      history: [],
      login: (username: string) =>
        set({
          username,
          isLogin: true,
          membership: "normal",
          points: 100,
          avatar: "",
        }),
      logout: () =>
        set({
          username: "",
          avatar: "",
          isLogin: false,
          membership: "guest",
          points: 0,
        }),
      upgradeToVip: () => set({ membership: "vip", points: 500 }),
      toggleFavoriteStory: (id: string) =>
        set((s) => {
          const has = s.favorites.stories.includes(id);
          return {
            favorites: {
              ...s.favorites,
              stories: has
                ? s.favorites.stories.filter((x) => x !== id)
                : [...s.favorites.stories, id],
            },
          };
        }),
      toggleFavoriteBattle: (id: string) =>
        set((s) => {
          const has = s.favorites.battles.includes(id);
          return {
            favorites: {
              ...s.favorites,
              battles: has
                ? s.favorites.battles.filter((x) => x !== id)
                : [...s.favorites.battles, id],
            },
          };
        }),
      addHistory: (item: HistoryItem) =>
        set((s) => ({
          history: [
            item,
            ...s.history.filter((h) => h.id !== item.id),
          ].slice(0, 30),
        })),
      clearHistory: () => set({ history: [] }),
    }),
    { name: "history-war-user" }
  )
);
