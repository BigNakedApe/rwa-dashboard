import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { protocols } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

type SortKey = 'tvl' | 'apy' | 'riskScore';

export function Compare() {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('tvl');

  const rows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return protocols
      .filter((protocol) => {
        const searchableText = `${protocol.name} ${protocol.assetType} ${protocol.chain}`.toLowerCase();
        return searchableText.includes(normalizedQuery);
      })
      .sort((first, second) => second[sortKey] - first[sortKey]);
  }, [query, sortKey]);

  const renderSortableHeader = (label: string, key: SortKey) => (
    <button className="font-medium transition hover:text-white" onClick={() => setSortKey(key)}>
      {label}
      {sortKey === key ? ' ↓' : ''}
    </button>
  );

  return (
    <section className="space-y-5">
      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Protocol comparison</h2>
            <p className="text-slate-400">Sort-ready due diligence table for RWA opportunities.</p>
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search protocols"
              className="bg-transparent outline-none"
            />
          </label>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="pb-3">Protocol</th>
              <th>{renderSortableHeader('TVL', 'tvl')}</th>
              <th>{renderSortableHeader('APY', 'apy')}</th>
              <th>{renderSortableHeader('Risk Score', 'riskScore')}</th>
              <th>Asset Type</th>
              <th>Chain</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((protocol) => (
              <tr key={protocol.id} className="border-t border-white/10">
                <td className="py-4 font-semibold">{protocol.name}</td>
                <td>{formatCurrency(protocol.tvl)}</td>
                <td className="text-emerald-300">{protocol.apy}%</td>
                <td>{protocol.riskScore}/100</td>
                <td>{protocol.assetType}</td>
                <td>{protocol.chain}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && <p className="py-10 text-center text-slate-400">No protocols found.</p>}
      </Card>
    </section>
  );
}
