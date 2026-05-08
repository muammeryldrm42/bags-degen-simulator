"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import {
  Zap, TrendingUp, TrendingDown, Activity, Trophy,
  Scan, Wallet, Radio, ChevronUp, ChevronDown,
  AlertTriangle, Star, RefreshCw, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import {
  TOKENS, AI_VERDICTS, LEADERBOARD, INITIAL_ACTIVITIES,
  SCAN_MESSAGES, ACTIVITY_POOL,
  type Token, type AIVerdict, type ActivityItem,
} from "@/lib/constants";

// ─── Utility ────────────────────────────────────────────────────────────────
function randomWallet() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789";
  const s = (n: number) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${s(3)}...${s(2)}`;
}
function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function formatSol(n: number) { return n.toFixed(4); }

const VERDICT_COLORS: Record<string, string> = {
  BULLISH: "text-[#14F195]",
  WAGMI: "text-[#14F195]",
  BEARISH: "text-red-400",
  NGMI: "text-red-400",
  DEGEN: "text-[#8B5CF6]",
};
const VERDICT_BG: Record<string, string> = {
  BULLISH: "bg-[#14F195]/10 border-[#14F195]/30",
  WAGMI: "bg-[#14F195]/10 border-[#14F195]/30",
  BEARISH: "bg-red-500/10 border-red-500/30",
  NGMI: "bg-red-500/10 border-red-500/30",
  DEGEN: "bg-[#8B5CF6]/10 border-[#8B5CF6]/30",
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function PulsingDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14F195] opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14F195]" />
    </span>
  );
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-xl border border-white/[0.06] bg-[#121212]/80 backdrop-blur-md shadow-[0_4px_32px_rgba(0,0,0,0.5)] ${className}`}>
      {children}
    </div>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({ balance }: { balance: number }) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] bg-[#050505]/90 backdrop-blur sticky top-0 z-50"
    >
      <div className="flex items-center gap-3">
        <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#14F195]/60 shadow-lg shadow-[#8B5CF6]/30">
          <Zap size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-widest text-white font-mono uppercase">Bags Degen Simulator</h1>
          <p className="text-[10px] text-white/30 tracking-wider font-mono">by bags.fm ecosystem</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <PulsingDot />
          <span className="text-[10px] text-[#14F195] font-mono tracking-widest uppercase">Live</span>
        </div>
        <GlassCard className="flex items-center gap-2.5 px-4 py-2">
          <Wallet size={14} className="text-[#8B5CF6]" />
          <div className="text-right">
            <p className="text-[10px] text-white/30 font-mono tracking-wider">PAPER WALLET</p>
            <motion.p
              key={balance}
              initial={{ scale: 1.1, color: "#14F195" }}
              animate={{ scale: 1, color: "#ffffff" }}
              transition={{ duration: 0.4 }}
              className="text-sm font-bold font-mono text-white"
            >
              {formatSol(balance)} <span className="text-[#14F195]">SOL</span>
            </motion.p>
          </div>
        </GlassCard>
      </div>
    </motion.header>
  );
}

