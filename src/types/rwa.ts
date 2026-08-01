export type AssetType = 'Treasuries' | 'Private Credit' | 'Real Estate' | 'Commodities' | 'Carbon Credits';
export type Chain = 'Ethereum' | 'TON' | 'Base' | 'Polygon' | 'Solana' | 'Avalanche';

export interface Protocol {
  id: string;
  name: string;
  description: string;
  tvl: number;
  apy: number;
  riskScore: number;
  assetType: AssetType;
  chain: Chain;
  change30d: number;
  color: string;
}

export interface PortfolioPosition {
  id: string;
  protocol: string;
  asset: string;
  amount: number;
  value: number;
  pnlUsd: number;
  pnlPercent: number;
  apy: number;
  chain: Chain;
}

export interface TimeSeriesPoint {
  date: string;
  tvl: number;
  yield: number;
  ondo?: number;
  maple?: number;
  centrifuge?: number;
  goldfinch?: number;
}
