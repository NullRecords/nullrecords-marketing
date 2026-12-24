// Switch only after the production webhook and public queue have been verified.
const automatic = false;
const url = automatic ? 'https://checkout.nullrecords.com/calendar-queue' : './calendar-queue.json';
const listeners = new Set();
let pending = false;
async function refresh(){
  if(pending || document.hidden)return;
  pending=true;
  let queue=null;
  try {
    const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if(response.ok)queue=await response.json();
  }catch{} finally{pending=false}
  for(const render of listeners)render(queue);
}
export function subscribe(render){
  listeners.add(render);
  refresh();
}
window.addEventListener('pageshow',refresh);
document.addEventListener('visibilitychange',refresh);
setInterval(refresh,automatic?30000:300000);
