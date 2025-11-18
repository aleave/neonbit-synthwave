export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  dateStr: string;
}

export interface PriceStats {
  current: number;
  high24h: number;
  low24h: number;
  priceChangePercent: number;
}