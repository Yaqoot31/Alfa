import { useState, useEffect } from 'react';
import { Cpu, HardDrive, MemoryStick, Wifi } from 'lucide-react';

interface Process {
  pid: number;
  name: string;
  user: string;
  cpu: number;
  mem: number;
  status: string;
}

const generateProcesses = (): Process[] => [
  { pid: 1, name: 'systemd', user: 'root', cpu: 0.1, mem: 12.5, status: 'running' },
  { pid: 512, name: 'alfa-desktop', user: 'root', cpu: 2.3, mem: 145.2, status: 'running' },
  { pid: 1024, name: 'node', user: 'root', cpu: 5.1, mem: 89.4, status: 'running' },
  { pid: 1536, name: 'python3', user: 'root', cpu: 1.2, mem: 67.8, status: 'running' },
  { pid: 2048, name: 'nginx', user: 'www-data', cpu: 0.3, mem: 15.2, status: 'running' },
  { pid: 2560, name: 'postgres', user: 'postgres', cpu: 0.8, mem: 45.6, status: 'running' },
  { pid: 3072, name: 'redis-server', user: 'redis', cpu: 0.2, mem: 8.4, status: 'running' },
  { pid: 3584, name: 'dockerd', user: 'root', cpu: 1.5, mem: 78.3, status: 'running' },
  { pid: 4096, name: 'sshd', user: 'root', cpu: 0.1, mem: 5.2, status: 'running' },
  { pid: 4608, name: 'chrome', user: 'user', cpu: 8.7, mem: 234.1, status: 'running' },
  { pid: 5120, name: 'monaco-editor', user: 'user', cpu: 3.2, mem: 156.8, status: 'running' },
  { pid: 5632, name: 'terminal', user: 'user', cpu: 0.5, mem: 12.3, status: 'running' },
  { pid: 6144, name: 'file-manager', user: 'user', cpu: 0.8, mem: 34.5, status: 'running' },
  { pid: 6656, name: 'alsa-audio', user: 'pulse', cpu: 0.1, mem: 6.7, status: 'sleeping' },
  { pid: 7168, name: 'xorg', user: 'root', cpu: 4.2, mem: 98.5, status: 'running' },
];

