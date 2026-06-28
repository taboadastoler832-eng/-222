import { KPICardData, RankItem, ModelPerformance, FunnelStage, PRItem, LiveFeedItem, DrillDownData } from '../types';

export const initialKPICards: KPICardData[] = [
  {
    id: 'ytd_sales',
    title: 'YTD 销量',
    titleEn: 'YTD Sales Volume',
    value: 82450,
    unit: '辆',
    trend: 'up',
    trendValue: '+12.4%',
    trendLabel: '同比',
    subValue: '同比 +12.4% ↑',
    sparkline: [
      { date: '1月', value: 9200 },
      { date: '2月', value: 8100 },
      { date: '3月', value: 11200 },
      { date: '4月', value: 12100 },
      { date: '5月', value: 13500 },
      { date: '6月', value: 14250 },
      { date: '7月', value: 14100 },
    ],
  },
  {
    id: 'target_completion',
    title: '目标完成率',
    titleEn: 'Target Completion Rate',
    value: 68.7,
    unit: '%',
    trend: 'up',
    trendValue: '-3.2%',
    trendLabel: '差距',
    subValue: '目标 120,000 | 差距 -3.2%',
    progress: 68.7,
    sparkline: [
      { date: '1月', value: 8 },
      { date: '2月', value: 15 },
      { date: '3月', value: 24 },
      { date: '4月', value: 34 },
      { date: '5月', value: 45 },
      { date: '6月', value: 57 },
      { date: '7月', value: 68.7 },
    ],
  },
  {
    id: 'mtd_sales',
    title: 'MTD 销量',
    titleEn: 'MTD Sales Volume',
    value: 9810,
    unit: '辆',
    trend: 'up',
    trendValue: '+15.6%',
    trendLabel: '环比',
    subValue: '环比 +15.6% ↑',
    sparkline: [
      { date: '1号', value: 210 },
      { date: '5号', value: 1100 },
      { date: '10号', value: 3200 },
      { date: '15号', value: 5400 },
      { date: '20号', value: 7200 },
      { date: '25号', value: 8900 },
      { date: '28号', value: 9810 },
    ],
  },
  {
    id: 'market_share',
    title: '市场份额',
    titleEn: 'Market Share (MG)',
    value: 4.8,
    unit: '%',
    trend: 'up',
    trendValue: '+0.6%',
    trendLabel: '同比',
    subValue: '排名 #7 | 同比 +0.6pt ↑',
    progress: 4.8,
    sparkline: [
      { date: '1月', value: 4.1 },
      { date: '2月', value: 4.2 },
      { date: '3月', value: 4.4 },
      { date: '4月', value: 4.5 },
      { date: '5月', value: 4.7 },
      { date: '6月', value: 4.8 },
      { date: '7月', value: 4.8 },
    ],
  },
  {
    id: 'leads_test_drive',
    title: 'Leads / 试驾',
    titleEn: 'Leads / Test Drives',
    value: '12,380 / 2,146',
    trend: 'up',
    trendValue: '+8.5%',
    trendLabel: '环比',
    subValue: '线索环比 +8.5% | 试驾 +9.1% ↑',
    sparkline: [
      { date: '1号', value: 300 },
      { date: '5号', value: 1500 },
      { date: '10号', value: 4100 },
      { date: '15号', value: 6800 },
      { date: '20号', value: 9200 },
      { date: '25号', value: 11000 },
      { date: '28号', value: 12380 },
    ],
  },
  {
    id: 'inventory_days',
    title: '库存天数',
    titleEn: 'Inventory Days',
    value: 42,
    unit: '天',
    trend: 'neutral',
    trendValue: '45天',
    trendLabel: '安全线',
    subValue: '安全线 45天 | MG HS 68天预警',
    progress: 42,
    warning: false,
    sparkline: [
      { date: '1月', value: 48 },
      { date: '2月', value: 46 },
      { date: '3月', value: 44 },
      { date: '4月', value: 45 },
      { date: '5月', value: 43 },
      { date: '6月', value: 42 },
      { date: '7月', value: 42 },
    ],
  },
  {
    id: 'brand_sov',
    title: '品牌 SOV',
    titleEn: 'Brand Share of Voice',
    value: 18.6,
    unit: '%',
    trend: 'up',
    trendValue: '+3.1%',
    trendLabel: '环比',
    subValue: '同比持平 | 环比 +3.1pt ↑',
    progress: 18.6,
    sparkline: [
      { date: '1月', value: 15.2 },
      { date: '2月', value: 15.8 },
      { date: '3月', value: 16.1 },
      { date: '4月', value: 17.0 },
      { date: '5月', value: 18.2 },
      { date: '6月', value: 18.6 },
      { date: '7月', value: 18.6 },
    ],
  },
  {
    id: 'sentiment_health',
    title: '舆情健康度',
    titleEn: 'Public Sentiment Health',
    value: 76,
    unit: '%',
    trend: 'down',
    trendValue: '中',
    trendLabel: '风险',
    subValue: '安全健康区间 | 风险等级: 中',
    progress: 76,
    sparkline: [
      { date: '1月', value: 82 },
      { date: '2月', value: 80 },
      { date: '3月', value: 79 },
      { date: '4月', value: 81 },
      { date: '5月', value: 78 },
      { date: '6月', value: 76 },
      { date: '7月', value: 76 },
    ],
  },
];

