const electron = require('electron')

export function preload() {
    electron.contextBridge.exposeInMainWorld("electronAPI", {
        getStaticData: () => {
            console.log("static")
        },
        subscribeStatistics: (callback:(statistics: any)=>void) => callback({})
    })
}