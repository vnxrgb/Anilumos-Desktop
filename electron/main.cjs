const {app,BrowserWindow,ipcMain,shell,session}=require('electron');
const path=require('node:path');
const {catalogue}=require('./catalog.cjs');
let win;
function authorized(event){return win&&!win.isDestroyed()&&event.sender===win.webContents&&event.senderFrame===win.webContents.mainFrame;}
app.whenReady().then(()=>{session.defaultSession.setPermissionRequestHandler((_wc,_permission,callback)=>callback(false));session.defaultSession.setPermissionCheckHandler(()=>false);
ipcMain.handle('catalogue',(event,input)=>{if(!authorized(event))throw Error('Denied');return catalogue(input);});
ipcMain.handle('open-link',(event,url)=>{if(!authorized(event))throw Error('Denied');const u=new URL(url);if(u.protocol!=='https:'||!['anilist.co','www.anilist.co','github.com'].includes(u.hostname)||u.username||u.password)throw Error('Link not allowed');return shell.openExternal(u.href);});
function create(){win=new BrowserWindow({width:1440,height:960,minWidth:780,minHeight:580,backgroundColor:'#0b0a10',title:'AniLumos',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true}});win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());win.loadFile(path.join(__dirname,'../dist/index.html'));}create();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)create();});});app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});