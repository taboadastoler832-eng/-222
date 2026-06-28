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
    <header className="bg-mg-white/85 backdrop-blur-md border-b border-[#F0EAE1] px-6 py-4 sticky top-0 z-30 shadow-[0_4px_30px_rgba(215,200,185,0.12)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Left Side: Brand Logo and Title */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full border border-mg-red/30 flex items-center justify-center bg-mg-red text-mg-white relative overflow-hidden group shadow-[0_4px_16px_rgba(253,47,51,0.22)]">
            <span className="font-display font-black text-base tracking-tighter group-hover:scale-110 transition-transform">MG</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-15 transition-opacity" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-extrabold text-lg md:text-xl text-mg-aubergine tracking-tight">
                MG UK Executive Command Center
              </h1>
              <span className="bg-mg-red/10 text-mg-red px-2.5 py-0.5 rounded-full text-[9px] font-mono font-black tracking-wider animate-pulse border border-mg-red/20">
                LIVE
              </span>
            </div>
            <p className="text-[11px] text-[#8C7A87] font-semibold mt-0.5">
              MG英国数字化经营决策中心 • 实时清爽清透驾驶舱
            </p>
          </div>
        </div>

        {/* Right Side: Filters, Controls and Status */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Live Sync Status */}
          <div className="hidden lg:flex items-center gap-2 bg-[#F6F2EC] border border-[#EBE4DC]/50 px-3.5 py-1.5 rounded-full text-xs font-mono">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-[#8C7A87] font-medium text-[11px]">高频刷新就绪</span>
            <span className="text-[#EBE4DC]">|</span>
            <span className="text-[#8C7A87] font-bold text-[11px]">更新于: {lastUpdated.toLocaleTimeString('zh-CN', { hour12: false })}</span>
          </div>

          {/* Date Selector */}
          <div className="flex items-center gap-1.5 bg-[#F6F2EC] border border-[#EBE4DC]/50 px-3.5 py-1.5 rounded-full text-xs text-mg-aubergine font-bold text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-mg-red/80" />
            <span>截至: {timeStr.split(' ')[0] || '2026-06-28'}</span>
          </div>

          {/* Channel Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setShowChannelDropdown(!showChannelDropdown);
                setShowIntervalDropdown(false);
              }}
              className="flex items-center gap-2 bg-white border border-[#EBE4DC]/80 px-4 py-1.5 rounded-full text-xs font-bold text-mg-aubergine hover:bg-mg-smoke hover:border-mg-red/40 transition-all cursor-pointer shadow-2xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-mg-red/80" />
              <span>{selectedChannel}</span>
            </button>
            <AnimatePresence>
              {showChannelDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowChannelDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-52 bg-white border border-[#EBE4DC] rounded-2xl shadow-[0_12px_40px_rgba(215,200,185,0.3)] z-50 overflow-hidden p-1.5"
                  >
                    {channels.map((chan) => (
                      <button
                        key={chan}
                        onClick={() => {
                          setSelectedChannel(chan);
                          setShowChannelDropdown(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                          selectedChannel === chan
                            ? 'text-mg-red font-bold bg-mg-red/5'
                            : 'text-mg-aubergine hover:bg-[#F6F2EC]'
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
          <div className="flex items-center bg-[#F6F2EC] border border-[#EBE4DC]/50 rounded-full p-0.5">
            <button
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isAutoRefresh
                  ? 'bg-mg-red text-white shadow-[0_4px_12px_rgba(253,47,51,0.22)]'
                  : 'text-[#8C7A87] hover:text-mg-aubergine'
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
                className="px-2.5 py-1 text-xs text-[#8C7A87] hover:text-mg-aubergine font-mono font-bold hover:bg-[#EBE4DC]/50 rounded-full transition-all cursor-pointer"
              >
                ⚙️
              </button>
              <AnimatePresence>
                {showIntervalDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowIntervalDropdown(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-36 bg-white border border-[#EBE4DC] rounded-2xl shadow-[0_12px_40px_rgba(215,200,185,0.3)] z-50 overflow-hidden p-1.5"
                    >
                      <div className="px-3 py-1.5 mb-1 bg-[#F6F2EC] rounded-xl">
                        <span className="text-[10px] font-bold text-[#8C7A87] block">选择速率</span>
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
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                            refreshInterval === item.value
                              ? 'text-mg-red font-bold bg-mg-red/5'
                              : 'text-mg-aubergine hover:bg-[#F6F2EC]'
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
            whileTap={{ scale: 0.96 }}
            onClick={onManualRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 bg-mg-aubergine hover:bg-mg-aubergine/90 text-white px-4 py-2 rounded-full text-xs font-bold shadow-[0_4px_12px_rgba(30,7,26,0.12)] hover:shadow-[0_8px_20px_rgba(30,7,26,0.2)] transition-all disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className={`w-3.5 h-3.5 text-[#FD2F33] ${isRefreshing ? 'animate-bounce' : ''}`} />
            <span>立即同步</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
