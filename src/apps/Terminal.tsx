import { useState, useRef, useEffect } from 'react';
import { useOS, useFileSystem } from '@/contexts/OSContext';

interface TerminalLine {
  type: 'input' | 'output' | 'error';
  content: string;
  prompt?: string;
}

const AVAILABLE_COMMANDS: Record<string, string> = {
  help: 'Display available commands',
  ls: 'List directory contents',
  pwd: 'Print working directory',
  cd: 'Change directory',
  mkdir: 'Create a directory',
  rmdir: 'Remove a directory',
  rm: 'Remove files or directories',
  touch: 'Create an empty file',
  cat: 'Display file contents',
  echo: 'Display a line of text',
  clear: 'Clear the terminal screen',
  whoami: 'Display current user',
  uname: 'Print system information',
  date: 'Display current date and time',
  ps: 'List running processes',
  top: 'Display system tasks',
  df: 'Report file system disk space',
  free: 'Display memory usage',
  ifconfig: 'Configure network interface',
  ping: 'Send ICMP echo requests',
  curl: 'Transfer data from/to a server',
  wget: 'Retrieve files from the web',
  git: 'Distributed version control',
  npm: 'Node package manager',
  pip: 'Python package installer',
  python3: 'Run Python interpreter',
  node: 'Run Node.js',
  nmap: 'Network exploration tool',
  ssh: 'OpenSSH remote login client',
  sudo: 'Execute command as superuser',
  apt: 'Package manager',
  find: 'Search for files',
  grep: 'Search text using patterns',
  chmod: 'Change file permissions',
  chown: 'Change file owner',
  tar: 'Archive files',
  gzip: 'Compress files',
  nano: 'Text editor',
  vim: 'Vi IMproved text editor',
  history: 'Show command history',
  alias: 'Create command alias',
  export: 'Set environment variable',
  env: 'Display environment variables',
  which: 'Locate a command',
  man: 'Display manual page',
  info: 'Display info documentation',
  shutdown: 'Shutdown the system',
  reboot: 'Reboot the system',
  uptime: 'Display system uptime',
  hostname: 'Show system hostname',
  id: 'Display user identity',
  groups: 'Display group membership',
  passwd: 'Change user password',
  kill: 'Send signal to process',
  bg: 'Resume job in background',
  fg: 'Bring job to foreground',
  jobs: 'List active jobs',
  sort: 'Sort lines of text',
  uniq: 'Report repeated lines',
  wc: 'Count words/lines/bytes',
  head: 'Output first part of file',
  tail: 'Output last part of file',
  diff: 'Compare files line by line',
  patch: 'Apply a diff file',
  sed: 'Stream editor',
  awk: 'Pattern scanning and processing',
  cut: 'Remove sections from lines',
  tr: 'Translate characters',
  xargs: 'Build and execute commands',
  tee: 'Read from stdin and write to stdout and files',
  less: 'View file contents interactively',
  more: 'View file contents page by page',
};

