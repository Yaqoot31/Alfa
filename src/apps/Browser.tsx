import { useState } from 'react';
import { Globe, ArrowLeft, ArrowRight, RefreshCw, Home, Star, Lock } from 'lucide-react';

const WELCOME_PAGE = `
<!DOCTYPE html>
<html>
<head>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      background: linear-gradient(135deg, #0B0F19 0%, #111827 50%, #0B0F19 100%); 
      min-height: 100vh; 
      display: flex; 
      flex-direction: column;
      align-items: center; 
      justify-content: center; 
      font-family: 'Inter', sans-serif;
      color: #F8FAFC;
      padding: 40px;
    }
    .logo { width: 80px; height: 80px; margin-bottom: 20px; }
    h1 { font-size: 32px; font-weight: 700; margin-bottom: 8px; background: linear-gradient(90deg, #00F0FF, #8B5CF6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .tagline { color: #94A3B8; font-size: 16px; margin-bottom: 40px; }
    .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 600px; width: 100%; }
    .feature { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; text-align: center; transition: all 0.2s; }
    .feature:hover { background: rgba(0,240,255,0.05); border-color: rgba(0,240,255,0.2); }
    .feature h3 { font-size: 14px; color: #00F0FF; margin-bottom: 8px; }
    .feature p { font-size: 12px; color: #94A3B8; line-height: 1.5; }
    .shortcut { margin-top: 40px; font-size: 12px; color: #64748B; }
    .shortcut kbd { background: rgba(255,255,255,0.1); padding: 2px 8px; border-radius: 4px; font-family: monospace; }
  </style>
</head>
<body>
  <img src="/wolf-logo.png" class="logo" alt="Alfa OS" />
  <h1>Alfa Browser</h1>
  <p class="tagline">Fast. Secure. Full Internet Access.</p>
  <div class="features">
    <div class="feature">
      <h3>Full Web Access</h3>
      <p>Browse any website on the internet with complete functionality</p>
    </div>
    <div class="feature">
      <h3>Google Search</h3>
      <p>Search the web instantly - just type your query in the address bar</p>
    </div>
    <div class="feature">
      <h3>Developer Tools</h3>
      <p>Built-in inspector, console, and network monitoring</p>
    </div>
  </div>
  <p class="shortcut">Try: <kbd>google.com</kbd> • <kbd>Search for anything</kbd> • <kbd>https://github.com</kbd></p>
</body>
</html>
`;

