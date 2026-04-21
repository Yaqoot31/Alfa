import { useState } from 'react';
import { Code2, Copy, Check, Terminal, Webhook, BookOpen, Key, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const codeExamples = {
  ticker: `// Get Market Ticker (Public API)
const response = await fetch(
  'https://api.bitflyer.com/v1/ticker?product_code=BTC_JPY'
);
const ticker = await response.json();

console.log(\`BTC Price: \${ticker.ltp.toLocaleString()} JPY\`);
// Output: BTC Price: 9,850,500 JPY`,

  order: `// Place an Order (Private API)
import hashlib, hmac, time, requests, json

API_KEY = 'your_api_key'
API_SECRET = 'your_api_secret'

timestamp = str(time.time())
method = 'POST'
path = '/v1/me/sendchildorder'
body = {
  'product_code': 'BTC_JPY',
  'child_order_type': 'LIMIT',
  'side': 'BUY',
  'price': 9800000,
  'size': 0.01,
  'minute_to_expire': 10080,
  'time_in_force': 'GTC'
}

message = timestamp + method + path + json.dumps(body)
signature = hmac.new(
  API_SECRET.encode(),
  message.encode(),
  hashlib.sha256
).hexdigest()

headers = {
  'ACCESS-KEY': API_KEY,
  'ACCESS-TIMESTAMP': timestamp,
  'ACCESS-SIGN': signature,
  'Content-Type': 'application/json'
}

response = requests.post(
  'https://api.bitflyer.com' + path,
  headers=headers,
  data=json.dumps(body)
)

print(response.json())
# Response: {'child_order_acceptance_id': 'JRF20240214-123456-789012'}`,

  websocket: `// WebSocket Real-Time Feed
const WS_URL = 'wss://ws.lightstream.bitflyer.com/json-rpc';

class BitFlyerWebSocket {
  constructor() { this.ws = null; }
  
  connect() {
    this.ws = new WebSocket(WS_URL);
    
    this.ws.onopen = () => {
      this.subscribe('lightning_ticker_BTC_JPY');
      this.subscribe('lightning_board_snapshot_BTC_JPY');
    };
    
    this.ws.onmessage = (event) => {
      const { channel, message } = JSON.parse(event.data).params;
      
      if (channel === 'lightning_ticker_BTC_JPY') {
        console.log(\`Price: \${message.ltp} JPY\`);
      }
    };
    
    this.ws.onclose = () => {
      setTimeout(() => this.connect(), 3000);
    };
  }
  
  subscribe(channel) {
    this.ws.send(JSON.stringify({
      method: 'subscribe',
      params: { channel: channel },
      id: Date.now()
    }));
  }
}

new BitFlyerWebSocket().connect();`,
};

const apiFeatures = [
  {
    icon: Server,
    title: 'REST API v1 & v2',
    description: 'Comprehensive RESTful API for all trading operations, account management, and market data.',
  },
  {
    icon: Webhook,
    title: 'WebSocket Feed',
    description: 'Real-time streaming of order book updates, trade executions, and ticker data.',
  },
  {
    icon: Key,
    title: 'HMAC Authentication',
    description: 'Secure API access with HMAC-SHA256 signature-based authentication.',
  },
  {
    icon: BookOpen,
    title: 'Complete Documentation',
    description: 'Detailed API reference with code examples in multiple languages.',
  },
];

export function APISection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('ticker');

  const copyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="api" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-muted-foreground">Developer APIs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Build with Our{' '}
            <span className="text-gradient">Powerful APIs</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Integrate with our trading platform using our comprehensive REST and WebSocket APIs. 
            Perfect for algorithmic trading, portfolio management, and market analysis.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Features */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {apiFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="glass rounded-xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* API Stats */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-semibold mb-4">API Performance</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">&lt;10ms</div>
                  <div className="text-xs text-muted-foreground">Latency</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">100+</div>
                  <div className="text-xs text-muted-foreground">Endpoints</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">99.99%</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Code Examples */}
          <div className="glass rounded-2xl overflow-hidden border border-white/10">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium">Code Examples</span>
              </div>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="glass">
                  <TabsTrigger value="ticker" className="text-xs">Ticker</TabsTrigger>
                  <TabsTrigger value="order" className="text-xs">Order</TabsTrigger>
                  <TabsTrigger value="websocket" className="text-xs">WebSocket</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="relative">
              <Tabs value={activeTab}>
                <TabsContent value="ticker" className="m-0">
                  <div className="relative">
                    <pre className="p-4 text-sm font-mono overflow-x-auto bg-black/30">
                      <code className="text-gray-300">{codeExamples.ticker}</code>
                    </pre>
                    <button
                      onClick={() => copyCode(codeExamples.ticker, 'ticker')}
                      className="absolute top-2 right-2 p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    >
                      {copiedCode === 'ticker' ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </TabsContent>

                <TabsContent value="order" className="m-0">
                  <div className="relative">
                    <pre className="p-4 text-sm font-mono overflow-x-auto bg-black/30">
                      <code className="text-gray-300">{codeExamples.order}</code>
                    </pre>
                    <button
                      onClick={() => copyCode(codeExamples.order, 'order')}
                      className="absolute top-2 right-2 p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    >
                      {copiedCode === 'order' ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </TabsContent>

                <TabsContent value="websocket" className="m-0">
                  <div className="relative">
                    <pre className="p-4 text-sm font-mono overflow-x-auto bg-black/30">
                      <code className="text-gray-300">{codeExamples.websocket}</code>
                    </pre>
                    <button
                      onClick={() => copyCode(codeExamples.websocket, 'websocket')}
                      className="absolute top-2 right-2 p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    >
                      {copiedCode === 'websocket' ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="px-4 py-3 border-t border-white/5 bg-white/5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  View full documentation at lightning.bitflyer.com/docs
                </span>
                <Button variant="ghost" size="sm" className="text-xs">
                  View Docs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