export const initialBrandRankings: RankItem[] = [
  { rank: 1, name: 'Hyundai 现代', value: '14,350', change: '--', trend: 'neutral' },
  { rank: 2, name: 'BYD 比亚迪', value: '12,980', change: '+3.2%', trend: 'up' },
  { rank: 3, name: 'Kia 起亚', value: '11,400', change: '+1.4%', trend: 'up' },
  { rank: 4, name: 'Tesla 特斯拉', value: '10,850', change: '+0.8%', trend: 'up' },
  { rank: 5, name: 'Chery 奇瑞', value: '9,920', change: '-2.1%', trend: 'down' },
  { rank: 6, name: 'Skoda 斯柯达', value: '9,850', change: '-1.0%', trend: 'down' },
  { rank: 7, name: 'MG 名爵 (Focus)', value: '9,810', change: '+15.6%', trend: 'up' },
];

export const initialMGRankings: RankItem[] = [
  { rank: 1, name: 'MG4 EV Urban', value: '9,810', change: '▲ 3', trend: 'up' },
  { rank: 2, name: 'MG HS Premium', value: '6,540', change: '▲ 8', trend: 'up' },
  { rank: 3, name: 'MG ZS Family SUV', value: '5,210', change: '▲ 11', trend: 'up' },
  { rank: 4, name: 'Cyberster Roadster', value: '2,880', change: '▲ 16', trend: 'up' },
  { rank: 5, name: 'MG5 EV Estate', value: '1,950', change: '▲ 20', trend: 'up' },
];

export const subMarketRankings: Record<string, RankItem[]> = {
  'Car A': [
    { rank: 1, name: 'MG4 EV Urban', value: '5.2%', change: '▲ 2', trend: 'up' },
    { rank: 2, name: 'VW ID.3', value: '4.8%', change: '▼ 1', trend: 'down' },
    { rank: 3, name: 'Nissan Leaf', value: '3.9%', change: '▼ 2', trend: 'down' },
  ],
  'Car B': [
    { rank: 1, name: 'Nissan Qashqai', value: '6.8%', change: '--', trend: 'neutral' },
    { rank: 2, name: 'Kia Sportage', value: '5.9%', change: '▲ 1', trend: 'up' },
    { rank: 3, name: 'MG HS Premium', value: '3.1%', change: '▲ 8', trend: 'up' },
  ],
  'Car C': [
    { rank: 1, name: 'Toyota Yaris', value: '5.5%', change: '--', trend: 'neutral' },
    { rank: 2, name: 'Vauxhall Corsa', value: '4.3%', change: '▼ 1', trend: 'down' },
    { rank: 3, name: 'MG ZS', value: '2.7%', change: '▲ 11', trend: 'up' },
  ],
};

