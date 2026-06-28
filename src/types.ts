export interface SparklinePoint {
  date: string;
  value: number;
}

export interface KPICardData {
  id: string;
  title: string;
  titleEn: string;
  value: number | string;
  unit?: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  trendLabel: string;
  sparkline: SparklinePoint[];
  subValue?: string;
  progress?: number; // for completion rate or safety lines
  target?: string;
  warning?: boolean;
}

export interface RankItem {
  rank: number;
  name: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  logo?: string;
}

export interface ModelPerformance {
  id: string;
  model: string;
  salesYTD: number;
  salesYoY: number;
  searchTrend: number; // YoY percentage
  competitvePressure: 'High' | 'Medium' | 'Low';
  reputationNPS: number;
  inventoryDays: number;
  statusText: string;
  statusType: 'success' | 'warning' | 'info' | 'danger' | 'primary';
  color: string;
}

export interface FunnelStage {
  id: string;
  stageName: string;
  stageNameEn: string;
  value: string | number;
  rawCount: number;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
  conversionRate?: string;
  conversionLabel?: string;
}

export interface AlertMessage {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  title: string;
  content: string;
  timestamp: string;
}

export interface PRItem {
  id: string;
  category: 'A' | 'B' | 'C' | 'D';
  title: string;
  titleEn: string;
  metricLabel: string;
  metricValue: string;
  details: string[];
  riskLevel?: 'High' | 'Medium' | 'Low';
  riskLabel?: string;
  associatedModel?: string;
}

export interface LiveFeedItem {
  id: string;
  timestamp: string;
  message: string;
  modelName?: string;
  type: 'lead' | 'order' | 'testdrive' | 'review' | 'competitor';
  region: string;
}

export interface DrillDownData {
  modelId: string;
  modelName: string;
  regionalSales: { region: string; sales: number; ratio: number }[];
  customerProfile: { segment: string; ratio: number; trend: 'up' | 'down' | 'neutral' }[];
  monthlyTrend: { month: string; sales: number; target: number }[];
  sentimentWords: { word: string; sentiment: 'positive' | 'neutral' | 'negative'; count: number }[];
  priceElasticity: { priceChange: number; volumeChange: number }[];
}
