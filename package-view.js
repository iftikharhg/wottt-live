// The catalogue and the staff preview use exactly the same markup.
export const blanks = {category:'Umrah',name:'',destination:'Makkah & Madinah',description:'',availability:'On enquiry',
  departure:'',end:'',duration:'',deadline:'',origin:'Lahore',airline:'',price:'',sharing:'',
  makkah:'',madinah:'',distance:'',hotels:'',transport:'',visa:'',activities:'',meals:'',insurance:'',
  included:'',excluded:'',terms:'',photo:'',gallery:[],flyer:''}
export const availability=['Available','Limited seats','Sold out','On enquiry']
export const photos=['umrah-makkah','umrah-madinah','holiday-turkey','holiday-azerbaijan','holiday-malaysia','holiday-europe','holiday-dubai','horizon'].map(x=>'/assets/'+x+'.webp').concat('/assets/img/photos/umrah-family-960.jpg')
export const nowPK=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date())
export const expired=(p,day=nowPK())=>!!p&&!!((p.deadline&&p.deadline<day)||(p.departure&&p.departure<day))
export const dateLabel=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}):''
export const priceLabel=p=>Number(p.price)>0?'PKR '+Number(p.price).toLocaleString('en-US'):'On request'
export const tripDates=p=>[dateLabel(p.departure),dateLabel(p.end)].filter(Boolean).join(' – ')||'Flexible dates'
export const cover=p=>p.photo||(p.category==='Umrah'?photos[0]:photos[7])
export const waLink=p=>'https://wa.me/923168887208?text='+encodeURIComponent(['Assalam-o-Alaikum WOTTT, please confirm availability and a written quote for',p.name+' ('+p.category+')',p.destination,p.origin?'From '+p.origin:'',tripDates(p),p.duration,p.sharing,p.price?priceLabel(p)+' per person':'',p.id?'Package '+p.id:''].filter(Boolean).join('\n'))
const esc=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
export function showOffer(p,preview=false){
 const um=p.category==='Umrah',sold=p.availability==='Sold out'
 const details=[['Travel dates',tripDates(p)],['Book by',dateLabel(p.deadline)],['Departing from',p.origin],['Flights',p.airline],
 ...(um?[['Makkah',p.makkah],['Madinah',p.madinah],['Distance to mosques',p.distance]]:[['Hotels',p.hotels]]),
 ['Rooms and rates',p.sharing],['Transfers',p.transport],['Visa',p.visa],[um?'Ziyarat':'Activities',p.activities],['Meals',p.meals],['Insurance',p.insurance],['Included',p.included],['Excluded',p.excluded],['Booking terms',p.terms]]
 const gallery=(p.gallery||[]).map((src,i)=>'<a target="_blank" rel="noopener" href="'+esc(src)+'"><img src="'+esc(src)+'" alt="Hotel photo '+(i+1)+'"></a>').join('')
 return '<article class="wt-offer"><div class="wt-cover"><img loading="lazy" src="'+esc(cover(p))+'" alt=""><span class="wt-state wt-state-'+availability.indexOf(p.availability)+'">'+esc(p.availability)+'</span></div><div class="wt-body"><span class="wt-over">'+esc([p.category,p.duration].filter(Boolean).join(' · '))+'</span><h3>'+esc(p.name||'Package name')+'</h3>'+
 (p.name!==p.destination?'<div class="wt-place">'+esc(p.destination)+'</div>':'')+
 '<p>'+esc(p.description)+'</p><div class="wt-line">'+esc(tripDates(p))+'</div><div class="wt-rate">'+esc(priceLabel(p))+(p.price?' <small>per person</small>':'')+'</div>'+
 '<details><summary>Package details</summary><dl>'+details.filter(x=>x[1]).map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join('')+'</dl>'+
 (gallery?'<div class="wt-gallery">'+gallery+'</div>':'')+
 (p.flyer?'<a class="wt-flyer" target="_blank" rel="noopener" href="'+esc(p.flyer)+'">View package flyer</a>':'')+
 '<p>Confirm availability, inclusions and final costs with WOTTT before booking.</p></details>'+
 (sold?'<span class="wt-cta wt-off">Sold out</span>':preview?'<button class="wt-cta" type="button" disabled>Enquire on WhatsApp</button>':'<a class="wt-cta" target="_blank" rel="noopener" href="'+esc(waLink(p))+'">Enquire on WhatsApp</a>')+'</div></article>'
}