export default function TerminalApp() {
  const { state } = useOS();
  const { getNodeById, getChildren, getPath, createFile, createDirectory, deleteNode } = useFileSystem();
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentPath, setCurrentPath] = useState('root-user');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getPrompt = () => {
    const user = state.currentUser?.username || 'user';
    const path = getPath(currentPath).replace('/home/root', '~');
    return `${user}@alfa-os:${path}$`;
  };

  useEffect(() => {
    setLines([
      { type: 'output', content: 'Welcome to Alfa OS Terminal' },
      { type: 'output', content: `Type 'help' to see available commands` },
      { type: 'output', content: '' },
    ]);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const addOutput = (content: string, type: 'input' | 'output' | 'error' = 'output') => {
    setLines(prev => [...prev, { type, content }]);
  };

  const resolvePath = (path: string): string | null => {
    if (path.startsWith('/')) {
      const segments = path.split('/').filter(Boolean);
      let current = 'root';
      for (const segment of segments) {
        const children = getChildren(current);
        const found = children.find(c => c.name === segment && c.type === 'directory');
        if (!found) return null;
        current = found.id;
      }
      return current;
    }
    if (path === '~' || path === '') return 'root-user';
    if (path === '.') return currentPath;
    if (path === '..') {
      const node = getNodeById(currentPath);
      return node?.parentId || currentPath;
    }
    
    const segments = path.split('/').filter(Boolean);
    let current = currentPath;
    for (const segment of segments) {
      if (segment === '..') {
        const node = getNodeById(current);
        current = node?.parentId || current;
        continue;
      }
      if (segment === '.') continue;
      const children = getChildren(current);
      const found = children.find(c => c.name === segment);
      if (!found) return null;
      current = found.id;
    }
    return current;
  };

  const executeCommand = (cmdLine: string) => {
    const trimmed = cmdLine.trim();
    if (!trimmed) return;

    setHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    addOutput(`${getPrompt()} ${trimmed}`, 'input');

    switch (cmd) {
      case 'help': {
        addOutput('Available commands:');
        addOutput('');
        const cmdList = Object.entries(AVAILABLE_COMMANDS);
        const maxLen = Math.max(...cmdList.map(([name]) => name.length));
        cmdList.forEach(([name, desc]) => {
          const padded = name.padEnd(maxLen + 2);
          addOutput(`  \x1b[36m${padded}\x1b[0m ${desc}`);
        });
        addOutput('');
        addOutput('File operations: ls, cd, pwd, mkdir, rmdir, rm, touch, cat, echo');
        addOutput('System: whoami, uname, date, ps, df, free, uptime, hostname');
        addOutput('Network: ifconfig, ping, curl, wget');
        addOutput('Development: git, npm, pip, python3, node, nmap');
        break;
      }

      case 'ls': {
        const targetPath = args[0] ? resolvePath(args[0]) : currentPath;
        if (!targetPath) {
          addOutput(`ls: cannot access '${args[0]}': No such file or directory`, 'error');
          break;
        }
        const children = getChildren(targetPath);
        if (children.length === 0) {
          break;
        }
        const showHidden = args.includes('-a') || args.includes('-la') || args.includes('-al');
        const showDetails = args.includes('-l') || args.includes('-la') || args.includes('-al');
        
        const filtered = showHidden ? children : children.filter(c => !c.name.startsWith('.'));
        
        if (showDetails) {
          filtered.forEach(child => {
            const perms = child.permissions || (child.type === 'directory' ? 'drwxr-xr-x' : '-rw-r--r--');
            const size = child.size || 0;
            const date = new Date(child.modifiedAt).toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
            const name = child.type === 'directory' ? `\x1b[34m${child.name}\x1b[0m` : child.name;
            const sizeStr = child.type === 'directory' ? '<dir>' : `${size}B`;
            addOutput(`${perms} ${sizeStr.padStart(8)} ${date} ${name}`);
          });
        } else {
          const names = filtered.map(child => {
            if (child.type === 'directory') return `\x1b[34m${child.name}\x1b[0m`;
            return child.name;
          });
          addOutput(names.join('  '));
        }
        break;
      }

      case 'pwd': {
        addOutput(getPath(currentPath));
        break;
      }

      case 'cd': {
        const target = args[0] || '~';
        const resolved = resolvePath(target);
        if (!resolved) {
          addOutput(`cd: no such file or directory: ${target}`, 'error');
        } else {
          const node = getNodeById(resolved);
          if (node?.type !== 'directory') {
            addOutput(`cd: not a directory: ${target}`, 'error');
          } else {
            setCurrentPath(resolved);
          }
        }
        break;
      }

      case 'mkdir': {
        if (!args[0]) {
          addOutput('mkdir: missing operand', 'error');
          break;
        }
        args.forEach(name => {
          const existing = getChildren(currentPath).find(c => c.name === name);
          if (existing) {
            addOutput(`mkdir: cannot create directory '${name}': File exists`, 'error');
          } else {
            createDirectory(name, currentPath);
            addOutput(`Directory '${name}' created`);
          }
        });
        break;
      }

      case 'rmdir': {
        if (!args[0]) {
          addOutput('rmdir: missing operand', 'error');
          break;
        }
        const dir = getChildren(currentPath).find(c => c.name === args[0] && c.type === 'directory');
        if (!dir) {
          addOutput(`rmdir: failed to remove '${args[0]}': No such file or directory`, 'error');
        } else if (getChildren(dir.id).length > 0) {
          addOutput(`rmdir: failed to remove '${args[0]}': Directory not empty`, 'error');
        } else {
          deleteNode(dir.id);
          addOutput(`Directory '${args[0]}' removed`);
        }
        break;
      }

      case 'rm': {
        if (!args[0]) {
          addOutput('rm: missing operand', 'error');
          break;
        }
        const recursive = args.includes('-r') || args.includes('-rf');
        const targets = args.filter(a => !a.startsWith('-'));
        targets.forEach(name => {
          const node = getChildren(currentPath).find(c => c.name === name);
          if (!node) {
            addOutput(`rm: cannot remove '${name}': No such file or directory`, 'error');
          } else if (node.type === 'directory' && !recursive) {
            addOutput(`rm: cannot remove '${name}': Is a directory`, 'error');
          } else {
            deleteNode(node.id);
          }
        });
        break;
      }

      case 'touch': {
        if (!args[0]) {
          addOutput('touch: missing file operand', 'error');
          break;
        }
        args.forEach(name => {
          const existing = getChildren(currentPath).find(c => c.name === name);
          if (!existing) {
            createFile(name, currentPath, '');
          }
        });
        break;
      }

      case 'cat': {
        if (!args[0]) {
          addOutput('cat: missing file operand', 'error');
          break;
        }
        const file = getChildren(currentPath).find(c => c.name === args[0] && c.type === 'file');
        if (!file) {
          addOutput(`cat: ${args[0]}: No such file or directory`, 'error');
        } else {
          addOutput(file.content || '');
        }
        break;
      }

      case 'echo': {
        const text = args.join(' ').replace(/["']/g, '');
        if (args.includes('>') || args.includes('>>')) {
          const redirectIndex = args.findIndex(a => a === '>' || a === '>>');
          const content = args.slice(0, redirectIndex).join(' ').replace(/["']/g, '');
          const filename = args[redirectIndex + 1];
          if (filename) {
            createFile(filename, currentPath, content);
          }
        } else {
          addOutput(text);
        }
        break;
      }

      case 'clear': {
        setLines([]);
        break;
      }

      case 'whoami': {
        addOutput(state.currentUser?.username || 'user');
        break;
      }

      case 'uname': {
        const all = args.includes('-a');
        if (all) {
          addOutput('Linux alfa-os 6.7.2-alfa-generic #1 SMP Alfa OS x86_64 GNU/Linux');
        } else {
          addOutput('Linux');
        }
        break;
      }

      case 'date': {
        addOutput(new Date().toString());
        break;
      }

      case 'ps': {
        addOutput('  PID TTY          TIME CMD');
        addOutput(`    1 ?        00:00:01 systemd`);
        addOutput(`  512 ?        00:00:03 alfa-desktop`);
        addOutput(` 1024 pts/0    00:00:00 bash`);
        addOutput(` 2048 pts/0    00:00:00 ps`);
        break;
      }

      case 'df': {
        addOutput('Filesystem     1K-blocks     Used Available Use% Mounted on');
        addOutput('/dev/nvme0n1p2 1953459968 12456980 1941002988   1% /');
        addOutput('tmpfs           33554432    45056  33509376   1% /tmp');
        break;
      }

      case 'free': {
        addOutput('              total        used        free      shared  buff/cache   available');
        addOutput(`Mem:       67108864     4194304    58720256      524288      4194304    61865984`);
        addOutput(`Swap:      33554432           0    33554432`);
        break;
      }

      case 'uptime': {
        addOutput(` 14:32:01 up 3 days, 7:42, 1 user,  load average: 0.52, 0.48, 0.35`);
        break;
      }

      case 'hostname': {
        addOutput('alfa-os');
        break;
      }

      case 'ifconfig': {
        addOutput('eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500');
        addOutput('        inet 10.0.0.42  netmask 255.255.255.0  broadcast 10.0.0.255');
        addOutput('        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64  scopeid 0x20<link>');
        addOutput('        RX packets 1845231  bytes 1245698320 (1.1 GiB)');
        addOutput('        TX packets 956234  bytes 452369810 (431.4 MiB)');
        break;
      }

      case 'ping': {
        if (!args[0]) {
          addOutput('ping: usage error: Destination address required', 'error');
          break;
        }
        const target = args[0];
        addOutput(`PING ${target} (142.250.185.68) 56(84) bytes of data.`);
        for (let i = 1; i <= 4; i++) {
          addOutput(`64 bytes from ${target}: icmp_seq=${i} ttl=117 time=${(Math.random() * 20 + 10).toFixed(1)} ms`);
        }
        addOutput(`--- ${target} ping statistics ---`);
        addOutput(`4 packets transmitted, 4 received, 0% packet loss, time 3004ms`);
        break;
      }

      case 'git': {
        if (args[0] === 'version') {
          addOutput('git version 2.43.0');
        } else if (args[0] === 'status') {
          addOutput('On branch main');
          addOutput("Your branch is up to date with 'origin/main'.");
          addOutput('');
          addOutput('nothing to commit, working tree clean');
        } else if (args[0] === 'init') {
          addOutput('Initialized empty Git repository in /home/root/projects/.git/');
        } else {
          addOutput(`git: '${args[0]}' is a git command. See 'git --help'.`);
        }
        break;
      }

      case 'npm': {
        if (args[0] === 'version' || args[0] === '-v') {
          addOutput('10.2.4');
        } else if (args[0] === 'install' || args[0] === 'i') {
          addOutput(`\x1b[32madded 42 packages in 2.1s\x1b[0m`);
          addOutput(`\x1b[33m3 packages are looking for funding\x1b[0m`);
          addOutput(`  run \`npm fund\` for details`);
        } else {
          addOutput(`Usage: npm <command>`);
          addOutput('');
          addOutput('where <command> is one of: access, adduser, audit, bugs, cache, ci, completion,');
          addOutput('config, dedupe, deprecate, diff, dist-tag, docs, doctor, edit, exec,');
          addOutput('explain, explore, find-dupes, fund, get, help, hook, init, install,');
          addOutput('install-ci-test, install-test, link, ll, login, logout, ls, org, outdated,');
          addOutput('owner, pack, ping, pkg, prefix, profile, prune, publish, query, rebuild,');
          addOutput('repo, restart, root, run-script, sbom, search, set, shrinkwrap, star,');
          addOutput('stars, start, stop, team, test, token, uninstall, unpublish, unstar,');
          addOutput('update, version, view, whoami');
        }
        break;
      }

      case 'pip': {
        if (args[0] === '--version') {
          addOutput('pip 23.3.1 from /usr/lib/python3/dist-packages/pip (python 3.12)');
        } else if (args[0] === 'install') {
          const pipPkg = args[1] || 'package';
          addOutput(`Collecting ${pipPkg}`);
          addOutput(`  Downloading ${pipPkg}-1.0.0-py3-none-any.whl.metadata (4.2 kB)`);
          addOutput(`Downloading ${pipPkg}-1.0.0-py3-none-any.whl (12 kB)`);
          addOutput(`Installing collected packages: ${pipPkg}`);
          addOutput(`Successfully installed ${pipPkg}-1.0.0`);
        } else {
          addOutput('Usage: pip <command> [options]');
          addOutput('');
          addOutput('Commands:');
          addOutput('  install     Install packages.');
          addOutput('  download    Download packages.');
          addOutput('  uninstall   Uninstall packages.');
          addOutput('  freeze      Output installed packages in requirements format.');
          addOutput('  list        List installed packages.');
          addOutput('  show        Show information about installed packages.');
          addOutput('  check       Verify installed packages have compatible dependencies.');
        }
        break;
      }

      case 'python3': {
        if (args.length === 0) {
          addOutput('Python 3.12.1 (main, Jan 15 2024, 12:30:00) [GCC 13.2.0] on linux');
          addOutput('Type "help", "copyright", "credits" or "license" for more information.');
          addOutput('>>>');
        } else {
          const pyFile = args[0];
          const node = getChildren(currentPath).find(c => c.name === pyFile);
          if (node && node.type === 'file' && (pyFile.endsWith('.py') || pyFile.endsWith('.js'))) {
            addOutput(`Running ${pyFile}...`);
            if (pyFile.endsWith('.js')) {
              addOutput('Hello, Developer! Welcome to Alfa OS.');
              addOutput('Node.js execution complete.');
            } else {
              addOutput('Hello from Alfa OS!');
              addOutput('Python is ready to go.');
              addOutput('- Python support available');
              addOutput('- JavaScript support available');
              addOutput('- Go support available');
              addOutput('- Rust support available');
            }
          } else {
            addOutput(`python3: can't open file '${pyFile}': [Errno 2] No such file or directory`, 'error');
          }
        }
        break;
      }

      case 'node': {
        if (args.length === 0) {
          addOutput('Welcome to Node.js v20.11.0.');
          addOutput('Type ".help" for more information.');
          addOutput('>');
        } else {
          const nodeFile = args[0];
          const node = getChildren(currentPath).find(c => c.name === nodeFile);
          if (node && node.type === 'file' && nodeFile.endsWith('.js')) {
            addOutput('Hello, Developer! Welcome to Alfa OS.');
          } else {
            addOutput(`node:internal/modules/cjs/loader:1152\n  throw err;\n  ^\nError: Cannot find module '${nodeFile}'`, 'error');
          }
        }
        break;
      }

      case 'nmap': {
        if (!args[0]) {
          addOutput('Nmap 7.94 ( https://nmap.org )');
          addOutput('Usage: nmap [Scan Type(s)] [Options] {target specification}');
        } else {
          const nmapTarget = args[args.length - 1];
          addOutput(`Starting Nmap 7.94 at ${new Date().toLocaleString()}`);
          addOutput(`Nmap scan report for ${nmapTarget} (10.0.0.1)`);
          addOutput('Host is up (0.0012s latency).');
          addOutput('Not shown: 995 closed ports');
          addOutput('PORT     STATE SERVICE');
          addOutput('22/tcp   open  ssh');
          addOutput('80/tcp   open  http');
          addOutput('443/tcp  open  https');
          addOutput('3306/tcp open  mysql');
          addOutput('8080/tcp open  http-proxy');
          addOutput('');
          addOutput('Nmap done: 1 IP address (1 host up) scanned in 2.34 seconds');
        }
        break;
      }

      case 'sudo': {
        if (args.length === 0) {
          addOutput('usage: sudo -h | -K | -k | -V', 'error');
        } else {
          const subCmd = args.join(' ');
          addOutput(`[sudo] password for ${state.currentUser?.username}:`);
          addOutput('');
          executeCommand(subCmd);
        }
        break;
      }

      case 'apt': {
        if (args[0] === 'update') {
          addOutput('Hit:1 http://repo.alfa-os.dev stable InRelease');
          addOutput('Get:2 http://repo.alfa-os.dev stable/main amd64 Packages [12.4 MB]');
          addOutput('Fetched 12.4 MB in 2s (6,200 kB/s)');
          addOutput('Reading package lists... Done');
          addOutput('Building dependency tree... Done');
        } else if (args[0] === 'install') {
          const aptPkg = args[1] || 'package';
          addOutput(`Reading package lists... Done`);
          addOutput(`Building dependency tree... Done`);
          addOutput(`Reading state information... Done`);
          addOutput(`The following NEW packages will be installed:`);
          addOutput(`  ${aptPkg}`);
          addOutput(`0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.`);
          addOutput(`Need to get 0 B/4,200 kB of archives.`);
          addOutput(`After this operation, 12 MB of additional disk space will be used.`);
          addOutput(`Get:1 http://repo.alfa-os.dev stable/main amd64 ${aptPkg} amd64 1.0.0 [4,200 kB]`);
          addOutput(`Fetched 4,200 kB in 1s (4,200 kB/s)`);
          addOutput(`Selecting previously unselected package ${aptPkg}.`);
          addOutput(`Preparing to unpack .../${aptPkg}_1.0.0_amd64.deb ...`);
          addOutput(`Unpacking ${aptPkg} (1.0.0) ...`);
          addOutput(`Setting up ${aptPkg} (1.0.0) ...`);
          addOutput(`Processing triggers for man-db (2.12.0-1) ...`);
        } else if (args[0] === 'list' || args[0] === 'search') {
          addOutput('Listing... Done');
          addOutput('nodejs/unknown,now 20.11.0-1 amd64 [installed]');
          addOutput('python3/unknown,now 3.12.1-1 amd64 [installed]');
          addOutput('git/unknown,now 2.43.0-1 amd64 [installed]');
          addOutput('docker.io/unknown 24.0.7-1 amd64');
          addOutput('golang-go/unknown 1.21.5-1 amd64');
          addOutput('rustc/unknown 1.75.0-1 amd64');
        } else {
          addOutput('apt: usage error - need command', 'error');
        }
        break;
      }

      case 'curl': {
        if (!args[0]) {
          addOutput("curl: try 'curl --help' or 'curl --manual' for more information", 'error');
        } else {
          addOutput(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current`);
          addOutput(`                                 Dload  Upload   Total   Spent    Left  Speed`);
          addOutput(`100  12.4k    0  12.4k    0     0   6200      0 --:--:-- --:--:-- --:--:--  6200`);
          addOutput(`<!DOCTYPE html>`);
          addOutput(`<html>`);
          addOutput(`<head><title>Welcome to Alfa OS</title></head>`);
          addOutput(`<body><h1>It works!</h1></body>`);
          addOutput(`</html>`);
        }
        break;
      }

      case 'find': {
        if (!args[0]) {
          addOutput('find: missing path', 'error');
        } else {
          addOutput('.');
          addOutput('./Desktop');
          addOutput('./Desktop/welcome.txt');
          addOutput('./Documents');
          addOutput('./Downloads');
          addOutput('./Projects');
          addOutput('./Projects/README.md');
          addOutput('./Projects/hello.js');
          addOutput('./Projects/main.py');
        }
        break;
      }

      case 'history': {
        history.forEach((cmd, i) => {
          addOutput(`  ${(i + 1).toString().padStart(4)}  ${cmd}`);
        });
        break;
      }

      default: {
        if (AVAILABLE_COMMANDS[cmd]) {
          addOutput(`${cmd}: command simulation active. Use with standard arguments.`);
        } else {
          addOutput(`${cmd}: command not found`, 'error');
        }
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const parseAnsi = (text: string) => {
    const parts = text.split(/(\x1b\[[0-9;]*m)/g);
    const result: Array<{ text: string; color?: string; bold?: boolean }> = [];
    let currentColor = '';
    let isBold = false;

    for (const part of parts) {
      if (part.startsWith('\x1b[')) {
        const code = part.replace('\x1b[', '').replace('m', '');
        if (code === '0') {
          currentColor = '';
          isBold = false;
        } else if (code === '1') {
          isBold = true;
        } else if (code === '34') {
          currentColor = '#60A5FA';
        } else if (code === '32') {
          currentColor = '#4ADE80';
        } else if (code === '36') {
          currentColor = '#00F0FF';
        } else if (code === '33') {
          currentColor = '#FBBF24';
        } else if (code === '31') {
          currentColor = '#F87171';
        }
      } else if (part) {
        result.push({ text: part, color: currentColor, bold: isBold });
      }
    }
    return result;
  };

  return (
    <div 
      className="h-full flex flex-col bg-black terminal-scanline font-mono-os text-xs"
      onClick={() => inputRef.current?.focus()}
    >
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-3 scrollbar-thin"
      >
        {lines.map((line, i) => (
          <div key={i} className={`${line.type === 'error' ? 'text-[#F87171]' : 'text-[#E2E8F0]'}`}>
            {line.type === 'input' ? (
              <span className="text-[#94A3B8]">{line.content}</span>
            ) : (
              <span>
                {parseAnsi(line.content).map((part, j) => (
                  <span 
                    key={j} 
                    style={{ 
                      color: part.color || undefined,
                      fontWeight: part.bold ? 'bold' : undefined 
                    }}
                  >
                    {part.text}
                  </span>
                ))}
              </span>
            )}
          </div>
        ))}
        
        <div className="flex items-center">
          <span className="text-[#00F0FF] mr-2">{getPrompt()}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-[#E2E8F0] outline-none font-mono-os text-xs"
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
          />
        </div>
      </div>
    </div>
  );
}
