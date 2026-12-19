import {showOffer} from './package-view.js'
const root=document.querySelector('[data-packages]')
const tier=document.querySelector('#umrah-form-tier')
let last, pending=false
async function refresh(){
 if(!root||pending)return
 pending=true
 try{
  const response=await fetch('https://wottt-journeys.lavishbrink16.chatgpt.site/websouls/catalogue',{credentials:'omit',cache:'no-store'})
  if(!response.ok)throw Error()
  const {items}=await response.json()
  const list=items.filter(i=>i.category===root.dataset.packages)
  const raw=JSON.stringify(list)
  if(last===raw)return
  last=raw
  root.innerHTML=list.map(p=>showOffer(p).replace('<article ','<article id="offer-'+p.id+'" ')).join('')||'<p>Our team can arrange a custom itinerary. Send your preferred dates for a quote.</p>'
  if(tier){
   const old=tier.value
   tier.replaceChildren(new Option('Not sure — advise me','Not sure — advise me'))
   for(const p of list)if(p.availability!=='Sold out')tier.add(new Option(p.name+(p.departure?' · '+p.departure:''),p.name+' · '+p.id))
   if([...tier.options].some(o=>o.value===old))tier.value=old
  }
  if(location.hash.startsWith('#offer-'))document.getElementById(location.hash.slice(1))?.scrollIntoView()
 }catch{
   last=null
   root.innerHTML='<p>Packages are temporarily unavailable. Please contact the desk for a current quote.</p>'
   if(tier)tier.replaceChildren(new Option('Not sure — advise me','Not sure — advise me'))
 }finally{pending=false}
}
refresh()
window.addEventListener('pageshow',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
setInterval(()=>{if(!document.hidden)refresh()},60000)
