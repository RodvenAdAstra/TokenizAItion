export type AssetType = 'Real Estate' | 'Fine Art' | 'Private Equity' | 'Commodities' | 'Intellectual Property';

export interface RWAAsset {
  id: string;
  name: string;
  type: AssetType;
  valuation: number;
  tokenSupply: number;
  tokenPrice: number;
  status: 'Draft' | 'Legal Review' | 'Compliance Check' | 'Tokenized' | 'Trading';
  liquidityScore: number;
  riskProfile: 'Low' | 'Moderate' | 'High';
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface AdvisorConfig {
  name: string;
  role: string;
  systemInstruction: string;
  icon: string;
}
