import React, { useEffect, useState, useCallback } from 'react';
import { fetchBitcoinCandles, fetch24hTicker } from './services/cryptoService';
import { CandleData, PriceStats } from './types';
import NeonHeader from './components/NeonHeader';
import PriceDisplay from './components/PriceDisplay';
import NeonChart from './components/NeonChart';
import { RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [candles, setCandles] = useState<CandleData[]>([]);
  const [stats, setStats] = useState<PriceStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Polling function
  const fetchData = useCallback(async () => {
    try {
      const [candlesData, tickerData] = await Promise.all([
        fetchBitcoinCandles(60), // Get last 60 minutes
        fetch24hTicker()
      ]);
      
      if (candlesData.length > 0) {
        setCandles(candlesData);
      }
      if (tickerData) {
        setStats(tickerData);
      }
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Data sync failed", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial Load and Interval
  useEffect(() => {
    fetchData();
    
    // Poll every 10 seconds to stay fresh (Crypto moves fast)
    const intervalId = setInterval(() => {
      fetchData();
    }, 10000);

    return () => clearInterval(intervalId);
  }, [fetchData]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative pb-20 selection:bg-fuchsia-500 selection:text-white">
      
      {/* Synthwave Background Elements */}
      <div className="retro-grid-container">
        <div className="retro-grid"></div>
      </div>
      
      {/* Sunset/Glow Element */}
      <div className="fixed bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-purple-900/50 to-transparent pointer-events-none z-0" />
      <div className="fixed top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Scanlines Overlay */}
      <div className="scanlines"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-6">
        <NeonHeader />
        
        <PriceDisplay stats={stats} />
        
        {loading && candles.length === 0 ? (
          <div className="w-full h-[400px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <RefreshCw className="w-12 h-12 text-cyan-500 animate-spin" />
              <p className="text-cyan-300 font-mono tracking-widest animate-pulse">CONNECTING TO MAINFRAME...</p>
            </div>
          </div>
        ) : (
          <NeonChart data={candles} />
        )}
        
        <footer className="mt-12 text-center text-slate-500 text-xs font-mono tracking-wider">
          <p className="mb-2">LAST SYNC: {lastUpdated.toLocaleTimeString()}</p>
          <p className="opacity-50">POWERED BY BINANCE PUBLIC API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;