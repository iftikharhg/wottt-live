// Public enquiry contract shared with the existing WOTTT site and chat widget.
// There are no staff credentials in this module.
import {fields as labels, numberFor} from './enquiry-rules.js'
export const endpoint='https://ewilgvwtvblugzpqwrvm.supabase.co/functions/v1/wottt-webchat'
export const site='5bc50be9-9cc0-4d52-967b-7488966d3fb9'
export const production=['https://wottt.com.pk','https://www.wottt.com.pk']
const tags=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','ttclid']
const services={
 'Study abroad':'study_abroad','Umrah package':'umrah','Umrah':'umrah',
 'Flight ticketing':'ticketing','Flights':'ticketing','Holiday / tourism':'tourism',
 'Holidays':'tourism','Visit visa':'tourism','Visas & insurance':'tourism',
 'Travel insurance':'insurance','Training Academy':'general','Existing client — my file':'general','Other':'general'
}
const titles={consult:'Consultation request',umrah:'Umrah package request',flight:'Flight quote request',
 holiday:'Holiday quote request',academy:'Training Academy application',contact:'Message',quick:'Quick consultation'}
export function rememberCampaign(){
 if(!production.includes(location.origin))return
 const url=new URL(location.href)
 const values=Object.fromEntries(tags.filter(k=>url.searchParams.get(k)).map(k=>[k,url.searchParams.get(k).slice(0,200)]))
 if(Object.keys(values).length)try{sessionStorage.setItem('wottt-utm',JSON.stringify(values))}catch{}
}
export function reference(form){
 const chars='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
 const tail=Array.from(crypto.getRandomValues(new Uint8Array(7)),n=>chars[n%36]).join('')
 return 'WT-'+form.slice(0,3).toUpperCase()+'-'+tail
}
export function buildEnquiry(d,ref,elapsed,href,referrer='',saved={}){
 const url=new URL(href)
 if(!production.includes(url.origin))throw Error('Use wottt.com.pk to submit a live enquiry.')
 if(!Object.hasOwn(services,d.service)||!Object.hasOwn(titles,d.form))throw Error('Please choose a service.')
 const phone=numberFor(d.whatsapp)
 if(!phone&&!d.email)throw Error('Please enter a valid mobile number or reply email.')
 const message=[titles[d.form]+' · ref '+ref,'Service: '+d.service]
 if(d.country)message.push('Destination: '+d.country)
 if(d.branch)message.push('Preferred branch: '+d.branch)
 for(const [field,label] of Object.entries(labels)){
  if(!['name','country','whatsapp','branch','message'].includes(field)&&d[field])message.push(label+': '+d[field])
 }
 if(d.message)message.push('',d.message)
 const text=message.join('\n')
 if(text.length>2000)throw Error('Please shorten your message by '+(text.length-2000)+' characters so all the details can be sent.')
 const query={}
 for(const key of tags){
  const value=url.searchParams.get(key)||saved?.[key]
  if(typeof value==='string'&&value)query[key]=value.slice(0,200)
 }
 const fields={name:d.name,phone:phone?'+'+phone:'',service:services[d.service],message:text,
  page_url:url.href.split('#')[0].slice(0,2000),website:''}
 if(d.email)fields.email=d.email
 if(referrer)fields.referrer=referrer.slice(0,2000)
 if(Object.keys(query).length)fields.utm=query
 const range=(a,b)=>a&&a+(b?' – '+b:'')
 const date={umrah:d.month,flight:range(d.depart,d.return),holiday:range(d.start,d.end),consult:d.intake}[d.form]
 const people={umrah:d.adults&&d.adults+(d.children?' + '+d.children:''),flight:d.travellers,holiday:d.travellers}[d.form]
 if(date)fields.travel_date=date.slice(0,60)
 if(people)fields.travellers=people.slice(0,20)
 return {op:'enquiry',site,client_id:ref,elapsed_ms:Math.max(0,Math.floor(elapsed)),fields}
}
const problems={
 TOO_MANY:'Please wait before trying again, or use WhatsApp.',
 CHECK_FAILED:'We could not verify your request. Please try again or use WhatsApp.',
 CONTACT_REQUIRED:'Please provide a phone number or email for follow-up.',
 INVALID:'Please check your details and try again.',
 NOT_AVAILABLE:'Online enquiries are temporarily unavailable. Please contact us by phone or WhatsApp.'
}
export async function submitToCRM(payload,signal,send=fetch){
 if(!production.includes(location.origin))throw Error('Please open wottt.com.pk to send a live enquiry.')
 const response=await send(endpoint,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
  headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal})
 const result=await response.json().catch(()=>null)
 if(!response.ok||!result||typeof result!=='object'||Array.isArray(result)||result.error||result.ok===false||result.success===false||Object.hasOwn(problems,result.code)){
  throw Error(problems[result?.code]||'Delivery has not been confirmed. Retry here or use WhatsApp or email.')
 }
 return payload.client_id
}
