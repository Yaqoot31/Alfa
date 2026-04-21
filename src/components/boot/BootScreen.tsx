import { useState, useEffect } from 'react';

const BOOT_LINES = [
  { text: 'AlfaBIOS v2.1.0 [Release]', delay: 100 },
  { text: 'Copyright (C) 2024 Alfa Technologies', delay: 200 },
  { text: '', delay: 300 },
  { text: 'CPU: QuantumCore i9-14900K @ 6.0GHz ... OK', delay: 400 },
  { text: 'Cores: 24 (8P + 16E) | Threads: 32', delay: 500 },
  { text: 'L1 Cache: 80KB | L2 Cache: 32MB | L3 Cache: 36MB', delay: 600 },
  { text: '', delay: 700 },
  { text: 'Memory: 64GB QuantumDDR5-7200 ... OK', delay: 800 },
  { text: 'Channels: 4 | Timing: CL34-45-45-115', delay: 900 },
  { text: '', delay: 1000 },
  { text: 'Storage: NVMe Gen5 2TB AlfaDrive X2 ... OK', delay: 1100 },
  { text: '  |- Seq Read: 14,800 MB/s', delay: 1200 },
  { text: '  |- Seq Write: 12,200 MB/s', delay: 1300 },
  { text: '', delay: 1400 },
  { text: 'GPU: Alfa RTX 4090 Ti 24GB ... OK', delay: 1500 },
  { text: 'CUDA Cores: 18,432 | RT Cores: 144', delay: 1600 },
  { text: '', delay: 1700 },
  { text: 'Network: AlfaNet 10GbE ... OK', delay: 1800 },
  { text: '  |- MAC: A1:B2:C3:D4:E5:F6', delay: 1900 },
  { text: '  |- IP: 10.0.0.42', delay: 2000 },
  { text: '', delay: 2100 },
  { text: 'USB Controllers: 4 ports detected ... OK', delay: 2200 },
  { text: 'Audio: AlfaSound Pro DAC ... OK', delay: 2300 },
  { text: '', delay: 2400 },
  { text: 'Loading kernel: alfa-kernel-6.7.2-generic ...', delay: 2600 },
  { text: '[||||||||||||||||||||] 100%', delay: 2800 },
  { text: '', delay: 2900 },
  { text: 'Initializing virtual file system ... OK', delay: 3000 },
  { text: 'Mounting /dev/nvme0n1p2 as / ... OK', delay: 3100 },
  { text: 'Mounting tmpfs as /tmp ... OK', delay: 3200 },
  { text: '', delay: 3300 },
  { text: 'Starting system services ...', delay: 3400 },
  { text: '  [OK] alfa-display-manager', delay: 3500 },
  { text: '  [OK] alfa-network-daemon', delay: 3550 },
  { text: '  [OK] alfa-security-service', delay: 3600 },
  { text: '  [OK] alfa-file-system', delay: 3650 },
  { text: '', delay: 3700 },
  { text: 'Alfa OS v1.0 - Developer Edition', delay: 3800 },
  { text: 'Linux Power, Anywhere.', delay: 3900 },
];

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<Set<number>>(new Set());
  const [currentLine, setCurrentLine] = useState(-1);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    
    BOOT_LINES.forEach((line, index) => {
      const timer = setTimeout(() => {
        setVisibleLines(prev => new Set(prev).add(index));
        setCurrentLine(index);
      }, line.delay * 0.6);
      timers.push(timer);
    });

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2800);
    timers.push(fadeTimer);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3300);
    timers.push(completeTimer);

    return () => timers.forEach(t => clearTimeout(t));
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 bg-black z-[9999] font-mono-os text-xs leading-relaxed p-6 overflow-hidden transition-opacity duration-500 ${fading ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="max-w-2xl">
        {BOOT_LINES.map((line, index) => (
          <div
            key={index}
            className={`transition-all duration-150 ${
              visibleLines.has(index) 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-1'
            } ${index === currentLine ? 'text-white' : 'text-gray-500'}`}
          >
            {line.text}
          </div>
        ))}
        <div className="mt-4">
          <span className="text-[#00F0FF] animate-typing-cursor">_</span>
        </div>
      </div>
    </div>
  );
}
