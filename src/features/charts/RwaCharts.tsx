import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { protocols, series } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

const tooltipStyle = {
  background: '#0f172a',
  border: '1px solid rgba(255,255,255,.12)',
  borderRadius: 14,
};

export function TvlChart() {
  return (
    <Card className="h-80">
      <h3 className="mb-4 font-semibold">RWA TVL over time</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={series}>
          <defs>
            <linearGradient id="tvl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,.08)" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => formatCurrency(Number(value))} />
          <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
          <Area dataKey="tvl" stroke="#2dd4bf" fill="url(#tvl)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function YieldChart() {
  return (
    <Card className="h-80">
      <h3 className="mb-4 font-semibold">Yield comparison</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={series}>
          <CartesianGrid stroke="rgba(255,255,255,.08)" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value}%`} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
          <Line type="monotone" dataKey="ondo" stroke="#2dd4bf" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="maple" stroke="#60a5fa" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="centrifuge" stroke="#a78bfa" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="goldfinch" stroke="#f59e0b" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function TvlPieChart() {
  return (
    <Card className="h-80">
      <h3 className="mb-4 font-semibold">TVL distribution</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
          <Pie data={protocols} dataKey="tvl" nameKey="name" innerRadius={62} outerRadius={105} paddingAngle={3}>
            {protocols.map((protocol) => (
              <Cell key={protocol.id} fill={protocol.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
