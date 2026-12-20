'use strict';
const $=(s,n=document)=>n.querySelector(s), $$=(s,n=document)=>[...n.querySelectorAll(s)];
const safe=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
icons.WhatsApp='<path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.6L3 20.8l1.4-4.6a8.6 8.6 0 1 1 16.1-4.4Z"/><path stroke="none" fill="currentColor" d="M8.1 7.1q.2-.4.8-.4h.6q.3 0 .5.5l.95 2.2c.19.4-.1.67-.75 1.42-.18.21-.13.38-.01.59.87 1.5 1.95 2.32 3.49 2.93.24.09.4 0 .55-.16l.95-1.1q.2-.3.66-.11l2 .94q.4.2.32.7c-.12 1.7-1.67 2.23-2.63 2.17-3.53-.16-7.97-4.22-7.97-7.28 0-1 .23-1.63.54-2.4Z"/>';
icons.Grid='<rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/>';
icons.Kaaba='<path d="m3 6 9-3 9 3v12l-9 3-9-3V6Zm0 0 9 3 9-3M3 9l9 3 9-3m-9 0v12m4-1.4v-5l2-.7v5"/>';
icons.Passport='<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 18h8M8 10h8"/><circle cx="12" cy="10" r="4.3"/><ellipse cx="12" cy="10" rx="1.8" ry="4.3"/>';
const icon=k=>'<svg '+(k==='WhatsApp'?'class="wa" ':'')+'aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+icons[k]+'</svg>';
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const bySlug=s=>countries.find(c=>c.slug===s), flag=c=>'<img class="flag" src="assets/'+c.code+'.svg" alt="">';
const panel=$('#panel'),body=$('#panel .panel-body'),stack=[];
document.addEventListener('click',e=>{
 const b=e.target.closest('#flight-deck button,#quick button,#layer button,[data-launch-globe]');
 if(!b)return;
 const d=b.dataset;
 if(d.open)openPage(d.open);
 if(d.country)location.assign('/study-abroad/'+d.country+'/');
 if(d.contact)contact(d.contact,d.note||'');
 if(d.earth)globePage(d.earth);
});
function pane(title,markup,style=''){
 if(panel.open){
   $('video',body)?.pause();
   const view=document.createDocumentFragment(),top=body.scrollTop,focus=document.activeElement;
   view.append(...body.childNodes);stack.push({view,top,focus,style:panel.className});
 }
 panel.className=style;$('#panel .back').hidden=!stack.length;
 body.innerHTML='<h2 id="panel-title" tabindex="-1">'+safe(title)+'</h2>'+markup;
 if(!panel.open)panel.showModal();
 body.scrollTop=0;$('#panel-title').focus({preventScroll:true});
}
$('#panel .back').onclick=()=>{
 const last=stack.pop();if(!last){panel.close();return}
 panel.className=last.style;body.replaceChildren(last.view);$('#panel .back').hidden=!stack.length;body.scrollTop=last.top;
 if(last.focus?.isConnected)last.focus.focus({preventScroll:true});
 body.querySelector('canvas')?.dispatchEvent(new Event('restore'));
};
$('#panel .close').onclick=()=>panel.close();
panel.addEventListener('close',()=>{stack.length=0;body.replaceChildren()});
panel.addEventListener('click',e=>{if(e.target===panel){
 const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
}});
const tabNames=['Study Abroad','Umrah','Flights','Holidays','Visas'],services=['Study abroad','Umrah','Flights','Holidays','Visit visa','Training Academy','Travel insurance'];
const levels=["Bachelor's","Master's",'PhD','MBBS'],months=['Jan','Feb','Mar','Apr','Aug','Sep','Oct'];
const monthNames=['January','February','March','April','August','September','October'];
const tiers=[],regions=[...new Set(countries.map(c=>c.region))];
const countryNames=countries.map(c=>[c.slug,c.name]).sort((a,b)=>a[1].localeCompare(b[1]));
const holidays=[];
const branches=[['DHA · Head Office','29-G Block, 1st Floor, DHA Phase 1, Lahore. 54792'],['Township','Shop #2, Mian Plaza, Ghazi Chowk, Township, Lahore'],['Samanabad','Bashir Complex, near Hussain Memorial Hospital, Samanabad Town, Lahore']];
const passengers=['1 traveller','2 travellers','3 travellers','4 travellers','5 travellers','6+ travellers'];
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date());
const options=(items,first,initial='')=>(first?'<option value="">'+safe(first)+'</option>':'')+items.map(item=>{
 const [id,name]=Array.isArray(item)?item:[item,item];return '<option value="'+safe(id)+'" '+(id===initial?' selected':'')+'>'+safe(name)+'</option>'}).join('');