// ─── Alpha Scanner ────────────────────────────────────────────────────────────
function AlphaScanner() {
  const [scanning, setScanning] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [verdict, setVerdict] = useState<AIVerdict | null>(null);
  const [scanCount, setScanCount] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScan = useCallback(() => {
    if (scanning) return;
    setScanning(true);
    setVerdict(null);
    setProgress(0);
    setMsgIndex(0);
    let step = 0;
    const total = SCAN_MESSAGES.length;
    intervalRef.current = setInterval(() => {
      step++;
      setMsgIndex(Math.min(step, total - 1));
      setProgress(Math.min((step / total) * 100, 100));
      if (step >= total) {
        clearInterval(intervalRef.current!);
        setTimeout(() => {
          setVerdict(pick(AI_VERDICTS));
          setScanning(false);
          setScanCount((c) => c + 1);
        }, 400);
      }
    }, 500);
  }, [scanning]);

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  return (
    <GlassCard className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30">
          <Scan size={18} className="text-[#8B5CF6]" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-white font-mono tracking-wider uppercase">AI Alpha Scanner</h2>
          <p className="text-[10px] text-white/30 font-mono">{scanCount} scans performed this session</p>
        </div>
      </div>

      <motion.button
        onClick={startScan}
        disabled={scanning}
        whileHover={{ scale: scanning ? 1 : 1.02 }}
        whileTap={{ scale: scanning ? 1 : 0.97 }}
        className={`relative w-full py-4 rounded-xl font-mono font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300
          ${scanning
            ? "bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#8B5CF6] cursor-not-allowed"
            : "bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] border border-[#8B5CF6]/60 text-white shadow-lg shadow-[#8B5CF6]/25 hover:shadow-[#8B5CF6]/40"
          }`}
      >
        {scanning && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          />
        )}
        <span className="flex items-center justify-center gap-2">
          {scanning ? <RefreshCw size={14} className="animate-spin" /> : <Zap size={14} />}
          {scanning ? "Scanning..." : "⚡ Scan for Alpha"}
        </span>
      </motion.button>

      <AnimatePresence mode="wait">
        {scanning && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#14F195]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs text-[#8B5CF6] font-mono tracking-wider"
            >
              {">"} {SCAN_MESSAGES[msgIndex]}
            </motion.p>
          </motion.div>
        )}

        {verdict && !scanning && (
          <motion.div
            key={`verdict-${scanCount}`}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 250, damping: 22 }}
            className={`rounded-xl border p-4 space-y-3 ${VERDICT_BG[verdict.rating]}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-mono font-bold tracking-widest px-2 py-0.5 rounded border ${VERDICT_BG[verdict.rating]} ${VERDICT_COLORS[verdict.rating]}`}>
                {verdict.rating}
              </span>
              <div className="flex items-center gap-1.5">
                <Star size={11} className="text-yellow-400" />
                <span className="text-xs font-mono text-white/50">{verdict.confidence}% confidence</span>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed font-light">
              {verdict.verdict}
            </p>
            <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${verdict.rating === "BULLISH" || verdict.rating === "WAGMI" ? "bg-[#14F195]" : verdict.rating === "DEGEN" ? "bg-[#8B5CF6]" : "bg-red-400"}`}
                initial={{ width: 0 }}
                animate={{ width: `${verdict.confidence}%` }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

// ─── Token Table ─────────────────────────────────────────────────────────────
function TokenMarket({ onTrade }: { onTrade: (token: Token, buy: boolean) => void }) {
  const [tradeFlash, setTradeFlash] = useState<{ id: string; dir: "buy" | "sell" } | null>(null);

  const handleTrade = (token: Token, buy: boolean) => {
    setTradeFlash({ id: token.id, dir: buy ? "buy" : "sell" });
    onTrade(token, buy);
    setTimeout(() => setTradeFlash(null), 700);
  };

  return (
    <GlassCard className="overflow-hidden">
      <div className="p-4 border-b border-white/[0.06] flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#14F195]/10 border border-[#14F195]/20">
          <Activity size={16} className="text-[#14F195]" />
        </div>
        <h2 className="text-sm font-bold text-white font-mono tracking-wider uppercase">Token Market</h2>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {TOKENS.map((token, i) => {
          const isUp = token.change24h > 0;
          const flash = tradeFlash?.id === token.id;
          return (
            <motion.div
              key={token.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 200, damping: 20 }}
              className={`flex items-center gap-3 px-4 py-3 transition-colors duration-200 ${flash ? (tradeFlash?.dir === "buy" ? "bg-[#14F195]/10" : "bg-red-500/10") : "hover:bg-white/[0.02]"}`}
            >
              <span className="text-xl w-8 text-center">{token.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white font-mono">{token.symbol}</span>
                  <span className="text-[10px] text-white/30 truncate">{token.name}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-[10px] text-white/40 font-mono">${token.price < 0.001 ? token.price.toFixed(8) : token.price.toFixed(5)}</span>
                  <span className="text-[10px] text-white/25">Vol: {token.volume}</span>
                </div>
              </div>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-bold ${isUp ? "text-[#14F195] bg-[#14F195]/10" : "text-red-400 bg-red-500/10"}`}>
                {isUp ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                {Math.abs(token.change24h).toFixed(1)}%
              </div>
              <div className="flex gap-1.5">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleTrade(token, true)}
                  className="px-2.5 py-1 rounded text-[10px] font-mono font-bold bg-[#14F195]/15 border border-[#14F195]/30 text-[#14F195] hover:bg-[#14F195]/25 transition-colors"
                >
                  BUY
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleTrade(token, false)}
                  className="px-2.5 py-1 rounded text-[10px] font-mono font-bold bg-red-500/10 border border-red-500/25 text-red-400 hover:bg-red-500/20 transition-colors"
                >
                  SELL
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

