import React from 'react';
import { KPICardData } from '../types';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Activity, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

interface KPISectionProps {
  cards: KPICardData[];
  onCardClick: (cardId: string) => void;
  flashingCards: Record<string, boolean>;
}

export default function KPISection({ cards, onCardClick, flashingCards }: KPISectionProps) {
  // Helper to render sparklines as smooth SVG paths
  const renderSparkline = (points: { value: number }[], trend: string, id: string, isLightBg: boolean) => {
    if (!points || points.length === 0) return null;
    const values = points.map((p) => p.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min === 0 ? 1 : max - min;

    const width = 100;
    const height = 30;
    const padding = 2;

    const coords = points.map((p, i) => {
      const x = (i / (points.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((p.value - min) / range) * (height - padding * 2) - padding;
      return `${x},${y}`;
    });

    const pathData = `M ${coords.join(' L ')}`;
    const color = isLightBg ? '#FFFFFF' : (trend === 'up' ? '#FD2F33' : '#B30E26');

    return (
      <svg className="w-full h-8 overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {/* Filled Area */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          d={`${pathData} L ${width - padding},${height} L ${padding},${height} Z`}
          fill={`url(#grad-${id})`}
        />
        {/* Stroke Line */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pulsing End Point */}
        {coords.length > 0 && (
          <motion.circle
            cx={coords[coords.length - 1].split(',')[0]}
            cy={coords[coords.length - 1].split(',')[1]}
            r="1.75"
            fill={color}
            animate={{ r: [1.75, 3, 1.75] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}
      </svg>
    );
  };

  // Helper to render Circular Progress
  const renderCircleProgress = (percent: number, isLightBg: boolean) => {
    const radius = 24;
    const stroke = 4.5;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percent / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center w-14 h-14">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            stroke={isLightBg ? 'rgba(255,255,255,0.25)' : '#F5EFE9'}
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius + stroke}
            cy={radius + stroke}
          />
          <motion.circle
            stroke={isLightBg ? '#FFFFFF' : '#FD2F33'}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius + stroke}
            cy={radius + stroke}
          />
        </svg>
        <span className={`absolute font-display font-black text-xs ${isLightBg ? 'text-white' : 'text-mg-aubergine'}`}>{Math.round(percent)}%</span>
      </div>
    );
  };

  // Helper to render Semicircle Gauge Dial for Sentiment
  const renderSentimentDial = (percent: number) => {
    const width = 120;
    const height = 60;
    const radius = 45;
    const stroke = 6;
    const cx = width / 2;
    const cy = height + 10;
    
    // Circular path for semicircle
    const circumference = Math.PI * radius;
    const strokeDashoffset = circumference - (percent / 100) * circumference;

    return (
      <div className="relative flex flex-col items-center justify-end h-14 w-28 overflow-hidden">
        <svg className="w-full h-full" viewBox={`0 0 ${width} ${height + 15}`}>
          {/* Base track */}
          <path
            d={`M ${cx - radius},${cy} A ${radius},${radius} 0 0,1 ${cx + radius},${cy}`}
            fill="none"
            stroke="#F5EFE9"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
          {/* Dynamic filled track */}
          <motion.path
            d={`M ${cx - radius},${cy} A ${radius},${radius} 0 0,1 ${cx + radius},${cy}`}
            fill="none"
            stroke={percent < 60 ? '#B30E26' : percent < 80 ? '#F59E0B' : '#FD2F33'}
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            strokeLinecap="round"
          />
          {/* Semicircle Pointer */}
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Rotate pointer by degree corresponding to percent */}
            {/* 0% is -90deg, 100% is 90deg */}
            <motion.line
              x1="0"
              y1="0"
              x2="0"
              y2={-radius + 4}
              stroke="#1E071A"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ rotate: -90 }}
              animate={{ rotate: (percent / 100) * 180 - 90 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <circle cx="0" cy="0" r="3.5" fill="#1E071A" />
          </g>
        </svg>
        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="font-display font-extrabold text-xs text-mg-aubergine">{percent}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 px-6 pt-5">
      {cards.map((card) => {
        const isFlashing = flashingCards[card.id];
        const isUp = card.trend === 'up';
        const isDown = card.trend === 'down';
        
        // Define if this card is rendered as a gorgeous red prominent container (like the world map card in the reference UI)
        const isHeroCard = card.id === 'ytd_sales';

        return (
          <motion.div
            key={card.id}
            id={`kpi_card_${card.id}`}
            whileHover={{ y: -4, scale: 1.015 }}
            onClick={() => onCardClick(card.id)}
            className={`rounded-2xl p-4 flex flex-col justify-between h-[135px] cursor-pointer select-none relative overflow-hidden soft-clay-shadow soft-clay-shadow-hover transition-all duration-300 ${
              isHeroCard 
                ? 'bg-gradient-to-br from-[#FD3539] via-[#ED1C24] to-[#C90810] text-white soft-red-glow border-0'
                : 'bg-white border border-[#EBE4DC]/45'
            } ${
              isFlashing ? 'animate-data-flash' : ''
            } ${card.warning ? 'border-amber-300' : ''}`}
          >
            {/* Soft decorative background glow inside the hero card */}
            {isHeroCard && (
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-white/10 blur-xl pointer-events-none" />
            )}

            {/* Top header line of the card */}
            <div className="flex justify-between items-start z-10">
              <div>
                <p className={`text-[11px] font-bold leading-none mb-0.5 tracking-tight flex items-center gap-1 ${isHeroCard ? 'text-white/90' : 'text-[#8C7A87]'}`}>
                  {card.title}
                </p>
                <p className={`text-[9px] font-mono leading-none tracking-tight ${isHeroCard ? 'text-white/60' : 'text-[#C4B29E]'}`}>
                  {card.titleEn}
                </p>
              </div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${
                isHeroCard
                  ? 'text-white bg-white/15 border border-white/25'
                  : (isUp ? 'text-mg-red bg-mg-red/5 border border-mg-red/10' : isDown ? 'text-[#B30E26] bg-[#B30E26]/5 border border-[#B30E26]/10' : 'text-mg-aubergine bg-[#F6F2EC]')
              }`}>
                {isUp ? (
                  <ArrowUpRight className="w-2.5 h-2.5" />
                ) : isDown ? (
                  <ArrowDownRight className="w-2.5 h-2.5" />
                ) : (
                  <Activity className="w-2.5 h-2.5" />
                )}
                {card.trendValue}
              </span>
            </div>

            {/* Core Value and Interactive Visualizer Row */}
            <div className="flex items-end justify-between my-1 z-10">
              <div className="flex flex-col">
                <span className={`font-display font-black text-lg sm:text-xl tracking-tighter leading-none ${isHeroCard ? 'text-white' : 'text-mg-aubergine'}`}>
                  {typeof card.value === 'number' ? card.value.toLocaleString('zh-CN') : card.value}
                  {card.unit && <span className={`text-[10px] font-normal ml-0.5 ${isHeroCard ? 'text-white/80' : 'text-[#8C7A87]'}`}>{card.unit}</span>}
                </span>
              </div>

              {/* Unique Visualizations depending on Card Type */}
              <div className="w-14 h-10 flex items-center justify-end overflow-hidden">
                {card.id === 'target_completion' ? (
                  renderCircleProgress(typeof card.value === 'number' ? card.value : 68, isHeroCard)
                ) : card.id === 'sentiment_health' ? (
                  renderSentimentDial(typeof card.value === 'number' ? card.value : 76)
                ) : card.id === 'inventory_days' ? (
                  <div className="flex flex-col items-end w-full gap-1">
                    <div className="w-12 bg-[#F6F2EC] h-1.5 rounded-full overflow-hidden border border-[#EBE4DC]/60">
                      <motion.div
                        className="h-full rounded-full bg-amber-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${(Number(card.value) / 90) * 100}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <span className="text-[8px] font-mono font-bold text-amber-600 bg-amber-50 px-1 rounded-full border border-amber-200/50">HS 预警</span>
                  </div>
                ) : (
                  renderSparkline(card.sparkline, card.trend, card.id, isHeroCard)
                )}
              </div>
            </div>

            {/* Sub-label explaining trends */}
            <div className={`text-[9px] border-t pt-1 mt-0.5 flex items-center justify-between z-10 ${
              isHeroCard ? 'text-white/80 border-white/15' : 'text-[#8C7A87] border-[#F6F2EC]'
            }`}>
              <span className="truncate pr-1 font-semibold">{card.subValue}</span>
              {card.warning && (
                <AlertTriangle className="w-3 h-3 text-amber-500 animate-pulse flex-shrink-0" />
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
