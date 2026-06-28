import React, { useState } from 'react';
import { RankItem } from '../types';
import { subMarketRankings, fuelTypeRankings } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ChevronRight, Zap, Flame, Award, Car } from 'lucide-react';

interface RankingsSectionProps {
  brandRankings: RankItem[];
  mgRankings: RankItem[];
  flashingRankings: boolean;
}

export default function RankingsSection({
  brandRankings,
  mgRankings,
  flashingRankings,
}: RankingsSectionProps) {
  const [activeSubmarketTab, setActiveSubmarketTab] = useState<'Car A' | 'Car B' | 'Car C'>('Car A');
  const [activeFuelTab, setActiveFuelTab] = useState<'BEV' | 'PHEV' | 'HEV'>('BEV');

  // Parse numeric string values to draw relative bar widths
  const getRelativeWidth = (valueStr: string | number, maxVal: number) => {
    const val = typeof valueStr === 'number' ? valueStr : parseFloat(valueStr.replace(/,/g, '').replace(/%/g, ''));
    return `${Math.min((val / maxVal) * 100, 100)}%`;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-amber-100 text-amber-700 border-amber-300';
    if (rank === 2) return 'bg-[#ECEAE6] text-gray-700 border-gray-300';
    if (rank === 3) return 'bg-orange-50 text-orange-700 border-orange-200';
    return 'bg-mg-smoke text-mg-aubergine/70 border-[#EBE4DC]';
  };

  return (
    <div className="bg-white rounded-3xl p-5 soft-clay-shadow soft-clay-shadow-hover flex flex-col h-full justify-between border border-[#EBE4DC]/40">
      {/* Block Title Header */}
      <div className="flex items-center justify-between border-b border-[#F6F2EC] pb-3.5 mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-mg-red/5 flex items-center justify-center shadow-2xs border border-mg-red/10">
            <Trophy className="w-4 h-4 text-mg-red" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm text-mg-aubergine tracking-tight">
              销售排名总览 (YTD)
            </h3>
            <p className="text-[9px] text-[#8C7A87]/70 font-mono leading-none mt-0.5">
              Sales Ranking Overview
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono font-bold bg-[#F6F2EC] text-[#8C7A87] px-2.5 py-1 rounded-full border border-[#EBE4DC]/60">
          * 按销量排行 | TOP 5 车型
        </span>
      </div>

      {/* Grid of four rank subsets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
        
        {/* A. Brand Rankings Column */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mg-red" />
              <span className="text-xs font-bold text-mg-aubergine">A. 品牌排名</span>
            </div>
            <span className="text-[9px] text-[#C4B29E]">较上月变化</span>
          </div>

          <div className="space-y-1.5 flex-1 flex flex-col justify-between">
            {brandRankings.map((item) => {
              const isMG = item.name.includes('MG');
              return (
                <div
                  key={item.name}
                  className={`group relative flex flex-col p-1.5 rounded-lg border transition-all ${
                    isMG
                      ? 'bg-mg-red/5 border-mg-red/30 shadow-xs'
                      : 'bg-mg-smoke/40 border-transparent hover:bg-mg-smoke/70'
                  }`}
                >
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center border ${getRankBadgeColor(item.rank)}`}>
                        {item.rank}
                      </span>
                      <span className={`text-[11px] font-medium ${isMG ? 'text-mg-red font-bold' : 'text-mg-aubergine'}`}>
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-[#68525F]">{item.value}</span>
                      <span className={`text-[9px] font-mono font-bold w-10 text-right ${
                        item.trend === 'up' ? 'text-emerald-600' : item.trend === 'down' ? 'text-mg-burgundy' : 'text-gray-400'
                      }`}>
                        {item.change}
                      </span>
                    </div>
                  </div>
                  {/* Background progress bar for relative scale */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#EBE4DC]/20 rounded-b-lg overflow-hidden">
                    <motion.div
                      className={`h-full ${isMG ? 'bg-mg-red' : 'bg-mg-aubergine/10'}`}
                      initial={{ width: 0 }}
                      animate={{ width: getRelativeWidth(item.value, 15000) }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* B. MG Car Model Rankings Column */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#A00022]" />
              <span className="text-xs font-bold text-mg-aubergine">B. MG 车型排名</span>
            </div>
            <span className="text-[9px] text-[#C4B29E]">销量(辆) / 较上月</span>
          </div>

          <div className="space-y-1.5 flex-1 flex flex-col justify-between">
            {mgRankings.map((item) => {
              const isMG4 = item.name.includes('MG4');
              return (
                <div
                  key={item.name}
                  className={`group relative flex flex-col p-1.5 rounded-lg border transition-all ${
                    isMG4
                      ? 'bg-mg-burgundy/5 border-mg-burgundy/20'
                      : 'bg-mg-smoke/40 border-transparent hover:bg-mg-smoke/70'
                  }`}
                >
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center border ${getRankBadgeColor(item.rank)}`}>
                        {item.rank}
                      </span>
                      <span className="text-[11px] font-medium text-mg-aubergine">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-[#68525F]">{item.value}</span>
                      <span className="text-[9px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-1 rounded">
                        {item.change}
                      </span>
                    </div>
                  </div>
                  {/* Background relative bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#EBE4DC]/20 rounded-b-lg overflow-hidden">
                    <motion.div
                      className="h-full bg-mg-burgundy/35"
                      initial={{ width: 0 }}
                      animate={{ width: getRelativeWidth(item.value, 11000) }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* C. Sub-market Rank Column with Tabs */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mg-aubergine" />
              <span className="text-xs font-bold text-mg-aubergine">C. 细分市场排名 (MG)</span>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-mg-smoke rounded-lg p-0.5 mb-2 border border-[#EBE4DC]">
            {(['Car A', 'Car B', 'Car C'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubmarketTab(tab)}
                className={`flex-1 text-center py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                  activeSubmarketTab === tab
                    ? 'bg-mg-white text-mg-red shadow-xs'
                    : 'text-[#68525F] hover:text-mg-aubergine'
                }`}
              >
                {tab === 'Car A' ? '轿车 A 级' : tab === 'Car B' ? 'SUV 紧凑' : 'SUV 小型'}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 flex-1 flex flex-col justify-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSubmarketTab}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                transition={{ duration: 0.2 }}
                className="space-y-1.5"
              >
                {subMarketRankings[activeSubmarketTab].map((item) => {
                  const isMG = item.name.includes('MG');
                  return (
                    <div
                      key={item.name}
                      className={`group relative flex flex-col p-2 rounded-lg border transition-all ${
                        isMG
                          ? 'bg-mg-red/5 border-mg-red/20'
                          : 'bg-mg-smoke/40 border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                          <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center border ${getRankBadgeColor(item.rank)}`}>
                            {item.rank}
                          </span>
                          <span className={`text-[11px] font-medium ${isMG ? 'text-mg-red font-semibold' : 'text-[#68525F]'}`}>
                            {item.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold text-mg-aubergine">{item.value}</span>
                          <span className={`text-[8px] font-mono font-bold px-1 rounded ${
                            item.trend === 'up' ? 'text-emerald-600 bg-emerald-50' : item.trend === 'down' ? 'text-mg-burgundy bg-mg-burgundy/5' : 'text-gray-400 bg-gray-50'
                          }`}>
                            {item.change}
                          </span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#EBE4DC]/20 rounded-b-lg overflow-hidden">
                        <motion.div
                          className={`h-full ${isMG ? 'bg-mg-red' : 'bg-[#C4B29E]/50'}`}
                          initial={{ width: 0 }}
                          animate={{ width: getRelativeWidth(item.value, 8) }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* D. Fuel Type Rank Column with Tabs */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-600" />
              <span className="text-xs font-bold text-mg-aubergine">D. 燃料类型排名 (MG)</span>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-mg-smoke rounded-lg p-0.5 mb-2 border border-[#EBE4DC]">
            {(['BEV', 'PHEV', 'HEV'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFuelTab(tab)}
                className={`flex-1 text-center py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                  activeFuelTab === tab
                    ? 'bg-mg-white text-mg-red shadow-xs'
                    : 'text-[#68525F] hover:text-mg-aubergine'
                }`}
              >
                {tab === 'BEV' ? '纯电 BEV' : tab === 'PHEV' ? '混动 PHEV' : '轻混 HEV'}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 flex-1 flex flex-col justify-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFuelTab}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                transition={{ duration: 0.2 }}
                className="space-y-1.5"
              >
                {fuelTypeRankings[activeFuelTab].map((item) => {
                  const isMG = item.name.includes('MG') || item.name.includes('Cyberster');
                  return (
                    <div
                      key={item.name}
                      className={`group relative flex flex-col p-2 rounded-lg border transition-all ${
                        isMG
                          ? 'bg-mg-red/5 border-mg-red/20'
                          : 'bg-mg-smoke/40 border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                          <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center border ${getRankBadgeColor(item.rank)}`}>
                            {item.rank}
                          </span>
                          <span className={`text-[11px] font-medium ${isMG ? 'text-mg-red font-semibold' : 'text-[#68525F]'}`}>
                            {item.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold text-mg-aubergine">{item.value}</span>
                          <span className={`text-[8px] font-mono font-bold px-1 rounded ${
                            item.trend === 'up' ? 'text-emerald-600 bg-emerald-50' : item.trend === 'down' ? 'text-mg-burgundy bg-mg-burgundy/5' : 'text-gray-400 bg-gray-50'
                          }`}>
                            {item.change}
                          </span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#EBE4DC]/20 rounded-b-lg overflow-hidden">
                        <motion.div
                          className={`h-full ${isMG ? 'bg-mg-red' : 'bg-[#C4B29E]/50'}`}
                          initial={{ width: 0 }}
                          animate={{ width: getRelativeWidth(item.value, 15) }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
