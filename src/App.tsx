import { AppShell } from '@/components/layout/AppShell';
import { Compare } from '@/features/compare/Compare';
import { Market } from '@/features/market/Market';
import { Portfolio } from '@/features/portfolio/Portfolio';
import { useAppStore } from '@/stores/app-store';

export default function App() {
  const view = useAppStore((state) => state.view);

  return (
    <AppShell>
      {view === 'portfolio' && <Portfolio />}
      {view === 'market' && <Market />}
      {view === 'compare' && <Compare />}
    </AppShell>
  );
}