function field(name,title,contents,ico=''){
 return '<label class="field">'+(ico?icon(ico):'')+'<b>'+safe(title)+'</b>'+contents.replace('@@','name="'+name+'"')+'</label>'
}
const select=(name,title,items,first='',sym='',val='')=>field(name,title,'<select @@>'+options(items,first,val)+'</select>',sym);
const input=(name,title,hint,type='text',ico='',extra='')=>field(name,title,'<input @@ type="'+type+'" '+(type==='date'?' min="'+today()+'" ':'')+extra+' placeholder="'+safe(hint)+'">',ico);
const btn=(open,label,style='primary',sym='')=>'<button type="button" class="btn '+style+'" data-open="'+open+'">'+(sym?icon(sym):'')+safe(label)+'</button>';
const inquiry=(service,label,note='',style='primary')=>'<button type="button" class="btn '+style+'" data-contact="'+safe(service)+'" data-note="'+safe(note)+'">'+safe(label)+'</button>';
const countryBtn=(c,label='View guide')=>'<button class="btn primary" data-country="'+c.slug+'">'+safe(label)+'</button>';
const cover=(slug,alt)=>'<img class="cover" src="assets/'+slug+'.webp" alt="'+safe(alt)+'">';
const topic=(open,title,subtitle='',ico='BookOpen')=>'<button class="topic" data-open="'+open+'">'+icon(ico)+'<span style="flex:1"><b>'+safe(title)+'</b>'+(subtitle?'<small class="small">'+safe(subtitle)+'</small>':'')+'</span></button>';
const faqHtml=arr=>arr.map(([q,a])=>'<details><summary>'+safe(q)+'</summary><p>'+safe(a)+'</p></details>').join('');
function bullets(arr){return '<ul>'+arr.map(x=>'<li>'+safe(x)+'</li>').join('')+'</ul>'}
function accordion(title,html){return '<details><summary>'+safe(title)+'</summary><div class="content">'+html+'</div></details>'}
const statuses={confirmed:'Confirmed services',consultation:'Consultation',planned:'Under review'};
const tag=c=>'<span class="tag '+c.status+'">'+statuses[c.status]+'</span>';
const policy='Admission, scholarships and visas are decided by the relevant institutions and authorities. WOTTT cannot guarantee an outcome.';
const whats=t=>'https://wa.me/923168887208?text='+encodeURIComponent(t);
const studyInputs=(s={})=>select('location','Destination',countryNames,'Any country','MapPin',s.location)+select('degree','Study level',levels,'Any level','GraduationCap',s.degree)+select('month','Intake',months.map((x,i)=>[x,monthNames[i]]),'Any intake','CalendarDays',s.month);
const finder=$('#quick-finder');
$('#quick .tabs').innerHTML=tabNames.map((name,i)=>'<button data-tab="'+i+'" type="button">'+icon(['GraduationCap','Kaaba','Plane','TreePalm','Passport'][i])+name+'</button>').join('');
let active=0;const saved={};
function setTab(i){
 saved[active]=Object.fromEntries(new FormData(finder));active=i;
 $$('#quick .tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 const date=input('date','Departure','','date','CalendarDays');
 const party=select('party','Travellers',passengers,'Select group size','UsersRound');
 const destination=input('destination','Destination','Country or city','text','MapPin','maxlength="90"');
 const fields=[studyInputs(),select('tier','Umrah package',tiers,'All packages','Kaaba')+date+party,
 input('origin','Flying from','City or airport','text','PlaneTakeoff','value="Lahore" maxlength="70"')+input('destination','Flying to','City or airport','text','MapPin','maxlength="70"')+date,
 select('destination','Destination',holidays.concat('Other'),'Any destination','MapPin')+date+party,
 destination+select('category','Service',['Visit visa','Study visa','Travel insurance','Document support'],'Select service','Passport')+date];
 finder.innerHTML=fields[i]+'<button type="submit" class="btn primary">'+icon(i===0?'Search':i===1?'Kaaba':i===2?'Plane':i===3?'TreePalm':'FileCheck2')+['Find options','View packages','Get a quote','Plan holiday','Get guidance'][i]+'</button>';
 for(const [k,v] of Object.entries(saved[i]||{}))if(finder.elements[k])finder.elements[k].value=v;
}
$$('#quick .tabs button').forEach((b,i)=>b.onclick=()=>setTab(i));setTab(0);
finder.onsubmit=e=>{
 e.preventDefault();const v=Object.fromEntries(new FormData(finder));
 if(!active)return directory(v);
 if(active===1)return umrah(v);
 if(active===3&&v.destination==='Other')return contact('Holidays',[v.date?'Departure '+v.date:'',v.party].filter(Boolean).join(' · '));
 if(active===3)return holidayPage(v);
 const note=[v.origin?'From '+v.origin:'',v.destination?'To '+v.destination:'',v.category,v.date?'Departure '+v.date:''].filter(Boolean).join(' · ');
 contact(active===4&&v.category==='Travel insurance'?'Travel insurance':active===4&&v.category==='Study visa'?'Study abroad':services[active],note)
};
function directory(s={}){
 pane('Study destinations','<form id="filters"><div class="filters">'+studyInputs(s)+select('region','Region',regions,'All regions')+select('state','WOTTT services',Object.entries(statuses),'All statuses')+input('word','Course or university','e.g. Engineering','search')+'</div></form><div class="wrapline"><span id="count" aria-live="polite"></span><button class="text-btn" id="reset">Clear filters</button></div><div class="mini-grid" id="results"></div><div class="actions">'+btn('globe','Explore in 3D','primary','Earth')+btn('compare','Compare countries','secondary','Scale')+'</div><p class="small">Consultations are considered case by case. Destinations under review are included for research only. Check each university’s courses and dates before applying.</p>','wide');
 function update(){
  const f=Object.fromEntries(new FormData($('#panel #filters')));
  const match=countries.filter(c=>(!f.location||c.slug===f.location)&&(!f.degree||c.levels.includes(f.degree))&&(!f.month||c.intakes.includes(f.month))&&(!f.region||c.region===f.region)&&(!f.state||c.status===f.state)&&[c.name,...c.courses,...c.colleges.flat()].join(' ').toLowerCase().includes(f.word.trim().toLowerCase()));
  $('#panel #count').textContent=match.length+' of 23 destinations';
  $('#panel #results').innerHTML=match.map(c=>'<button class="mini-card" data-country="'+c.slug+'"><img loading="lazy" alt="" src="assets/'+c.slug+'.webp"><b>'+flag(c)+c.name+'</b><small>'+statuses[c.status]+' · '+c.intakes.join(' / ')+'</small></button>').join('')||'<div class="empty"><h3>No exact match</h3><p>Try a different intake, level or subject. A consultant can check other routes with you.</p>'+inquiry(services[0],'Ask a consultant',[bySlug(f.location)?.name,f.degree,f.month,f.region,f.word].filter(Boolean).join(', '))+'</div>'
 }
 $('#panel #filters').oninput=update;$('#panel #filters').onsubmit=e=>e.preventDefault();$('#panel #reset').onclick=()=>{$$('#panel #filters select,#filters input').forEach(el=>el.value='');update()};update();
}
function contact(service=services[0],note=''){
 if(service==='Visas & insurance')service='Visit visa';
 pane('Free consultation','<p>Choose a team and a branch. Review your details before sending your enquiry.</p><form id="contactForm" method="post"><input type="hidden" name="form" value="quick"><div hidden><label>Leave empty<input name="company_website" type="text" tabindex="-1" autocomplete="off"></label></div><input type="hidden" name="page" value="/"><div class="rows">'+
 input('name','Your name','Full name','text','','required autocomplete="name" pattern=".*\\S.*" maxlength="65"')+
 input('whatsapp','WhatsApp number','+92 3xx xxxxxxx','tel','','required autocomplete="tel" maxlength="36"')+
 '<div class="cols">'+select('service','Service',services,'','',service)+select('branch','Preferred branch',branches.map(b=>b[0]),'Any branch')+'</div>'+
 select('bestTime','Best time to reach you',['10:30 am – 1:00 pm','1:00 pm – 4:00 pm','4:00 pm – 8:00 pm'],'Any time during office hours')+
 field('message','Your plans','<textarea @@ rows="4" maxlength="800" placeholder="Tell us your goals, dates or questions.">'+safe(note)+'</textarea>')+
 '<div class="small">Leave out passport numbers, bank details and documents. <a class="text-btn" href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></div>'+
 '<button disabled type="submit" class="btn primary">Review enquiry</button><div class="small">Prefer a call? <a class="text-btn" href="tel:+923168887208">+92 316 8887208</a></div></div></form>');
 const form=$('#contactForm');
 function hint(){
 form.elements.message.placeholder=['Degree, subject, grades, preferred country and intake','Dates, adults and children, number of nights, rooms and transport','Origin, destination, dates, return or one-way, passengers and baggage','Countries, travel dates, party size and budget','Country, dates and the type of help you need','When you’d like to start and any travel industry experience','Destination, travel dates and insurance requirements'][services.indexOf(form.elements.service.value)]
 }
 hint();form.elements.service.onchange=hint;
 import('/enquiries.js?v=crm20261220').then(m=>m.bind(form)).catch(()=>{
  $('button[type=submit]',form).textContent='Form unavailable. Please call us.'
 })
}
let latestOffers=[];
async function updateFinder(){
 try{
  const response=await fetch('https://wottt-journeys.lavishbrink16.chatgpt.site/websouls/catalogue',{credentials:'omit',cache:'no-store'});
  if(!response.ok)throw Error();
  latestOffers=(await response.json()).items;
 }catch{latestOffers=[]}
 for (const [type,choices,tab,key,label] of [['Umrah',tiers,1,'tier','All packages'],['Holiday',holidays,3,'destination','Any destination']]){
   choices.splice(0,choices.length,...latestOffers.filter(p=>p.category===type&&p.availability!=='Sold out').map(p=>[p.id,p.name+(p.departure?' · '+p.departure:'')]));
   if(active===tab){
     const sel=finder.elements[key];sel.innerHTML=options(tab===3?choices.concat('Other'):choices,label,sel.value);
   }
 }
}
updateFinder();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateFinder()});
setInterval(()=>{if(!document.hidden)updateFinder()},60000);
function umrah(s={}){packageResults('Umrah',s,s.tier)}
function holidayPage(s={}){packageResults('Holiday',s,s.destination)}
function packageResults(type,s,id){
 const um=type==='Umrah', desk=um?'Umrah':'Holidays',path=um?'/umrah/':'/flights-holidays/';
 const items=latestOffers.filter(p=>p.category===type&&(!id||p.id===id)&&p.availability!=='Sold out'&&(!p.deadline||p.deadline>=today())&&(!p.departure||p.departure>=today()));
 const info=[s.date?'Preferred departure '+s.date:'',s.party].filter(Boolean).join(' · ');
 const cards=items.map(p=>{
   const rate=p.price?'PKR '+Number(p.price).toLocaleString('en-US')+' per person':'Price on request';
   const detail=[p.destination,p.duration,p.departure,rate,p.availability].filter(Boolean).join(' · ');
   return '<div class="choice"><b>'+safe(p.name)+'</b><p>'+safe(detail)+'</p><div class="actions"><a class="text-btn" href="'+path+'#offer-'+p.id+'">View details</a>'+inquiry(desk,'Request quote',[p.name,p.id,detail,info].filter(Boolean).join(' · '))+'</div></div>'
 }).join('');
 pane(um?'Umrah packages':'International holidays','<p>'+safe(info||'Choose a package or ask for a custom quote.')+'</p><div class="rows">'+cards+'</div><div class="actions">'+(um?'<a class="btn primary" href="/umrah/build/">Build my package</a>':inquiry('Holidays','Custom itinerary',info,'secondary'))+'</div>')
}

function openPage(key) {
 if(key==='globe')return globePage();
 if(key==='consult')return contact();
 const pages={directory:'/study-abroad/',compare:'/study-abroad/compare/',umrah:'/umrah/',flights:'/flights-holidays/#quote',holidays:'/flights-holidays/#holidays',visa:'/flights-holidays/#visas',academy:'/academy/'};
 if(pages[key])location.assign(pages[key]);
}
