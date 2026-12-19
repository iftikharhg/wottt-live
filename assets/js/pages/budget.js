(() => {
  const root=document.querySelector('[data-budget-root]');
  if(!root)return;
  const get=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  const country=get('[data-budget-country]'), currency=get('[data-budget-currency]');
  const rate=get('[data-budget-rate]'),duration=get('[data-budget-years]'),note=get('[data-budget-country-note]');
  const inputs=all('[data-budget]');
  const number=el=>Math.max(0,Number(el.value)||0);
  const format=n=>Math.round(n).toLocaleString('en-PK');
  const money=n=>Number.isFinite(n)&&n>0?'PKR '+format(n):'—';
  const write=(key,n)=>all('[data-budget-pkr="'+key+'"]').forEach(e=>e.textContent=money(n));
  const warning=document.createElement('p');
  warning.setAttribute('role','status');warning.className='wn-rate';
  rate.parentNode.parentNode.after(warning);
  const annualise=new Set(['rent','living']);
  function calculate(){
    const fx=number(rate),years=number(duration)||1,cur=currency.value.toUpperCase().trim()||'—';
    const feesInPKR=get('[data-budget-oncecur]:checked').value==='pkr';
    all('[data-budget-cur]').forEach(e=>e.textContent=cur);
    all('[data-budget-years-out]').forEach(e=>e.textContent=String(years));
    let annual=0,once=0,negative=false;
    for(const el of inputs){
      const key=el.dataset.budget, amount=number(el);
      const upfront=!!el.closest('.study-budget__row--once');
      const subtotal=amount*(annualise.has(key)?12:1);
      const converted=subtotal*(upfront&&feesInPKR?1:fx);
      if(upfront)once+=converted;
      else annual+=subtotal;
      if(Number(el.value)<0)negative=true;
      write(key,converted);
    }
    const incomplete=negative || Number(rate.value)<0 || (!fx&&(annual>0||(!feesInPKR&&inputs.some(e=>number(e)>0))));
    warning.hidden=!incomplete;
    warning.textContent=!incomplete?'':negative||Number(rate.value)<0?'Use positive amounts for expenses and exchange rates.':'Enter PKR per unit to see the complete totals.';
    get('[data-budget-sum="yearly"]').textContent=annual?format(annual)+' '+cur:'—';
    const perYear=annual*fx,total=perYear*years+once;
    write('yearly',perYear);write('once',once);
    write('yearly2',incomplete?0:perYear);write('first',incomplete?0:perYear+once);
    write('degree',incomplete?0:total);write('buffer',incomplete?0:total*1.1);
  }
  country.addEventListener('change',()=>{
    const option=country.selectedOptions[0];
    note.hidden=!country.value;
    if(!country.value){calculate();return}
    if(option.dataset.cur && currency.value.toUpperCase()!==option.dataset.cur){
      if(currency.value)rate.value='';
      currency.value=option.dataset.cur;
    }
    duration.value=option.dataset.years||'2';
    note.textContent='See the costs and visa sections in the '+option.textContent+' guide for details on expenses and proof of funds. ';
    const link=document.createElement('a');link.href='/study-abroad/'+option.value+'/#costs';link.textContent='Check financial evidence';link.className='wn-source';note.append(link);
    calculate();
  });
  ['input','change'].forEach(type=>root.addEventListener(type,calculate));
  document.querySelector('[data-budget-reset]').addEventListener('click',()=>{
    all('input').forEach(e=>{if(e.type==='radio')e.checked=e.value==='pkr';else e.value=''});
    country.value='';duration.value='2';note.hidden=true;calculate();
  });
  document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
  calculate();
})();
