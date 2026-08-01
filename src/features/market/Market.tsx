import { TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { TvlChart, TvlPieChart, YieldChart } from '@/features/charts/RwaCharts';
import { medianApy, protocols, totalRwaTvl } from '@/lib/mock-data';
import { formatCurrency, formatPercent } from '@/lib/utils';

export function Market() {
  return (
    <section className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-2">
          <p className="text-sm text-slate-400">Total RWA TVL</p>
          <h2 className="mt-2 text-4xl font-bold">{formatCurrency(totalRwaTvl)}</h2>
          <p className="mt-2 flex items-center gap-2 text-emerald-300">
            <TrendingUp className="h-4 w-4" />
            +7.8% last 30d
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Median APY</p>
          <h2 className="mt-2 text-4xl font-bold">{medianApy.toFixed(2)}%</h2>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Tracked protocols</p>
          <h2 className="mt-2 text-4xl font-bold">{protocols.length}</h2>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TvlChart />
        <YieldChart />
      </div>

      <TvlPieChart />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {protocols.map((protocol) => (
          <Card key={protocol.id} className="hover:border-teal-300/40">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{protocol.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{protocol.description}</p>
              </div>
              <span className="h-3 w-3 rounded-full" style={{ background: protocol.color }} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>{protocol.assetType}</Badge>
              <Badge>{protocol.chain}</Badge>
              <Badge>{protocol.apy}% APY</Badge>
              <Badge className={protocol.change30d >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
                {formatPercent(protocol.change30d)} 30d
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
