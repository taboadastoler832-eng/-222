import React from 'react';
import { FunnelStage } from '../types';
import { motion } from 'motion/react';
import { Layers, AlertCircle, RefreshCw } from 'lucide-react';

interface FunnelSectionProps {
  funnelStages: FunnelStage[];
  overallConversion: string;
  overallConversionTrend: string;
  orderGap: number;
}

export default function FunnelSection({
  funnelStages,
  overallConversion,
  overallConversionTrend,
  orderGap,
}: FunnelSectionProps) {
  return (
    <div className="bg-white rounded-3xl p-5 soft-clay-shadow soft-clay-shadow-hover flex flex-col justify-between h-full border border-[#EBE4DC]/40 relative overflow-hidden">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-[#F6F2EC] pb-3 mb-2 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-mg-red/5 flex items-center justify-center border border-mg-red/10 shadow-2xs flex-shrink-0">
            <Layers className="w-4 h-4 text-[#FD2F33]" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-xs sm:text-sm text-mg-aubergine tracking-tight">
              市场到销售漏斗 (MTD)
            </h3>
            <p className="text-[9px] text-[#8C7A87]/70 font-mono leading-none mt-0.5">
              Market-to-Sales Funnel (MTD)
            </p>
          </div>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <div className="text-right">
            <span className="text-[8px] sm:text-[9px] text-[#8C7A87] block leading-none font-semibold">整体转化</span>
            <span className="font-display font-black text-[11px] sm:text-xs text-[#FD2F33] flex items-center gap-0.5 mt-0.5">
              {overallConversion} <span className="text-[8px] font-mono text-emerald-600 font-black">{overallConversionTrend}</span>
            </span>
          </div>
          <div className="border-l border-[#EBE4DC]/60 pl-2 text-right">
            <span className="text-[8px] sm:text-[9px] text-[#8C7A87] block leading-none font-semibold">交付缺口</span>
            <span className="font-display font-black text-[11px] sm:text-xs text-mg-aubergine block mt-0.5">
              待交 <span className="text-[#FD2F33]">{orderGap}</span> 辆
            </span>
          </div>
        </div>
      </div>

      {/* Vertical Funnel Layout */}
      <div className="flex-1 flex gap-4 py-1.5 px-0.5 items-stretch min-h-0 z-10">
        {/* Left Column: Labels (曝光 / Exposure, etc.) */}
        <div className="flex flex-col justify-between w-[38%] py-0.5">
          {funnelStages.map((stage) => (
            <div key={stage.id} className="flex flex-col justify-center h-[24px] select-none">
              <span className="text-[10px] font-extrabold text-mg-aubergine leading-tight">
                {stage.stageName}
              </span>
              <span className="text-[8px] text-[#8C7A87]/70 font-mono font-bold leading-none mt-0.5 truncate max-w-[85px]" title={stage.stageNameEn}>
                {stage.stageNameEn}
              </span>
            </div>
          ))}
        </div>

        {/* Right Column: Beautiful Tapered Funnel Segments */}
        <div className="flex-1 flex flex-col justify-between relative py-0.5">
          {funnelStages.map((stage, index) => {
            const N = funnelStages.length;
            const t_top = index / N;
            const t_bottom = (index + 1) / N;
            // Narrow down to 35% at the very bottom
            const w_top = 1 - t_top * 0.65;
            const w_bottom = 1 - t_bottom * 0.65;
            
            const left_top = ((1 - w_top) / 2) * 100;
            const right_top = (1 - (1 - w_top) / 2) * 100;
            const left_bottom = ((1 - w_bottom) / 2) * 100;
            const right_bottom = (1 - (1 - w_bottom) / 2) * 100;
            
            const points = `${left_top},0 ${right_top},0 ${right_bottom},100 ${left_bottom},100`;
            
            return (
              <div key={stage.id} className="relative h-[24px] w-full group cursor-pointer">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <motion.polygon
                    points={points}
                    fill="#FD2F33"
                    whileHover={{ fill: '#FF4D50', scale: 1.025 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{ originX: '50%', originY: '50%' }}
                  />
                </svg>
                
                {/* Centered value inside segment */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-[9px] font-black text-white font-display tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                    {stage.value}
                  </span>
                </div>

                {/* Tooltip for conversion rate and trend */}
                <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 translate-x-full bg-white border border-[#EBE4DC]/60 px-3 py-1.5 rounded-xl text-[10px] text-mg-aubergine opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30 shadow-xl whitespace-nowrap flex items-center gap-1.5">
                  {index > 0 ? (
                    <>
                      <span className="font-bold text-[#FD2F33]">{stage.conversionLabel}:</span>
                      <span className="font-mono font-bold text-mg-aubergine">{stage.conversionRate}</span>
                      <span className="text-[#EBE4DC] font-semibold">|</span>
                    </>
                  ) : null}
                  <span className="text-emerald-600 font-mono font-bold">{stage.trend} ↑</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Warning Bottleneck Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-2 flex items-center gap-2 mt-2 relative overflow-hidden z-10">
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500 animate-pulse" />
        <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-amber-800 leading-tight truncate">
            漏斗瓶颈：互动 ➜ 线索留资
          </p>
          <p className="text-[8px] text-amber-700 leading-tight mt-0.5 truncate">
            转化率 (0.68%) 降 12%。主要由于表单加载慢、繁琐。
          </p>
        </div>
        <button className="text-[8px] font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded-full transition-all flex items-center gap-0.5 cursor-pointer flex-shrink-0">
          <RefreshCw className="w-2 h-2" />
          优化
        </button>
      </div>
    </div>
  );
}
