import { useState } from 'react';
import { useOS, useNotifications } from '@/contexts/OSContext';
import {
  ShoppingBag, Search, Download, Trash2, Code2, Shield,
  Database, Server, Wrench, Globe, Package
} from 'lucide-react';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Development: Code2,
  Tools: Wrench,
  Security: Shield,
  Database: Database,
  Server: Server,
  DevOps: Globe,
};

const categories = ['All', 'Development', 'Tools', 'Security', 'Database', 'Server', 'DevOps'];

export default function AppStore() {
  const { state, dispatch } = useOS();
  const { addNotification } = useNotifications();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [installing, setInstalling] = useState<string | null>(null);

  const filteredPackages = state.packages.filter(pkg => {
    const matchesCategory = activeCategory === 'All' || pkg.category === activeCategory;
    const matchesSearch = !searchQuery.trim() || 
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const installedCount = state.packages.filter(p => p.installed).length;

  const handleInstall = (pkgId: string) => {
    setInstalling(pkgId);
    setTimeout(() => {
      dispatch({ type: 'INSTALL_PACKAGE', payload: pkgId });
      setInstalling(null);
      const pkg = state.packages.find(p => p.id === pkgId);
      addNotification({
        title: 'Package Installed',
        message: `${pkg?.name} has been installed successfully`,
        type: 'success',
      });
    }, 2000);
  };

  const handleUninstall = (pkgId: string) => {
    dispatch({ type: 'UNINSTALL_PACKAGE', payload: pkgId });
    const pkg = state.packages.find(p => p.id === pkgId);
    addNotification({
      title: 'Package Removed',
      message: `${pkg?.name} has been removed`,
      type: 'info',
    });
  };

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Header */}
      <div className="h-16 border-b border-white/5 flex items-center px-4 bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-[#00F0FF]" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">App Store</h2>
            <p className="text-[10px] text-gray-400">{state.packages.length} packages available | {installedCount} installed</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => addNotification({
              title: 'Installation Guide',
              message: 'Click "Install" on any package. Installed packages appear in Terminal with full functionality.',
              type: 'info',
            })}
            className="text-xs text-gray-400 hover:text-white transition-colors"
            title="How to install apps"
          >
            Help
          </button>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search packages..."
              className="bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 w-56 focus:outline-none focus:border-[#00F0FF]/30"
            />
          </div>
        </div>
      </div>

      {/* Installation Instructions */}
      <div className="px-4 py-3 bg-[#00F0FF]/5 border-b border-[#00F0FF]/20">
        <div className="flex items-start gap-3">
          <Package className="w-4 h-4 text-[#00F0FF] mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-300">
            <p className="font-medium text-white mb-1">How to Install Apps:</p>
            <ol className="list-decimal list-inside space-y-0.5 text-gray-400">
              <li>Browse packages by category or search</li>
              <li>Click "Install" on any package you want</li>
              <li>Wait for installation to complete</li>
              <li>Use installed packages in Terminal (e.g., <code className="bg-black/20 px-1 rounded">node</code>, <code className="bg-black/20 px-1 rounded">python3</code>, <code className="bg-black/20 px-1 rounded">git</code>)</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Categories */}
        <div className="w-40 border-r border-white/5 bg-white/[0.02] p-3">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Categories</p>
          <div className="space-y-0.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                  activeCategory === cat ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {cat === 'All' ? <Package className="w-3.5 h-3.5" /> : (
                  (() => {
                    const Icon = categoryIcons[cat] || Package;
                    return <Icon className="w-3.5 h-3.5" />;
                  })()
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Package List */}
        <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
          <div className="grid grid-cols-2 gap-3">
            {filteredPackages.map(pkg => {
              const Icon = categoryIcons[pkg.category] || Package;
              const isInstalling = installing === pkg.id;

              return (
                <div key={pkg.id} className="p-4 bg-white/[0.03] border border-white/10 rounded-xl hover:border-white/20 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#00F0FF]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-white truncate">{pkg.name}</h3>
                        <span className="text-[10px] text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">{pkg.version}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{pkg.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-gray-500">{pkg.size}</span>
                        <span className="text-[10px] text-gray-500">{pkg.category}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end mt-3">
                    {pkg.installed ? (
                      <button
                        onClick={() => handleUninstall(pkg.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/5 text-gray-300 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        Remove
                      </button>
                    ) : (
                      <button
                        onClick={() => handleInstall(pkg.id)}
                        disabled={isInstalling}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#00F0FF]/10 text-[#00F0FF] rounded-lg hover:bg-[#00F0FF]/20 transition-colors disabled:opacity-50"
                      >
                        {isInstalling ? (
                          <div className="w-3 h-3 border border-[#00F0FF]/30 border-t-[#00F0FF] rounded-full animate-spin" />
                        ) : (
                          <Download className="w-3 h-3" />
                        )}
                        {isInstalling ? 'Installing...' : 'Install'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredPackages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-500">
              <Package className="w-10 h-10 mb-2" />
              <p className="text-xs">No packages found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
