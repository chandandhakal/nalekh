// Offline support applies to the built site, served over HTTPS or localhost.
if('serviceWorker' in navigator && location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  const status=document.querySelector('#offline-status')
  const ready=()=>{if(status)status.textContent='Ready for offline practice'}
  if(reg.active)ready()
  reg.addEventListener('updatefound',()=>{
   const worker=reg.installing
   worker?.addEventListener('statechange',()=>{if(worker.state==='activated')ready();else if(worker.state==='installed'&&reg.active&&status)status.textContent='Update ready · reopen after your session'})
  })
 }).catch(()=>{/* Development server intentionally has no generated service worker. */})
}
