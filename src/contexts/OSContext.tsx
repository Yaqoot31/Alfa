import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { 
  WindowState, 
  AppDefinition, 
  FileSystemNode, 
  OSSettings, 
  OSNotification,
  VirtualDesktop,
  Package,
  UserProfile,
  BootStage,
  OSAction 
} from '@/types/os';

interface OSState {
  bootStage: BootStage;
  currentUser: UserProfile | null;
  windows: WindowState[];
  apps: AppDefinition[];
  fileSystem: FileSystemNode[];
  settings: OSSettings;
  notifications: OSNotification[];
  desktops: VirtualDesktop[];
  activeDesktop: number;
  packages: Package[];
  nextZIndex: number;
  nextWindowId: number;
}

const defaultSettings: OSSettings = {
  theme: 'alfa-dark',
  wallpaper: '/wallpaper-default.jpg',
  accentColor: '#00F0FF',
  dockPosition: 'bottom',
  dockAutoHide: false,
  showClock: true,
  clockFormat: '24h',
  soundEnabled: true,
  notificationsEnabled: true,
  startupApps: [],
  keyboardLayout: 'us',
  language: 'en',
  performanceMode: 'balanced',
  transparencyEffects: true,
  animationSpeed: 'normal',
};

const defaultApps: AppDefinition[] = [
  { id: 'terminal', name: 'Terminal', icon: 'Terminal', category: 'System', description: 'Command line interface', defaultWidth: 700, defaultHeight: 450, minWidth: 400, minHeight: 300, component: 'Terminal' },
  { id: 'files', name: 'File Manager', icon: 'FolderOpen', category: 'System', description: 'Browse and manage files', defaultWidth: 800, defaultHeight: 550, minWidth: 500, minHeight: 400, component: 'FileManager' },
  { id: 'code', name: 'Alfa Code Studio', icon: 'Code2', category: 'Development', description: 'Code editor with syntax highlighting', defaultWidth: 900, defaultHeight: 600, minWidth: 600, minHeight: 450, component: 'CodeStudio' },
  { id: 'browser', name: 'Alfa Browser', icon: 'Globe', category: 'Internet', description: 'Web browser', defaultWidth: 850, defaultHeight: 600, minWidth: 500, minHeight: 400, component: 'Browser' },
  { id: 'writer', name: 'Alfa Writer', icon: 'FileText', category: 'Office', description: 'Document editor', defaultWidth: 800, defaultHeight: 600, minWidth: 500, minHeight: 400, component: 'Writer' },
  { id: 'calc', name: 'Alfa Calc', icon: 'Table2', category: 'Office', description: 'Spreadsheet editor', defaultWidth: 800, defaultHeight: 550, minWidth: 500, minHeight: 400, component: 'Calc' },
  { id: 'settings', name: 'System Settings', icon: 'Settings', category: 'System', description: 'Configure system preferences', defaultWidth: 700, defaultHeight: 500, minWidth: 500, minHeight: 400, component: 'Settings' },
  { id: 'store', name: 'App Store', icon: 'ShoppingBag', category: 'System', description: 'Install and manage applications', defaultWidth: 800, defaultHeight: 550, minWidth: 500, minHeight: 400, component: 'AppStore' },
  { id: 'ai', name: 'AI Assistant', icon: 'Bot', category: 'Development', description: 'AI coding assistant', defaultWidth: 500, defaultHeight: 600, minWidth: 350, minHeight: 400, component: 'AIAssistant' },
  { id: 'monitor', name: 'System Monitor', icon: 'Activity', category: 'System', description: 'Monitor system resources', defaultWidth: 600, defaultHeight: 450, minWidth: 400, minHeight: 350, component: 'SystemMonitor' },
];