export default function SystemMonitor() {
  const [cpuUsage, setCpuUsage] = useState(23);
  const [memUsage, setMemUsage] = useState(42);
  const [diskUsage] = useState(67);
  const [networkRx, setNetworkRx] = useState(1.2);
  const [networkTx, setNetworkTx] = useState(0.8);
  const [uptime] = useState('3 days, 7:42:15');
  const [processes, setProcesses] = useState<Process[]>(generateProcesses());
  const [sortBy, setSortBy] = useState<'cpu' | 'mem'>('cpu');
  const [cpuHistory, setCpuHistory] = useState<number[]>(Array(30).fill(20));

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => Math.max(5, Math.min(95, prev + (Math.random() - 0.5) * 10)));
      setMemUsage(prev => Math.max(30, Math.min(80, prev + (Math.random() - 0.5) * 4)));
      setNetworkRx(prev => Math.max(0.1, prev + (Math.random() - 0.5) * 0.5));
      setNetworkTx(prev => Math.max(0.1, prev + (Math.random() - 0.5) * 0.3));
      
      setCpuHistory(prev => {
        const next = [...prev.slice(1), Math.max(5, Math.min(95, cpuUsage + (Math.random() - 0.5) * 10))];
        return next;
      });

      setProcesses(prev => prev.map(p => ({
        ...p,
        cpu: Math.max(0, p.cpu + (Math.random() - 0.5) * 2),
        mem: Math.max(0, p.mem + (Math.random() - 0.5) * 5),
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [cpuUsage]);

  const sortedProcesses = [...processes].sort((a, b) => b[sortBy] - a[sortBy]);
  const totalMem = 64;
  const usedMem = (memUsage / 100) * totalMem;

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60 overflow-y-auto scrollbar-thin">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-3 p-4">
        <StatCard
          icon={Cpu}
          label="CPU Usage"
          value={`${cpuUsage.toFixed(1)}%`}
          color="#00F0FF"
          detail="12 cores"
        />
        <StatCard
          icon={MemoryStick}
          label="Memory"
          value={`${usedMem.toFixed(1)} / ${totalMem} GB`}
          color="#8B5CF6"
          detail={`${memUsage.toFixed(0)}% used`}
        />
        <StatCard
          icon={HardDrive}
          label="Storage"
          value={`${diskUsage}%`}
          color="#4ADE80"
          detail="1.8 / 2.0 TB"
        />
        <StatCard
          icon={Wifi}
          label="Network"
          value={`${networkRx.toFixed(1)} MB/s`}
          color="#FBBF24"
          detail={`TX: ${networkTx.toFixed(1)} MB/s`}
        />
      </div>

      {/* CPU Graph */}
      <div className="mx-4 mb-3 p-3 bg-white/[0.03] rounded-xl border border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">CPU History</span>
          <span className="text-[10px] text-[#00F0FF] font-mono-os">{cpuUsage.toFixed(1)}%</span>
        </div>
        <div className="h-16 flex items-end gap-px">
          {cpuHistory.map((val, i) => (
            <div
              key={i}
              className="flex-1 bg-[#00F0FF]/30 rounded-t-sm transition-all duration-500"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>
      </div>

      {/* System Info */}
      <div className="mx-4 mb-3 p-3 bg-white/[0.03] rounded-xl border border-white/5">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-[10px] text-gray-500">Uptime</p>
            <p className="text-xs text-white font-mono-os">{uptime}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Load Average</p>
            <p className="text-xs text-white font-mono-os">0.52 0.48 0.35</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Processes</p>
            <p className="text-xs text-white font-mono-os">{processes.length}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Threads</p>
            <p className="text-xs text-white font-mono-os">{processes.length * 4}</p>
          </div>
        </div>
      </div>

      {/* Process Table */}
      <div className="flex-1 mx-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Processes</span>
          <div className="flex gap-1">
            <button
              onClick={() => setSortBy('cpu')}
              className={`text-[10px] px-2 py-0.5 rounded ${sortBy === 'cpu' ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-400 hover:bg-white/5'}`}
            >
              CPU
            </button>
            <button
              onClick={() => setSortBy('mem')}
              className={`text-[10px] px-2 py-0.5 rounded ${sortBy === 'mem' ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-400 hover:bg-white/5'}`}
            >
              Memory
            </button>
          </div>
        </div>
        <div className="bg-white/[0.03] rounded-xl border border-white/5 overflow-hidden">
          <div className="grid grid-cols-[60px_1fr_80px_60px_60px_80px] gap-2 px-3 py-1.5 bg-white/[0.02] text-[10px] text-gray-500 uppercase">
            <span>PID</span>
            <span>Name</span>
            <span>User</span>
            <span className="text-right">CPU%</span>
            <span className="text-right">Mem%</span>
            <span className="text-right">Status</span>
          </div>
          {sortedProcesses.map(proc => (
            <div key={proc.pid} className="grid grid-cols-[60px_1fr_80px_60px_60px_80px] gap-2 px-3 py-1 text-[11px] border-t border-white/5 hover:bg-white/5 transition-colors">
              <span className="text-gray-400 font-mono-os">{proc.pid}</span>
              <span className="text-white truncate">{proc.name}</span>
              <span className="text-gray-400">{proc.user}</span>
              <span className="text-right text-[#00F0FF] font-mono-os">{proc.cpu.toFixed(1)}</span>
              <span className="text-right text-[#8B5CF6] font-mono-os">{proc.mem.toFixed(1)}</span>
              <span className={`text-right ${proc.status === 'running' ? 'text-[#4ADE80]' : 'text-gray-500'}`}>
                {proc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, detail }: { 
  icon: React.ComponentType<{ className?: string }>; 
  label: string; 
  value: string; 
  color: string;
  detail: string;
}) {
  return (
    <div className="p-3 bg-white/[0.03] rounded-xl border border-white/5">
      <div className="flex items-center gap-2 mb-1">
        <div style={{ color }}><Icon className="w-3.5 h-3.5" /></div>
        <span className="text-[10px] text-gray-400">{label}</span>
      </div>
      <p className="text-sm font-semibold text-white font-mono-os">{value}</p>
      <p className="text-[10px] text-gray-500">{detail}</p>
    </div>
  );
}
