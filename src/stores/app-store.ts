import { create } from 'zustand';

export type AppView = 'portfolio' | 'market' | 'compare';
export type AppLanguage = 'en' | 'ru';

interface AppState {
  view: AppView;
  lang: AppLanguage;
  search: string;
  setView: (view: AppView) => void;
  setLang: (lang: AppLanguage) => void;
  setSearch: (search: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  view: 'portfolio',
  lang: 'en',
  search: '',
  setView: (view) => set({ view }),
  setLang: (lang) => set({ lang }),
  setSearch: (search) => set({ search }),
}));
