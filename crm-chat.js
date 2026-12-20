import {site,production,rememberCampaign} from './crm.js'
if(production.includes(location.origin)&&!document.querySelector('script[data-wottt-chat]')){
 rememberCampaign()
 const script=document.createElement('script')
 script.src='https://wottt-crm.pages.dev/webchat/widget.js'
 script.dataset.site=site
 script.dataset.wotttChat=''
 script.async=true
 // Keep the local Umrah-only wording while retaining the CRM's service key.
 const watch=new MutationObserver(()=>{
  const shadow=document.getElementById('wottt-webchat')?.shadowRoot
  if(!shadow)return
  watch.disconnect()
  const relabel=()=>{
   const option=shadow.querySelector('option[value="umrah"]')
   if(option&&option.textContent!=='Umrah')option.textContent='Umrah'
  }
  relabel()
  new MutationObserver(relabel).observe(shadow,{childList:true,subtree:true})
 })
 watch.observe(document.body,{childList:true})
 setTimeout(()=>watch.disconnect(),20000)
 document.body.append(script)
}
