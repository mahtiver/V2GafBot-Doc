'use strict';
const $=q=>document.querySelector(q);
const {pages,aliases}=V2DOCS;
const shapes={
 reports:'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5',
 botadmin:'M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.5 5.8 21l1.4-7L2 9.3l7-.8z',
 menu:'M3 4h18v16H3zM3 14h18M8 17h8',
 dashboard:'M3 3h8v8H3zM13 3h8v5h-8zM13 11h8v10h-8zM3 14h8v7H3z',wallet:'M3 6h16v3M3 6v13h18V9H3M16 14h.5',users:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-7 7-7t7 7M16 4q5 1 1 8m1 2q5 1 4 7',referral:'M12 5v6m0 0-6 8m6-8 6 8M10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0',broadcast:'M3 10v4h4l10 6V4L7 10zM20 9v6',logs:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',alerts:'M5 17V10a7 7 0 0 1 14 0v7l2 1H3zM10 21h4',admins:'M12 3 4 6v6q1 7 8 9 7-2 8-9V6z',panels:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',categories:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',charging:'M12 3v18M3 12h18',subscription:'M10 14l4-4M8 11l-3 3a4 4 0 0 0 5 5l3-3m3-3 3-3a4 4 0 0 0-5-5l-3 3',channels:'M2 11 22 3l-4 18-7-6 6-7-9 5z',backup:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0',other:'M4 12h.5m7 0h.5m7 0h.5',checklist:'M4 6l2 2 3-4M12 6h9M4 17l2 2 3-4m3 2h9',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
 hamburger:'M3 5h18M3 12h18M3 19h18',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 external:'M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M13 3h8v8M21 3L10 14',
 git:'M7 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 6v12M7 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M19 7q0 7-7 7t-7 4',
 moon:'M20 15a9.5 9.5 0 0 1-11-12A9.5 9.5 0 1 0 20 15Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 home:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 requirements:'M8 6V3h8v3H8M5 5H4v16h16V5h-1M8 13l3 3 5-6',
 install:'M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5',
 manual:'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',setup:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7',
 telegram:'M2 11 22 3l-4 18-7-6 6-7-9 5zM11 15l-1 5-2-7',
 products:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 5l10 4.5',
 orders:'M5 3l2 1 2-1 3 1 3-1 2 1 2-1v18l-3-1-4 1-4-1-3 1zM9 9h6m-6 5h4',
 customers:'M3 4h18v13H9l-5 4v-4H3zM8 9h8m-8 4h5',
 maintenance:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',
 checkup:'M2 12h5l3-9 4 18 3-9h5',recovery:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0',
 upgrade:'M3 10a9 9 0 0 1 16-4l2 3M21 4v5h-5M21 14a9 9 0 0 1-16 4l-2-3m0 5v-5h5',
 troubleshooting:'M12 3 2 21h20zM12 10v4m0 3v.2',
 tip:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.3',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',done:'M4 12l5 5L20 6',
 terminal:'M4 5l7 7-7 7M12 19h8'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon));