const defaultFileSystem: FileSystemNode[] = [
  { id: 'root', name: '/', type: 'directory', parentId: null, createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'home', name: 'home', type: 'directory', parentId: 'root', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'root-user', name: 'root', type: 'directory', parentId: 'home', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'desktop', name: 'Desktop', type: 'directory', parentId: 'root-user', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'documents', name: 'Documents', type: 'directory', parentId: 'root-user', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'downloads', name: 'Downloads', type: 'directory', parentId: 'root-user', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'projects', name: 'Projects', type: 'directory', parentId: 'root-user', createdAt: Date.now(), modifiedAt: Date.now(), permissions: 'drwxr-xr-x' },
  { id: 'welcome', name: 'welcome.txt', type: 'file', parentId: 'desktop', content: 'Welcome to Alfa OS!\n\nAlfa OS is a fully functional Linux-style operating system that runs in your browser.\n\nFeatures:\n- Real terminal with Linux commands\n- File manager with persistent storage\n- Code Studio with Monaco editor\n- Office suite (Writer, Calc)\n- App Store for installing packages\n- AI Coding Assistant\n- System Monitor\n\nGet started by exploring the applications in the dock or Start Menu.\n\nTagline: Linux Power, Anywhere.\n', createdAt: Date.now(), modifiedAt: Date.now(), size: 312, permissions: '-rw-r--r--' },
  { id: 'readme', name: 'README.md', type: 'file', parentId: 'projects', content: '# My Projects\n\nThis is your projects folder.\n\n## Getting Started\n\n1. Open Alfa Code Studio\n2. Create a new file\n3. Start coding!\n\n## Supported Languages\n\n- JavaScript / TypeScript\n- Python\n- HTML / CSS\n- Go, Rust, Java, PHP\n- And many more...\n', createdAt: Date.now(), modifiedAt: Date.now(), size: 198, permissions: '-rw-r--r--' },
  { id: 'hello', name: 'hello.js', type: 'file', parentId: 'projects', content: '// Welcome to Alfa OS!\n// This is your first JavaScript file.\n\nfunction greet(name) {\n  return `Hello, ${name}! Welcome to Alfa OS.`;\n}\n\nconsole.log(greet("Developer"));\n\n// Run this in the terminal with: node hello.js\n', createdAt: Date.now(), modifiedAt: Date.now(), size: 156, permissions: '-rw-r--r--' },
  { id: 'main', name: 'main.py', type: 'file', parentId: 'projects', content: '#!/usr/bin/env python3\n# Welcome to Alfa OS!\n\ndef main():\n    print("Hello from Alfa OS!")\n    print("Python is ready to go.")\n    \n    # Try some Python features\n    languages = ["Python", "JavaScript", "Go", "Rust"]\n    for lang in languages:\n        print(f"- {lang} support available")\n\nif __name__ == "__main__":\n    main()\n', createdAt: Date.now(), modifiedAt: Date.now(), size: 234, permissions: '-rw-r--r--' },
];