export const fuelTypeRankings: Record<string, RankItem[]> = {
  'BEV': [
    { rank: 1, name: 'MG4 EV Urban', value: '6.5%', change: '▲ 4', trend: 'up' },
    { rank: 2, name: 'Tesla Model 3', value: '5.8%', change: '--', trend: 'neutral' },
    { rank: 3, name: 'BYD Dolphin', value: '4.2%', change: '▲ 2', trend: 'up' },
    { rank: 4, name: 'Cyberster Roadster', value: '2.9%', change: '▲ 9', trend: 'up' },
  ],
  'PHEV': [
    { rank: 1, name: 'BMW 330e', value: '8.4%', change: '--', trend: 'neutral' },
    { rank: 2, name: 'MG HS PHEV', value: '4.5%', change: '▲ 3', trend: 'up' },
    { rank: 3, name: 'Ford Kuga PHEV', value: '3.8%', change: '▼ 1', trend: 'down' },
  ],
  'HEV': [
    { rank: 1, name: 'Toyota RAV4 HEV', value: '12.4%', change: '--', trend: 'neutral' },
    { rank: 2, name: 'Hyundai Tucson HEV', value: '9.2%', change: '▲ 1', trend: 'up' },
    { rank: 3, name: 'MG ZS Hybrid+', value: '2.1%', change: '▲ 12', trend: 'up' },
  ],
};

export const initialModelPerformances: ModelPerformance[] = [
  {
    id: 'mg4_ev',
    model: 'MG4 EV Urban',
    salesYTD: 24500,
    salesYoY: 28.6,
    searchTrend: 35.2,
    competitvePressure: 'High',
    reputationNPS: 32,
    inventoryDays: 42,
    statusText: '重点进攻',
    statusType: 'danger', // maps to brand red in UI
    color: '#FD2F33',
  },
  {
    id: 'mg_hs',
    model: 'MG HS Premium',
    salesYTD: 18900,
    salesYoY: -4.3,
    searchTrend: -7.6,
    competitvePressure: 'Medium',
    reputationNPS: 8,
    inventoryDays: 68,
    statusText: '需要优化',
    statusType: 'warning',
    color: '#A00022',
  },
  {
    id: 'mg_zs',
    model: 'MG ZS Family SUV',
    salesYTD: 15400,
    salesYoY: 9.8,
    searchTrend: 2.1,
    competitvePressure: 'Medium',
    reputationNPS: 28,
    inventoryDays: 35,
    statusText: '稳定贡献',
    statusType: 'success',
    color: '#28001E',
  },
  {
    id: 'cyberster',
    model: 'Cyberster Roadster',
    salesYTD: 3880,
    salesYoY: 42.1,
    searchTrend: 68.4,
    competitvePressure: 'Low',
    reputationNPS: 45,
    inventoryDays: 28,
    statusText: 'PR 放大',
    statusType: 'primary',
    color: '#FD2F33',
  },
  {
    id: 'mg5',
    model: 'MG5 EV Estate',
    salesYTD: 9770,
    salesYoY: 0.0, // New model / flat
    searchTrend: 18.7,
    competitvePressure: 'High',
    reputationNPS: -5,
    inventoryDays: 31,
    statusText: '新车培育',
    statusType: 'info',
    color: '#6B7280',
  },
];

export const initialFunnelStages: FunnelStage[] = [
  { id: 'f1', stageName: '品牌曝光', stageNameEn: 'Exposure', value: '38.6M', rawCount: 38600000, trend: '+6.2%', trendDirection: 'up' },
  { id: 'f2', stageName: '媒体互动', stageNameEn: 'Interaction', value: '1.42M', rawCount: 1420000, trend: '+7.8%', trendDirection: 'up', conversionRate: '3.68%', conversionLabel: '互动率' },
  { id: 'f3', stageName: '官网访问', stageNameEn: 'Web Visit', value: '326K', rawCount: 326000, trend: '+5.6%', trendDirection: 'up', conversionRate: '22.96%', conversionLabel: '访问率' },
  { id: 'f4', stageName: '线索留资', stageNameEn: 'Leads', value: '12.3K', rawCount: 12300, trend: '+5.6%', trendDirection: 'up', conversionRate: '3.77%', conversionLabel: '留资率' },
  { id: 'f5', stageName: '预约试驾', stageNameEn: 'Test Drive', value: '2,146', rawCount: 2146, trend: '+4.3%', trendDirection: 'up', conversionRate: '17.4%', conversionLabel: '试驾率' },
  { id: 'f6', stageName: '订单确认', stageNameEn: 'Order', value: '1,402', rawCount: 1402, trend: '+10.2%', trendDirection: 'up', conversionRate: '65.4%', conversionLabel: '试驾转订单' },
  { id: 'f7', stageName: '终端成交', stageNameEn: 'Deal', value: '980', rawCount: 980, trend: '+15.6%', trendDirection: 'up', conversionRate: '69.9%', conversionLabel: '订单交付率' },
];