const nav=$('#navigation'),article=$('#page'),dialog=$('#find'),field=$('#query'),match=$('#matches');
const url=id=>'#/'+id;
const VIP='مدیریت ربات';
const TG='پنل ادمین';
const star='<em class="vip">⭐ مهم</em>';
let lastGroup='', index=-1, runningTimer;
for(const p of pages){
 if(p.group!==lastGroup){lastGroup=p.group; nav.insertAdjacentHTML('beforeend','<h2'+(p.group===VIP?' class="viphead">'+p.group+' '+star:(p.group===TG?' class="tghead">':'>')+p.group)+'</h2>')}
 nav.insertAdjacentHTML('beforeend','<a'+(p.group===VIP?' class="vipl"':p.group===TG?' class="tgl"':'')+' href="'+url(p.id)+'">'+icon(p.id)+p.title+'</a>');
}
function drawer(show){
 document.body.classList.toggle('open',show);
 $('#toggle').setAttribute('aria-expanded',String(show)); $('#shade').hidden=!show;
 if(show)$('#search').focus();
}
$('#toggle').onclick=()=>drawer(!document.body.classList.contains('open'));
$('#shade').onclick=()=>drawer(false);
$('#rail').addEventListener('click',e=>{if(e.target.closest('a'))drawer(false)});
$('#skip').onclick=e=>{e.preventDefault();article.focus()};
function theme(){
 const light=document.documentElement.dataset.theme==='light';
 $('#theme').innerHTML=icon(light?'moon':'sun');
 $('#theme').title='پوستهٔ '+(light?'تاریک':'روشن');
}
$('#theme').onclick=()=>{
 const el=document.documentElement;
 el.dataset.theme=el.dataset.theme==='dark'?'light':'dark';
 try{localStorage.setItem('v2-admin-theme',el.dataset.theme)}catch(e){}
 theme();
};
theme();
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function toggleActive(){
 const sections=[...article.querySelectorAll('h2')];
 const i=Math.max(0,sections.filter(h=>h.getBoundingClientRect().top<=142).length-1);
 $('#outline').querySelectorAll('a').forEach((a,n)=>a.classList.toggle('current',i===n));
}
window.addEventListener('scroll',toggleActive,{passive:true});
function visit(){
 const [,raw,pos]=location.hash.split('/');
 const id=Object.hasOwn(aliases,raw)?aliases[raw]:raw;
 let n=pages.findIndex(p=>p.id===id);
 if(n<0)n=0;
 const p=pages[n];
 drawer(false);
 document.title=p.heading+' | راهنمای ادمین';
 nav.querySelectorAll('a').forEach(a=>a.removeAttribute('aria-current'));
 const active=nav.querySelectorAll('a')[n];
 active.setAttribute('aria-current','page');
 if(active.offsetTop-nav.scrollTop>nav.clientHeight+55 ||active.offsetTop<nav.scrollTop+128)
    nav.scrollTop=active.offsetTop-245;
 $('#crumb').innerHTML='<a href="#/home">مستندات</a>'+icon('left')+p.group+icon('left')+'<span>'+p.title+'</span>';
 document.body.classList.toggle('important',p.group===VIP);
 document.body.classList.toggle('tg',p.group===TG);
 let html=(p.group===VIP?'<div class="vipbar">⭐ بخش مهم: مدیریت ربات</div>':'')+'<h1>'+p.heading+'</h1>',toc='<b>در این صفحه</b>',s=0;
 for(const [kind,v,code] of p.blocks){
  if(kind==='p')html+='<p>'+v+'</p>';
  if(kind==='img')html+='<div class="shots">'+v.map(([src,c])=>'<figure><button type="button" class="shot" aria-label="نمایش تمام‌صفحه: '+c+'"><img src="'+src+'" alt="'+c+'"></button><figcaption>'+c+' · برای بزرگ‌نمایی بزنید</figcaption></figure>').join('')+'</div>';
  if(kind==='list')html+='<ul>'+v.map(li=>'<li>'+li+'</li>').join('')+'</ul>';
  if(kind==='tip')html+='<div class="note"><i>'+icon('tip')+'</i><div>'+v+'</div></div>';
  if(kind==='h'){
    const hash=url(p.id)+'/'+(++s);
    html+='<h2 id="s'+s+'">'+v+'<a href="'+hash+'" aria-label="پیوند به بخش">#</a></h2>';
    toc+='<a href="'+hash+'">'+v+'</a>';
  }
  if(kind==='code')html+='<div class="snippet"><div class="codebar"><span>'+icon('terminal')+(v==='tg'?'Telegram':v==='ini'?'Config':'Bash')+'</span><button aria-label="کپی دستور">'+icon('copy')+'کپی</button></div><pre dir="ltr">'+esc(code)+'</pre></div>';
 }
 const prev=pages[n-1],next=pages[n+1];
 html+='<nav class="chapter" aria-label="صفحات مجاور">'+
 (prev?'<a href="'+url(prev.id)+'">'+icon('right')+'<span><small>صفحهٔ قبلی</small>'+prev.title+'</span></a>':'')+
 (next?'<a class="next" href="'+url(next.id)+'"><span><small>صفحهٔ بعدی</small>'+next.title+'</span>'+icon('left')+'</a>':'')+'</nav>';
 if(n!==index){article.innerHTML=html;$('#outline').innerHTML=toc;index=n}
 if(pos && /^\d+$/.test(pos) && $('#s'+pos))$('#s'+pos).scrollIntoView();
 else window.scrollTo({top:0,behavior:'instant'});
 toggleActive();
}
article.addEventListener('click',async e=>{
 const b=e.target.closest('.codebar button');if(!b)return;
 const block=b.closest('.snippet').querySelector('pre');
 try{
  try{await navigator.clipboard.writeText(block.textContent)}
  catch(e){
   const el=document.createElement('textarea');el.value=block.textContent;el.dir='ltr';
   el.style.position='fixed';el.style.opacity=0;document.body.append(el);el.select();
   let done;
   try{done=document.execCommand('copy')}finally{el.remove()}
   if(!done)throw new Error();
  }
  b.innerHTML=icon('done')+'کپی شد';
  setTimeout(()=>b.innerHTML=icon('copy')+'کپی',1600);
 }catch(e){
  const r=document.createRange();r.selectNodeContents(block);
  getSelection().removeAllRanges();getSelection().addRange(r);
  $('#notice').textContent='متن انتخاب شد. از گزینهٔ کپی دستگاه استفاده کنید.';
  $('#notice').hidden=false;clearTimeout(runningTimer);
  runningTimer=setTimeout(()=>$('#notice').hidden=true,3500);
 }
});
function norm(t){
 return t.toLowerCase().replace(/[\u064B-\u065F]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک')
 .replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-1776)).replace(/[\s‌]+/g,' ').trim();
}
const synonyms=[['بکاپ','پشتیبان'],['کانال','چنل'],['رفرال','زیرمجموعه','زیر مجموعه','معرف'],['شارژ','واریز'],['همگانی','برودکست'],['لاگ','سابقه'],['سابسکریپشن','اشتراک'],['اعلان','نوتیف'],['عضویت','جوین']];
function alt(w){return synonyms.find(g=>g.includes(w))||[w]}
function results(){
 const q=norm(field.value), words=q.split(' ');
 const entries=pages.map(p=>{
  const t=norm(p.text+' '+p.keywords),title=norm(p.title+' '+p.heading);
  if(!words.every(w=>alt(w).some(a=>t.includes(a)||title.includes(a))))return null;
  const rank=q?(title.includes(q)?5:t.includes(q)?2:0)+words.filter(w=>alt(w).some(a=>title.includes(a))).length*3+words.filter(w=>alt(w).some(a=>norm(p.keywords).includes(a))).length*2:0;
  let start=Math.max(0,t.indexOf(words[0])-26);
  return {p,rank,summary:(start?'…':'')+p.text.slice(start,start+115)+'…'};
 }).filter(Boolean).sort((a,b)=>b.rank-a.rank);
 match.innerHTML=entries.map(({p,summary},i)=>'<a class="'+(i?'':'selected')+'" href="'+url(p.id)+'">'+p.title+(p.group===VIP?' '+star:'')+'<span>'+esc(summary)+'</span></a>').join('')||'<p>نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری بنویسید.</p>';
 match.scrollTop=0;
}
function find(){drawer(false);field.value='';results();dialog.showModal();field.focus()}
$('#fast').onclick=$('#search').onclick=find;
field.oninput=results;
dialog.addEventListener('submit',e=>{e.preventDefault();const a=match.querySelector('.selected');if(a)a.click()});
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()};
dialog.querySelector('button').onclick=e=>{e.preventDefault();dialog.close()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')drawer(false);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dialog.open)find()}
 if(!dialog.open)return;
 const list=[...match.querySelectorAll('a')];
 if(!list.length)return;
 if(e.key==='Enter'&&e.target===field){e.preventDefault();match.querySelector('.selected').click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();
 const i=list.findIndex(a=>a.classList.contains('selected'));
 const next=list[(i+(e.key==='ArrowDown'?1:-1)+list.length)%list.length];
 list[i].classList.remove('selected');next.classList.add('selected');next.scrollIntoView({block:'nearest'});
});
const box=$('#lightbox');
article.addEventListener('click',e=>{
 const b=e.target.closest('.shot');if(!b)return;
 const im=b.querySelector('img');box.querySelector('img').src=im.src;box.querySelector('img').alt=im.alt;
 box.showModal();fit();
});
function fit(){
 const im=box.querySelector('img');if(!box.open)return;
 if(!im.naturalWidth){im.onload=fit;return}
 const k=Math.min((box.clientWidth-40)/im.naturalWidth,(box.clientHeight-48)/im.naturalHeight,2.5);
 im.style.width=im.naturalWidth*k+'px';im.style.height=im.naturalHeight*k+'px';
}
window.addEventListener('resize',fit);
box.onclick=e=>{if(e.target.tagName!=='IMG')box.close()};
window.addEventListener('hashchange',()=>box.close());
window.addEventListener('hashchange',visit);
visit();
