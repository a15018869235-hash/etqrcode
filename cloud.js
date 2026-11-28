// These are public application settings. No backend secrets belong in this file.
const CLOUD_CONFIG={supabaseUrl:'https://nsfnzailatackluzpsez.supabase.co',publishableKey:'sb_publishable_HJN8f9CO7x-6knrb9WFVJw_namnT_fJ',functionName:'ordering'};
const cloudConfigured = /^https:\/\/(?!peixlsbccbwhohbiyrva\.)[a-z0-9]+\.supabase\.co$/.test(CLOUD_CONFIG.supabaseUrl)
 && /^sb_publishable_[A-Za-z0-9_-]+$/.test(CLOUD_CONFIG.publishableKey);
const staffSessionKey='et-donghai-cloud-staff-v1';
const rootUrl=new URL('./',location.href);
function siteHref(value){const u=new URL(value,'https://route.internal');const result=new URL(rootUrl);result.search=u.search;if(u.pathname!=='/')result.searchParams.set('page',u.pathname);return result.href;}
window.siteHref=siteHref;
function wireLinks(){document.querySelectorAll('a[href^="/"]').forEach(link=>{const href=link.getAttribute('href');if(href.startsWith('/api/export')){link.href='#';link.dataset.cloudExport=href;return;}if(!href.startsWith('//'))link.href=siteHref(href);});}
new MutationObserver(wireLinks).observe(document.documentElement,{childList:true,subtree:true});
async function cloudFetch(path,options={}){
 if (!cloudConfigured) {
  if (path === '/api/menu' && (!options.method || options.method === 'GET')) {
   return Response.json({menu:globalThis.ET_MENU,role:null,ready:false,printQueueEnabled:false});
  }
  return Response.json({error:'尚未設定東海店專用雲端，請先確認新資料庫。'},{status:503});
 }
 const headers=new Headers(options.headers);headers.set('apikey',CLOUD_CONFIG.publishableKey);
 const token=sessionStorage.getItem(staffSessionKey);if(token)headers.set('x-staff-session',token);
 const result=await fetch(CLOUD_CONFIG.supabaseUrl+'/functions/v1/'+CLOUD_CONFIG.functionName+path,{...options,headers});
 if(path==='/api/login'&&result.ok){const payload=await result.clone().json();sessionStorage.setItem(staffSessionKey,payload.session);}
 if(path==='/api/logout')sessionStorage.removeItem(staffSessionKey);
 return result;
}
document.addEventListener('click',async event=>{const link=event.target.closest('[data-cloud-export]');if(!link)return;event.preventDefault();try{const response=await cloudFetch(link.dataset.cloudExport);if(!response.ok){const data=await response.json();throw Error(data.error||'匯出失敗');}const url=URL.createObjectURL(await response.blob());const a=document.createElement('a');a.href=url;a.download='et-donghai-'+(new URL(link.dataset.cloudExport,'https://route.internal').searchParams.get('day')||'report')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(error){alert(error.message);}},true);

