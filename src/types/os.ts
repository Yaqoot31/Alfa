export interface WindowState {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
  zIndex: number;
  content?: any;
}

export interface AppDefinition {
  id: string;
  name: string;
  icon: string;
  category: string;
  description?: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
  component: string;
}

export interface FileSystemNode {
  id: string;
  name: string;
  type: 'file' | 'directory';
  parentId: string | null;
  content?: string;
  createdAt: number;
  modifiedAt: number;
  size?: number;
  isHidden?: boolean;
  permissions?: string;
}

export interface OSTheme {
  id: string;
  name: string;
  background: string;
  panelBg: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSecondary: string;
  terminalBg: string;
  terminalText: string;
  borderColor: string;
  successColor: string;
  errorColor: string;
}

export interface OSSettings {
  theme: string;
  wallpaper: string;
  accentColor: string;
  dockPosition: 'bottom' | 'left' | 'right';
  dockAutoHide: boolean;
  showClock: boolean;
  clockFormat: '12h' | '24h';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  startupApps: string[];
  keyboardLayout: string;
  language: string;
  performanceMode: 'balanced' | 'performance' | 'power-saver';
  transparencyEffects: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
}

export interface OSNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
  appId?: string;
  read: boolean;
}

export interface VirtualDesktop {
  id: number;
  name: string;
  windows: string[];
}

export interface Package {
  id: string;
  name: string;
  version: string;
  description: string;
  category: string;
  size: string;
  installed: boolean;
  installDate?: number;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatar: string;
  role: 'admin' | 'user';
  homeDirectory: string;
}

export type BootStage = 'bios' | 'grub' | 'login' | 'desktop';

export type OSAction = 
  | { type: 'BOOT_COMPLETE' }
  | { type: 'LOGIN'; payload: UserProfile }
  | { type: 'LOGOUT' }
  | { type: 'OPEN_WINDOW'; payload: { appId: string; content?: any } }
  | { type: 'CLOSE_WINDOW'; payload: string }
  | { type: 'MINIMIZE_WINDOW'; payload: string }
  | { type: 'MAXIMIZE_WINDOW'; payload: string }
  | { type: 'RESTORE_WINDOW'; payload: string }
  | { type: 'FOCUS_WINDOW'; payload: string }
  | { type: 'MOVE_WINDOW'; payload: { id: string; x: number; y: number } }
  | { type: 'RESIZE_WINDOW'; payload: { id: string; width: number; height: number } }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<OSSettings> }
  | { type: 'ADD_NOTIFICATION'; payload: OSNotification }
  | { type: 'DISMISS_NOTIFICATION'; payload: string }
  | { type: 'SWITCH_DESKTOP'; payload: number }
  | { type: 'INSTALL_PACKAGE'; payload: string }
  | { type: 'UNINSTALL_PACKAGE'; payload: string }
  | { type: 'FS_CREATE'; payload: FileSystemNode }
  | { type: 'FS_DELETE'; payload: string }
  | { type: 'FS_RENAME'; payload: { id: string; name: string } }
  | { type: 'FS_UPDATE_CONTENT'; payload: { id: string; content: string } };