export const initialPRItems: PRItem[] = [
  {
    id: 'pr_a',
    category: 'A',
    title: '舆情风险监控',
    titleEn: 'Sentiment Risk Monitor',
    metricLabel: 'MG4 负面声量',
    metricValue: '+18%',
    riskLevel: 'Medium',
    riskLabel: '中',
    details: [
      '主要问题反馈：真实续航在冬季缩水明显（约减少25%）',
      '英格兰北部及苏格兰地区充电效率在公共充电桩上存在偶发性报错',
      '内饰塑料材质质感反馈偏硬，科技感较竞品略显不足',
    ],
    associatedModel: 'mg4_ev',
  },
  {
    id: 'pr_b',
    category: 'B',
    title: '竞品声量追踪',
    titleEn: 'Competitor Voice Share',
    metricLabel: '比亚迪海豚本月SOV',
    metricValue: '+6.2pt',
    details: [
      '主要声量来源：TikTok & YouTube 汽车大V深度测评',
      '重点宣发主题：高性价比、刀片电池安全性与丰富标配',
      '媒体曝光率增长迅速，在18-25岁年轻消费群体中知名度激增',
    ],
    associatedModel: 'mg4_ev',
  },
  {
    id: 'pr_c',
    category: 'C',
    title: '竞品价格/促销预警',
    titleEn: 'Competitor Pricing Warn',
    metricLabel: '比亚迪海豚本月降价',
    metricValue: '£1,500',
    riskLevel: 'High',
    riskLabel: '高',
    details: [
      '下调直营售价 £1,500，并推出3年免息或0首付金融贷款方案',
      '捆绑赠送 7kW 家用充电桩及免费上门安装服务，抢夺首购客群',
      '针对旧车置换（Trade-in）提供额外 £500 专项购车补贴政策',
    ],
    associatedModel: 'mg4_ev',
  },
  {
    id: 'pr_d',
    category: 'D',
    title: 'PR & 媒体机会点',
    titleEn: 'PR Opportunities',
    metricLabel: 'Cyberster 正面媒体评级',
    metricValue: '86%',
    details: [
      '机会点：Cyberster 作为英伦经典Roadster复兴之作在英网备受好评',
      '评测亮点集中在：剪刀门设计、优越的操控性能与致敬经典的底盘调教',
      '核心建议：在伦敦/伯明翰艺术街区投放快闪店，强化“新MG英伦血统”',
    ],
    associatedModel: 'cyberster',
  },
];

