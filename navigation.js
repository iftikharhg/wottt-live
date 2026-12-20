(() => {
  'use strict';
  const get=(s,root=document)=>root.querySelector(s);
  const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
  window.WOTTT={reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
  document.documentElement.classList.add('js');
  const nav=get('#wn-nav'),toggle=get('#wn-toggle'),menus=all('.wn-menu');
  const closeMenus=except=>menus.forEach(el=>{if(el!==except)el.open=false});
  const showMenu=show=>{
    nav.classList.toggle('wn-open',show);
    toggle.setAttribute('aria-expanded',String(show));
    toggle.setAttribute('aria-label',show?'Close navigation':'Open navigation');
    if(!show)closeMenus();
  };
  toggle.addEventListener('click',()=>showMenu(toggle.getAttribute('aria-expanded')!=='true'));
  menus.forEach(el=>el.addEventListener('toggle',()=>{if(el.open)closeMenus(el)}));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      const menu=menus.find(m=>m.open);
      if(menu){menu.open=false;get('summary',menu).focus()}
      else if(nav.classList.contains('wn-open')){showMenu(false);toggle.focus()}
    }
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.wn-header')||e.target.closest('.wn-header a'))showMenu(false);
    const el=e.target.closest('[data-prefill]');
    if(!el)return;
    const item=JSON.parse(el.dataset.prefill);
    const form=document.getElementById(item.form);
    if(!form?.elements)return;
    Object.entries(item.values).forEach(([key,value])=>{
      const field=form.elements.namedItem(key);
      if(!field)return;
      if(field.tagName==='SELECT'&&!Array.from(field.options).some(opt=>opt.value===value))field.add(new Option(value,value));
      field.value=value;
      if(field.tagName)field.dispatchEvent(new Event('change',{bubbles:true}));
    });
  });
  all('#wn-nav a').forEach(link=>{
    if(link.pathname===location.pathname&&!link.hash)link.setAttribute('aria-current','page');
  });
  all('[data-tabs]').forEach(root=>{
    const tabs=all('[role=tab]',root);
    function switchTo(target){
      tabs.forEach(tab=>{
        const current=tab===target;
        tab.setAttribute('aria-selected',String(current));
        tab.tabIndex=current?0:-1;
        const section=document.getElementById(tab.getAttribute('aria-controls'));
        if(section)section.hidden=!current;
      });
    }
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>switchTo(tab));
      tab.addEventListener('keydown',e=>{
        const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
        if(next!=null){e.preventDefault();switchTo(tabs[next]);tabs[next].focus()}
      });
    });
  });
  if(get('form[data-lead-form]')){
    import('/enquiries.js?v=crm20261220').catch(()=>{
      all('.wn-enquiry').forEach(p=>p.innerHTML='Online submission is unavailable. <a href="tel:+923168887208">Call WOTTT</a> or <a href="https://wa.me/923168887208">contact us on WhatsApp</a>.')
    })
  }
  all('video').forEach(v=>{
    const fallback=()=>{
      if(get('.wn-video-link',v.parentNode.parentNode))return;
      const a=document.createElement('a');
      a.className='wn-video-link';a.textContent='Open original recording';
      a.href='https://wottt.com.pk'+new URL(get('source',v).src).pathname;
      v.parentNode.after(a);
    };
    v.addEventListener('error',fallback);get('source',v)?.addEventListener('error',fallback);
  });
  const current=get('.study-nav [aria-current="page"]');
  if(current)current.parentElement.scrollLeft=Math.max(0,current.offsetLeft-40);
})();

// Sound is optional. Keep navigation independent of the audio controller.
import('/soundtrack.js').catch(()=>{})
