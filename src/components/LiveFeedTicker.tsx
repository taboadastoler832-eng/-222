import React from 'react';
import { LiveFeedItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShoppingBag, Calendar, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';

interface LiveFeedTickerProps {
  feeds: LiveFeedItem[];
}

export default function LiveFeedTicker({ feeds }: LiveFeedTickerProps) {
  // Get icon and color depending on feed type
  const getFeedMeta = (type: string) => {
    switch (type) {
      case 'order':
        return {
          icon: <ShoppingBag className="w-3 h-3 text-mg-white" />,
          bg: 'bg-mg-red',
          text: 'text-mg-red',
          border: 'border-mg-red/35',
          label: '确认订单',
        };
      case 'testdrive':
        return {
          icon: <Calendar className="w-3 h-3 text-mg-white" />,
          bg: 'bg-mg-burgundy',
          text: 'text-mg-burgundy',
          border: 'border-mg-burgundy/30',
          label: '预约试驾',
        };
      case 'lead':
        return {
          icon: <Zap className="w-3.5 h-3.5 text-mg-white" />,
          bg: 'bg-mg-aubergine',
          text: 'text-mg-aubergine',
          border: 'border-mg-aubergine/30',
          label: '线索留资',
        };
      case 'review':
        return {
          icon: <ShieldCheck className="w-3 h-3 text-mg-white" />,
          bg: 'bg-emerald-600',
          text: 'text-emerald-700',
          border: 'border-emerald-500/20',
          label: '车主口碑',
        };
      case 'competitor':
      default:
        return {
          icon: <AlertTriangle className="w-3 h-3 text-mg-white" />,
          bg: 'bg-amber-500',
          text: 'text-amber-700',
          border: 'border-amber-300',
          label: '竞品动态',
        };
    }
  };

  const Zap = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  );

  return (
    <div className="bg-[#FAF8F5]/90 backdrop-blur-md border-y border-[#F0EAE1] px-6 py-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_1px_4px_rgba(215,200,185,0.05)] flex items-center gap-3 select-none overflow-hidden h-[45px]">
      {/* Live label prefix */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mg-red opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-mg-red"></span>
        </span>
        <span className="font-display font-black text-xs text-mg-red tracking-tight flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-mg-red" />
          实时智数流:
        </span>
      </div>

      {/* Interactive scrolling feed */}
      <div className="flex-1 relative h-6 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <div className="absolute inset-0 flex items-center gap-4 flex-nowrap overflow-hidden">
            {feeds.map((feed, index) => {
              const meta = getFeedMeta(feed.type);
              return (
                <motion.div
                  key={feed.id}
                  layout
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1 - index * 0.18, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.95 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 120 }}
                  className={`flex items-center gap-2 px-3 py-1 rounded-full border bg-white/95 ${meta.border} flex-shrink-0 text-[10px] shadow-[0_2px_10px_rgba(189,172,155,0.06)]`}
                >
                  {/* Timestamp */}
                  <span className="font-mono text-[#8C7A87]/70 font-semibold">{feed.timestamp}</span>

                  {/* Icon and Category Label */}
                  <div className={`w-4 h-4 rounded-full ${meta.bg} flex items-center justify-center scale-90 shadow-sm`}>
                    {meta.icon}
                  </div>
                  <span className={`font-extrabold ${meta.text}`}>{meta.label}</span>

                  <span className="text-[#EBE4DC]">|</span>

                  {/* Body text */}
                  <span className="font-semibold text-mg-aubergine max-w-[280px] truncate">
                    {feed.message}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </div>

      {/* System connection hint */}
      <div className="hidden md:flex items-center gap-1 text-[9px] text-[#8C7A87]/60 font-bold flex-shrink-0">
        <span>全英展厅 CRM 数据中心已联动</span>
      </div>
    </div>
  );
}