const defaultPackages: Package[] = [
  { id: 'nodejs', name: 'Node.js', version: '20.11.0', description: 'JavaScript runtime built on Chrome\'s V8 engine', category: 'Development', size: '45 MB', installed: true, installDate: Date.now() },
  { id: 'python3', name: 'Python 3', version: '3.12.1', description: 'High-level programming language', category: 'Development', size: '52 MB', installed: true, installDate: Date.now() },
  { id: 'git', name: 'Git', version: '2.43.0', description: 'Distributed version control system', category: 'Development', size: '18 MB', installed: true, installDate: Date.now() },
  { id: 'docker', name: 'Docker', version: '24.0.7', description: 'Container platform for developing and deploying applications', category: 'Development', size: '120 MB', installed: false },
  { id: 'go', name: 'Go', version: '1.21.5', description: 'Open source programming language by Google', category: 'Development', size: '78 MB', installed: false },
  { id: 'rust', name: 'Rust', version: '1.75.0', description: 'Systems programming language focused on safety', category: 'Development', size: '95 MB', installed: false },
  { id: 'java', name: 'OpenJDK', version: '21.0.1', description: 'Java Development Kit', category: 'Development', size: '156 MB', installed: false },
  { id: 'php', name: 'PHP', version: '8.3.0', description: 'Server-side scripting language', category: 'Development', size: '28 MB', installed: false },
  { id: 'vim', name: 'Vim', version: '9.1', description: 'Highly configurable text editor', category: 'Tools', size: '12 MB', installed: true, installDate: Date.now() },
  { id: 'htop', name: 'htop', version: '3.3.0', description: 'Interactive process viewer', category: 'Tools', size: '2 MB', installed: true, installDate: Date.now() },
  { id: 'curl', name: 'curl', version: '8.5.0', description: 'Command line tool for transferring data', category: 'Tools', size: '4 MB', installed: true, installDate: Date.now() },
  { id: 'nmap', name: 'nmap', version: '7.94', description: 'Network exploration and security auditing', category: 'Security', size: '22 MB', installed: false },
  { id: 'nginx', name: 'nginx', version: '1.25.3', description: 'High-performance web server', category: 'Server', size: '8 MB', installed: false },
  { id: 'mysql', name: 'MySQL', version: '8.2.0', description: 'Open source relational database', category: 'Database', size: '180 MB', installed: false },
  { id: 'postgresql', name: 'PostgreSQL', version: '16.1', description: 'Advanced open source database', category: 'Database', size: '45 MB', installed: false },
  { id: 'redis', name: 'Redis', version: '7.2.4', description: 'In-memory data structure store', category: 'Database', size: '3 MB', installed: false },
  { id: 'kubectl', name: 'kubectl', version: '1.29.0', description: 'Kubernetes command line tool', category: 'DevOps', size: '45 MB', installed: false },
  { id: 'terraform', name: 'Terraform', version: '1.7.0', description: 'Infrastructure as Code tool', category: 'DevOps', size: '62 MB', installed: false },
];

const initialState: OSState = {
  bootStage: 'bios',
  currentUser: null,
  windows: [],
  apps: defaultApps,
  fileSystem: defaultFileSystem,
  settings: defaultSettings,
  notifications: [],
  desktops: [
    { id: 1, name: 'Desktop 1', windows: [] },
    { id: 2, name: 'Desktop 2', windows: [] },
    { id: 3, name: 'Desktop 3', windows: [] },
  ],
  activeDesktop: 1,
  packages: defaultPackages,
  nextZIndex: 100,
  nextWindowId: 1,
};

