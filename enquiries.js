import {prepare,compose,numberFor,todayPK} from './enquiry-rules.js'

const dialog=document.createElement('dialog')
dialog.className='wn-review'
dialog.setAttribute('aria-labelledby','wn-review-title')
dialog.innerHTML='<form method="dialog"><button type="button" aria-label="Close enquiry" class="wn-close">×</button><small class="wn-desk"></small><h2 id="wn-review-title" tabindex="-1">Review your enquiry</h2><p class="wn-copy"></p><pre></pre><p role="alert" class="wn-error"></p><div class="wn-controls"><button type="button" class="wn-edit">Edit details</button><button type="button" class="wn-submit">Send to WOTTT</button></div><section class="wn-alternatives"><p>Or open a draft and press Send in your app</p><a class="wn-wa" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="wn-mail">Email this desk</a></section></form>'
document.body.append(dialog)
const el=s=>dialog.querySelector(s)
const title=el('h2'),send=el('.wn-submit'),edit=el('.wn-edit'),close=el('.wn-close'),error=el('.wn-error'),preview=el('pre'),info=el('.wn-copy'),links=el('section')
let current=null
const drafts=new WeakMap()
function busy(value){
 send.disabled=edit.disabled=close.disabled=value
 links.hidden=value
 send.textContent=value?'Sending…':'Send to WOTTT'
}
function hide(){if(!send.disabled)dialog.close()}
edit.onclick=close.onclick=hide
dialog.addEventListener('cancel',e=>{if(send.disabled)e.preventDefault()})
dialog.addEventListener('click',e=>{if(e.target===dialog)hide()})
dialog.addEventListener('close',()=>{
 current=null;preview.textContent=error.textContent=''
 el('.wn-wa').removeAttribute('href');el('.wn-mail').removeAttribute('href')
})
function review(form,submission){
 const {text,address,whatsapp,email}=compose(submission)
 const key=JSON.stringify(submission.details)
 let draft=drafts.get(form)
 if(draft?.key!==key){
  draft={key,id:crypto.randomUUID()}
  drafts.set(form,draft)
 }
 current={form,submission,draft}
 title.textContent='Review your enquiry'
 info.textContent='Send to WOTTT saves this request in our private website inbox for follow-up. No booking or payment is made.'
 el('.wn-desk').textContent=submission.desk+' desk'
 error.textContent=''
 preview.textContent=text
 el('.wn-wa').href=whatsapp
 el('.wn-mail').href=email
 el('.wn-mail').title=address
 busy(false)
 send.hidden=false
 edit.textContent='Edit details'
 dialog.showModal()
 title.focus({preventScroll:true})
 dialog.scrollTop=0
 preview.scrollTop=0
}
send.onclick=async()=>{
 if(!current||send.disabled)return
 const {form,submission,draft}=current
 busy(true)
 error.textContent=''
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000)
 let result
 try{
  const response=await fetch('https://wottt-journeys.lavishbrink16.chatgpt.site/websouls/enquiries',{method:'POST',cache:'no-store',credentials:'omit',
   headers:{'Content-Type':'application/json','X-WOTTT-Action':'enquiry'},signal:controller.signal,
   body:JSON.stringify({action:'submit',id:draft.id,details:submission.details})})
  result=await response.json()
  if(!response.ok||!/^WT-[A-F0-9]{12}$/.test(result.reference)){
   error.textContent=result.error||'No receipt was returned. Retry or use a contact option below.'
   if(response.status===409)drafts.delete(form)
   return
  }
 }catch{
  error.textContent='Delivery is unconfirmed. Check your connection and retry here, or use a contact option below.'
  return
 }finally{
  clearTimeout(timeout);busy(false)
  if(error.textContent){send.textContent='Retry';error.scrollIntoView({block:'nearest'})}
 }
 drafts.delete(form)
 title.textContent='Enquiry received'
 info.textContent='Your request is in WOTTT’s '+result.desk+' inbox. Keep this reference for follow-up. You do not need to send it again.'
 preview.textContent=result.reference
 error.textContent=''
 links.hidden=true;send.hidden=true;edit.textContent='Done'
 const status=form.querySelector('.wn-result')
 status.className='wn-result wn-saved'
 status.textContent='Enquiry received · '+result.reference
 form.reset()
 form.dispatchEvent(new Event('change'))
 if(form.id==='umrah-build-form')document.querySelector('[data-ub-root]')?.dispatchEvent(new Event('change'))
 title.focus({preventScroll:true});dialog.scrollTop=0
}
export function bind(form){
 if(form.dataset.ready)return
 const result=document.createElement('p')
 result.className='wn-result';result.setAttribute('role','status')
 const submit=form.querySelector('[type=submit]')
 submit.before(result)
 const named=k=>form.elements.namedItem(k)
 const email=named('email'),phone=named('whatsapp')
 const inputs=[...form.querySelectorAll('input:not([type=hidden]),textarea,select')]
 const validate=()=>{
  const by=named('contactBy')?.value||'WhatsApp'
  if(email){
   const use=by==='Email'
   email.closest('[data-reply-email]').hidden=!use
   email.required=use;email.disabled=!use
   phone.required=!use
   form.querySelector('[data-phone-label]').textContent=use?'Phone number (optional)':by==='Phone call'?'Phone number (required)':'WhatsApp number (required)'
  }
  for(const field of inputs){
   let msg=''
   const val=field.value.trim()
   if(field.required&&field.type==='text'&&!val)msg='Please complete this field.'
   if(field===phone&&val&&!numberFor(val))msg='Enter a Pakistani mobile number or an international number beginning with +.'
   if(field===email&&!field.disabled&&val&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))msg='Enter your full email address.'
   if(field.type==='date'){
    const first=named(field.dataset.after||'_')?.value
    const today=todayPK()
    field.min=first&&first>today?first:today
    if(val&&val<field.min)msg=first&&val<first?'Choose a date on or after your departure.':'Choose today or a later date.'
   }
   field.setCustomValidity(msg)
  }
 }
 form.addEventListener('input',()=>{result.textContent='';validate()})
 form.addEventListener('change',validate)
 form.addEventListener('submit',event=>{
  event.preventDefault()
  validate()
  if(!form.reportValidity())return
  try{
   const values=Object.fromEntries(new FormData(form))
   if(values.company_website)return
   review(form,prepare(values))
  }catch(e){
   result.className='wn-result wn-error'
   result.textContent=e.message
   result.scrollIntoView({block:'nearest'})
  }
 })
 validate()
 form.dataset.ready='yes';submit.disabled=false
}
document.querySelectorAll('form[data-lead-form]').forEach(bind)
