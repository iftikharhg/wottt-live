// Shared browser and Worker contract. Contact routes are fixed, never supplied by the client.
export const addresses = {
 'Study Abroad':'study', 'Umrah':'umrah', 'Travel':'travel', 'Academy':'academy', 'General':'info'
}
const routes = {
 'Study abroad':'Study Abroad','Umrah package':'Umrah','Flight ticketing':'Travel',
 'Holiday / tourism':'Travel','Visit visa':'Travel','Travel insurance':'Travel',
 'Training Academy':'Academy','Other':'General','Existing client — my file':'General',
 'Umrah':'Umrah','Flights':'Travel','Holidays':'Travel','Visas & insurance':'Travel'
}
export const fields={
 name:'Name',contactBy:'Reply by',whatsapp:'Phone / WhatsApp',email:'Email',branch:'Preferred branch',bestTime:'Best time',
 country:'Study destination',intake:'Intake',level:'Study level',region:'Region',
 from:'From',to:'To',depart:'Departure',return:'Return',cabin:'Cabin',travellers:'Travellers',
 destination:'Destination',start:'Travel from',end:'Travel to',budget:'Budget',
 month:'Travel period',nights:'Stay',adults:'Adults',children:'Children / family',tier:'Accommodation',
 city:'City',attend:'Attendance',goal:'Training goal',experience:'Experience',message:'Message'
}
export const statuses=['New','In progress','Closed']
export function numberFor(phone=''){
 let raw=phone.replace(/[\s().-]/g,'')
 if(/^(?:0|92|\+92|0092)?3\d{9}$/.test(raw))return '92'+raw.slice(-10)
 if(/^\+(?!92)[1-9]\d{7,14}$/.test(raw))return raw.slice(1)
 return ''
}
export const todayPK=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date())
export function prepare(input){
 if(!input || typeof input!=='object'||Array.isArray(input)||input.company_website)throw Error('Check the form and try again.')
 const d={}
 for (const key of ['service','page','form',...Object.keys(fields)]) {
  const val=input[key]
  if(val===undefined||val==='')continue
  if(typeof val!=='string'||val.length>({name:100,email:254,whatsapp:36,message:2400,experience:1400}[key]||240)
    ||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(val)
    ||(!['message','experience'].includes(key)&&/[\n\r]/.test(val)))throw Error('Check the length and format of '+(fields[key]||key)+'.')
  if(val.trim())d[key]=val.trim().replace(/\r\n?/g,'\n')
 }
 if(!d.name)throw Error('Please enter your name.')
 if(!Object.hasOwn(routes,d.service))throw Error('Choose a service.')
 if(!['contact','consult','umrah','academy','holiday','flight','quick'].includes(d.form)||!/^\/(?:[a-z-]+\/)*$/.test(d.page||''))throw Error('Reopen the enquiry form and try again.')
 const by=d.contactBy||'WhatsApp'
 if(!['Email','WhatsApp','Phone call'].includes(by))throw Error('Choose how we should reply.')
 d.contactBy=by
 if(by==='Email'){
  if(!/^[^\s@<>,;:"\\]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(d.email||''))throw Error('Enter your complete email address.')
 }else delete d.email
 if((by!=='Email'||d.whatsapp)&&!numberFor(d.whatsapp))throw Error('Enter a Pakistani mobile number or an international number beginning with +.')
 if((d.form==='flight'&&!d.to)||(d.form==='holiday'&&!d.destination))throw Error('Enter your destination.')
 if(d.adults&&!/^[1-9]\d{0,2}$/.test(d.adults))throw Error('Check the number of adults.')
 const today=todayPK()
 for(const key of ['depart','return','start','end']){
  const v=d[key]
  if(!v)continue
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v||v<today)
    throw Error('Choose valid travel dates starting today or later.')
 }
 if((d.depart&&d.return&&d.return<d.depart)||(d.start&&d.end&&d.end<d.start))throw Error('The end date must be on or after departure.')
 return {details:d,desk:routes[d.service]}
}
export function compose({details:d,desk}){
 const lines=['Assalam-o-Alaikum WOTTT, I would like assistance with '+d.service+'.']
 for (const [key,label] of Object.entries(fields)) if(d[key])lines.push(label+': '+d[key])
 const text=lines.join('\n')
 const address=addresses[desk]+'@wottt.com.pk'
 return {text,address,whatsapp:'https://wa.me/923168887208?text='+encodeURIComponent(text),
  email:'mailto:'+address+'?subject='+encodeURIComponent('Website enquiry | '+d.service)+'&body='+encodeURIComponent(text)}
}
