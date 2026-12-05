// Shim for '@electron/remote' module in mobile (WebView) context
const noop = () => undefined;
const fakeWindow = {
    close: () => window.dispatchEvent(new CustomEvent('exporter-window-close')),
    webContents: { send: noop },
};
module.exports = {
    dialog: {
        showMessageBoxSync: ({ message }) => (window.confirm(message) ? 0 : 1),
    },
    getCurrentWindow: () => fakeWindow,
    BrowserWindow: {
        getAllWindows: () => [fakeWindow],
    },
    app: {
        getPath: () => '/',
        getVersion: () => '',
    },
    // Same in-process bus as the 'electron' shim, since main and renderer share the WebView here.
    ipcMain: require('./electron').ipcMain,
    nativeTheme: { shouldUseDarkColors: false, on: noop },
};
