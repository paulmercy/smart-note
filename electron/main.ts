import { app, BrowserWindow, ipcMain, screen } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

let mainWindow: BrowserWindow | null = null;

const isDev = process.env.NODE_ENV === 'development';

function getNotesFilePath(): string {
  return path.join(app.getPath('userData'), 'notes.json');
}

function loadNotes(): unknown {
  try {
    const filePath = getNotesFilePath();
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load notes:', err);
  }
  return [];
}

function saveNotes(notes: unknown): void {
  try {
    const filePath = getNotesFilePath();
    fs.writeFileSync(filePath, JSON.stringify(notes, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save notes:', err);
  }
}

function createWindow(): void {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;

  mainWindow = new BrowserWindow({
    width: 420,
    height: 560,
    minWidth: 300,
    minHeight: 300,
    x: screenWidth - 440,
    y: 20,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: true,
    skipTaskbar: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// ── IPC Handlers ──────────────────────────────────────────────

ipcMain.handle('notes:load', () => {
  return loadNotes();
});

ipcMain.handle('notes:save', (_event, notes: unknown) => {
  saveNotes(notes);
  return true;
});

ipcMain.handle('window:set-opacity', (_event, value: number) => {
  if (mainWindow) {
    mainWindow.setOpacity(Math.max(0.1, Math.min(1, value)));
    return true;
  }
  return false;
});

ipcMain.handle('window:set-always-on-top', (_event, value: boolean) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(value);
    return true;
  }
  return false;
});

ipcMain.handle('window:close', () => {
  if (mainWindow) {
    mainWindow.close();
  }
  return true;
});

ipcMain.handle('window:minimize', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
  return true;
});
