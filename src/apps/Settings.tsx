import { useState } from 'react';
import { useOS, useNotifications } from '@/contexts/OSContext';
import {
  Palette, Monitor, Volume2, Wifi, User, Shield,
  Zap, Globe, Keyboard, Bell, Clock
} from 'lucide-react';

interface SettingsSection {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const sections: SettingsSection[] = [
  { id: 'appearance', name: 'Appearance', icon: Palette },
  { id: 'display', name: 'Display', icon: Monitor },
  { id: 'sound', name: 'Sound', icon: Volume2 },
  { id: 'network', name: 'Network', icon: Wifi },
  { id: 'users', name: 'Users', icon: User },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'performance', name: 'Performance', icon: Zap },
  { id: 'language', name: 'Language', icon: Globe },
  { id: 'keyboard', name: 'Keyboard', icon: Keyboard },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'datetime', name: 'Date & Time', icon: Clock },
];

const themes = [
  { id: 'alfa-dark', name: 'Alfa Dark', desc: 'Default dark theme' },
  { id: 'alfa-light', name: 'Alfa Light', desc: 'Light variant' },
  { id: 'hacker', name: 'Hacker Mode', desc: 'Matrix green' },
  { id: 'nord', name: 'Nord Breeze', desc: 'Arctic blue' },
  { id: 'solarized', name: 'Solarized', desc: 'Classic palette' },
];

