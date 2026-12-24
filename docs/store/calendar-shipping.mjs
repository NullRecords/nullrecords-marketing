// Date-only strings are Pacific calendar dates. UTC arithmetic avoids DST offsets.
export const restockDays = 3;
export function pacific(now = new Date()) {
  const fields = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone:'America/Los_Angeles', day:'2-digit',month:'2-digit',year:'numeric'
  }).formatToParts(now).map(p=>[p.type,p.value]));
  return [fields.year,fields.month,fields.day].join('-');
}
const iso = d => d.toISOString().slice(0,10);
const plus = (day,n) => iso(new Date(Date.parse(day)+86400000*n));
const valid = d => typeof d==='string' && /^20\d\d-\d\d-\d\d$/.test(d) &&
  Number.isFinite(Date.parse(d)) && iso(new Date(d))===d;
function open(day) {
  const d=new Date(day), w=d.getUTCDay(), n=d.getUTCDate(), m=d.getUTCMonth()+1;
  if(!w||w===6)return false;
  // Workshop closures, including observed fixed holidays.
  const fixed=['01-01','06-19','07-04','11-11','12-25'];
  const closed = key=>fixed.includes(key.slice(5));
  if(closed(day)||(w===5&&closed(plus(day,1)))||(w===1&&closed(plus(day,-1))))return false;
  if(w===1&&((m<=2&&n>=15&&n<=21)||(m===5&&n>=25)||(m===9&&n<=7)||(m===10&&n>=8&&n<=14)))return false;
  return !(m===11&&w===4&&n>=22&&n<=28);
}
export function advance(day,n) {
  while(n>0){day=plus(day,1);if(open(day))n--}
  return day;
}
export function quote(state,quantity,today=pacific()) {
  if(!valid(today)||!Number.isInteger(quantity)||quantity<1||quantity>100||
    !(state.through===null||valid(state.through))||!Array.isArray(state.batch)||
    state.batch.length>5||state.batch.some(x=>!valid(x)||x>today))throw Error('Invalid queue or quantity');
  let through=state.through>today?state.through:today;
  let batch=state.batch.filter(d=>d>=plus(today,-6));
  let delays=0;
  for(let i=0;i<quantity;i++){
    if(batch.length===5){
      through=advance(through,restockDays);delays+=restockDays;batch=[];
    }
    through=advance(through,1);batch.push(today);
  }
  return {first:through,last:advance(through,1),delays,state:{through,batch}};
}
export function display(key) {
  return new Date(key).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
}
