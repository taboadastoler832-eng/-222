import React from 'react';
import { FunnelStage, PRItem } from '../types';
import { motion } from 'motion/react';
import { Layers, AlertCircle, Volume2, ShieldAlert, BadgeCent, Lightbulb, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

interface BottomSectionProps {
  funnelStages: FunnelStage[];
  prItems: PRItem[];
  overallConversion: string;
  overallConversionTrend: string;
  orderGap: number;
  onPrItemClick: (prItem: PRItem) => void;
}

export default function BottomSection({
  funnelStages,
  prItems,
  overallConversion,
  overallConversionTrend,
  orderGap,
  onPrItemClick,
}: BottomSectionProps) {

  // Helper to render PR card icons based on category
  const getPrIcon = (cat: string) => {
    switch (cat) {
      case 'A':
        return <ShieldAlert className="w-4 h-4 text-mg-burgundy" />;
      case 'B':
        return <Volume2 className="w-4 h-4 text-blue-600" />;
      case 'C':
        return <BadgeCent className="w-4 h-4 text-amber-600" />;
      case 'D':
      default:
        return <Lightbulb className="w-4 h-4 text-mg-red" />;
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'A': return 'border-mg-burgundy bg-mg-burgundy/[0.02] hover:bg-mg-burgundy/[0.05]';
      case 'B': return 'border-blue-200 bg-blue-50/10 hover:bg-blue-50/30';
      case 'C': return 'border-amber-200 bg-amber-50/10 hover:bg-amber-50/30';
      case 'D':
      default: return 'border-mg-red/30 bg-mg-red/[0.02] hover:bg-mg-red/[0.05]';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 px-6 py-5">
      
      {/* 1. Market-to-Sales Funnel Card (Takes 7 of 12 cols on desktop) */}
      <div className="lg:col-span-7 bg-mg-white rounded-2xl border border-[#EBE4DC] p-4 shadow-xs flex flex-col justify-between h-[450px]">
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-[#F5EFE9] pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-mg-red/5 flex items-center justify-center">
              <Layers className="w-4.5 h-4.5 text-mg-red" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-mg-aubergine tracking-tight">
                市场到销售漏斗 (MTD)
              </h3>
              <p className="text-[10px] text-[#C4B29E] font-mono leading-none">
                Market-to-Sales Funnel (MTD)
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <span className="text-[9px] text-[#8C7A87] block leading-none">整体转化率</span>
              <span className="font-display font-extrabold text-sm text-mg-red">
                {overallConversion} <span className="text-[10px] font-mono text-emerald-600 font-bold">{overallConversionTrend}</span>
              </span>
            </div>
            <div className="border-l border-[#EBE4DC] pl-3 text-right">
              <span className="text-[9px] text-[#8C7A87] block leading-none">订单交付缺口</span>
              <span className="font-display font-extrabold text-sm text-mg-aubergine">
                待交付 <span className="text-mg-burgundy">{orderGap}</span> 辆
              </span>
            </div>
          </div>
        </div>

        {/* Funnel SVG Diagram and Columns */}
        <div className="flex-1 grid grid-cols-7 gap-1.5 py-2.5 relative items-center">
          {funnelStages.map((stage, index) => {
            const widthPercent = 100 - index * 10; // tapered design
            return (
              <div key={stage.id} className="flex flex-col h-full justify-between items-center relative">
                {/* Stage Trapezoid Background */}
                <motion.div
                  initial={{ scaleY: 0.8, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full flex-1 rounded-xl border flex flex-col items-center justify-center p-2 text-center select-none relative overflow-hidden transition-shadow hover:shadow-md"
                  style={{
                    backgroundColor: index === 6 ? '#FD2F33' : index === 5 ? '#28001E' : '#F7F3EF',
                    borderColor: index === 6 ? '#FD2F33' : index === 5 ? '#28001E' : '#EBE4DC',
                    maxWidth: `${widthPercent}%`,
                  }}
                >
                  <span className={`text-[9px] font-bold tracking-tight block ${
                    index >= 5 ? 'text-mg-white' : 'text-[#68525F]'
                  }`}>
                    {stage.stageName}
                  </span>
                  <span className={`text-[8px] font-mono ${
                    index >= 5 ? 'text-mg-white/80' : 'text-[#C4B29E]'
                  }`}>
                    {stage.stageNameEn}
                  </span>

                  <span className={`font-display font-extrabold text-xs sm:text-sm mt-1 block leading-none ${
                    index >= 5 ? 'text-mg-white' : 'text-mg-aubergine'
                  }`}>
                    {stage.value}
                  </span>

                  <span className={`text-[8px] font-mono mt-0.5 block ${
                    index >= 5 ? 'text-emerald-300' : 'text-emerald-600'
                  }`}>
                    {stage.trend} ↑
                  </span>
                </motion.div>

                {/* Conversion indicators between columns */}
                {index < 6 && (
                  <div className="absolute top-[40%] -right-2 transform translate-x-1/2 z-10 flex flex-col items-center">
                    <svg className="w-4 h-4 text-mg-burgundy/60 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                    <div className="bg-mg-aubergine text-mg-white text-[8px] font-bold px-1 py-0.5 rounded-full scale-90 whitespace-nowrap shadow-sm">
                      {funnelStages[index + 1].conversionRate}
                    </div>
                    <span className="text-[7px] text-[#8C7A87] scale-75 leading-none mt-0.5 whitespace-nowrap">
                      {funnelStages[index + 1].conversionLabel}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Funnel conversion conversion helper stats */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-mg-smoke/40 p-2 rounded-xl border border-[#EBE4DC]/50 mt-1">
          {funnelStages.slice(1).map((stage, i) => (
            <div key={stage.id} className="text-center">
              <span className="text-[8px] text-[#8C7A87] block truncate">{stage.conversionLabel}</span>
              <span className="text-xs font-mono font-bold text-mg-aubergine">{stage.conversionRate}</span>
            </div>
          ))}
        </div>

        {/* Warning Bottleneck Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center gap-2.5 mt-3 relative overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500 animate-pulse" />
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 animate-bounce" />
          <div className="flex-1">
            <p className="text-xs font-bold text-amber-800 leading-tight">
              最大流失漏斗瓶颈：官网访问 ➜ 线索留资
            </p>
            <p className="text-[10px] text-amber-700 leading-tight">
              留资转化率（3.77%）环比下降 12% 。主要流失归结于：移动端预约加载超时、表单验证步骤繁琐以及缺乏Cyberster新车金融报价。
            </p>
          </div>
          <button className="text-[10px] font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer">
            <RefreshCw className="w-2.5 h-2.5" />
            一键优化
          </button>
        </div>
      </div>

      {/* 2. PR & Competitive Intelligence Card (Takes 5 of 12 cols on desktop) */}
      <div className="lg:col-span-5 bg-mg-white rounded-2xl border border-[#EBE4DC] p-4 shadow-xs flex flex-col justify-between h-[450px]">
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-[#F5EFE9] pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-mg-red/5 flex items-center justify-center">
              <Volume2 className="w-4.5 h-4.5 text-mg-red" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-mg-aubergine tracking-tight">
                PR & 舆情竞品监控
              </h3>
              <p className="text-[10px] text-[#C4B29E] font-mono leading-none">
                PR & Competitive Intelligence
              </p>
            </div>
          </div>
          <span className="text-[9px] font-bold text-mg-burgundy bg-mg-burgundy/10 px-2 py-0.5 rounded-full animate-pulse">
            舆情警报开启
          </span>
        </div>

        {/* PR Columns of Category A, B, C, D */}
        <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto pr-1">
          {prItems.map((item) => {
            return (
              <motion.div
                key={item.id}
                id={`pr_card_${item.id}`}
                onClick={() => onPrItemClick(item)}
                whileHover={{ y: -2, scale: 1.01 }}
                className={`border rounded-xl p-3 flex flex-col justify-between cursor-pointer select-none transition-all ${getCategoryColor(
                  item.category
                )}`}
              >
                {/* Header title */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-lg bg-mg-white flex items-center justify-center border border-[#EBE4DC]/50 shadow-2xs">
                      {getPrIcon(item.category)}
                    </span>
                    <span className="text-[11px] font-bold text-mg-aubergine truncate">{item.title}</span>
                  </div>
                  {item.riskLabel && (
                    <span className={`text-[8px] font-bold px-1 rounded-full ${
                      item.riskLevel === 'High' ? 'bg-mg-red text-mg-white' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {item.riskLabel}
                    </span>
                  )}
                </div>

                {/* Metric summary banner */}
                <div className="bg-mg-white/80 rounded-lg p-1.5 border border-[#EBE4DC]/40 my-1.5 flex justify-between items-center">
                  <span className="text-[10px] text-[#8C7A87] font-medium truncate">{item.metricLabel}</span>
                  <span className={`text-xs font-mono font-extrabold ${
                    item.category === 'C' || item.category === 'A' ? 'text-mg-burgundy' : 'text-emerald-600'
                  }`}>
                    {item.metricValue}
                  </span>
                </div>

                {/* Sub details bullet text list */}
                <div className="space-y-0.5 flex-1">
                  {item.details.slice(0, 2).map((det, index) => (
                    <p key={index} className="text-[9px] text-[#68525F] leading-tight flex items-start gap-1">
                      <span className="text-mg-red/60 flex-shrink-0">•</span>
                      <span className="truncate">{det}</span>
                    </p>
                  ))}
                  {item.details.length > 2 && (
                    <p className="text-[8px] text-[#C4B29E] text-right font-semibold leading-none mt-0.5">
                      +{item.details.length - 2} 更多详情...
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Alert Summary Footer */}
        <div className="border-t border-[#F5EFE9] pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-[#8C7A87]">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>媒体监控就绪：覆盖全英 24 家汽车核心媒体及海外大区舆情</span>
          </div>
          <span className="font-mono text-[9px] font-semibold text-mg-aubergine/60">PR Level: Stable</span>
        </div>
      </div>

    </div>
  );
}