// Rich drill down dataset for each car model
export const drillDownDatabase: Record<string, DrillDownData> = {
  mg4_ev: {
    modelId: 'mg4_ev',
    modelName: 'MG4 EV Urban',
    regionalSales: [
      { region: '大伦敦区 (Greater London)', sales: 10290, ratio: 42 },
      { region: '西米德兰兹 (West Midlands)', sales: 5880, ratio: 24 },
      { region: '大曼彻斯特 (Greater Manchester)', sales: 4410, ratio: 18 },
      { region: '苏格兰及其他 (Scotland & Others)', sales: 3920, ratio: 16 },
    ],
    customerProfile: [
      { segment: '25-35岁 科技尝鲜族', ratio: 45, trend: 'up' },
      { segment: '35-45岁 精英首购家庭', ratio: 35, trend: 'up' },
      { segment: '每日通勤/Uber司机群体', ratio: 20, trend: 'neutral' },
    ],
    monthlyTrend: [
      { month: '1月', sales: 2100, target: 2000 },
      { month: '2月', sales: 1950, target: 2000 },
      { month: '3月', sales: 2900, target: 2500 },
      { month: '4月', sales: 3400, target: 3000 },
      { month: '5月', sales: 4100, target: 3500 },
      { month: '6月', sales: 4850, target: 4000 },
      { month: '7月', sales: 5200, target: 4500 },
    ],
    sentimentWords: [
      { word: '极速响应 / 动力充沛', sentiment: 'positive', count: 1850 },
      { word: '极高性价比 / 同级无敌', sentiment: 'positive', count: 1640 },
      { word: '后驱操控乐趣十足', sentiment: 'positive', count: 1200 },
      { word: '冬季续航缩水 25%', sentiment: 'negative', count: 680 },
      { word: '塑料内饰质感稍差', sentiment: 'negative', count: 420 },
      { word: '车机偶发性黑屏', sentiment: 'negative', count: 190 },
    ],
    priceElasticity: [
      { priceChange: -1000, volumeChange: 22 },
      { priceChange: -500, volumeChange: 9 },
      { priceChange: 0, volumeChange: 0 },
      { priceChange: 500, volumeChange: -11 },
      { priceChange: 1000, volumeChange: -26 },
    ],
  },
  mg_hs: {
    modelId: 'mg_hs',
    modelName: 'MG HS Premium',
    regionalSales: [
      { region: '西米德兰兹 (West Midlands)', sales: 6048, ratio: 32 },
      { region: '东部地区 (East of England)', sales: 5292, ratio: 28 },
      { region: '大伦敦区 (Greater London)', sales: 4158, ratio: 22 },
      { region: '北爱尔兰及其他', sales: 3402, ratio: 18 },
    ],
    customerProfile: [
      { segment: '35-50岁 多孩实用家庭', ratio: 55, trend: 'neutral' },
      { segment: '中老年置换购车客群', ratio: 25, trend: 'down' },
      { segment: '企业租赁 / Fleet业务', ratio: 20, trend: 'up' },
    ],
    monthlyTrend: [
      { month: '1月', sales: 2800, target: 3000 },
      { month: '2月', sales: 2300, target: 3000 },
      { month: '3月', sales: 3100, target: 3200 },
      { month: '4月', sales: 2900, target: 3200 },
      { month: '5月', sales: 2700, target: 3200 },
      { month: '6月', sales: 2600, target: 3200 },
      { month: '7月', sales: 2500, target: 3200 },
    ],
    sentimentWords: [
      { word: '超大车内乘用空间', sentiment: 'positive', count: 2100 },
      { word: '配置丰富 / 全景天窗', sentiment: 'positive', count: 1540 },
      { word: '行车静谧性优秀', sentiment: 'positive', count: 980 },
      { word: '油耗略偏高 (燃油版)', sentiment: 'negative', count: 1150 },
      { word: '起步油门响应稍显迟钝', sentiment: 'negative', count: 850 },
      { word: '倒车影像分辨率低', sentiment: 'negative', count: 420 },
    ],
    priceElasticity: [
      { priceChange: -1500, volumeChange: 35 },
      { priceChange: -1000, volumeChange: 18 },
      { priceChange: 0, volumeChange: 0 },
      { priceChange: 1000, volumeChange: -20 },
      { priceChange: 1500, volumeChange: -38 },
    ],
  },
  mg_zs: {
    modelId: 'mg_zs',
    modelName: 'MG ZS Family SUV',
    regionalSales: [
      { region: '英格兰北部 (North East)', sales: 5390, ratio: 35 },
      { region: '约克郡及亨伯 (Yorkshire)', sales: 4312, ratio: 28 },
      { region: '苏格兰地区 (Scotland)', sales: 3080, ratio: 20 },
      { region: '其他地区', sales: 2618, ratio: 17 },
    ],
    customerProfile: [
      { segment: '年轻单身白领', ratio: 40, trend: 'up' },
      { segment: '家庭第二辆代步车', ratio: 35, trend: 'up' },
      { segment: '年轻网约车创业者', ratio: 25, trend: 'neutral' },
    ],
    monthlyTrend: [
      { month: '1月', sales: 1800, target: 2000 },
      { month: '2月', sales: 1700, target: 2000 },
      { month: '3月', sales: 2100, target: 2100 },
      { month: '4月', sales: 2200, target: 2100 },
      { month: '5月', sales: 2400, target: 2200 },
      { month: '6月', sales: 2550, target: 2200 },
      { month: '7月', sales: 2650, target: 2300 },
    ],
    sentimentWords: [
      { word: '小巧好开 / 视野极佳', sentiment: 'positive', count: 1650 },
      { word: '超长质保政策（7年）', sentiment: 'positive', count: 1420 },
      { word: '外观设计动感时尚', sentiment: 'positive', count: 1100 },
      { word: '高速路噪胎噪较明显', sentiment: 'negative', count: 520 },
      { word: '后排悬架偏硬颠簸', sentiment: 'negative', count: 340 },
      { word: '车机导航更新慢', sentiment: 'negative', count: 150 },
    ],
    priceElasticity: [
      { priceChange: -800, volumeChange: 15 },
      { priceChange: -400, volumeChange: 6 },
      { priceChange: 0, volumeChange: 0 },
      { priceChange: 400, volumeChange: -8 },
      { priceChange: 800, volumeChange: -18 },
    ],
  },
  cyberster: {
    modelId: 'cyberster',
    modelName: 'Cyberster Roadster',
    regionalSales: [
      { region: '伦敦切尔西等富人区', sales: 1824, ratio: 48 },
      { region: '西南部沿海度假区', sales: 912, ratio: 24 },
      { region: '爱丁堡等旅游中心', sales: 608, ratio: 16 },
      { region: '其他地区', sales: 536, ratio: 12 },
    ],
    customerProfile: [
      { segment: '高净值跑车收藏及发烧友', ratio: 50, trend: 'up' },
      { segment: '时尚先锋 / 网红博主', ratio: 35, trend: 'up' },
      { segment: '追求复古情怀的中产阶级', ratio: 15, trend: 'up' },
    ],
    monthlyTrend: [
      { month: '1月', sales: 280, target: 300 },
      { month: '2月', sales: 310, target: 300 },
      { month: '3月', sales: 450, target: 400 },
      { month: '4月', sales: 520, target: 450 },
      { month: '5月', sales: 690, target: 500 },
      { month: '6月', sales: 780, target: 550 },
      { month: '7月', sales: 850, target: 600 },
    ],
    sentimentWords: [
      { word: '剪刀门与软顶吸睛神作', sentiment: 'positive', count: 1980 },
      { word: '零百加速 3.2秒 强劲眩晕感', sentiment: 'positive', count: 1840 },
      { word: '致敬MG经典Roadster血统', sentiment: 'positive', count: 1200 },
      { word: '后备箱容积较小', sentiment: 'negative', count: 480 },
      { word: '车机系统在敞篷阳光下反光', sentiment: 'negative', count: 220 },
      { word: '第二排座椅缺失 (纯两座)', sentiment: 'neutral', count: 190 },
    ],
    priceElasticity: [
      { priceChange: -3000, volumeChange: 12 },
      { priceChange: -1500, volumeChange: 5 },
      { priceChange: 0, volumeChange: 0 },
      { priceChange: 1500, volumeChange: -3 },
      { priceChange: 3000, volumeChange: -8 },
    ],
  },
  mg5: {
    modelId: 'mg5',
    modelName: 'MG5 EV Estate',
    regionalSales: [
      { region: '大伦敦区 (Greater London)', sales: 4885, ratio: 50 },
      { region: '大曼彻斯特 (Greater Manchester)', sales: 2442, ratio: 25 },
      { region: '约克郡及亨伯', sales: 1465, ratio: 15 },
      { region: '其他地区', sales: 978, ratio: 10 },
    ],
    customerProfile: [
      { segment: '出租车 / 专车司机', ratio: 65, trend: 'up' },
      { segment: '中小企业物流 / 货运配送', ratio: 20, trend: 'neutral' },
      { segment: '高性价比旅行车爱好者', ratio: 15, trend: 'down' },
    ],
    monthlyTrend: [
      { month: '1月', sales: 1100, target: 1200 },
      { month: '2月', sales: 1050, target: 1200 },
      { month: '3月', sales: 1350, target: 1300 },
      { month: '4月', sales: 1400, target: 1300 },
      { month: '5月', sales: 1550, target: 1400 },
      { month: '6月', sales: 1620, target: 1400 },
      { month: '7月', sales: 1700, target: 1500 },
    ],
    sentimentWords: [
      { word: '全电旅行车唯一高性价选', sentiment: 'positive', count: 1450 },
      { word: '后备行李箱装载空间无敌', sentiment: 'positive', count: 1380 },
      { word: '三电系统稳定耐用', sentiment: 'positive', count: 920 },
      { word: '外观设计偏保守商务', sentiment: 'negative', count: 650 },
      { word: '车机响应有 0.5s 延迟', sentiment: 'negative', count: 320 },
      { word: '充电口在正前方易沾泥沙', sentiment: 'negative', count: 180 },
    ],
    priceElasticity: [
      { priceChange: -1200, volumeChange: 25 },
      { priceChange: -600, volumeChange: 12 },
      { priceChange: 0, volumeChange: 0 },
      { priceChange: 600, volumeChange: -14 },
      { priceChange: 1200, volumeChange: -30 },
    ],
  },
};

