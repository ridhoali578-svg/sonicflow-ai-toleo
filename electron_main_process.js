const { app, BrowserWindow, session } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1340,
    height: 880,
    minWidth: 960,
    minHeight: 680,
    title: 'SONICFLOW AI — AI Audio Enhancer & Mastering Studio by TOLEO',
    backgroundColor: '#0b0e14',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  session.defaultSession.on('will-download', () => {});
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});