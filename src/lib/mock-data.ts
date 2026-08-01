import type { PortfolioPosition, Protocol, TimeSeriesPoint } from '@/types/rwa';

export const protocols: Protocol[] = [
  {
    id: 'ondo',
    name: 'Ondo Finance',
    description: 'Tokenized US Treasuries and institutional-grade cash management products.',
    tvl: 690_000_000,
    apy: 5.12,
    riskScore: 18,
    assetType: 'Treasuries',
    chain: 'Ethereum',
    change30d: 8.7,
    color: '#2dd4bf',
  },
  {
    id: 'centrifuge',
    name: 'Centrifuge',
    description: 'Structured credit pools backed by invoices, real estate bridge loans, and trade finance.',
    tvl: 284_000_000,
    apy: 9.84,
    riskScore: 46,
    assetType: 'Private Credit',
    chain: 'Base',
    change30d: 5.3,
    color: '#a78bfa',
  },
  {
    id: 'maple',
    name: 'Maple Finance',
    description: 'On-chain private credit marketplace for institutional borrowers and lenders.',
    tvl: 214_000_000,
    apy: 8.42,
    riskScore: 39,
    assetType: 'Private Credit',
    chain: 'Ethereum',
    change30d: 11.4,
    color: '#60a5fa',
  },
  {
    id: 'goldfinch',
    name: 'Goldfinch',
    description: 'Emerging-market private credit with senior and junior tranche exposure.',
    tvl: 101_000_000,
    apy: 11.76,
    riskScore: 58,
    assetType: 'Private Credit',
    chain: 'Ethereum',
    change30d: -2.8,
    color: '#f59e0b',
  },
  {
    id: 'backed',
    name: 'Backed',
    description: 'Permissioned tokenized stocks, ETFs, and treasury products for DeFi integrations.',
    tvl: 86_000_000,
    apy: 4.71,
    riskScore: 24,
    assetType: 'Treasuries',
    chain: 'Polygon',
    change30d: 6.1,
    color: '#22c55e',
  },
  {
    id: 'tangible',
    name: 'Tangible',
    description: 'Real estate and collectible-backed yield products with tokenized ownership.',
    tvl: 42_000_000,
    apy: 7.32,
    riskScore: 52,
    assetType: 'Real Estate',
    chain: 'Polygon',
    change30d: 3.4,
    color: '#fb7185',
  },
];

export const positions: PortfolioPosition[] = [
  {
    id: '1',
    protocol: 'Ondo Finance',
    asset: 'OUSG',
    amount: 41.24,
    value: 46_950,
    pnlUsd: 1_840,
    pnlPercent: 4.08,
    apy: 5.12,
    chain: 'Ethereum',
  },
  {
    id: '2',
    protocol: 'Maple Finance',
    asset: 'USDC Cash Management',
    amount: 25_000,
    value: 26_210,
    pnlUsd: 1_210,
    pnlPercent: 4.84,
    apy: 8.42,
    chain: 'Ethereum',
  },
  {
    id: '3',
    protocol: 'Centrifuge',
    asset: 'DROP Senior Tranche',
    amount: 13_300,
    value: 13_970,
    pnlUsd: 670,
    pnlPercent: 5.04,
    apy: 9.84,
    chain: 'Base',
  },
];

export const series: TimeSeriesPoint[] = Array.from({ length: 18 }, (_, index) => {
  const tvl = 1_040_000_000 + index * 27_000_000 + Math.sin(index / 2) * 35_000_000;

  return {
    date: `W${index + 1}`,
    tvl,
    yield: 6.1 + Math.sin(index / 2.8) * 1.1 + index * 0.04,
    ondo: 4.7 + index * 0.03,
    maple: 7.6 + Math.sin(index / 2) * 0.7,
    centrifuge: 8.8 + Math.cos(index / 3) * 0.8,
    goldfinch: 10.3 + Math.sin(index / 3) * 1.2,
  };
});

export const totalRwaTvl = protocols.reduce((total, protocol) => total + protocol.tvl, 0);
export const medianApy = protocols.map((protocol) => protocol.apy).sort((a, b) => a - b)[Math.floor(protocols.length / 2)];
