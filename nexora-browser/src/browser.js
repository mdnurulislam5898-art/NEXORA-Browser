const view=document.getElementById('view'), address=document.getElementById('address');
const home=window.nexoraBrowser.homepage;
view.setAttribute('partition',window.nexoraBrowser.partition);
function target(value){let v=value.trim();if(!v)return home;if(!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(v)){if(v.includes('.')&&!v.includes(' '))v='https://'+v;else v='https://www.google.com/search?q='+encodeURIComponent(v);}return v;}
function go(){view.src=target(address.value);}
document.getElementById('go').addEventListener('click',go);
address.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
document.getElementById('back').addEventListener('click',()=>{if(view.canGoBack())view.goBack();});
document.getElementById('forward').addEventListener('click',()=>{if(view.canGoForward())view.goForward();});
document.getElementById('reload').addEventListener('click',()=>view.reload());
view.addEventListener('did-navigate',e=>{address.value=e.url;});
view.addEventListener('did-navigate-in-page',e=>{address.value=e.url;});
view.src=home;
