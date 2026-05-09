const { app, BrowserWindow, desktopCapturer, session } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        icon: path.join(__dirname, 'assets', 'favicon.ico'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    // 🛡️ الحماية الأساسية
    win.setContentProtection(true);
    
    // 🛡️ منع تسجيل الشاشة
    session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
        if (permission === 'media' || permission === 'desktopCapture') {
            return callback(false);
        }
        callback(true);
    });

    // 🛡️ كشف محاولات التصوير
    win.webContents.on('devtools-opened', () => {
        win.webContents.closeDevTools();
    });

    // 🎯 هنا التعديل - فتح home.html بدل index.html
    win.loadFile(path.join(__dirname, 'www', 'home.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});