const accentColors = [
  { name: 'Cyan', value: '#00F0FF' },
  { name: 'Violet', value: '#8B5CF6' },
  { name: 'Green', value: '#4ADE80' },
  { name: 'Orange', value: '#FB923C' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Red', value: '#F87171' },
  { name: 'Yellow', value: '#FBBF24' },
  { name: 'White', value: '#F8FAFC' },
];

export default function SettingsApp() {
  const { state, dispatch } = useOS();
  const { addNotification } = useNotifications();
  const [activeSection, setActiveSection] = useState('appearance');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const handleSettingChange = (key: string, value: any) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { [key]: value } });
    setHasUnsavedChanges(true);
    
    // Auto-apply some settings immediately
    if (['theme', 'accentColor', 'transparencyEffects'].includes(key)) {
      addNotification({
        title: 'Setting Applied',
        message: `${key.replace(/([A-Z])/g, ' $1').toLowerCase()} updated instantly`,
        type: 'success',
      });
    } else {
      addNotification({
        title: 'Setting Changed',
        message: `${key.replace(/([A-Z])/g, ' $1').toLowerCase()} modified - click Apply to save`,
        type: 'info',
      });
    }
  };

  const handleApplyChanges = () => {
    setHasUnsavedChanges(false);
    addNotification({
      title: 'Settings Applied',
      message: 'All changes have been applied successfully',
      type: 'success',
    });
  };

  const handleSaveChanges = () => {
    // In a real app, this would persist to server/storage
    setHasUnsavedChanges(false);
    addNotification({
      title: 'Settings Saved',
      message: 'Your preferences have been saved permanently',
      type: 'success',
    });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-white mb-3">Theme</h3>
              <div className="grid grid-cols-2 gap-2">
                {themes.map(theme => (
                  <button
                    key={theme.id}
                    onClick={() => handleSettingChange('theme', theme.id)}
                    className={`p-3 rounded-xl border transition-all text-left ${
                      state.settings.theme === theme.id 
                        ? 'border-[#00F0FF]/50 bg-[#00F0FF]/5' 
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <p className="text-xs font-medium text-white">{theme.name}</p>
                    <p className="text-[10px] text-gray-400">{theme.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-white mb-3">Accent Color</h3>
              <div className="flex gap-2">
                {accentColors.map(color => (
                  <button
                    key={color.value}
                    onClick={() => handleSettingChange('accentColor', color.value)}
                    className={`w-8 h-8 rounded-full transition-all ${
                      state.settings.accentColor === color.value ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0B0F19]' : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-white mb-3">Wallpaper</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: 'Default', path: '/wallpaper-default.jpg' },
                  { name: 'Dark', path: '/wallpaper-default.jpg' },
                ].map(wp => (
                  <button
                    key={wp.name}
                    onClick={() => handleSettingChange('wallpaper', wp.path)}
                    className={`aspect-video rounded-lg border-2 transition-all overflow-hidden ${
                      state.settings.wallpaper === wp.path ? 'border-[#00F0FF]' : 'border-transparent'
                    }`}
                  >
                    <img src={wp.path} alt={wp.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-white mb-3">Effects</h3>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                  <span className="text-xs text-gray-300">Transparency Effects</span>
                  <button
                    onClick={() => handleSettingChange('transparencyEffects', !state.settings.transparencyEffects)}
                    className={`w-10 h-5 rounded-full transition-colors ${
                      state.settings.transparencyEffects ? 'bg-[#00F0FF]' : 'bg-white/10'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      state.settings.transparencyEffects ? 'translate-x-5' : 'translate-x-0.5'
                    }`} />
                  </button>
                </label>
              </div>
            </div>
          </div>
        );

      case 'display':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-white mb-3">Resolution</h3>
              <p className="text-xs text-gray-400">Current: {window.innerWidth}x{window.innerHeight}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-white mb-3">Scale</h3>
              <div className="flex gap-2">
                {['100%', '125%', '150%', '200%'].map(scale => (
                  <button key={scale} className="px-3 py-1.5 text-xs bg-white/5 rounded-lg text-gray-300 hover:bg-white/10 transition-colors">
                    {scale}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-white mb-3">Performance Mode</h3>
              <div className="space-y-2">
                {[
                  { id: 'power-saver', name: 'Power Saver', desc: 'Reduce animations and effects' },
                  { id: 'balanced', name: 'Balanced', desc: 'Default performance settings' },
                  { id: 'performance', name: 'Performance', desc: 'Maximum responsiveness' },
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => handleSettingChange('performanceMode', mode.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all ${
                      state.settings.performanceMode === mode.id 
                        ? 'border-[#00F0FF]/50 bg-[#00F0FF]/5' 
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <p className="text-xs font-medium text-white">{mode.name}</p>
                    <p className="text-[10px] text-gray-400">{mode.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
              <img src="/wolf-logo.png" alt="Avatar" className="w-16 h-16 rounded-full" />
              <div>
                <p className="text-sm font-medium text-white">{state.currentUser?.displayName}</p>
                <p className="text-xs text-gray-400">@{state.currentUser?.username}</p>
                <p className="text-[10px] text-[#00F0FF] mt-1 capitalize">{state.currentUser?.role} Account</p>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div className="p-4 bg-[#4ADE80]/5 border border-[#4ADE80]/20 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-[#4ADE80]" />
                <p className="text-xs font-medium text-[#4ADE80]">System Secure</p>
              </div>
              <p className="text-[10px] text-gray-400">All security features are active. No threats detected.</p>
            </div>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                <span className="text-xs text-gray-300">Firewall</span>
                <span className="text-xs text-[#4ADE80]">Active</span>
              </label>
              <label className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                <span className="text-xs text-gray-300">Automatic Updates</span>
                <span className="text-xs text-[#4ADE80]">Enabled</span>
              </label>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-40 text-gray-500">
            <p className="text-sm">{sections.find(s => s.id === activeSection)?.name}</p>
            <p className="text-xs mt-1">Settings for this section coming soon</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex bg-[#0B0F19]/60">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/5 bg-white/[0.02] flex flex-col">
        <div className="p-3">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2 px-2">Settings</p>
          <div className="space-y-0.5">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                    activeSection === section.id ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {section.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <h2 className="text-lg font-semibold text-white mb-6">
          {sections.find(s => s.id === activeSection)?.name}
        </h2>
        {renderSection()}
        
        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 pt-6 border-t border-white/10">
          {hasUnsavedChanges && (
            <div className="flex items-center gap-2 text-xs text-amber-400 mr-4">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              Unsaved changes
            </div>
          )}
          <button
            onClick={handleApplyChanges}
            disabled={!hasUnsavedChanges}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              hasUnsavedChanges 
                ? 'bg-[#00F0FF]/10 hover:bg-[#00F0FF]/20 border border-[#00F0FF]/30 text-[#00F0FF] hover:scale-105' 
                : 'bg-gray-600/20 border border-gray-600/30 text-gray-500 cursor-not-allowed'
            }`}
          >
            Apply Changes
          </button>
          <button
            onClick={handleSaveChanges}
            disabled={!hasUnsavedChanges}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              hasUnsavedChanges 
                ? 'bg-[#4ADE80]/10 hover:bg-[#4ADE80]/20 border border-[#4ADE80]/30 text-[#4ADE80] hover:scale-105' 
                : 'bg-gray-600/20 border border-gray-600/30 text-gray-500 cursor-not-allowed'
            }`}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
