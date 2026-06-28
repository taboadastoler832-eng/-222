import React, { useState, useEffect } from 'react';
import { Calendar, RefreshCw, SlidersHorizontal, ShieldAlert, Sparkles, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  isAutoRefresh: boolean;
  setIsAutoRefresh: (val: boolean) => void;
  refreshInterval: number; // in seconds
  setRefreshInterval: (val: number) => void;
  onManualRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated: Date;
  selectedChannel: string;
  setSelectedChannel: (val: string) => void;
}

export default function Header({
  isAutoRefresh,
  setIsAutoRefresh,
  refreshInterval,
  setRefreshInterval,
  onManualRefresh,
  isRefreshing,
  lastUpdated,
  selectedChannel,
  setSelectedChannel,
}: HeaderProps) {
  const [showChannelDropdown, setShowChannelDropdown] = useState(false);
  const [showIntervalDropdown, setShowIntervalDropdown] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  const [countdown, setCountdown] = useState(refreshInterval);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }) + ' ' + now.toLocaleTimeString('zh-CN', { hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle countdown animation
  useEffect(() => {
    if (!isAutoRefresh) {
      setCountdown(refreshInterval);
      return;
    }
    setCountdown(refreshInterval);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // trigger manual refresh is handled by App.tsx, we just reset here
          return refreshInterval;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAutoRefresh, refreshInterval, lastUpdated]);

  const channels = ['全部渠道', '线上直营 (Direct)', '线下经销商 (Dealer)', '集团 Fleet 业务'];
  const intervals = [
    { label: '3秒高频', value: 3 },
    { label: '5秒极速', value: 5 },
    { label: '10秒监控', value: 10 },
    { label: '30秒适中', value: 30 },
  ];

  return (
    <header className="bg-mg-white border-b border-[#EBE4DC] px-6 py-4 sticky top-0 z-30 shadow-xs">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Left Side: Brand Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-mg-red flex items-center justify-center bg-mg-aubergine text-mg-white relative overflow-hidden group">
            <span className="font-display font-extrabold text-lg tracking-tighter group-hover:scale-110 transition-transform">MG</span>
            <div className="absolute inset-0 bg-mg-red opacity-0 group-hover:opacity-10 transition-opacity" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-xl md:text-2xl text-mg-aubergine tracking-tight">
                MG UK Executive Command Center
              </h1>
              <span className="bg-mg-red/10 text-mg-red px-2 py-0.5 rounded text-xs font-mono font-medium animate-pulse">
                LIVE
              </span>
            </div>
            <p className="text-xs text-mg-aubergine/60 font-medium">
              MG英国经营驾驶舱 • 数字化实时决策决策看板
            </p>
          </div>
        </div>

        {/* Right Side: Filters, Controls and Status */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Live Sync Status */}
          <div className="hidden lg:flex items-center gap-2 bg-mg-smoke border border-[#EBE4DC] px-3 py-1.5 rounded-lg text-xs font-mono">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-[#68525F]">高频刷新就绪</span>
            <span className="text-[#C4B29E]">|</span>
            <span className="text-[#68525F]/80">更新于: {lastUpdated.toLocaleTimeString('zh-CN', { hour12: false })}</span>
          </div>

          {/* Date Selector */}
          <div className="flex items-center gap-2 bg-mg-smoke border border-[#EBE4DC] px-3 py-1.5 rounded-lg text-xs text-[#28001E] font-medium">
            <Calendar className="w-4 h-4 text-mg-red" />
            <span>数据截至: {timeStr.split(' ')[0] || '2026-06-28'}</span>
          </div>

          {/* Channel Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setShowChannelDropdown(!showChannelDropdown);
                setShowIntervalDropdown(false);
              }}
              className="flex items-center gap-2 bg-mg-white border border-[#EBE4DC] px-3 py-1.5 rounded-lg text-xs font-medium text-mg-aubergine hover:bg-mg-smoke hover:border-mg-red/50 transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#A00022]" />
              <span>{selectedChannel}</span>
            </button>
            <AnimatePresence>
              {showChannelDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowChannelDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-1.5 w-48 bg-mg-white border border-[#EBE4DC] rounded-xl shadow-lg z-50 overflow-hidden"
                  >
                    {channels.map((chan) => (
                      <button
                        key={chan}
                        onClick={() => {
                          setSelectedChannel(chan);
                          setShowChannelDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors hover:bg-mg-smoke ${
                          selectedChannel === chan
                            ? 'text-mg-red font-semibold bg-mg-smoke'
                            : 'text-mg-aubergine'
                        }`}
                      >
                        {chan}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Auto Refresh Toggle & Selector */}
          <div className="flex items-center bg-mg-smoke border border-[#EBE4DC] rounded-lg p-0.5">
            <button
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                isAutoRefresh
                  ? 'bg-mg-red text-mg-white shadow-xs'
                  : 'text-[#68525F] hover:text-mg-aubergine'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoRefresh ? 'animate-spin' : ''}`} style={{ animationDuration: isAutoRefresh ? `${refreshInterval}s` : '0s' }} />
              <span>{isAutoRefresh ? `${countdown}s` : '自动刷新'}</span>
            </button>

            {/* Interval Trigger Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowIntervalDropdown(!showIntervalDropdown);
                  setShowChannelDropdown(false);
                }}
                className="px-2 py-1 text-xs text-[#68525F] hover:text-mg-aubergine font-mono font-bold hover:bg-[#EBE4DC]/50 rounded-md transition-all cursor-pointer"
              >
                ⚙️
              </button>
              <AnimatePresence>
                {showIntervalDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowIntervalDropdown(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-1.5 w-32 bg-mg-white border border-[#EBE4DC] rounded-xl shadow-lg z-50 overflow-hidden"
                    >
                      <div className="p-2 border-b border-[#EBE4DC] bg-mg-smoke">
                        <span className="text-[10px] font-bold text-[#68525F] block">选择刷新速率</span>
                      </div>
                      {intervals.map((item) => (
                        <button
                          key={item.value}
                          onClick={() => {
                            setRefreshInterval(item.value);
                            setCountdown(item.value);
                            setIsAutoRefresh(true);
                            setShowIntervalDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 text-xs transition-colors hover:bg-mg-smoke ${
                            refreshInterval === item.value
                              ? 'text-mg-red font-semibold'
                              : 'text-mg-aubergine'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Manual Force Refresh Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onManualRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1 bg-mg-aubergine hover:bg-[#1E0016] text-mg-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm hover:shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className={`w-3.5 h-3.5 text-mg-red ${isRefreshing ? 'animate-bounce' : ''}`} />
            <span>立即同步</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
