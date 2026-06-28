import React from 'react';
import { ModelPerformance } from '../types';
import { motion } from 'motion/react';
import { Activity, Flame, ShieldAlert, BadgeCheck, Eye, Compass, TrendingUp, TrendingDown } from 'lucide-react';

interface ModelMatrixProps {
  models: ModelPerformance[];
  onRowClick: (modelId: string) => void;
  selectedModelId: string | null;
}

export default function ModelMatrix({ models, onRowClick, selectedModelId }: ModelMatrixProps) {
  const getStatusStyle = (type: string) => {
    switch (type) {
      case 'danger': // MG Red
        return 'bg-mg-red/10 text-mg-red border-mg-red/20';
      case 'warning': // MG Burgundy / Amber
        return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'success': // Stable / safe
        return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'primary': // Cyberster highlight
        return 'bg-mg-burgundy/10 text-mg-burgundy border-mg-burgundy/20';
      case 'info': // New vehicle
      default:
        return 'bg-blue-50 text-blue-600 border-blue-200';
    }
  };

  const getPressureBadge = (pressure: string) => {
    switch (pressure) {
      case 'High':
        return <span className="bg-mg-red/10 text-mg-red font-semibold px-2 py-0.5 rounded-full text-[10px] border border-mg-red/20">高</span>;
      case 'Medium':
        return <span className="bg-amber-50 text-amber-600 font-semibold px-2 py-0.5 rounded-full text-[10px] border border-amber-200">中</span>;
      case 'Low':
      default:
        return <span className="bg-emerald-50 text-emerald-600 font-semibold px-2 py-0.5 rounded-full text-[10px] border border-emerald-200">低</span>;
    }
  };

  // Render a simple vector indicator of the car model
  const getCarIcon = (id: string) => {
    switch (id) {
      case 'cyberster':
        return <Flame className="w-4 h-4 text-mg-red" />;
      case 'mg4_ev':
        return <Zap className="w-4 h-4 text-mg-red animate-pulse" />;
      case 'mg_hs':
        return <ShieldAlert className="w-4 h-4 text-mg-burgundy" />;
      case 'mg_zs':
        return <BadgeCheck className="w-4 h-4 text-emerald-600" />;
      case 'mg5':
      default:
        return <Compass className="w-4 h-4 text-gray-500" />;
    }
  };

  const Zap = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  );

  return (
    <div className="bg-white rounded-3xl p-5 soft-clay-shadow soft-clay-shadow-hover flex flex-col h-full justify-between border border-[#EBE4DC]/40">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[#F6F2EC] pb-3.5 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-mg-burgundy/5 flex items-center justify-center border border-mg-burgundy/10 shadow-2xs">
            <Activity className="w-4 h-4 text-[#B30E26]" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm text-mg-aubergine tracking-tight">
              核心车型表现矩阵 (YTD)
            </h3>
            <p className="text-[9px] text-[#8C7A87]/70 font-mono leading-none mt-0.5">
              Core Model Performance Matrix
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-bold text-[#8C7A87]">
          <span className="flex items-center gap-1.5 bg-mg-red/5 text-mg-red px-3 py-1 rounded-full border border-mg-red/10 shadow-3xs animate-pulse">
            💡 点击行触发深度钻取穿透分析
          </span>
        </div>
      </div>

      {/* Main Responsive Table */}
      <div className="overflow-x-auto flex-1 flex flex-col justify-between">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#F5EFE9] text-[10px] font-bold text-[#8C7A87] uppercase tracking-wider font-mono">
              <th className="py-2.5 px-2">车型 (Model)</th>
              <th className="py-2.5 px-2 text-right">YTD销量 (YoY)</th>
              <th className="py-2.5 px-2 text-right">搜索热度 (YoY)</th>
              <th className="py-2.5 px-2 text-center">竞品压力</th>
              <th className="py-2.5 px-2 text-center">产品口碑 (NPS)</th>
              <th className="py-2.5 px-2 text-center">库存天数</th>
              <th className="py-2.5 px-2 text-center">当前状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F5EFE9]">
            {models.map((item) => {
              const isSelected = selectedModelId === item.id;
              return (
                <motion.tr
                  key={item.id}
                  id={`model_row_${item.id}`}
                  onClick={() => onRowClick(item.id)}
                  whileHover={{ x: 4, backgroundColor: 'rgba(247, 243, 239, 0.4)' }}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'bg-mg-smoke/70 font-semibold border-l-4 border-mg-red' : ''
                  }`}
                >
                  {/* Model column */}
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-mg-smoke flex items-center justify-center border border-[#EBE4DC]">
                        {getCarIcon(item.id)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-mg-aubergine block leading-tight">{item.model}</span>
                        <span className="text-[9px] text-[#C4B29E] font-mono leading-none tracking-tight">Active</span>
                      </div>
                    </div>
                  </td>

                  {/* Sales volume column */}
                  <td className="py-3 px-2 text-right">
                    <div className="inline-flex flex-col items-end">
                      <span className="text-xs font-mono font-bold text-[#28001E]">
                        {item.salesYTD.toLocaleString('zh-CN')} <span className="text-[10px] font-normal text-gray-500">辆</span>
                      </span>
                      {item.salesYoY !== 0 ? (
                        <span className={`text-[9px] font-mono font-bold flex items-center gap-0.5 ${
                          item.salesYoY > 0 ? 'text-emerald-600' : 'text-mg-burgundy'
                        }`}>
                          {item.salesYoY > 0 ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                          {item.salesYoY > 0 ? '+' : ''}{item.salesYoY}%
                        </span>
                      ) : (
                        <span className="text-[9px] text-gray-400 font-mono">--</span>
                      )}
                    </div>
                  </td>

                  {/* Search Trend column */}
                  <td className="py-3 px-2 text-right">
                    <span className={`text-xs font-mono font-bold ${
                      item.searchTrend > 10 ? 'text-emerald-600' : item.searchTrend < 0 ? 'text-mg-burgundy' : 'text-mg-aubergine'
                    }`}>
                      {item.searchTrend > 0 ? '+' : ''}{item.searchTrend}%
                    </span>
                  </td>

                  {/* Competitive Pressure column */}
                  <td className="py-3 px-2 text-center">
                    {getPressureBadge(item.competitvePressure)}
                  </td>

                  {/* Reputation NPS column */}
                  <td className="py-3 px-2 text-center">
                    <div className="inline-flex items-center justify-center gap-1.5">
                      <div className="w-12 bg-mg-smoke h-1.5 rounded-full overflow-hidden border border-[#EBE4DC]">
                        <div
                          className="h-full rounded-full bg-mg-burgundy"
                          style={{ width: `${Math.max(0, (item.reputationNPS + 10) / 60 * 100)}%` }}
                        />
                      </div>
                      <span className={`text-xs font-mono font-bold ${
                        item.reputationNPS > 25 ? 'text-emerald-600' : item.reputationNPS < 0 ? 'text-mg-burgundy' : 'text-mg-aubergine'
                      }`}>
                        {item.reputationNPS > 0 ? '+' : ''}{item.reputationNPS}
                      </span>
                    </div>
                  </td>

                  {/* Inventory days column */}
                  <td className="py-3 px-2 text-center">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      item.inventoryDays > 50 ? 'text-mg-burgundy bg-mg-burgundy/5' : 'text-emerald-700 bg-emerald-50'
                    }`}>
                      {item.inventoryDays}天
                    </span>
                  </td>

                  {/* Status chip column */}
                  <td className="py-3 px-2 text-center">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold border ${getStatusStyle(item.statusType)}`}>
                      {item.statusText}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Row count summary or helper footer */}
      <div className="flex items-center justify-between border-t border-[#F5EFE9] pt-3 text-[10px] text-[#8C7A87]">
        <span>共 5 款核心车型在售</span>
        <span>覆盖 纯电 BEV / 插混 PHEV / 混动 HEV 车型</span>
      </div>
    </div>
  );
}
