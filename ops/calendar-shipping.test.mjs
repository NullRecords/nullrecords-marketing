import {test} from 'node:test'
import assert from 'node:assert/strict'
import {quote,pacific} from '../docs/store/calendar-shipping.mjs'
const empty={through:null,batch:[]}
const date='2026-12-24'
test('Pacific time and Christmas closures',()=>{
 assert.equal(pacific(new Date('2026-12-25T02:00:00Z')),date)
 const q=quote(empty,1,date)
 assert.deepEqual([q.first,q.last],['2026-12-28','2026-12-29'])
 assert.deepEqual(empty,{through:null,batch:[]})
})
test('sixth triggers three extra workdays, seventh only adds one production day',()=>{
 const five=quote(empty,5,date)
 assert.equal(five.first,'2027-01-04')
 assert.equal(five.delays,0)
 const six=quote(five.state,1,date)
 assert.deepEqual(six,quote(empty,6,date))
 assert.equal(six.first,'2027-01-08')
 assert.equal(six.delays,3)
 const seven=quote(six.state,1,date)
 assert.equal(seven.first,'2027-01-11')
 assert.equal(seven.delays,0)
 assert.equal(quote(empty,11,date).delays,6)
})
test('rolling seven days crosses week boundaries and retains printer backlog',()=>{
 const five=quote(empty,5,date)
 assert.equal(quote(five.state,1,'2026-12-30').delays,3)
 const later=quote(five.state,1,'2026-12-31')
 assert.equal(later.delays,0)
 assert.equal(later.first,'2027-01-05')
 assert.equal(quote(five.state,1,'2027-01-08').first,'2027-01-11')
})
test('quantities and dates are validated',()=>{
 for(const n of [0,-1,1.5,101,NaN])assert.throws(()=>quote(empty,n,date))
 assert.throws(()=>quote({through:'bad',batch:[]},1,date))
})
