import { BarChart3, BriefcaseBusiness, GitCompareArrows } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore, type AppView } from '@/stores/app-store';

const navItems: Array<{ id: AppView; label: string; icon: typeof BriefcaseBusiness }> = [
  { id: 'portfolio', label: 'My Portfolio', icon: BriefcaseBusiness },
  { id: 'market', label: 'Market', icon: BarChart3 },
  { id: 'compare', label: 'Compare', icon: GitCompareArrows },
];

export function Navigation() {
  const { view, setView } = useAppStore();

  return (
    <nav className="sticky top-3 z-10 mb-6 flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 p-2 backdrop-blur">
      {navItems.map(({ id, label, icon: Icon }) => (
        <Button key={id} variant={view === id ? 'primary' : 'ghost'} onClick={() => setView(id)}>
          <Icon className="h-4 w-4" />
          {label}
        </Button>
      ))}
    </nav>
  );
}
