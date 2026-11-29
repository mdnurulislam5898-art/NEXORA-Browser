const { contextBridge } = require('electron');
const params = new URLSearchParams(location.search);
contextBridge.exposeInMainWorld('nexoraBrowser', {
  profileId: params.get('profileId') || '',
  profileName: params.get('profileName') || 'Profile',
  partition: params.get('partition') || '',
  homepage: params.get('homepage') || 'https://www.google.com'
});
