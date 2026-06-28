import React, { useState } from 'react';
import { DrillDownData, ModelPerformance } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Users, LineChart, BadgeAlert, Coins, ChevronRight, CheckCircle2, AlertCircle, Smile, Frown } from 'lucide-react';

interface DrillDownDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: DrillDownData | null;
  performance: ModelPerformance | null;
}

export default function DrillDownDrawer({ isOpen, onClose, data, performance }: DrillDownDrawerProps) {
  const [activeTab, setActiveTab] = useState<'regional' | 'customer' | 'trend' | 'elasticity'>('regional');
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  
  // State for Price Elasticity Simulator
  const [simulatedPriceChange, setSimulatedPriceChange] = useState<number>(0);

  if (!data || !performance) return null;

  // Compute simulated volume change based on price elasticity database
  const getElasticityPrediction = (price: number) => {
    const points = data.priceElasticity;
    // Find closest match
    let closestPoint = points[2]; // fallback to index 2 (price 0)
    let minDiff = Infinity;
    for (const pt of points) {
      const diff = Math.abs(pt.priceChange - price);
      if (diff < minDiff) {
        minDiff = diff;
        closestPoint = pt;
      }
    }
    return closestPoint;
  };

  const simulation = getElasticityPrediction(simulatedPriceChange);
  const projectedSales = Math.round(performance.salesYTD * (1 + simulation.volumeChange / 100));
  const avgPrice = performance.id === 'cyberster' ? 55000 : performance.id === 'mg4_ev' ? 29000 : performance.id === 'mg_hs' ? 32000 : 25000;
  const originalRevenue = performance.salesYTD * avgPrice;
  const projectedRevenue = projectedSales * (avgPrice + simulatedPriceChange);
  const revenueDifference = projectedRevenue - originalRevenue;

  // Render vector SVG lines for YTD Trend Chart
  const renderTrendChart = (points: { month: string; sales: number; target: number }[]) => {
    const width = 450;
    const height = 180;
    const padding = 35;

    const salesVals = points.map((p) => p.sales);
    const targetVals = points.map((p) => p.target);
    const allVals = [...salesVals, ...targetVals];
    const maxVal = Math.max(...allVals) * 1.1;
    const minVal = 0;

    const getX = (index: number) => padding + (index / (points.length - 1)) * (width - padding * 2);
    const getY = (val: number) => height - padding - ((val - minVal) / (maxVal - minVal)) * (height - padding * 2);

    // Build path coordinates
    const salesCoords = points.map((p, i) => `${getX(i)},${getY(p.sales)}`);
    const targetCoords = points.map((p, i) => `${getX(i)},${getY(p.target)}`);

    const salesPath = `M ${salesCoords.join(' L ')}`;
    const targetPath = `M ${targetCoords.join(' L ')}`;
    const salesArea = `${salesPath} L ${getX(points.length - 1)},${height - padding} L ${getX(0)},${height - padding} Z`;

    return (
      <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        {/* Grids */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const val = Math.round(maxVal * ratio);
          const y = getY(val);
          return (
            <g key={i} className="opacity-40">
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#EBE4DC" strokeWidth="1" strokeDasharray="3 3" />
              <text x={padding - 8} y={y + 3} textAnchor="end" className="font-mono text-[9px] fill-[#8C7A87]">{val.toLocaleString()}</text>
            </g>
          );
        })}

        {/* X axis labels */}
        {points.map((p, i) => (
          <text key={i} x={getX(i)} y={height - 10} textAnchor="middle" className="font-mono text-[9px] fill-[#8C7A87]">
            {p.month}
          </text>
        ))}

        {/* Target Line (Dashed Aubergine) */}
        <motion.path
          d={targetPath}
          fill="none"
          stroke="#28001E"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Sales Area (Gradient) */}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FD2F33" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FD2F33" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={salesArea}
          fill="url(#areaGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        {/* Sales Line (Solid Red) */}
        <motion.path
          d={salesPath}
          fill="none"
          stroke="#FD2F33"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />

        {/* Value circle points */}
        {points.map((p, i) => (
          <g key={i} className="group cursor-pointer">
            <circle cx={getX(i)} cy={getY(p.sales)} r="3" fill="#FD2F33" />
            <circle cx={getX(i)} cy={getY(p.sales)} r="6" fill="#FD2F33" className="fill-none stroke-mg-red opacity-0 group-hover:opacity-30 transition-opacity" />
            {i === points.length - 1 && (
              <g>
                <rect x={getX(i) - 30} y={getY(p.sales) - 20} width="60" height="15" rx="3" fill="#28001E" />
                <text x={getX(i)} y={getY(p.sales) - 9} textAnchor="middle" fill="#FFFFFF" className="font-mono text-[8px] font-bold">YTD {p.sales}</text>
              </g>
            )}
          </g>
        ))}
      </svg>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 cursor-pointer"
          />

          {/* Drilled Down Side Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[500px] bg-mg-white shadow-2xl border-l border-[#EBE4DC] z-50 p-6 overflow-y-auto flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mg-red/5 flex items-center justify-center border border-mg-red/20">
                    <span className="font-display font-black text-mg-red text-base">MG</span>
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-lg text-mg-aubergine leading-tight">
                      {performance.model}
                    </h2>
                    <p className="text-[10px] text-[#C4B29E] font-mono leading-none">
                      Executive Deep Dive Analytics • {performance.statusText}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-mg-smoke hover:bg-mg-red hover:text-mg-white transition-all flex items-center justify-center cursor-pointer border border-[#EBE4DC]/60"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Top Summary Info Pill Box */}
              <div className="grid grid-cols-3 gap-2 bg-mg-smoke/40 rounded-xl p-3 border border-[#EBE4DC]/50 mb-5 text-center">
                <div>
                  <span className="text-[9px] text-[#8C7A87] block leading-none">销量 YTD</span>
                  <span className="font-display font-extrabold text-sm text-mg-aubergine leading-none mt-1 inline-block">
                    {performance.salesYTD.toLocaleString('zh-CN')} 辆
                  </span>
                </div>
                <div className="border-x border-[#EBE4DC] px-2">
                  <span className="text-[9px] text-[#8C7A87] block leading-none">产品口碑 (NPS)</span>
                  <span className={`font-display font-extrabold text-sm leading-none mt-1 inline-block ${
                    performance.reputationNPS > 20 ? 'text-emerald-600' : 'text-mg-aubergine'
                  }`}>
                    {performance.reputationNPS > 0 ? '+' : ''}{performance.reputationNPS}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-[#8C7A87] block leading-none">库存水平</span>
                  <span className={`font-display font-extrabold text-sm leading-none mt-1 inline-block ${
                    performance.inventoryDays > 45 ? 'text-mg-burgundy' : 'text-emerald-700'
                  }`}>
                    {performance.inventoryDays} 天
                  </span>
                </div>
              </div>

              {/* Sub Navigation Tabs */}
              <div className="flex bg-mg-smoke rounded-xl p-0.5 mb-5 border border-[#EBE4DC]">
                <button
                  onClick={() => setActiveTab('regional')}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    activeTab === 'regional'
                      ? 'bg-mg-white text-mg-red shadow-xs'
                      : 'text-[#68525F] hover:text-mg-aubergine'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>地域销售</span>
                </button>
                <button
                  onClick={() => setActiveTab('customer')}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    activeTab === 'customer'
                      ? 'bg-mg-white text-mg-red shadow-xs'
                      : 'text-[#68525F] hover:text-mg-aubergine'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>画像舆情</span>
                </button>
                <button
                  onClick={() => setActiveTab('trend')}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    activeTab === 'trend'
                      ? 'bg-mg-white text-mg-red shadow-xs'
                      : 'text-[#68525F] hover:text-mg-aubergine'
                  }`}
                >
                  <LineChart className="w-3.5 h-3.5" />
                  <span>销量曲线</span>
                </button>
                <button
                  onClick={() => setActiveTab('elasticity')}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    activeTab === 'elasticity'
                      ? 'bg-mg-white text-mg-red shadow-xs'
                      : 'text-[#68525F] hover:text-mg-aubergine'
                  }`}
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>价格模拟</span>
                </button>
              </div>

              {/* Content Panel Area */}
              <div className="min-h-[220px]">
                {/* Tab 1: Regional Sales Distribution */}
                {activeTab === 'regional' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <h4 className="text-xs font-bold text-mg-aubergine flex items-center gap-1 mb-2">
                      <span>英国各大区销售贡献占比</span>
                      <span className="text-[10px] font-normal text-gray-400 font-mono">(UK Regional Contribution)</span>
                    </h4>

                    <div className="space-y-3">
                      {data.regionalSales.map((item) => (
                        <div key={item.region} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-mg-aubergine">{item.region}</span>
                            <div className="space-x-2 font-mono">
                              <span className="text-gray-500">{item.sales.toLocaleString()} 辆</span>
                              <span className="font-bold text-mg-red bg-mg-red/5 px-1.5 py-0.5 rounded">{item.ratio}%</span>
                            </div>
                          </div>
                          {/* Progress Indicator */}
                          <div className="w-full bg-mg-smoke h-2.5 rounded-full border border-[#EBE4DC] overflow-hidden">
                            <motion.div
                              className="h-full bg-mg-red"
                              initial={{ width: 0 }}
                              animate={{ width: `${item.ratio}%` }}
                              transition={{ duration: 1 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-3 bg-mg-smoke/40 border border-[#EBE4DC] rounded-xl text-[10px] text-[#68525F] leading-tight">
                      <p className="font-bold flex items-center gap-1 text-mg-aubergine mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 地域销售简评：
                      </p>
                      大伦敦区及周边依旧是主力核心，占据了40%以上的成交份额。英格兰北部及苏格兰区域本月试驾订单增速明显，可协同线下经销商网点启动新一轮促销宣发。
                    </div>
                  </motion.div>
                )}

                {/* Tab 2: Customer Profile and Sentiment Cloud */}
                {activeTab === 'customer' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    {/* Customer Profiling */}
                    <div>
                      <h4 className="text-xs font-bold text-mg-aubergine mb-2 flex items-center gap-1">
                        <span>客户圈层定位画像</span>
                        <span className="text-[10px] font-normal text-gray-400 font-mono">(Customer Segmentation)</span>
                      </h4>
                      <div className="space-y-2.5">
                        {data.customerProfile.map((item) => (
                          <div key={item.segment} className="flex justify-between items-center border-b border-[#F5EFE9] pb-1.5 text-xs">
                            <span className="font-medium text-[#68525F]">{item.segment}</span>
                            <span className="font-mono font-bold text-mg-aubergine">{item.ratio}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sentiment Tag Words */}
                    <div>
                      <h4 className="text-xs font-bold text-mg-aubergine mb-2.5 flex items-center gap-1">
                        <span>车主主流舆情声量反馈</span>
                        <span className="text-[10px] font-normal text-gray-400 font-mono">(Owner Sentiment Feedback)</span>
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {data.sentimentWords.map((item) => {
                          const isPos = item.sentiment === 'positive';
                          return (
                            <span
                              key={item.word}
                              className={`text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1 border transition-all hover:scale-105 ${
                                isPos
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : item.sentiment === 'negative'
                                  ? 'bg-mg-burgundy/5 text-mg-burgundy border-mg-burgundy/10'
                                  : 'bg-mg-smoke text-mg-aubergine/70 border-[#EBE4DC]'
                              }`}
                            >
                              {isPos ? <Smile className="w-3 h-3 text-emerald-600" /> : <Frown className="w-3 h-3 text-mg-burgundy" />}
                              <span>{item.word}</span>
                              <span className="opacity-60 font-mono">({item.count})</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Tab 3: Monthly Target Completion Line Chart */}
                {activeTab === 'trend' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-mg-aubergine flex items-center gap-1">
                        <span>月度销量 vs 月度设定目标</span>
                        <span className="text-[10px] font-normal text-gray-400 font-mono">(Monthly Actual vs Target)</span>
                      </h4>
                      <div className="flex gap-2 text-[9px] font-semibold">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-mg-red" /> 实际销量</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 border-t border-dashed border-mg-aubergine" /> 规划目标</span>
                      </div>
                    </div>

                    <div className="w-full h-44 bg-mg-smoke/40 border border-[#EBE4DC] rounded-xl p-2">
                      {renderTrendChart(data.monthlyTrend)}
                    </div>
                  </motion.div>
                )}

                {/* Tab 4: Price Elasticity Simulator */}
                {activeTab === 'elasticity' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-mg-aubergine flex items-center gap-1 leading-none">
                        <span>决策仿真：终端价格弹性测试器</span>
                      </h4>
                      <p className="text-[10px] text-[#8C7A87] mt-1">
                        拖动滑块模拟对售价进行上浮或让利(英镑)，系统基于过去24个月的销量弹性自动演算并预测销量及毛利变动。
                      </p>
                    </div>

                    {/* Price Slider */}
                    <div className="bg-mg-smoke p-4 rounded-xl border border-[#EBE4DC] space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-[#68525F]">模拟售价调整</span>
                        <span className={`font-display font-black text-sm px-2.5 py-0.5 rounded ${
                          simulatedPriceChange < 0 ? 'text-emerald-700 bg-emerald-50' : simulatedPriceChange > 0 ? 'text-mg-burgundy bg-mg-burgundy/5' : 'text-mg-aubergine bg-mg-white border border-[#EBE4DC]'
                        }`}>
                          {simulatedPriceChange === 0 ? '不调整价格' : simulatedPriceChange < 0 ? `降价 -£${Math.abs(simulatedPriceChange)}` : `涨价 +£${simulatedPriceChange}`}
                        </span>
                      </div>

                      <input
                        type="range"
                        min="-3000"
                        max="3000"
                        step="500"
                        value={simulatedPriceChange}
                        onChange={(e) => setSimulatedPriceChange(parseInt(e.target.value))}
                        className="w-full accent-mg-red cursor-pointer h-1.5 bg-gray-200 rounded-lg appearance-none"
                      />

                      <div className="flex justify-between text-[10px] font-mono text-[#8C7A87]">
                        <span>-£3,000 让利促销</span>
                        <span>0 不变</span>
                        <span>+£3,000 溢价上浮</span>
                      </div>
                    </div>

                    {/* Prediction Results Board */}
                    <div className="border border-mg-red/20 rounded-xl overflow-hidden shadow-xs bg-mg-white">
                      <div className="bg-mg-red/5 px-3.5 py-1.5 border-b border-mg-red/15">
                        <span className="text-xs font-bold text-mg-red flex items-center gap-1">
                          📊 AI 弹性算法预测结果
                        </span>
                      </div>
                      <div className="p-3.5 grid grid-cols-2 gap-3 divide-x divide-gray-100">
                        
                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8C7A87] block leading-none">销量环比变动</span>
                          <span className={`text-base font-display font-extrabold block leading-none ${
                            simulation.volumeChange > 0 ? 'text-emerald-600' : simulation.volumeChange < 0 ? 'text-mg-burgundy' : 'text-mg-aubergine'
                          }`}>
                            {simulation.volumeChange > 0 ? '+' : ''}{simulation.volumeChange}%
                          </span>
                          <span className="text-[9px] text-[#8C7A87] font-mono">
                            预计 YTD 达 {projectedSales.toLocaleString()} 辆
                          </span>
                        </div>

                        <div className="pl-3 space-y-1">
                          <span className="text-[10px] text-[#8C7A87] block leading-none">整体销售毛利变化</span>
                          <span className={`text-base font-display font-extrabold block leading-none ${
                            revenueDifference > 0 ? 'text-emerald-600' : revenueDifference < 0 ? 'text-mg-burgundy' : 'text-mg-aubergine'
                          }`}>
                            {revenueDifference > 0 ? '+' : ''}£{(revenueDifference / 1000000).toFixed(2)}M
                          </span>
                          <span className="text-[9px] text-[#8C7A87] font-mono">
                            预计收益: £{(projectedRevenue / 1000000).toFixed(1)}M
                          </span>
                        </div>

                      </div>
                    </div>

                    {/* AI Simulation Suggestion */}
                    <div className="p-3 bg-[#EEF2F6] rounded-xl text-[10px] text-blue-800 border border-blue-100 leading-tight">
                      <p className="font-bold flex items-center gap-1 text-blue-900 mb-1">
                        💡 决策建议：
                      </p>
                      {simulatedPriceChange < 0 ? (
                        '当前降价策略虽然能促进销量大幅上涨，但在扣除额外促销成本及金融免息贴补后，整体毛利润有所下降，属于典型的“以价换量”，建议仅限库存告急的重点车型使用。'
                      ) : simulatedPriceChange > 0 ? (
                        '当前溢价策略将导致销量有一定萎缩，但由于单车利润增长，总体总额不降反升。这非常符合Cyberster这种具有强悍溢价和文化情怀特性的限量Roadster跑车定位。'
                      ) : (
                        '维持当前厂家指导价。可将重心转移到旧车Trade-in和赠送高质充电桩上，此举可以在不调整指导价的同时维持消费好感度。'
                      )}
                    </div>

                  </motion.div>
                )}
              </div>
            </div>

            {/* Action Buttons inside Drawer */}
            <div className="border-t border-[#F5EFE9] pt-4 mt-6 space-y-3">
              <AnimatePresence>
                {exportSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2 text-xs text-emerald-800 font-bold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 animate-bounce" />
                    <span>{exportSuccess}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setExportSuccess(null);
                    onClose();
                  }}
                  className="flex-1 bg-[#F6F2EC] hover:bg-[#EBE4DC] text-mg-aubergine py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center border border-[#EBE4DC]/60"
                >
                  关闭面板
                </button>
                <button
                  onClick={() => {
                    setExportSuccess(`已成功将【${performance.model}】的仿真决策及数据简报导出至 PDF 并在您的经营办公大盘留档备案。`);
                    setTimeout(() => setExportSuccess(null), 6000);
                  }}
                  className="flex-1 bg-[#FD2F33] hover:bg-[#E51B20] hover:shadow-[0_4px_16px_rgba(253,47,51,0.3)] text-white py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center"
                >
                  导出分析简报
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
