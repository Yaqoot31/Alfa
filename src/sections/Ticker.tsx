import { TrendingUp, TrendingDown } from 'lucide-react';

const cryptoData = [
  { symbol: 'BTC/JPY', price: '9,850,500', change: '+2.34%', up: true },
  { symbol: 'ETH/JPY', price: '485,200', change: '+1.87%', up: true },
  { symbol: 'XRP/JPY', price: '89.45', change: '-0.52%', up: false },
  { symbol: 'LTC/JPY', price: '12,340', change: '+3.21%', up: true },
  { symbol: 'BCH/JPY', price: '45,600', change: '+0.98%', up: true },
  { symbol: 'XLM/JPY', price: '18.75', change: '-1.23%', up: false },
  { symbol: 'BAT/JPY', price: '45.30', change: '+4.56%', up: true },
  { symbol: 'DOT/JPY', price: '1,234', change: '+2.11%', up: true },
  { symbol: 'LINK/JPY', price: '2,456', change: '-0.89%', up: false },
  { symbol: 'ADA/JPY', price: '67.89', change: '+1.45%', up: true },
];

export function Ticker() {
  const doubledData = [...cryptoData, ...cryptoData];

  return (
    <section className="relative py-6 border-y border-white/5 bg-secondary/30 overflow-hidden">
      <div className="flex animate-ticker">
        {doubledData.map((crypto, index) => (
          <div
            key={`${crypto.symbol}-${index}`}
            className="flex items-center gap-4 px-6 border-r border-white/5 flex-shrink-0"
          >
            <span className="font-mono text-sm font-medium">{crypto.symbol}</span>
            <span className="font-mono text-sm">¥{crypto.price}</span>
            <span
              className={`flex items-center gap-1 text-xs font-medium ${
                crypto.up ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {crypto.up ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {crypto.change}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
