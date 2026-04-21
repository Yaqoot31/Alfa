import { useEffect, useCallback } from 'react';
import { useOS } from '@/contexts/OSContext';
import BootScreen from '@/components/boot/BootScreen';
import LoginScreen from '@/components/boot/LoginScreen';
import DesktopShell from '@/components/desktop/DesktopShell';

export default function Home() {
  const { state, dispatch } = useOS();

  const handleBootComplete = useCallback(() => {
    dispatch({ type: 'BOOT_COMPLETE' });
  }, [dispatch]);

  // Keyboard shortcut to skip boot
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.bootStage === 'bios') {
        handleBootComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.bootStage, handleBootComplete]);

  const getThemeClasses = () => {
    switch (state.settings.theme) {
      case 'alfa-dark':
        return 'text-white bg-[#0B0F19]';
      case 'alfa-light':
        return 'text-black bg-gray-100';
      case 'hacker':
        return 'text-green-400 bg-black font-mono';
      case 'nord':
        return 'text-blue-100 bg-[#2E3440]';
      case 'solarized':
        return 'text-[#93A1A1] bg-[#002B36]';
      default:
        return 'text-white bg-[#0B0F19]';
    }
  };

  return (
    <div className={`h-screen w-screen overflow-hidden select-none ${getThemeClasses()}`}>
      {/* Boot Sequence */}
      {state.bootStage === 'bios' && (
        <BootScreen onComplete={handleBootComplete} />
      )}

      {/* Login Screen */}
      {state.bootStage === 'login' && (
        <LoginScreen />
      )}

      {/* Desktop */}
      {state.bootStage === 'desktop' && (
        <DesktopShell />
      )}
    </div>
  );
}