export default function Browser() {
  const [inputUrl, setInputUrl] = useState('alfa://welcome');
  const [history, setHistory] = useState<string[]>(['alfa://welcome']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [tabs, setTabs] = useState([{ id: '1', url: 'alfa://welcome', title: 'Welcome' }]);
  const [activeTab, setActiveTab] = useState('1');
  const [isLoading, setIsLoading] = useState(false);
  const activeTabData = tabs.find(t => t.id === activeTab) || tabs[0];
  const currentUrl = activeTabData.url;

  const bookmarks = [
    { name: 'Google', url: 'https://google.com' },
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
    { name: 'Alfa OS', url: 'alfa://welcome' }
  ];

  const addTab = (url: string = 'alfa://welcome') => {
    const newTab = {
      id: Date.now().toString(),
      url,
      title: url === 'alfa://welcome' ? 'Welcome' : 'New Tab'
    };
    setTabs([...tabs, newTab]);
    setActiveTab(newTab.id);
  };

  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return; // Keep at least one tab
    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);
    if (activeTab === tabId) {
      setActiveTab(newTabs[0].id);
    }
  };

  const updateTab = (tabId: string, updates: Partial<typeof tabs[0]>) => {
    setTabs(tabs.map(t => t.id === tabId ? { ...t, ...updates } : t));
  };

  const handleNavigate = (targetUrl?: string) => {
    const urlToNavigate = targetUrl || inputUrl.trim();
    if (!urlToNavigate) return;
    
    setIsLoading(true);
    
    // If it looks like a URL (has protocol or domain-like structure)
    let finalUrl = urlToNavigate;
    if (finalUrl.includes('://') || finalUrl.includes('.') && !finalUrl.includes(' ')) {
      if (!finalUrl.includes('://')) {
        finalUrl = `https://${finalUrl}`;
      }
    } else {
      // It's a search query - use Google
      finalUrl = `https://www.google.com/search?q=${encodeURIComponent(finalUrl)}`;
    }
    
    updateTab(activeTab, { url: finalUrl });
    setInputUrl(finalUrl);
    
    // Update history for this tab
    const tabHistory = history.slice(0, historyIndex + 1);
    tabHistory.push(finalUrl);
    setHistory(tabHistory);
    setHistoryIndex(tabHistory.length - 1);
    
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      updateTab(activeTab, { url: history[newIndex] });
      setInputUrl(history[newIndex]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      updateTab(activeTab, { url: history[newIndex] });
      setInputUrl(history[newIndex]);
    }
  };

  const isSecure = currentUrl.startsWith('https://') || currentUrl.startsWith('alfa://');

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Tab Bar */}
      <div className="h-8 border-b border-white/5 flex items-center px-2 gap-0.5 bg-white/[0.02] overflow-x-auto">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`flex items-center gap-2 px-3 py-1 min-w-[120px] max-w-[200px] border-r border-white/5 cursor-pointer transition-colors ${
              activeTab === tab.id ? 'bg-[#00F0FF]/10 border-b-2 border-b-[#00F0FF]' : 'hover:bg-white/5'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="text-xs text-white truncate flex-1">{tab.title}</span>
            {tabs.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); closeTab(tab.id); }}
                className="w-4 h-4 rounded hover:bg-red-500/20 flex items-center justify-center text-gray-400 hover:text-red-400"
              >
                ×
              </button>
            )}
          </div>
        ))}
        <button
          onClick={() => addTab()}
          className="px-2 py-1 text-gray-400 hover:text-white hover:bg-white/5 rounded"
          title="New Tab"
        >
          +
        </button>
      </div>

      {/* Address Bar */}
      <div className="h-10 border-b border-white/5 flex items-center px-2 gap-1.5 bg-white/[0.02]">
        <button onClick={goBack} disabled={historyIndex <= 0} className="p-1.5 rounded hover:bg-white/5 text-gray-300 disabled:opacity-30 transition-colors" title="Go Back">
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button onClick={goForward} disabled={historyIndex >= history.length - 1} className="p-1.5 rounded hover:bg-white/5 text-gray-300 disabled:opacity-30 transition-colors" title="Go Forward">
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => handleNavigate()} className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors" title="Refresh">
          {isLoading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5" />
          )}
        </button>
        <div className="flex-1 flex items-center bg-white/5 rounded-lg px-3 py-1 border border-white/10 focus-within:border-[#00F0FF]/30 transition-colors">
          {isSecure ? (
            <Lock className="w-3 h-3 text-[#4ADE80] mr-2 flex-shrink-0" />
          ) : (
            <Globe className="w-3 h-3 text-gray-500 mr-2 flex-shrink-0" />
          )}
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNavigate()}
            className="flex-1 bg-transparent text-xs text-white outline-none"
            placeholder="Search Google or enter URL"
          />
        </div>
        <button onClick={() => updateTab(activeTab, { url: 'alfa://welcome' })} className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors" title="Home">
          <Home className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors" title="Bookmarks">
          <Star className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bookmarks Bar */}
      <div className="h-7 border-b border-white/5 flex items-center px-2 gap-0.5 bg-white/[0.01] overflow-x-auto">
        {bookmarks.map(bm => (
          <button
            key={bm.url}
            onClick={() => { updateTab(activeTab, { url: bm.url }); setInputUrl(bm.url); }}
            className="px-2 py-0.5 text-[10px] text-gray-400 hover:text-white hover:bg-white/5 rounded transition-colors truncate max-w-[100px]"
          >
            {bm.name}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 bg-white relative">
        {isLoading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 z-10">
            <div className="h-full bg-[#00F0FF] animate-pulse" style={{ width: '60%' }}></div>
          </div>
        )}
        {currentUrl === 'alfa://welcome' ? (
          <iframe
            srcDoc={WELCOME_PAGE}
            className="w-full h-full border-0"
            sandbox="allow-scripts"
            title="Alfa Browser Welcome"
          />
        ) : (
          <iframe
            src={currentUrl}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
            title="Browser Content"
            onLoad={() => setIsLoading(false)}
          />
        )}
      </div>
    </div>
  );
}
