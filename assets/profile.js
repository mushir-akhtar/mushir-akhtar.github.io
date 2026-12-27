'use strict';
const qs=(sel,root=document)=>root.querySelector(sel);
const many=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const menu=qs('#menu'), burger=qs('.burger'), sub=qs('.submenu'), theme=qs('.theme');
qs('#year').textContent=new Date().getFullYear();
function markNavigation(){
  const items=many('a',menu);
  const matches=items.filter(a=>a.pathname===location.pathname);
  const active=matches.find(a=>a.hash===location.hash)||matches.find(a=>!a.hash)||matches[0];
  items.forEach(a=>a.removeAttribute('aria-current'));
  if(active)active.setAttribute('aria-current',active.hash?'location':'page');
  sub.classList.toggle('active',matches.some(a=>sub.contains(a)));
}
markNavigation();
window.addEventListener('hashchange',markNavigation);
menu.addEventListener('click',event=>{
  if(event.target.closest('a'))mobileMenu(false);
});
function mobileMenu(on){
  menu.classList.toggle('open',on);
  burger.setAttribute('aria-expanded',String(on));
  burger.setAttribute('aria-label',on?'Close navigation':'Open navigation');
  if(!on)sub.open=false;
}
burger.addEventListener('click',event=>{
  const open=!menu.classList.contains('open');
  mobileMenu(open);
  if(open&&event.detail===0)qs('a',menu).focus();
});
window.matchMedia('(max-width:940px)').addEventListener('change',()=>mobileMenu(false));
function closeOutside(e){
  if(!sub.contains(e.target))sub.open=false;
  if(!menu.contains(e.target)&&!burger.contains(e.target))mobileMenu(false);
}
document.addEventListener('click',closeOutside);
document.addEventListener('focusin',closeOutside);
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(sub.open){sub.open=false;qs('summary',sub).focus()}
  else if(menu.classList.contains('open')){mobileMenu(false);burger.focus()}
});
const labelTheme=()=>{
  const on=document.documentElement.dataset.theme==='night';
  theme.setAttribute('aria-pressed',String(on));
  qs('use',theme).setAttribute('href',on?'#sun':'#moon');
};
theme.addEventListener('click',()=>{
  const value=document.documentElement.dataset.theme==='night'?'day':'night';
  document.documentElement.dataset.theme=value;
  try{localStorage.setItem('ma-palette',value)}catch(e){}
  labelTheme();
});
labelTheme();
if(qs('#papers')){
  const cards=many('.paper'), filters=many('.filter'), input=qs('#query'), status=qs('#results');
  const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
  // Local permalinks inherit the URL query and must not become search terms.
  const texts=cards.map(p=>normalize([
    p.dataset.keywords,
    ...many('h3,.authors,.venue,.paper-info,.distinction',p).map(node=>node.textContent),
    ...many('a[href^="https://"]',p).map(a=>a.href)
  ].join(' ')));
  const years=cards.map(p=>qs('time',p)?.dateTime.slice(0,4));
  const year=qs('#issue-year'), clear=qs('#reset-results');
  for(const value of new Set(years.filter(Boolean)))year.add(new Option(value,value));
  year.parentElement.hidden=false;
  const countLabel=(count,name)=>count+' '+name+(count===1?'':'s');
  let current='all';
  const filter=write=>{
    const tokens=normalize(input.value).split(' ').filter(Boolean);
    let publications=0,preprints=0,manuscripts=0;
    // Unpublished manuscripts have no issue year.
    year.disabled=current==='manuscript';
    if(year.disabled)year.value='';
    clear.hidden=current==='all'&&!year.value&&!input.value.trim();
    filters.forEach(f=>f.setAttribute('aria-pressed',String(f.dataset.kind===current)));
    cards.forEach((p,i)=>{
      p.hidden=(year.value!==''&&years[i]!==year.value)||(current!=='all'&&p.dataset.kind!==current)||tokens.some(t=>/^20\d{2}$/.test(t)?years[i]!==t:!texts[i].includes(t));
      if(!p.hidden){
        if(p.dataset.kind==='preprint')preprints++;
        else if(p.dataset.kind==='manuscript')manuscripts++;
        else publications++;
      }
    });
    qs('#manuscripts').hidden=manuscripts===0;
    qs('#papers').hidden=publications+preprints===0;
    const tally=[];
    if(publications)tally.push(countLabel(publications,'publication'));
    if(preprints)tally.push(countLabel(preprints,'preprint'));
    if(manuscripts)tally.push(countLabel(manuscripts,'manuscript'));
    status.textContent=tally.join(' · ')||'No matches. Try another title, author or year.';
    if(write){
      const url=new URL(location.href);
      if(current==='all')url.searchParams.delete('type');else url.searchParams.set('type',current);
      if(input.value.trim())url.searchParams.set('q',input.value.trim());else url.searchParams.delete('q');
      if(year.value)url.searchParams.set('year',year.value);else url.searchParams.delete('year');
      url.hash='';
      try{history.replaceState(null,'',url)}catch(e){/* Local file previews may block history updates. */}
    }
  };
  const restore=()=>{
    const params=new URLSearchParams(location.search);
    current=filters.find(f=>f.dataset.kind===params.get('type'))?.dataset.kind||'all';
    input.value=params.get('q')||'';
    year.value=years.includes(params.get('year'))?params.get('year'):'';
    filter(false);
  };
  filters.forEach(f=>f.addEventListener('click',()=>{current=f.dataset.kind;filter(true)}));
  input.addEventListener('input',()=>filter(true));
  year.addEventListener('change',()=>filter(true));
  clear.addEventListener('click',()=>{
    current='all';input.value='';year.value='';
    filter(true);input.focus();
  });
  window.addEventListener('pageshow',restore);
  restore();
  many('[data-cite]').forEach(btn=>{
    btn.hidden=false;
    btn.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(btn.dataset.cite);
        const originalLabel=btn.getAttribute('aria-label');
        if(originalLabel==='Citation copied')return;
        btn.textContent='Copied';
        btn.setAttribute('aria-label','Citation copied');
        setTimeout(()=>{btn.textContent='Copy citation';btn.setAttribute('aria-label',originalLabel)},1800);
      }catch(e){
        let box=qs('.copy-source',btn.parentElement);
        if(!box){box=document.createElement('textarea');box.readOnly=true;box.className='copy-source';box.setAttribute('aria-label','Citation to copy');box.value=btn.dataset.cite;btn.parentElement.appendChild(box)}
        box.select();
      }
    })
  });
}
if(qs('#solar-example')){
  // Schematic traces only. The output series stays fixed in both examples.
  const sun=qs('#sunlight'), steady=sun.getAttribute('d');
  const falling='M5 113 42 114 66 112 110 113 140 114 177 112 203 113 216 113 228 133 258 134 289 132 350 134 397 133 451 134';
  const explanation=qs('#interpretation'), description=qs('#pv-desc');
  const originalText=explanation.textContent, originalDesc=description.textContent;
  function showCondition(){
    const drops=qs('input[name="sun"]:checked').value==='falling';
    sun.setAttribute('d',drops?falling:steady);
    description.textContent=drops?'Power and irradiance fall together.':originalDesc;
    explanation.textContent=drops?'The fall in sunlight could explain the loss of power. A drop in output alone would be weak evidence for an equipment fault.':originalText;
  }
  many('input[name="sun"]').forEach(radio=>radio.addEventListener('change',showCondition));
  window.addEventListener('pageshow',showCondition);
  showCondition();
}
if(qs('#route-results')){
  // Table 2 of SAGE-CP. Column pairs give global and route-specific calibration.
  const result=qs('#route-results'), picker=qs('#benchmark',result);
  const labels=many('.bar-label b',result), bars=many('.track i',result);
  const summary=qs('#route-summary',result);
  function displayBenchmark(){
    const option=picker.selectedOptions[0];
    const measures=option.dataset.measures.split(' ').map(Number);
    const [global,route,globalMin,routeMin,globalSize,routeSize,calls]=measures;
    const percent=n=>(100*n).toFixed(1)+'%';
    [global,route,globalMin,routeMin].forEach((v,i)=>{
      labels[i].textContent=percent(v);
      bars[i].style.width=percent(v);
    });
    const readout=document.createElement('span');
    readout.className='visually-hidden';
    readout.textContent=option.text+'. Single threshold followed by SAGE-CP. Overall coverage '+percent(global)+' and '+percent(route)+
      '. Minimum route coverage '+percent(globalMin)+' and '+percent(routeMin)+', respectively. ';
    const compute=document.createElement('strong');
    compute.textContent=calls.toFixed(3)+' model calls per image';
    summary.replaceChildren(readout,'Both methods averaged ',compute,
      '. The mean prediction set contained '+globalSize.toFixed(3)+' labels with a single threshold and '+
      routeSize.toFixed(3)+' with SAGE-CP.');
  }
  picker.addEventListener('change',displayBenchmark);
  window.addEventListener('pageshow',displayBenchmark);
  displayBenchmark();
}
if(qs('#shape')){
  // Akhtar et al., RoBoSS, Eq. (8). Fix lambda at 1 and vary a.
  const shape=qs('#shape'), curve=qs('#roboss-path'), mark=qs('#sample');
  const y=loss=>188-80*loss;
  function drawLoss(){
    const a=Number(shape.value);
    const loss=u=>u<=0?0:1-(1+a*u)*Math.exp(-a*u);
    const path=['M39 188H115'];
    for(let i=1;i<=200;i++){
      const u=i/100;
      path.push('L'+(115+152*u).toFixed(2)+' '+y(loss(u)).toFixed(2));
    }
    curve.setAttribute('d',path.join(' '));
    mark.setAttribute('cy',y(loss(1)));
    qs('#shape-number').textContent=a.toFixed(1);
    qs('#effect').textContent='At u = 1, RoBoSS loss is '+loss(1).toFixed(3)+' and hinge loss is 1.';
    qs('#curve-desc').textContent='RoBoSS approaches 1 with shape '+a.toFixed(1)+'. Hinge loss grows linearly. '+qs('#effect').textContent;
  }
  shape.addEventListener('input',drawLoss);
  window.addEventListener('pageshow',drawLoss);
  drawLoss();
}

