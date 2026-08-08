import { contextBridge, ipcRenderer } from 'electron';

const api = {
  loadNotes: (): Promise<unknown> => ipcRenderer.invoke('notes:load'),
  saveNotes: (notes: unknown): Promise<boolean> => ipcRenderer.invoke('notes:save', notes),
  setOpacity: (value: number): Promise<boolean> => ipcRenderer.invoke('window:set-opacity', value),
  setAlwaysOnTop: (value: boolean): Promise<boolean> =>
    ipcRenderer.invoke('window:set-always-on-top', value),
  closeWindow: (): Promise<boolean> => ipcRenderer.invoke('window:close'),
  minimizeWindow: (): Promise<boolean> => ipcRenderer.invoke('window:minimize'),
};

contextBridge.exposeInMainWorld('api', api);

export type SmartNoteAPI = typeof api;