export const sampleLiveFeeds: string[] = [
  '伦敦切尔西展厅刚刚成交一辆【Cyberster Roadster 赤焰红】！',
  '西米德兰兹郡客户 John D. 线上预约了【MG4 EV Urban】的深度试驾。',
  '信托基金车队(Fleet Group)下单 15 辆【MG5 EV Estate】用于公务出行。',
  '来自曼彻斯特的 5 钻车主在测评中给予【Cyberster Roadster】“满分操控”赞赏。',
  '苏格兰大区负责人报告：爱丁堡充电站报错问题已通过 OTA 固件成功修复。',
  '舆情预警：比亚迪 Dolphin 在社交媒体 Instagram 发起“夏季年轻派”挑战，声量攀升。',
  '伯明翰直营店接待了本月第 120 位来自 Chery 奇瑞置换 MG 的新家庭客群。',
  '伦敦大区总监确认：本周新增 MG4 试驾单 212 份，高频刷新周销量预测。',
  '在最新的“What Car?”评选中，MG ZS Hybrid+ 荣获“最值得推荐的小型混合动力SUV”。',
  '竞品快讯：特斯拉 Model 3 宣布针对伦敦地区企业主提供 £1,000 置换专享补贴。',
];

export const sampleRegions = ['London', 'Birmingham', 'Manchester', 'Leeds', 'Glasgow', 'Edinburgh', 'Bristol', 'Belfast'];

