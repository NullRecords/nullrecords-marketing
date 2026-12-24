import {subscribe} from './calendar-feed.mjs';
import {advance,display,pacific} from './calendar-shipping.mjs';
const field=id=>document.getElementById('paper-'+id);
let queue;
function renderPaper(){
  const count=Number(field('qty').value);
  const request=field('request');
  if(!Number.isInteger(count)||count<1||count>100){
    field('price').textContent='Enter a quantity from 1 to 100.';
    field('window').textContent='';
    request.removeAttribute('href');return;
  }
  const theme=field('theme').value, format=field('format').value;
  field('price').textContent='$'+(count*4)+' USD + shipping and handling';
  const today=pacific();
  const start=queue?.paper>today?queue.paper:today;
  const window=!queue?'Ask for a ship date with your quote.':count<=5?'Estimated ship date if paid today: '+display(advance(start,2))+' – '+display(advance(start,3))+'.':'For six or more copies, we’ll quote a shipping window by email.';
  field('window').textContent=window;
  const message=['Please quote a paper calendar order.','Fandom: '+theme,'Format: '+format,'Quantity: '+count,'Premium matte cardstock, $4 USD each plus shipping and handling.',window,'Country: ','Postal code: '].join('\n');
  request.href='mailto:hello@nullrecords.com?subject='+encodeURIComponent('Paper calendar • '+theme+' • '+format)+'&body='+encodeURIComponent(message);
}
for(const id of ['theme','format','qty'])field(id).addEventListener('input',renderPaper);
subscribe(state=>{queue=state;renderPaper()});