// The unfiltered chronology and links to the original images work without JavaScript.
const viewOptions=qs('.news-view');
if(viewOptions){
  const buttons=many('button',viewOptions);
  const years=many('main section[id^="news-"]');
  function filterNews(photosOnly){
    for(const button of buttons){
      button.setAttribute('aria-pressed',String(button.hasAttribute('data-photos-only')===photosOnly));
    }
    for(const year of years){
      for(const item of many('article',year))item.hidden=photosOnly&&!qs('[data-photo]',item);
      year.hidden=!qs('article:not([hidden])',year);
    }
  }
  viewOptions.hidden=false;
  viewOptions.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const photosOnly=button.hasAttribute('data-photos-only');
    filterNews(photosOnly);
    const url=new URL(location.href);
    url.hash=photosOnly?'photos':'';
    try{history.replaceState(null,'',url)}catch(e){}
  });
  const syncNews=()=>filterNews(location.hash==='#photos');
  window.addEventListener('hashchange',syncNews);
  syncNews();
}

const photoLinks=many('a[data-photo]');
if(photoLinks.length && window.HTMLDialogElement?.prototype.showModal){
  const viewer=document.createElement('dialog');
  viewer.className='viewer';
  viewer.setAttribute('aria-label','Event photographs');
  viewer.innerHTML=`
    <div class="viewer-bar">
      <div>
        <button class="prev" aria-label="Previous image"><svg class="ico" aria-hidden="true"><use href="#arr"/></svg></button>
        <span class="count"></span>
        <button class="next" aria-label="Next image"><svg class="ico" aria-hidden="true"><use href="#arr"/></svg></button>
      </div>
      <button class="close" aria-label="Close image" autofocus><svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></svg></button>
    </div>
    <div class="viewer-end">
      <span class="caption" aria-live="polite"></span>
      <a target="_blank" rel="noopener">Open full size <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a>
    </div>`;
  document.body.append(viewer);
  const image=new Image();
  qs('.viewer-bar>div',viewer).hidden=photoLinks.length===1;
  let current=0;
  function showImage(index){
    current=(index+photoLinks.length)%photoLinks.length;
    const link=photoLinks[current];
    image.alt=qs('img',link)?.alt||link.textContent.trim();
    image.src=link.href;
    if(!image.isConnected)qs('.viewer-end',viewer).before(image);
    qs('.caption',viewer).textContent=link.dataset.photo;
    qs('a',viewer).href=link.href;
    qs('.count',viewer).textContent=(current+1)+' / '+photoLinks.length;
  }
  photoLinks.forEach((link,index)=>{
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      showImage(index);
      viewer.showModal();
    });
  });
  qs('.close',viewer).addEventListener('click',()=>viewer.close());
  qs('.prev',viewer).addEventListener('click',()=>showImage(current-1));
  qs('.next',viewer).addEventListener('click',()=>showImage(current+1));
  viewer.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft')showImage(current-1);
    if(event.key==='ArrowRight')showImage(current+1);
  });
  viewer.addEventListener('click',event=>{
    if(event.target===viewer)viewer.close();
  });
}
