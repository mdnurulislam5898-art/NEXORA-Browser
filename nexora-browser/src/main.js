const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

let managerWindow;
const profileWindows = new Map();
const safeId = v => String(v || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 48);
const dataDir = () => {
  const p = path.join(app.getPath('userData'), 'NEXORA');
  fs.mkdirSync(p, { recursive: true });
  return p;
};
const profileFile = () => path.join(dataDir(), 'profiles.json');
function readProfiles() {
  try {
    const value = JSON.parse(fs.readFileSync(profileFile(), 'utf8'));
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
function writeProfiles(items) {
  fs.writeFileSync(profileFile(), JSON.stringify(items, null, 2), 'utf8');
}
function createManager() {
  managerWindow = new BrowserWindow({
    width: 1100, height: 760, minWidth: 820, minHeight: 600,
    backgroundColor: '#0b1020',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  managerWindow.loadFile(path.join(__dirname, 'index.html'));
}
async function openProfile(profile) {
  const id = safeId(profile.id);
  if (!id) throw new Error('Invalid profile ID');
  const old = profileWindows.get(id);
  if (old && !old.isDestroyed()) { old.focus(); return; }
  // Keep one Chromium profile window active to reduce memory use on 4 GB systems.
  for (const [otherId, win] of profileWindows) {
    if (!win.isDestroyed()) win.close();
    profileWindows.delete(otherId);
  }
  const win = new BrowserWindow({
    width: 1280, height: 850, minWidth: 800, minHeight: 560,
    title: 'NEXORA — ' + profile.name,
    backgroundColor: '#0b1020',
    webPreferences: {
      preload: path.join(__dirname, 'browser-preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
      webviewTag: true
    }
  });
  profileWindows.set(id, win);
  win.on('closed', () => profileWindows.delete(id));
  await win.loadFile(path.join(__dirname, 'browser.html'), { query: {
    profileId: id, profileName: profile.name,
    partition: 'persist:nexora-' + id,
    homepage: profile.homepage || 'https://www.google.com'
  }});
}
app.whenReady().then(() => {
  ipcMain.handle('profiles:list', () => readProfiles());
  ipcMain.handle('profiles:create', (_event, name) => {
    const clean = String(name || '').trim().slice(0, 60);
    if (!clean) throw new Error('Enter a profile name.');
    const items = readProfiles();
    const profile = { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: clean, homepage: 'https://www.google.com', createdAt: new Date().toISOString() };
    items.push(profile); writeProfiles(items); return items;
  });
  ipcMain.handle('profiles:delete', (_event, id) => {
    const items = readProfiles().filter(p => p.id !== id);
    writeProfiles(items);
    const win = profileWindows.get(safeId(id));
    if (win && !win.isDestroyed()) win.close();
    return items;
  });
  ipcMain.handle('profiles:open', async (_event, id) => {
    const profile = readProfiles().find(p => p.id === id);
    if (!profile) throw new Error('Profile not found.');
    await openProfile(profile); return true;
  });
  ipcMain.handle('app:version', () => app.getVersion());
  createManager();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createManager(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
