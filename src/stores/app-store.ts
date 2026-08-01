import { create } from 'zustand';

type View = 'portfolio' | 'market' | 'compare';
type Lang = 'en' | 'ru';
interface AppState { view: View; lang: Lang; search: string; setView: (view: View) => void; setLang: (lang: Lang) => void; setSearch: (search: string) => void; }
export const useAppStore = create<AppState>((set) => ({ view: 'portfolio', lang: 'en', search: '', setView: (view) => set({ view }), setLang: (lang) => set({ lang }), setSearch: (search) => set({ search }) }));
