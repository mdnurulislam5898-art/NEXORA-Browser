const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('nexora', {
  listProfiles: () => ipcRenderer.invoke('profiles:list'),
  createProfile: name => ipcRenderer.invoke('profiles:create', name),
  deleteProfile: id => ipcRenderer.invoke('profiles:delete', id),
  openProfile: id => ipcRenderer.invoke('profiles:open', id),
  version: () => ipcRenderer.invoke('app:version')
});
