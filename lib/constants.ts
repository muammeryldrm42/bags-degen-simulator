export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume: string;
  mcap: string;
  emoji: string;
}

export interface AIVerdict {
  id: number;
  verdict: string;
  rating: "BULLISH" | "BEARISH" | "DEGEN" | "NGMI" | "WAGMI";
  confidence: number;
}

export interface LeaderboardEntry {
  rank: number;
  address: string;
  returns: number;
  totalTrades: number;
  badge: string;
}

export interface ActivityItem {
  id: string;
  wallet: string;
  action: string;
  amount: string;
  token: string;
  time: string;
}

export const TOKENS: Token[] = [
  { id: "vibe", symbol: "$VIBE", name: "VibeToken", price: 0.00042, change24h: 142.7, volume: "1.2M", mcap: "4.2M", emoji: "✨" },
  { id: "bags_moon", symbol: "$BAGS_MOON", name: "Bags Moon", price: 0.0069, change24h: -23.4, volume: "890K", mcap: "6.9M", emoji: "🌙" },
  { id: "rug_safe", symbol: "$RUGSAFE", name: "RugSafe Inu", price: 0.0000001, change24h: 420.0, volume: "500K", mcap: "100K", emoji: "🛡️" },
  { id: "gm_coin", symbol: "$GM", name: "GM Coin", price: 0.00135, change24h: -5.2, volume: "2.1M", mcap: "13.5M", emoji: "🌅" },
  { id: "copium", symbol: "$COPIUM", name: "Copium Classic", price: 0.000069, change24h: 69.0, volume: "420K", mcap: "690K", emoji: "🌀" },
  { id: "wagmi", symbol: "$WAGMI", name: "We All Gonna", price: 0.00888, change24h: 8.8, volume: "3.4M", mcap: "8.8M", emoji: "🚀" },
];

