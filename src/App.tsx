/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  initialKPICards,
  initialBrandRankings,
  initialMGRankings,
  initialModelPerformances,
  initialFunnelStages,
  initialPRItems,
  drillDownDatabase,
  generateLiveFeedItem,
  sampleLiveFeeds,
} from './data/mockData';
import { KPICardData, RankItem, ModelPerformance, FunnelStage, PRItem, LiveFeedItem } from './types';
import Header from './components/Header';
import KPISection from './components/KPISection';
import RankingsSection from './components/RankingsSection';
import ModelMatrix from './components/ModelMatrix';
import FunnelSection from './components/FunnelSection';
import PRSection from './components/PRSection';
import DrillDownDrawer from './components/DrillDownDrawer';
import LiveFeedTicker from './components/LiveFeedTicker';
import { motion, AnimatePresence } from 'motion/react';
import { Wifi, RefreshCw, Layers, ShieldCheck, Database, Award } from 'lucide-react';

export default function App() {
  // Core dashboard datasets states
  const [kpiCards, setKpiCards] = useState<KPICardData[]>(initialKPICards);
  const [brandRankings, setBrandRankings] = useState<RankItem[]>(initialBrandRankings);
  const [mgRankings, setMgRankings] = useState<RankItem[]>(initialMGRankings);
  const [modelPerformances, setModelPerformances] = useState<ModelPerformance[]>(initialModelPerformances);
  const [funnelStages, setFunnelStages] = useState<FunnelStage[]>(initialFunnelStages);
  const [prItems, setPrItems] = useState<PRItem[]>(initialPRItems);

  // Live feed stream ticker states
  const [liveFeeds, setLiveFeeds] = useState<LiveFeedItem[]>([]);
  const feedIdCounter = useRef<number>(0);

  // High frequency refresh controls
  const [isAutoRefresh, setIsAutoRefresh] = useState<boolean>(true);
  const [refreshInterval, setRefreshInterval] = useState<number>(5); // Default 5 seconds
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [selectedChannel, setSelectedChannel] = useState<string>('全部渠道');

  // Flash / Highlight animation arrays for data-influx
  const [flashingCards, setFlashingCards] = useState<Record<string, boolean>>({});
  const [flashingRankings, setFlashingRankings] = useState<boolean>(false);

  // Depth drill-down overlay states
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [isDrillDownOpen, setIsDrillDownOpen] = useState<boolean>(false);

  // Seed initial feeds on mount
  useEffect(() => {
    const initialFeeds: LiveFeedItem[] = [];
    for (let i = 0; i < 6; i++) {
      initialFeeds.push(generateLiveFeedItem(feedIdCounter.current++));
    }
    setLiveFeeds(initialFeeds);
  }, []);

  // Handler to compute and push real-time dynamic data updates
  const performDynamicUpdate = (isManual: boolean = false) => {
    setIsRefreshing(true);
    setLastUpdated(new Date());

    // 1. Generate new streaming ticker item
    const newFeed = generateLiveFeedItem(feedIdCounter.current++);
    setLiveFeeds((prev) => [newFeed, ...prev.slice(0, 5)]);

    // 2. Increment KPI numbers to show "Data Influx"
    const newFlashedCards: Record<string, boolean> = {};

    setKpiCards((prevCards) =>
      prevCards.map((card) => {
        // Randomly select cards to tick up and trigger highlights
        const shouldUpdate = isManual || Math.random() > 0.45;
        if (!shouldUpdate) return card;

        newFlashedCards[card.id] = true;

        if (card.id === 'ytd_sales') {
          const increment = Math.floor(Math.random() * 4) + 2; // +2 to +5 cars
          const nextVal = (card.value as number) + increment;
          return {
            ...card,
            value: nextVal,
            sparkline: [...card.sparkline.slice(1), { date: '7月', value: nextVal }],
          };
        }

        if (card.id === 'target_completion') {
          // completion goes up proportionally with YTD
          const incrementPercent = Math.random() * 0.05;
          const nextVal = parseFloat(((card.value as number) + incrementPercent).toFixed(2));
          return {
            ...card,
            value: nextVal,
            progress: nextVal,
            subValue: `目标 120,000 | 差距 -${(100 - nextVal).toFixed(1)}%`,
          };
        }

        if (card.id === 'mtd_sales') {
          const increment = Math.floor(Math.random() * 3) + 1; // +1 to +3 cars
          const nextVal = (card.value as number) + increment;
          return {
            ...card,
            value: nextVal,
            sparkline: [...card.sparkline.slice(1), { date: '28号', value: nextVal }],
          };
        }

        if (card.id === 'leads_test_drive') {
          // double metric parser
          const parts = (card.value as string).split(' / ');
          const leads = parseInt(parts[0].replace(/,/g, '')) + (Math.floor(Math.random() * 5) + 3);
          const testDrives = parseInt(parts[1].replace(/,/g, '')) + (Math.floor(Math.random() * 2) + 1);
          return {
            ...card,
            value: `${leads.toLocaleString()} / ${testDrives.toLocaleString()}`,
          };
        }

        if (card.id === 'brand_sov') {
          const delta = parseFloat((Math.random() * 0.15 - 0.05).toFixed(1));
          const nextVal = parseFloat(((card.value as number) + delta).toFixed(1));
          return {
            ...card,
            value: nextVal,
            progress: nextVal,
          };
        }

        if (card.id === 'sentiment_health') {
          const delta = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
          const nextVal = Math.max(50, Math.min(100, (card.value as number) + delta));
          return {
            ...card,
            value: nextVal,
            progress: nextVal,
          };
        }

        return card;
      })
    );

    // 3. Mutate table values slightly
    setModelPerformances((prevPerformances) =>
      prevPerformances.map((model) => {
        const isAssociated = model.id === newFeed.modelName?.toLowerCase().replace(/\s/g, '_') || Math.random() > 0.7;
        if (!isAssociated) return model;

        const increment = Math.floor(Math.random() * 3) + 1;
        const nextSales = model.salesYTD + increment;
        return {
          ...model,
          salesYTD: nextSales,
          // Let's keep inventory days fluctuating around target
          inventoryDays: Math.max(15, Math.min(85, model.inventoryDays + (Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        };
      })
    );

    // 4. Update Rankings values slightly (make MG rank values increment)
    setMgRankings((prevRank) =>
      prevRank.map((item, idx) => {
        if (idx === 0) {
          // MG4 EV sales increments
          const val = parseInt(item.value.toString().replace(/,/g, '')) + (Math.floor(Math.random() * 3) + 1);
          return { ...item, value: val.toLocaleString() };
        }
        return item;
      })
    );

    // Set flash animation indicators
    setFlashingCards(newFlashedCards);
    setFlashingRankings(true);

    // Clear flash classes after 1 second
    setTimeout(() => {
      setFlashingCards({});
      setFlashingRankings(false);
      setIsRefreshing(false);
    }, 1000);
  };

  // High Frequency Periodic Auto-Refresh Hook
  useEffect(() => {
    if (!isAutoRefresh) return;

    const intervalId = setInterval(() => {
      performDynamicUpdate();
    }, refreshInterval * 1000);

    return () => clearInterval(intervalId);
  }, [isAutoRefresh, refreshInterval]);

  // Handler for manual force updates
  const handleManualRefresh = () => {
    if (isRefreshing) return;
    performDynamicUpdate(true);
  };

  // Click handler for deep-dive rows
  const handleRowClick = (modelId: string) => {
    setSelectedModelId(modelId);
    setIsDrillDownOpen(true);
  };

  // Click handler for KPI cards (triggers custom drill-down too!)
  const handleKPICardClick = (cardId: string) => {
    // We map KPI card clicks directly to their core associated model deep dive for seamless navigation!
    if (cardId === 'ytd_sales' || cardId === 'mtd_sales' || cardId === 'target_completion') {
      handleRowClick('mg4_ev');
    } else if (cardId === 'sentiment_health' || cardId === 'brand_sov') {
      handleRowClick('cyberster');
    } else if (cardId === 'inventory_days') {
      handleRowClick('mg_hs');
    } else {
      handleRowClick('mg_zs');
    }
  };

  const handlePrItemClick = (prItem: PRItem) => {
    if (prItem.associatedModel) {
      handleRowClick(prItem.associatedModel);
    } else {
      handleRowClick('mg4_ev');
    }
  };

  // Get active selected dataset for Drill-down
  const selectedDrillDownData = selectedModelId ? drillDownDatabase[selectedModelId] : null;
  const selectedModelPerformance = selectedModelId ? modelPerformances.find((m) => m.id === selectedModelId) || null : null;

  return (
    <div className="min-h-screen bg-mg-smoke flex flex-col font-sans selection:bg-mg-red/20">
      
      {/* 1. TOP HEADER NAVIGATION WITH FILTER CONTROLS */}
      <Header
        isAutoRefresh={isAutoRefresh}
        setIsAutoRefresh={setIsAutoRefresh}
        refreshInterval={refreshInterval}
        setRefreshInterval={setRefreshInterval}
        onManualRefresh={handleManualRefresh}
        isRefreshing={isRefreshing}
        lastUpdated={lastUpdated}
        selectedChannel={selectedChannel}
        setSelectedChannel={setSelectedChannel}
      />

      {/* 2. REAL-TIME STREAMING DATA FEED TICKER (DATA INFLUX) */}
      <LiveFeedTicker feeds={liveFeeds} />

      {/* 3. MAIN DASHBOARD CONTENT COCKPIT */}
      <main className="flex-1 pb-10 space-y-5">
        
        {/* ROW A: HIGH-READABILITY KPI CARDS (8 COLUMNS) */}
        <KPISection
          cards={kpiCards}
          onCardClick={handleKPICardClick}
          flashingCards={flashingCards}
        />

        {/* ROW B: RANKINGS & FUNNEL TABLE (TWO FLUID CONTAINERS) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 px-6">
          {/* Column 1: Sales Rankings List (takes 8 grid cols - wider) */}
          <div className="xl:col-span-8 h-[450px]">
            <RankingsSection
              brandRankings={brandRankings}
              mgRankings={mgRankings}
              flashingRankings={flashingRankings}
            />
          </div>

          {/* Column 2: Market-to-Sales Funnel (takes 4 grid cols - narrowed) */}
          <div className="xl:col-span-4 h-[450px]">
            <FunnelSection
              funnelStages={funnelStages}
              overallConversion="2.28%"
              overallConversionTrend="+0.54% ↑"
              orderGap={422}
            />
          </div>
        </div>

        {/* ROW C: PERFORMANCE MATRIX & PR MONITORING */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 px-6">
          {/* Column 1: Core Model Performance Matrix (takes 7 grid cols) */}
          <div className="lg:col-span-7 h-[450px]">
            <ModelMatrix
              models={modelPerformances}
              onRowClick={handleRowClick}
              selectedModelId={selectedModelId}
            />
          </div>

          {/* Column 2: PR & Public Sentiment (takes 5 grid cols) */}
          <div className="lg:col-span-5 h-[450px]">
            <PRSection
              prItems={prItems}
              onPrItemClick={handlePrItemClick}
            />
          </div>
        </div>

      </main>

      {/* 4. REAL-TIME FOOTER SYSTEM STATUS SIGNATURE */}
      <footer className="bg-mg-white/80 border-t border-[#EBE4DC] py-4 text-center text-[11px] text-[#8C7A87] select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-semibold">
            MG UK Executive Command Center | MG英国经营决策智能控制舱
          </p>
          <div className="flex items-center gap-2 font-mono">
            <span className="flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-mg-red" />
              <span>Durable Cloud Database: Active</span>
            </span>
            <span className="text-[#C4B29E]">|</span>
            <span className="flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>Refresh Speed: {refreshInterval}s</span>
            </span>
          </div>
        </div>
      </footer>

      {/* 5. DEEP DRILL-DOWN ANALYTICS DRAWER OVERLAY (TRIGGERED INTERACTIVELY) */}
      <DrillDownDrawer
        isOpen={isDrillDownOpen}
        onClose={() => setIsDrillDownOpen(false)}
        data={selectedDrillDownData}
        performance={selectedModelPerformance}
      />

    </div>
  );
}
