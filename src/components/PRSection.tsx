import React from 'react';
import { PRItem } from '../types';
import { motion } from 'motion/react';
import { Volume2, ShieldAlert, BadgeCent, Lightbulb } from 'lucide-react';

interface PRSectionProps {
  prItems: PRItem[];
  onPrItemClick: (prItem: PRItem) => void;
}

export default function PRSection({ prItems, onPrItemClick }: PRSectionProps) {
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
    <div className="bg-white rounded-3xl p-5 soft-clay-shadow soft-clay-shadow-hover flex flex-col justify-between h-full border border-[#EBE4DC]/40">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-[#F6F2EC] pb-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-mg-red/5 flex items-center justify-center border border-mg-red/10 shadow-2xs">
            <Volume2 className="w-4 h-4 text-mg-red" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm text-mg-aubergine tracking-tight">
              PR & 舆情竞品监控
            </h3>
            <p className="text-[9px] text-[#8C7A87]/70 font-mono leading-none mt-0.5">
              PR & Competitive Intelligence
            </p>
          </div>
        </div>
        <span className="text-[9px] font-bold text-mg-red bg-mg-red/10 px-2.5 py-1 rounded-full border border-mg-red/20 animate-pulse">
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
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-5 h-5 rounded-lg bg-mg-white flex items-center justify-center border border-[#EBE4DC]/50 shadow-2xs flex-shrink-0">
                    {getPrIcon(item.category)}
                  </span>
                  <span className="text-[11px] font-bold text-mg-aubergine truncate">{item.title}</span>
                </div>
                {item.riskLabel && (
                  <span className={`text-[8px] font-bold px-1 rounded-full flex-shrink-0 ${
                    item.riskLevel === 'High' ? 'bg-[#FD2F33] text-white' : 'bg-amber-100 text-amber-700'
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
  );
}