export const AI_VERDICTS: AIVerdict[] = [
  { id: 1, verdict: "The founder just changed his Twitter PFP to a Lambo. Historically 100% correlated with 50x or rug within 48h. Flip a coin.", rating: "DEGEN", confidence: 47 },
  { id: 2, verdict: "On-chain forensics detected the dev wallet buying 2 SOL worth at 3 AM local time. Either genius or insomnia. Deploy 0.1 SOL, touch grass.", rating: "BULLISH", confidence: 61 },
  { id: 3, verdict: "The Telegram has 12,000 members but only 3 aren't bots. Those 3 humans are extremely passionate. WAGMI (just those 3).", rating: "NGMI", confidence: 23 },
  { id: 4, verdict: "Supply unlocks in 3 days but the vibes are immaculate. Chart says double top. Heart says moon. Brain is offline.", rating: "BEARISH", confidence: 34 },
  { id: 5, verdict: "KOL just posted a blurry screenshot with 'soon'. This is either an exit pump or a genuine 100x. I've checked the stars. They say yes.", rating: "DEGEN", confidence: 55 },
  { id: 6, verdict: "Smart money wallets accumulated quietly for 2 weeks. Retail is about to FOMO in 48 hours. Be the exit liquidity or the alpha. Your call.", rating: "WAGMI", confidence: 78 },
  { id: 7, verdict: "Dev doxxed himself on a YouTube call. He has good energy. Unfortunately good energy doesn't prevent 95% of tokens going to zero.", rating: "BULLISH", confidence: 52 },
  { id: 8, verdict: "This token has survived 4 rugs by sister projects. It's either diamond-handed or cursed. Probably both. I respect it.", rating: "DEGEN", confidence: 41 },
  { id: 9, verdict: "The chart pattern is called 'Wyckoff Accumulation' or 'Dying Slowly'. They look identical. Flip a weighted coin.", rating: "BEARISH", confidence: 29 },
  { id: 10, verdict: "Three independent analysts called this a 100x. Two of them are paid. One is a golden retriever with a keyboard. The dog picked correctly last time.", rating: "WAGMI", confidence: 66 },
  { id: 11, verdict: "Liquidity is locked for 69 days. Day 68 is a Thursday. I'd be very alert on that Wednesday night.", rating: "NGMI", confidence: 44 },
  { id: 12, verdict: "Market cap is under 500K. This is either the opportunity of the year or you're buying a JPEG of a spreadsheet.", rating: "BULLISH", confidence: 58 },
  { id: 13, verdict: "The tokenomics PDF has a typo on page 2. Historically, typos on page 2 (not page 1 or 3) are neutral-to-bullish indicators.", rating: "DEGEN", confidence: 50 },
  { id: 14, verdict: "Whale just bought $80K worth. Same whale sold $85K worth of a different token 12 minutes ago. Interesting financial decisions from interesting people.", rating: "BEARISH", confidence: 37 },
  { id: 15, verdict: "Community AMA scheduled for Friday. The last 4 Fridays ended with price pumps. This Friday is the 5th. Patterns break.", rating: "BULLISH", confidence: 63 },
  { id: 16, verdict: "New listing on a Tier-3 CEX incoming. Historically this causes a 40% pump followed by a 60% dump. The math doesn't add up. That's crypto.", rating: "DEGEN", confidence: 45 },
  { id: 17, verdict: "The meme is actually funny. I've analyzed 10,000 tokens. Funny memes outperform unfunny memes by 23% in the first month. After that it's chaos.", rating: "WAGMI", confidence: 71 },
  { id: 18, verdict: "Dev wallet hasn't moved in 30 days. Either extremely convicted or extremely distracted. Both are bullish for different reasons.", rating: "BULLISH", confidence: 67 },
  { id: 19, verdict: "Chart is forming what experts call an 'ascending wedge' or what degens call 'the thing before it either moons or dumps'. Experts and degens agree on nothing else.", rating: "NGMI", confidence: 31 },
  { id: 20, verdict: "I've run 47 simulations. In 31 of them you make money. In 16 you lose everything. In the remaining simulation something inexplicable happens. I've decided not to share that one.", rating: "DEGEN", confidence: 53 },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, address: "DeGn...4x9F", returns: 8420.5, totalTrades: 234, badge: "👑" },
  { rank: 2, address: "Rug3...7k2M", returns: 5691.2, totalTrades: 189, badge: "🔥" },
  { rank: 3, address: "Moon...9pQ1", returns: 3337.8, totalTrades: 412, badge: "⚡" },
  { rank: 4, address: "Vibe...2nL8", returns: 1842.3, totalTrades: 97, badge: "💎" },
  { rank: 5, address: "Bags...5rT3", returns: 920.1, totalTrades: 63, badge: "🌙" },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  { id: "1", wallet: "7x4...f2", action: "cashed out", amount: "50 SOL", token: "in fees", time: "2s ago" },
  { id: "2", wallet: "Kp9...3m", action: "aped into", amount: "2 SOL", token: "$VIBE", time: "8s ago" },
  { id: "3", wallet: "Zr2...7q", action: "rugged", amount: "0.5 SOL", token: "$COPIUM", time: "15s ago" },
  { id: "4", wallet: "Wf8...1x", action: "sniped", amount: "10 SOL", token: "$WAGMI", time: "23s ago" },
  { id: "5", wallet: "Bn3...9k", action: "paper handed", amount: "4 SOL", token: "$GM", time: "31s ago" },
  { id: "6", wallet: "Yx5...4p", action: "diamond handed", amount: "7 SOL", token: "$BAGS_MOON", time: "45s ago" },
  { id: "7", wallet: "Qm1...2r", action: "deployed", amount: "0.1 SOL", token: "new token", time: "1m ago" },
  { id: "8", wallet: "Lv7...6n", action: "liquidated", amount: "15 SOL", token: "perps", time: "1m ago" },
];

export const SCAN_MESSAGES = [
  "Bypassing firewalls...",
  "Analyzing Founder's Vibe...",
  "Fetching Wallet Forensics...",
  "Decoding Telegram Energy...",
  "Running Rug Probability Matrix...",
  "Consulting the On-Chain Oracle...",
];

export const ACTIVITY_POOL = [
  { action: "cashed out", amount: "50 SOL", suffix: "in fees" },
  { action: "aped into", amount: "3.2 SOL", suffix: "$VIBE" },
  { action: "sniped launch on", amount: "1 SOL", suffix: "$BAGS_MOON" },
  { action: "just rugged", amount: "0.5 SOL", suffix: "on $COPIUM" },
  { action: "paper handed", amount: "8 SOL", suffix: "$WAGMI at 2x" },
  { action: "deployed new token", amount: "0.1 SOL", suffix: "on Bags.fm" },
  { action: "whale bought", amount: "25 SOL", suffix: "$RUGSAFE" },
  { action: "liquidated", amount: "12 SOL", suffix: "long position" },
  { action: "diamond handed", amount: "5 SOL", suffix: "$GM through dump" },
  { action: "bot sniped", amount: "0.01 SOL", suffix: "presale" },
];