function osReducer(state: OSState, action: OSAction): OSState {
  switch (action.type) {
    case 'BOOT_COMPLETE':
      return { ...state, bootStage: 'login' };
    case 'LOGIN':
      return { ...state, bootStage: 'desktop', currentUser: action.payload };
    case 'LOGOUT':
      return { ...state, bootStage: 'login', currentUser: null, windows: [] };
    case 'OPEN_WINDOW': {
      const app = state.apps.find(a => a.id === action.payload.appId);
      if (!app) return state;
      
      const existingWindow = state.windows.find(w => w.appId === app.id && !w.isMinimized);
      if (existingWindow) {
        return {
          ...state,
          windows: state.windows.map(w => 
            w.id === existingWindow.id 
              ? { ...w, isFocused: true, zIndex: state.nextZIndex }
              : { ...w, isFocused: false }
          ),
          nextZIndex: state.nextZIndex + 1,
        };
      }
      
      const centerX = Math.max(50, (window.innerWidth - app.defaultWidth) / 2 + (state.windows.length * 30) % 200);
      const centerY = Math.max(50, (window.innerHeight - app.defaultHeight) / 2 + (state.windows.length * 30) % 150);
      
      const newWindow: WindowState = {
        id: `win-${state.nextWindowId}`,
        appId: app.id,
        title: app.name,
        x: centerX,
        y: centerY,
        width: app.defaultWidth,
        height: app.defaultHeight,
        isMinimized: false,
        isMaximized: false,
        isFocused: true,
        zIndex: state.nextZIndex,
        content: action.payload.content,
      };
      
      return {
        ...state,
        windows: [
          ...state.windows.map(w => ({ ...w, isFocused: false })),
          newWindow,
        ],
        nextZIndex: state.nextZIndex + 1,
        nextWindowId: state.nextWindowId + 1,
      };
    }
    case 'CLOSE_WINDOW':
      return {
        ...state,
        windows: state.windows.filter(w => w.id !== action.payload),
      };
    case 'MINIMIZE_WINDOW':
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload ? { ...w, isMinimized: true, isFocused: false } : w
        ),
      };
    case 'MAXIMIZE_WINDOW':
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload ? { ...w, isMaximized: !w.isMaximized } : w
        ),
      };
    case 'RESTORE_WINDOW': {
      const win = state.windows.find(w => w.id === action.payload);
      if (!win) return state;
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload 
            ? { ...w, isMinimized: false, isFocused: true, zIndex: state.nextZIndex }
            : { ...w, isFocused: false }
        ),
        nextZIndex: state.nextZIndex + 1,
      };
    }
    case 'FOCUS_WINDOW':
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload 
            ? { ...w, isFocused: true, zIndex: state.nextZIndex }
            : { ...w, isFocused: false }
        ),
        nextZIndex: state.nextZIndex + 1,
      };
    case 'MOVE_WINDOW':
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload.id 
            ? { ...w, x: action.payload.x, y: action.payload.y }
            : w
        ),
      };
    case 'RESIZE_WINDOW':
      return {
        ...state,
        windows: state.windows.map(w => 
          w.id === action.payload.id 
            ? { ...w, width: action.payload.width, height: action.payload.height }
            : w
        ),
      };
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 50),
      };
    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    case 'SWITCH_DESKTOP':
      return {
        ...state,
        activeDesktop: action.payload,
        windows: state.windows.map(w => ({
          ...w,
          isMinimized: w.isMinimized || true,
        })),
      };
    case 'INSTALL_PACKAGE':
      return {
        ...state,
        packages: state.packages.map(p => 
          p.id === action.payload 
            ? { ...p, installed: true, installDate: Date.now() }
            : p
        ),
      };
    case 'UNINSTALL_PACKAGE':
      return {
        ...state,
        packages: state.packages.map(p => 
          p.id === action.payload ? { ...p, installed: false, installDate: undefined } : p
        ),
      };
    case 'FS_CREATE':
      return {
        ...state,
        fileSystem: [...state.fileSystem, action.payload],
      };
    case 'FS_DELETE':
      return {
        ...state,
        fileSystem: state.fileSystem.filter(n => n.id !== action.payload && n.parentId !== action.payload),
      };
    case 'FS_RENAME':
      return {
        ...state,
        fileSystem: state.fileSystem.map(n => 
          n.id === action.payload.id ? { ...n, name: action.payload.name, modifiedAt: Date.now() } : n
        ),
      };
    case 'FS_UPDATE_CONTENT':
      return {
        ...state,
        fileSystem: state.fileSystem.map(n => 
          n.id === action.payload.id 
            ? { ...n, content: action.payload.content, modifiedAt: Date.now(), size: action.payload.content.length }
            : n
        ),
      };
    default:
      return state;
  }
}

interface OSContextType {
  state: OSState;
  dispatch: React.Dispatch<OSAction>;
}

const OSContext = createContext<OSContextType | null>(null);

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(osReducer, initialState);
  
  return (
    <OSContext.Provider value={{ state, dispatch }}>
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const context = useContext(OSContext);
  if (!context) throw new Error('useOS must be used within OSProvider');
  return context;
}

