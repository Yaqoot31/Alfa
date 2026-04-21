import { useState, useEffect } from 'react';
import { useOS, useWindowManager, useNotifications } from '@/contexts/OSContext';
import { 
  Wifi, Volume2, Battery, Bell, Search, 
  Terminal, ChevronDown, Shield, Moon, Sun, LogOut
} from 'lucide-react';

export default function Taskbar() {
  const { state, dispatch } = useOS();
  const { openWindow } = useWindowManager();
  const { notifications, dismissNotification } = useNotifications();
  const [time, setTime] = useState(new Date());
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showSysMenu, setShowSysMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTime = (date: Date) => {
    if (state.settings.clockFormat === '12h') {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    }
    return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const filteredApps = searchQuery.trim() 
    ? state.apps.filter(app => 
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-8 glass-panel-strong z-[9000] flex items-center px-3 select-none">
        {/* Left - Logo & Apps */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => openWindow('settings')}
            className="flex items-center gap-1.5 hover:bg-white/5 rounded px-1.5 py-0.5 transition-colors"
          >
            <img src="/wolf-logo.png" alt="Alfa" className="w-5 h-5" />
            <span className="text-xs font-semibold text-[#00F0FF]">Alfa</span>
          </button>
          <div className="h-4 w-px bg-white/10" />
          <button 
            onClick={() => setShowSearch(true)}
            className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded px-2 py-0.5 transition-colors"
          >
            <Search className="w-3 h-3" />
            <span>Applications</span>
          </button>
        </div>

        {/* Center - Time */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span className="text-xs text-gray-300 font-mono-os">{formatDate(time)}</span>
          <span className="text-xs text-white font-mono-os font-medium">{formatTime(time)}</span>
        </div>

        {/* Right - System Tray */}
        <div className="ml-auto flex items-center gap-1">
          <button 
            onClick={() => openWindow('terminal')}
            className="p-1 hover:bg-white/5 rounded transition-colors"
            title="Quick Terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-gray-300" />
          </button>
          
          <button className="p-1 hover:bg-white/5 rounded transition-colors" title="WiFi">
            <Wifi className="w-3.5 h-3.5 text-[#4ADE80]" />
          </button>
          
          <button className="p-1 hover:bg-white/5 rounded transition-colors" title="Volume">
            <Volume2 className="w-3.5 h-3.5 text-gray-300" />
          </button>
          
          <button className="p-1 hover:bg-white/5 rounded transition-colors" title="Battery">
            <Battery className="w-3.5 h-3.5 text-[#4ADE80]" />
          </button>

          <div className="h-4 w-px bg-white/10 mx-1" />

          {/* Notifications */}
          <button 
            onClick={() => setShowNotifPanel(!showNotifPanel)}
            className="relative p-1 hover:bg-white/5 rounded transition-colors"
          >
            <Bell className="w-3.5 h-3.5 text-gray-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#FF3B6B] rounded-full text-[8px] flex items-center justify-center text-white font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* System Menu */}
          <button 
            onClick={() => setShowSysMenu(!showSysMenu)}
            className="flex items-center gap-1 p-1 hover:bg-white/5 rounded transition-colors"
          >
            {state.currentUser?.role === 'admin' ? (
              <Shield className="w-3.5 h-3.5 text-[#00F0FF]" />
            ) : (
              <div className="w-3.5 h-3.5 rounded-full bg-[#00F0FF]/20 flex items-center justify-center">
                <span className="text-[8px] text-[#00F0FF]">{state.currentUser?.username[0].toUpperCase()}</span>
              </div>
            )}
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifPanel && (
        <>
          <div className="fixed inset-0 z-[8998]" onClick={() => setShowNotifPanel(false)} />
          <div className="fixed top-9 right-3 w-80 glass-panel-strong rounded-xl z-[8999] animate-slide-in-right overflow-hidden">
            <div className="p-3 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Notifications</h3>
              <button 
                onClick={() => setShowNotifPanel(false)}
                className="text-xs text-gray-400 hover:text-white transition-colors"
              >
                Clear all
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto scrollbar-thin">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-400">No notifications</p>
                </div>
              ) : (
                notifications.map(notif => (
                  <div 
                    key={notif.id}
                    className="p-3 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                    onClick={() => dismissNotification(notif.id)}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${
                        notif.type === 'success' ? 'bg-[#4ADE80]' :
                        notif.type === 'warning' ? 'bg-[#FFD700]' :
                        notif.type === 'error' ? 'bg-[#FF3B6B]' :
                        'bg-[#00F0FF]'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white truncate">{notif.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{notif.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      {/* System Menu */}
      {showSysMenu && (
        <>
          <div className="fixed inset-0 z-[8998]" onClick={() => setShowSysMenu(false)} />
          <div className="fixed top-9 right-3 w-56 glass-panel-strong rounded-xl z-[8999] animate-slide-in-right overflow-hidden py-1">
            <div className="px-3 py-2 border-b border-white/10">
              <p className="text-xs font-medium text-white">{state.currentUser?.displayName}</p>
              <p className="text-xs text-gray-400">@{state.currentUser?.username}</p>
            </div>
            <button 
              onClick={() => { openWindow('settings'); setShowSysMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="w-4 h-4 flex items-center justify-center">Settings</span>
            </button>
            <button 
              onClick={() => { openWindow('terminal'); setShowSysMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
            >
              Terminal
            </button>
            <div className="border-t border-white/10 my-1" />
            <button 
              onClick={() => { setShowSysMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2"
            >
              {state.settings.theme === 'alfa-dark' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              Theme
            </button>
            <div className="border-t border-white/10 my-1" />
            <button 
              onClick={() => { dispatch({ type: 'LOGOUT' }); setShowSysMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-white/5 hover:text-red-300 transition-colors flex items-center gap-2"
            >
              <LogOut className="w-3 h-3" />
              Logout
            </button>
          </div>
        </>
      )}

      {/* Search Overlay */}
      {showSearch && (
        <>
          <div className="fixed inset-0 z-[8998] bg-black/40 backdrop-blur-sm" onClick={() => { setShowSearch(false); setSearchQuery(''); }} />
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[500px] glass-panel-strong rounded-xl z-[8999] animate-slide-up overflow-hidden">
            <div className="p-3 flex items-center gap-3 border-b border-white/10">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps, files, commands..."
                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
                autoFocus
              />
              <span className="text-xs text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">ESC</span>
            </div>
            <div className="max-h-72 overflow-y-auto scrollbar-thin p-2">
              {searchQuery.trim() ? (
                filteredApps.length > 0 ? (
                  <>
                    <p className="text-xs text-gray-500 px-2 py-1">Applications</p>
                    {filteredApps.map(app => (
                      <button
                        key={app.id}
                        onClick={() => { openWindow(app.id); setShowSearch(false); setSearchQuery(''); }}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#00F0FF]/10 transition-colors">
                          <span className="text-sm">{app.name[0]}</span>
                        </div>
                        <div>
                          <p className="text-sm text-white">{app.name}</p>
                          <p className="text-xs text-gray-400">{app.category}</p>
                        </div>
                      </button>
                    ))}
                  </>
                ) : (
                  <div className="p-6 text-center">
                    <Search className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">No results found for &quot;{searchQuery}&quot;</p>
                  </div>
                )
              ) : (
                <>
                  <p className="text-xs text-gray-500 px-2 py-1">Quick Launch</p>
                  {state.apps.slice(0, 6).map(app => (
                    <button
                      key={app.id}
                      onClick={() => { openWindow(app.id); setShowSearch(false); }}
                      className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#00F0FF]/10 transition-colors">
                        <span className="text-sm">{app.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm text-white">{app.name}</p>
                        <p className="text-xs text-gray-400">{app.category}</p>
                      </div>
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
