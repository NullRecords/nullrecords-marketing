import {subscribe} from './calendar-feed.mjs';
import {quote,display,pacific,restockDays} from './calendar-shipping.mjs';
const get=id=>document.getElementById(id);
const qty=get('calendar-qty'), action=get('calendar-request');
let queue;
function render(){
  const count=Number(qty.value);
  if(!Number.isInteger(count)||count<1||count>100){
    get('calendar-window').textContent='Enter a quantity from 1 to 100.';
    get('calendar-price').textContent='';action.removeAttribute('href');return;
  }
  get('calendar-price').textContent='$'+(10*count)+' USD + shipping and handling';
  let estimate='Ask for a ship date with your quote.';
  try{
    const today=pacific(), q=quote(queue,count,today);
    estimate='Estimated ship date if paid today: '+display(q.first)+' – '+display(q.last)+'.';
    if(q.delays)estimate+=' Includes '+q.delays+' extra business days for filament.';
  }catch{}
  get('calendar-window').textContent=estimate;
  const msg=['Please quote '+count+' Star Wars perpetual calendar'+(count===1?'':'s')+' at $10 USD each plus shipping and handling.',estimate,'Country: ','Postal code: '].join('\n');
  action.href='mailto:hello@nullrecords.com?subject=Thirteen%20Worlds%20calendar%20order&body='+encodeURIComponent(msg);
}
qty.addEventListener('input',render);
subscribe(state=>{queue=state;render()});