// ─── Live Activity Feed ───────────────────────────────────────────────────────
function ActivityFeed() {
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);

  useEffect(() => {
    const interval = setInterval(() => {
      const pool = pick(ACTIVITY_POOL);
      const newItem: ActivityItem = {
        id: Math.random().toString(36).slice(2),
        wallet: randomWallet(),
        action: pool.action,
        amount: pool.amount,
        token: pool.suffix,
        time: "just now",
      };
      setActivities((prev) => [newItem, ...prev.slice(0, 14)]);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <GlassCard className="flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/[0.06] flex items-center gap-3 shrink-0">
        <div className="p-2 rounded-lg bg-[#14F195]/10 border border-[#14F195]/20">
          <Radio size={16} className="text-[#14F195]" />
        </div>
        <h2 className="text-sm font-bold text-white font-mono tracking-wider uppercase">Live Feed</h2>
        <PulsingDot />
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-white/[0.03] max-h-[380px] scrollbar-hide">
        <AnimatePresence initial={false}>
          {activities.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="px-4 py-2.5 hover:bg-white/[0.02] transition-colors overflow-hidden"
            >
              <div className="flex items-start gap-2">
                <span className="text-[#8B5CF6] font-mono text-[10px] mt-0.5 shrink-0">◆</span>
                <p className="text-[11px] text-white/60 leading-relaxed font-mono">
                  <span className="text-[#14F195]">[{item.wallet}]</span>{" "}
                  <span className="text-white/40">{item.action}</span>{" "}
                  <span className="text-white font-bold">{item.amount}</span>{" "}
                  <span className="text-[#8B5CF6]">{item.token}</span>
                </p>
              </div>
              <p className="text-[9px] text-white/20 font-mono ml-4 mt-0.5">{item.time}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}

// ─── Leaderboard ─────────────────────────────────────────────────────────────
function Leaderboard() {
  return (
    <GlassCard className="overflow-hidden">
      <div className="p-4 border-b border-white/[0.06] flex items-center gap-3">
        <div className="p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/20">
          <Trophy size={16} className="text-yellow-400" />
        </div>
        <h2 className="text-sm font-bold text-white font-mono tracking-wider uppercase">Degen Legends</h2>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {LEADERBOARD.map((entry, i) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 200, damping: 20 }}
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors"
          >
            <span className="w-6 text-base text-center">{entry.badge}</span>
            <span className="font-mono text-[10px] text-white/30 w-4">{entry.rank}</span>
            <div className="flex-1">
              <p className="text-xs font-mono text-white/70">{entry.address}</p>
              <p className="text-[10px] text-white/25 font-mono">{entry.totalTrades} trades</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold font-mono text-[#14F195]">+{entry.returns.toFixed(1)}%</p>
              <div className="flex items-center gap-0.5 justify-end">
                <ArrowUpRight size={9} className="text-[#14F195]" />
                <span className="text-[9px] text-white/25 font-mono">all time</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

// ─── Transaction Toast ────────────────────────────────────────────────────────
function TradeToast({ trade, onDone }: { trade: { token: Token; buy: boolean; amount: number } | null; onDone: () => void }) {
  useEffect(() => {
    if (!trade) return;
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [trade, onDone]);

  return (
    <AnimatePresence>
      {trade && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border backdrop-blur-md shadow-2xl
            ${trade.buy ? "bg-[#14F195]/10 border-[#14F195]/40" : "bg-red-500/10 border-red-500/40"}`}>
            {trade.buy ? <ArrowUpRight size={16} className="text-[#14F195]" /> : <ArrowDownRight size={16} className="text-red-400" />}
            <div>
              <p className="text-xs font-bold font-mono text-white">
                {trade.buy ? "BOUGHT" : "SOLD"} {trade.token.symbol}
              </p>
              <p className="text-[10px] font-mono text-white/50">
                {trade.buy ? "-" : "+"}{trade.amount.toFixed(4)} SOL {trade.buy ? "spent" : "received"}
              </p>
            </div>
            <span className="text-lg">{trade.token.emoji}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function BagsDegenSimulator() {
  const [balance, setBalance] = useState(10.0);
  const [lastTrade, setLastTrade] = useState<{ token: Token; buy: boolean; amount: number } | null>(null);

  const handleTrade = useCallback((token: Token, buy: boolean) => {
    const amount = parseFloat((Math.random() * 0.3 + 0.05).toFixed(4));
    setBalance((prev) => {
      const next = buy ? prev - amount : prev + amount;
      return Math.max(0.001, parseFloat(next.toFixed(4)));
    });
    setLastTrade({ token, buy, amount });
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Background grid */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#8B5CF6]/[0.04] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-[#14F195]/[0.03] blur-[100px]" />
      </div>

      <div className="relative z-10">
        <Header balance={balance} />

        <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 180, damping: 22 }}
            >
              <AlphaScanner />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 180, damping: 22 }}
            >
              <TokenMarket onTrade={handleTrade} />
            </motion.div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 180, damping: 22 }}
            >
              <ActivityFeed />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, type: "spring", stiffness: 180, damping: 22 }}
            >
              <Leaderboard />
            </motion.div>
          </div>
        </main>

        <footer className="text-center py-6 text-[10px] text-white/15 font-mono tracking-widest">
          BAGS DEGEN SIMULATOR · PAPER TRADING ONLY · NOT FINANCIAL ADVICE · NFA · DYOR
        </footer>
      </div>

      <TradeToast trade={lastTrade} onDone={() => setLastTrade(null)} />
    </div>
  );
}
