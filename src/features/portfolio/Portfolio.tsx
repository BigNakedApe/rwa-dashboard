import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { positions } from '@/lib/mock-data';
import { formatCurrency, formatPercent } from '@/lib/utils';

export function Portfolio() {
  const totalValue = positions.reduce((sum, position) => sum + position.value, 0);
  const totalPnl = positions.reduce((sum, position) => sum + position.pnlUsd, 0);
  const blendedApy = positions.reduce((sum, position) => sum + position.apy * position.value, 0) / totalValue;

  return (
    <section className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-400">Portfolio value</p>
          <h2 className="mt-2 text-3xl font-bold">{formatCurrency(totalValue, false)}</h2>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Unrealized PnL</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-300">{formatCurrency(totalPnl, false)}</h2>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Blended APY</p>
          <h2 className="mt-2 text-3xl font-bold">{blendedApy.toFixed(2)}%</h2>
        </Card>
      </div>

      <Card>
        <h3 className="mb-4 font-semibold">My RWA positions</h3>
        <div className="space-y-3">
          {positions.map((position) => (
            <article
              key={position.id}
              className="grid gap-3 rounded-xl border border-white/10 bg-slate-950/40 p-4 md:grid-cols-6"
            >
              <div className="md:col-span-2">
                <p className="font-semibold">{position.protocol}</p>
                <p className="text-sm text-slate-400">{position.asset}</p>
              </div>
              <span>{position.amount.toLocaleString()}</span>
              <span>{formatCurrency(position.value, false)}</span>
              <span className="text-emerald-300">
                {formatCurrency(position.pnlUsd, false)} · {formatPercent(position.pnlPercent)}
              </span>
              <Badge>
                {position.apy}% APY · {position.chain}
              </Badge>
            </article>
          ))}
        </div>
      </Card>
    </section>
  );
}
