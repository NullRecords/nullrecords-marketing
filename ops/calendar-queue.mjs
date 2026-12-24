// Owner utility. Uses the signed-in GitHub CLI and commits only the anonymous schedule.
import {execFileSync} from 'node:child_process';
import {quote,pacific,display} from '../docs/store/calendar-shipping.mjs';

import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
const repo='NullRecords/nullrecords-marketing';
const file='docs/store/calendar-queue.json';
const endpoint='repos/'+repo+'/contents/'+file;
const gh=(...args)=>JSON.parse(execFileSync('gh',['api',...args],{encoding:'utf8'}));
const live=gh(endpoint+'?ref=main');
const original=Buffer.from(live.content,'base64').toString();
const current=JSON.parse(original);
const ui=createInterface({input:stdin,output:stdout});
try{
  const today=pacific();
  console.log('Star Wars perpetual calendar • '+display(today));
  console.log('Printer booked through',current.through>today?current.through:'today or earlier');
  const input=process.argv[2]||await ui.question('How many confirmed calendars? Enter 0 to exit: ');
  if(input!=='0'){
    const count=Number(input);
    const plan=quote(current,count,today);
    console.log(count+' calendars • $'+10*count+' before shipping • ships '+display(plan.first)+' – '+display(plan.last));
    if(plan.delays)console.log('Filament allowance included:',plan.delays,'business days');
    const answer=await ui.question('Type YES to reserve these print slots and update the public estimate: ');
    if(answer==='YES'){
      if(pacific()!==today)throw Error('Date changed. Run again.');
      const next=JSON.stringify(plan.state)+'\n';
      const result=gh(endpoint,'-X','PUT','-f','branch=main','-f','message=Update calendar print availability','-f','sha='+live.sha,'-f','content='+Buffer.from(next).toString('base64'));
      console.log('Recorded once. Pages will refresh shortly.',result.commit.html_url);
    }else console.log('No slots reserved.');
  }
}finally{ui.close()}
