import { motion } from 'framer-motion';
import { Globe2, MoonStar } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/layout/Navigation';
import { WalletConnect } from '@/features/wallet/WalletConnect';
import { useAppStore } from '@/stores/app-store';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { lang, setLang } = useAppStore();

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#164e63,transparent_34%),linear-gradient(135deg,#050816,#0f172a_55%,#111827)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-teal-300 p-2 text-slate-950">
              <Globe2 />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">RWA Pulse</h1>
              <p className="text-sm text-slate-400">Telegram Mini App for tokenized real-world assets</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={toggleTheme}>
              <MoonStar className="h-4 w-4" />
              Theme
            </Button>
            <Button variant="secondary" onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}>
              {lang.toUpperCase()}
            </Button>
            <WalletConnect />
          </div>
        </header>

        <section className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-6 md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-200">
              Portfolio-grade Super App
            </p>
            <h2 className="mt-3 max-w-3xl text-4xl font-bold md:text-6xl">
              Track RWA yield, TVL and risk in one Telegram-native dashboard.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              Demo-ready analytics for Ondo, Maple, Centrifuge, Goldfinch, Backed and other tokenized asset
              protocols with realistic mock data and API-ready architecture.
            </p>
          </motion.div>
        </section>

        <Navigation />
        {children}
      </div>
    </main>
  );
}
