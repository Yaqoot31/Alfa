import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export function TradingDemo() {
  const [selectedPair, setSelectedPair] = useState('BTC/JPY');
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit');
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [price, setPrice] = useState('9850500');
  const [size, setSize] = useState('0.01');
  const [currentPrice, setCurrentPrice] = useState(9850500);
  const [priceDirection, setPriceDirection] = useState<'up' | 'down'>('up');

  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice((prev) => {
        const change = (Math.random() - 0.5) * 10000;
        const newPrice = prev + change;
        setPriceDirection(change > 0 ? 'up' : 'down');
        return newPrice;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const asks: OrderBookEntry[] = Array.from({ length: 8 }, (_, i) => ({
    price: currentPrice + (i + 1) * 500,
    size: Math.random() * 0.5 + 0.01,
    total: 0,
  })).map((ask, i, arr) => ({
    ...ask,
    total: arr.slice(0, i + 1).reduce((sum, a) => sum + a.size, 0),
  }));

  const bids: OrderBookEntry[] = Array.from({ length: 8 }, (_, i) => ({
    price: currentPrice - (i + 1) * 500,
    size: Math.random() * 0.5 + 0.01,
    total: 0,
  })).map((bid, i, arr) => ({
    ...bid,
    total: arr.slice(0, i + 1).reduce((sum, b) => sum + b.size, 0),
  }));

  const tradingPairs = ['BTC/JPY', 'ETH/JPY', 'XRP/JPY', 'LTC/JPY', 'BCH/JPY'];

  const recentTrades = [
    { price: currentPrice - 200, size: 0.05, time: '14:32:15', side: 'buy' },
    { price: currentPrice - 350, size: 0.12, time: '14:32:08', side: 'sell' },
    { price: currentPrice - 100, size: 0.08, time: '14:31:52', side: 'buy' },
    { price: currentPrice + 150, size: 0.03, time: '14:31:45', side: 'sell' },
    { price: currentPrice - 250, size: 0.15, time: '14:31:38', side: 'buy' },
  ];

  return (
    <section id="trading" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-muted-foreground">Live Trading Interface</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Experience{' '}
            <span className="text-gradient">Real-Time Trading</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our intuitive trading interface provides everything you need to execute 
            trades with precision and confidence.
          </p>
        </div>

        {/* Trading Interface */}
        <div className="glass rounded-2xl border border-white/10 overflow-hidden">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b border-white/5">
            <div className="flex items-center gap-4">
              <Tabs value={selectedPair} onValueChange={setSelectedPair}>
                <TabsList className="glass">
                  {tradingPairs.map((pair) => (
                    <TabsTrigger
                      key={pair}
                      value={pair}
                      className="data-[state=active]:bg-white/10"
                    >
                      {pair}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
            
            <div className="flex items-center gap-6">
              <div>
                <div className="text-xs text-muted-foreground">Last Price</div>
                <div className={`flex items-center gap-1 font-mono font-bold ${
                  priceDirection === 'up' ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {priceDirection === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  ¥{currentPrice.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">24h Change</div>
                <div className="font-mono font-bold text-emerald-400">+2.34%</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">24h Volume</div>
                <div className="font-mono font-bold">1,823.40 BTC</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3">
            {/* Order Book */}
            <div className="lg:col-span-1 border-r border-white/5 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Order Book</h3>
                <div className="flex gap-2">
                  <button className="text-xs px-2 py-1 rounded bg-white/10">0.01</button>
                  <button className="text-xs px-2 py-1 rounded hover:bg-white/5">0.1</button>
                  <button className="text-xs px-2 py-1 rounded hover:bg-white/5">1</button>
                </div>
              </div>

              {/* Asks */}
              <div className="space-y-0.5 mb-2">
                <div className="grid grid-cols-3 text-xs text-muted-foreground mb-1">
                  <span>Price</span>
                  <span>Size</span>
                  <span>Total</span>
                </div>
                {asks.slice().reverse().map((ask, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-3 text-xs py-0.5 relative"
                  >
                    <div
                      className="absolute right-0 top-0 bottom-0 bg-red-500/10"
                      style={{ width: `${(ask.total / 2) * 100}%` }}
                    />
                    <span className="relative text-red-400 font-mono">
                      ¥{ask.price.toLocaleString()}
                    </span>
                    <span className="relative font-mono">{ask.size.toFixed(4)}</span>
                    <span className="relative font-mono">{ask.total.toFixed(4)}</span>
                  </div>
                ))}
              </div>

              {/* Current Price */}
              <div className={`text-center py-2 font-bold text-lg ${
                priceDirection === 'up' ? 'text-emerald-400' : 'text-red-400'
              }`}>
                ¥{currentPrice.toLocaleString()}
              </div>

              {/* Bids */}
              <div className="space-y-0.5">
                {bids.map((bid, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-3 text-xs py-0.5 relative"
                  >
                    <div
                      className="absolute right-0 top-0 bottom-0 bg-emerald-500/10"
                      style={{ width: `${(bid.total / 2) * 100}%` }}
                    />
                    <span className="relative text-emerald-400 font-mono">
                      ¥{bid.price.toLocaleString()}
                    </span>
                    <span className="relative font-mono">{bid.size.toFixed(4)}</span>
                    <span className="relative font-mono">{bid.total.toFixed(4)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart Area */}
            <div className="lg:col-span-1 border-r border-white/5 p-4">
              <div className="h-full flex flex-col">
                <h3 className="font-semibold mb-4">Price Chart</h3>
                <div className="flex-1 glass rounded-xl p-4 flex items-end justify-between gap-1">
                  {Array.from({ length: 30 }, (_, i) => {
                    const height = 30 + Math.random() * 60;
                    const isGreen = Math.random() > 0.4;
                    return (
                      <div
                        key={i}
                        className="flex-1 flex flex-col justify-end"
                      >
                        <div
                          className={`w-full rounded-t ${
                            isGreen ? 'bg-emerald-500/60' : 'bg-red-500/60'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>14:00</span>
                  <span>14:10</span>
                  <span>14:20</span>
                  <span>14:30</span>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="lg:col-span-1 p-4">
              <h3 className="font-semibold mb-4">Place Order</h3>
              
              {/* Buy/Sell Tabs */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSide('buy')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    side === 'buy'
                      ? 'bg-emerald-500 text-white'
                      : 'glass hover:bg-white/5'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setSide('sell')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    side === 'sell'
                      ? 'bg-red-500 text-white'
                      : 'glass hover:bg-white/5'
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Order Type */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setOrderType('limit')}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    orderType === 'limit'
                      ? 'bg-white/10'
                      : 'hover:bg-white/5'
                  }`}
                >
                  Limit
                </button>
                <button
                  onClick={() => setOrderType('market')}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    orderType === 'market'
                      ? 'bg-white/10'
                      : 'hover:bg-white/5'
                  }`}
                >
                  Market
                </button>
              </div>

              {/* Price Input */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Price (JPY)</label>
                  <div className="glass rounded-lg flex items-center px-3 py-2">
                    <span className="text-muted-foreground mr-2">¥</span>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="bg-transparent flex-1 outline-none font-mono"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Size Input */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Size (BTC)</label>
                  <div className="glass rounded-lg flex items-center px-3 py-2">
                    <input
                      type="text"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="bg-transparent flex-1 outline-none font-mono"
                      placeholder="0"
                    />
                    <span className="text-muted-foreground ml-2">BTC</span>
                  </div>
                </div>

                {/* Total */}
                <div className="glass rounded-lg px-3 py-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total</span>
                    <span className="font-mono font-bold">
                      ¥{(Number(price) * Number(size)).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  className={`w-full py-6 text-lg font-semibold ${
                    side === 'buy'
                      ? 'bg-emerald-500 hover:bg-emerald-600'
                      : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  {side === 'buy' ? 'Buy BTC' : 'Sell BTC'}
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Trades */}
          <div className="border-t border-white/5 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Recent Trades</span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {recentTrades.map((trade, i) => (
                <div
                  key={i}
                  className="glass rounded-lg px-3 py-2 text-xs"
                >
                  <div className={`font-mono ${
                    trade.side === 'buy' ? 'text-emerald-400' : 'text-red-400'
                  }`}>
                    ¥{trade.price.toLocaleString()}
                  </div>
                  <div className="text-muted-foreground">{trade.size} BTC</div>
                  <div className="text-muted-foreground text-[10px]">{trade.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