export function generateLiveFeedItem(idCounter: number): LiveFeedItem {
  const regions = ['大伦敦区', '西米德兰兹', '大曼彻斯特', '苏格兰地区', '英格兰北部', '威尔士', '北爱尔兰'];
  const models = ['MG4 EV Urban', 'MG HS Premium', 'MG ZS Family SUV', 'Cyberster Roadster', 'MG5 EV Estate'];
  const types: ('lead' | 'order' | 'testdrive' | 'review' | 'competitor')[] = ['lead', 'order', 'testdrive', 'review', 'competitor'];
  
  const type = types[Math.floor(Math.random() * types.length)];
  const region = regions[Math.floor(Math.random() * regions.length)];
  const modelName = models[Math.floor(Math.random() * models.length)];
  
  let message = '';
  const names = ['Emma', 'Oliver', 'Harry', 'George', 'Noah', 'Jack', 'Thomas', 'Leo', 'Mia', 'Sophia', 'Amelia', 'Isabella'];
  const name = names[Math.floor(Math.random() * names.length)];

  switch (type) {
    case 'order':
      message = `${region}客户 ${name} 刚刚确认订购了一辆 【${modelName}】！`;
      break;
    case 'lead':
      message = `${region}客户 ${name} 提交了 【${modelName}】 的询价留资。`;
      break;
    case 'testdrive':
      message = `${region}客户 ${name} 成功预约了本周末 【${modelName}】 的试驾。`;
      break;
    case 'review':
      const rating = Math.random() > 0.3 ? '★★★★★ 满分操控与惊人性价比' : '★★★★☆ 空间极其宽敞实用';
      message = `车主在 AutoTrader 平台给 【${modelName}】 打出 ${rating}。`;
      break;
    case 'competitor':
      const competitors = ['BYD Dolphin', 'Tesla Model 3', 'Nissan Qashqai', 'VW ID.3'];
      const comp = competitors[Math.floor(Math.random() * competitors.length)];
      const events = ['启动新一轮降价促销', '推出0首付免息金融活动', '在社交平台宣发首个KOL微视频'];
      const ev = events[Math.floor(Math.random() * events.length)];
      message = `竞品情报：【${comp}】 在英大区 ${ev}，需密切关注。`;
      break;
  }

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

  return {
    id: `live_${idCounter}_${Date.now()}`,
    timestamp: timeStr,
    message,
    modelName,
    type,
    region,
  };
}
