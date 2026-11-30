const {app,BrowserWindow,shell}=require('electron');
const path=require('node:path');
app.setAppUserModelId('com.avrupaahsap.desktop');
app.whenReady().then(()=>{
 const win=new BrowserWindow({width:1200,height:900,minWidth:600,minHeight:500,title:'Avrupa Ahşap',autoHideMenuBar:true,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}});
 const external=u=>{try{const x=new URL(u);if(x.protocol==='https:')shell.openExternal(x.href);}catch{}};
 win.webContents.on('will-navigate',(e,u)=>{e.preventDefault();external(u)});
 win.webContents.setWindowOpenHandler(({url})=>{external(url);return {action:'deny'}});
 win.loadFile(path.join(__dirname,'index.html'));
});
app.on('window-all-closed',()=>app.quit());