export function useFileSystem() {
  const { state, dispatch } = useOS();
  
  const getNodeById = useCallback((id: string) => {
    return state.fileSystem.find(n => n.id === id);
  }, [state.fileSystem]);
  
  const getChildren = useCallback((parentId: string) => {
    return state.fileSystem.filter(n => n.parentId === parentId);
  }, [state.fileSystem]);
  
  const getPath = useCallback((nodeId: string): string => {
    const node = state.fileSystem.find(n => n.id === nodeId);
    if (!node) return '';
    if (!node.parentId) return node.name;
    const parentPath = getPath(node.parentId);
    return parentPath === '/' ? `/${node.name}` : `${parentPath}/${node.name}`;
  }, [state.fileSystem]);
  
  const createFile = useCallback((name: string, parentId: string, content: string = '') => {
    const newNode: FileSystemNode = {
      id: `fs-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      type: 'file',
      parentId,
      content,
      createdAt: Date.now(),
      modifiedAt: Date.now(),
      size: content.length,
      permissions: '-rw-r--r--',
    };
    dispatch({ type: 'FS_CREATE', payload: newNode });
    return newNode;
  }, [dispatch]);
  
  const createDirectory = useCallback((name: string, parentId: string) => {
    const newNode: FileSystemNode = {
      id: `fs-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      type: 'directory',
      parentId,
      createdAt: Date.now(),
      modifiedAt: Date.now(),
      permissions: 'drwxr-xr-x',
    };
    dispatch({ type: 'FS_CREATE', payload: newNode });
    return newNode;
  }, [dispatch]);
  
  const deleteNode = useCallback((id: string) => {
    dispatch({ type: 'FS_DELETE', payload: id });
  }, [dispatch]);
  
  const renameNode = useCallback((id: string, name: string) => {
    dispatch({ type: 'FS_RENAME', payload: { id, name } });
  }, [dispatch]);
  
  const updateContent = useCallback((id: string, content: string) => {
    dispatch({ type: 'FS_UPDATE_CONTENT', payload: { id, content } });
  }, [dispatch]);
  
  return {
    fileSystem: state.fileSystem,
    getNodeById,
    getChildren,
    getPath,
    createFile,
    createDirectory,
    deleteNode,
    renameNode,
    updateContent,
  };
}

export function useWindowManager() {
  const { state, dispatch } = useOS();
  
  const openWindow = useCallback((appId: string, content?: any) => {
    dispatch({ type: 'OPEN_WINDOW', payload: { appId, content } });
  }, [dispatch]);
  
  const closeWindow = useCallback((id: string) => {
    dispatch({ type: 'CLOSE_WINDOW', payload: id });
  }, [dispatch]);
  
  const minimizeWindow = useCallback((id: string) => {
    dispatch({ type: 'MINIMIZE_WINDOW', payload: id });
  }, [dispatch]);
  
  const maximizeWindow = useCallback((id: string) => {
    dispatch({ type: 'MAXIMIZE_WINDOW', payload: id });
  }, [dispatch]);
  
  const restoreWindow = useCallback((id: string) => {
    dispatch({ type: 'RESTORE_WINDOW', payload: id });
  }, [dispatch]);
  
  const focusWindow = useCallback((id: string) => {
    dispatch({ type: 'FOCUS_WINDOW', payload: id });
  }, [dispatch]);
  
  const moveWindow = useCallback((id: string, x: number, y: number) => {
    dispatch({ type: 'MOVE_WINDOW', payload: { id, x, y } });
  }, [dispatch]);
  
  const resizeWindow = useCallback((id: string, width: number, height: number) => {
    dispatch({ type: 'RESIZE_WINDOW', payload: { id, width, height } });
  }, [dispatch]);
  
  return {
    windows: state.windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    focusWindow,
    moveWindow,
    resizeWindow,
  };
}

export function useNotifications() {
  const { state, dispatch } = useOS();
  
  const addNotification = useCallback((notification: Omit<OSNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: OSNotification = {
      ...notification,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      read: false,
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
  }, [dispatch]);
  
  const dismissNotification = useCallback((id: string) => {
    dispatch({ type: 'DISMISS_NOTIFICATION', payload: id });
  }, [dispatch]);
  
  return {
    notifications: state.notifications,
    addNotification,
    dismissNotification,
  };
}
