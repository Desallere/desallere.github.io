;(()=>{
 const root=document.getElementById('photography')
 if(!root)return
 const one=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s))
 const tabs=all('.photo-tabs a'),modes=all('.photo-modes a'),panels=new Map(all('[data-panel]').map(p=>[p.dataset.panel,p]))
 const search=one('input[type=search]'),shots=all('[data-shot]'),sort=one('.bird-sort'),tools=one('.bird-tools')
 const groups=all('.bird-group'),results=one('.results'),layout=one('.species-layout'),heading=one('.group-heading')
 const current=(a,yes)=>yes?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')
 const clean=t=>t.toLowerCase().replace(/[-’'\s]/g,'')
 const zh=new Intl.Collator('zh-Hans-CN-u-co-pinyin')
 const tiles=all('.bird-tile').map(a=>{
   const panel=panels.get(a.hash.slice(1))
   const frames=Array.from(panel.querySelectorAll('figure'),f=>({f,area:f.dataset.area,record:f.hasAttribute('data-record'),year:Number(f.querySelector('time').textContent),src:f.querySelector('img').src,status:f.querySelector('small')?.textContent||''}))
   return {a,panel,frames,genus:a.querySelector('i').textContent.split(' ')[0],la:a.querySelector("i").textContent,text:clean([a.dataset.find,a.dataset.family,a.dataset.label,a.dataset.order].join(' ')),...a.dataset}
 })
 groups.forEach(g=>g.cover=g.querySelector('img').src)
 let area='',scope='',mode='all',shown=[],back='#species'
 const matches=f=>(!area||f.area===area)&&(mode==='all'||f.record===(mode==='record'))
 const photos=n=>n+(n===1?' photo':' photos')
 function cover(a,p){
  const img=a.querySelector('img')
  if(img.src!==p.src)img.src=p.src
 }
 const tax=one('.tax-browser'),levels=['order','family','genus']
 const orderNames={
 Anseriformes:'雁形目',Galliformes:'鸡形目',Caprimulgiformes:'夜鹰目',Podargiformes:'蟆口鸱目',Apodiformes:'雨燕目',Musophagiformes:'蕉鹃目',Cuculiformes:'鹃形目',Columbiformes:'鸽形目',Gruiformes:'鹤形目',Podicipediformes:'䴙䴘目',Phoenicopteriformes:'红鹳目',Charadriiformes:'鸻形目',Gaviiformes:'潜鸟目',Sphenisciformes:'企鹅目',Ciconiiformes:'鹳形目',Suliformes:'鲣鸟目',Pelecaniformes:'鹈形目',Accipitriformes:'鹰形目',Strigiformes:'鸮形目',Coliiformes:'鼠鸟目',Bucerotiformes:'犀鸟目',Coraciiformes:'佛法僧目',Piciformes:'啄木鸟目',Falconiformes:'隼形目',Psittaciformes:'鹦形目',Passeriformes:'雀形目'}
 function taxonomy(path,list){
  const trail=one('.tax-path'),choices=one('.tax-choices')
  trail.replaceChildren();choices.replaceChildren()
  const link=(parts,text)=>{
   const a=document.createElement('a')
   a.href='#species/taxonomy'+parts.map(p=>'/'+p).join('')
   a.textContent=text;return a
  }
  trail.append(link([],'Aves · 鸟纲'))
  path.forEach((v,i)=>trail.append(' › ',link(path.slice(0,i+1),v)))
  const key=levels[path.length]
  if(!key)return
  const buckets=new Map()
  for(const t of list){
   if(!buckets.has(t[key]))buckets.set(t[key],[])
   buckets.get(t[key]).push(t)
  }
  for(const [v,members] of [...buckets].sort((a,b)=>b[1].length-a[1].length)){
   const a=link([...path,v],''),name=document.createElement('strong'),label=document.createElement('small'),pic=document.createElement('img')
   const pick=members.find(t=>!t.visible[0].record)||members[0]
   pic.src=pick.visible[0].src;pic.alt='';pic.loading='lazy'
   name.textContent=v
   label.textContent=[key==='order'?orderNames[v]:key==='family'?pick.label:'',members.length+' species'].filter(Boolean).join(' · ')
   a.append(pic,name,label);choices.append(a)
  }
 }
 const visits=new Set()
 try{for(const id of JSON.parse(localStorage.getItem('bird-visits')||'[]'))visits.add(id)}catch{}
 const meter=one('.visit-meter')
 function stamp(t){
   if(t){visits.add(t.a.hash);try{localStorage.setItem('bird-visits',JSON.stringify([...visits]))}catch{}}
   let n=0
   for(const item of tiles){
    const done=visits.has(item.a.hash)
    if(done)n++
    item.a.classList.toggle('viewed',done)
   }
   meter.textContent=n+' / '+tiles.length+' viewed'
   meter.style.setProperty('--progress',100*n/tiles.length+'%')
 }
 stamp()
 let pool=[]
 const mapButton=one('.map-open'),atlas=one('.atlas')
 mapButton.onclick=()=>{atlas.hidden=!atlas.hidden;mapButton.setAttribute('aria-expanded',!atlas.hidden)}
 let encounterOrigin=null
 one('.encounter').onclick=()=>{
  const fresh=pool.filter(t=>!visits.has(t.a.hash))
  const options=fresh.length?fresh:pool
  if(!options.length)return
  const hash=options[Math.floor(Math.random()*options.length)].a.hash
  encounterOrigin={hash,source:location.hash,y:scrollY}
  location.hash=hash
 }
 function find(){
  const q=clean(search.value),group=groups.find(g=>g.dataset.slug===scope)
  const browse=!q&&!scope
  const [view,...path]=scope.split('/')
  const taxMode=view==='taxonomy'
  tax.hidden=!taxMode
  const list=[],counts={all:0,gallery:0,record:0}
  for(const t of tiles){
   t.a.hidden=true
   if(taxMode&&path.some((part,i)=>t[levels[i]]!==part))continue
   if(group&&scope!==t.group||!t.text.includes(q))continue
   for(const f of t.frames)if(!area||f.area===area){counts.all++;counts[f.record?'record':'gallery']++}
   t.visible=t.frames.filter(matches)
   if(!t.visible.length)continue
   t.n=t.visible.length;t.latest=Math.max(...t.visible.map(f=>f.year));list.push(t)
  }
  pool=list
  one('.encounter').disabled=!list.length
  if(taxMode)taxonomy(path,list)
  current(one('.tax-home'),taxMode)
  shots.forEach(b=>{
   b.setAttribute('aria-pressed',b.dataset.shot===mode)
   b.querySelector('span').textContent=counts[b.dataset.shot]
  })
  one('.no-birds').hidden=!!list.length
  one('.bird-groups').hidden=!browse;layout.hidden=browse||!list.length
  current(one('.group-home'),browse);current(one('.show-all'),!group&&!browse&&!taxMode)
  heading.hidden=!group
  if(group)heading.querySelector('h2').textContent=group.querySelector('strong').textContent
  tools.querySelector('output').textContent=list.length?list.length+' species · '+photos(list.reduce((n,t)=>n+t.n,0)):'No matches'
  shown=[]
  if(browse){
   for(const g of groups){
    const members=list.filter(t=>t.group===g.dataset.slug)
    g.hidden=!members.length
    if(!members.length)continue
    const pick=members.find(t=>t.visible[0].src===g.cover)||members.find(t=>!t.visible[0].record)||members[0]
    cover(g,pick.visible[0]);g.querySelector('img').alt=pick.title
    g.querySelector('span').textContent=members.length+' species'
   }
  }else{
   list.sort((a,b)=>({la:a.la.localeCompare(b.la),zh:zh.compare(a.zh,b.zh),year:b.latest-a.latest,count:b.n-a.n}[sort.value]||a.title.localeCompare(b.title,'en')))
   shown=list
   for(const t of shown){
    const a=t.a,p=t.visible[0]
    cover(a,p);a.querySelector('span').textContent=photos(t.n)
    let badge=a.querySelector('.bird-status')
    if(!badge&&p.status){badge=document.createElement('small');badge.className='bird-status';a.append(badge)}
    if(badge){badge.hidden=!p.status;badge.textContent=p.status}
    results.append(a);a.hidden=false
   }
  }
  rebuildRail()
 }
 const reset=find
 function go(e){
  const hash=location.hash.slice(1),key=hash.startsWith('species/')?'species':hash
  const active=panels.get(key)||panels.get('birds'),id=active.dataset.panel,bird=id.startsWith('bird-')
  const prev=e?.oldURL&&new URL(e.oldURL).hash,returning=prev?.startsWith('#bird-')&&id==='species'
  for(const p of panels.values())p.hidden=p!==active
  if(id==='species'){
   const next=hash.split('/').slice(1).join('/')

   search.placeholder=groups.some(g=>g.dataset.slug===next)?"Search within this group":innerWidth<760?"Search · 中文 / Latin":"English, 中文 or scientific name"
   if(!returning||back!==location.hash||!tools.querySelector('output').textContent||!shown.some(t=>t.a.hash===prev)){scope=next;back=location.hash;find()}
  }
  if(bird){
   const t=tiles.find(t=>t.panel===active),fromIndex=prev?.startsWith('#species')
   const first=!visits.has(t.a.hash)
   stamp(t)
   let proof=active.querySelector('.visit-stamp')
   if(!proof){
    proof=document.createElement('span');proof.className='visit-stamp'
    active.querySelector('.tax-line').append(proof)
   }
   proof.textContent=(first?'New entry':'Viewed')+' · '+meter.textContent.split(' viewed')[0]
   proof.classList.toggle('fresh',first)
   const filtered=fromIndex&&t.frames.some(matches)
   for(const f of t.frames)f.f.hidden=filtered&&!matches(f)
   for(const row of active.querySelectorAll('.photo-row'))row.hidden=!row.querySelector('figure:not([hidden])')
   const link=active.querySelector('.photo-back')
   link.href=fromIndex?back:prev==='#birds'?'#birds':'#species'
   const group=groups.find(g=>g.dataset.slug===scope)
   const label=search.value.trim()?'search results':group?group.querySelector('strong').textContent:scope.startsWith('taxonomy')?'taxonomy':scope==='all'?'all species':'bird groups'
   link.textContent='← Back to '+(fromIndex?label:prev==='#birds'?'selected work':'species index')
   if(!link.closest('.return-bar')){
    const bar=document.createElement('div')
    bar.className='return-bar';link.before(bar);bar.append(link)
   }
   link.setAttribute('aria-keyshortcuts','Escape')
  }
  const primary=id==='landscapes'?id:'birds'
  tabs.forEach(a=>current(a,a.hash==='#'+primary))
  one('.photo-modes').hidden=primary!=='birds'
  modes.forEach(a=>current(a,a.hash===(bird?'#species':'#'+id)))
  const tile=returning&&shown.find(t=>t.a.hash===prev)
  if(returning&&encounterOrigin?.hash===prev&&encounterOrigin.source===location.hash){
   window.scrollTo({top:encounterOrigin.y,behavior:'instant'})
   one('.encounter').focus({preventScroll:true})
   schedule()
  }
  else if(tile){tile.a.focus({preventScroll:true});tile.a.scrollIntoView({block:'center',behavior:'instant'});pinned={t:tile,y:scrollY};schedule()}
  else if(e&&returning)tools.scrollIntoView({block:'center',behavior:'instant'})
  else if(e&&prev?.startsWith('#species')&&id==='species')tools.scrollIntoView({block:'center'})
  else if(bird&&e){
   const link=active.querySelector('.photo-back')
   root.scrollIntoView({behavior:'instant'})
   link.focus({preventScroll:true})
  }
  else if(e&&root.getBoundingClientRect().top<0)root.scrollIntoView({behavior:'instant'})
  if(!bird||encounterOrigin?.hash!==location.hash)encounterOrigin=null
  schedule()
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]'))one('[data-panel]:not([hidden]) .photo-back')?.click()
 })
 all('.tax-line a').forEach(a=>a.onclick=()=>{search.value=''})
 const filters=all('[data-show]')
 function filter(button){
   filters.forEach(b=>b.setAttribute('aria-pressed',b===button))
   all('[data-land]').forEach(p=>p.hidden=button.dataset.show!=='all'&&button.dataset.show!==p.dataset.land)
 }
 filters.forEach(b=>b.onclick=()=>filter(b))
 search.oninput=reset
 shots.forEach(b=>b.onclick=()=>{mode=b.dataset.shot;reset()})
 one('.no-birds button').onclick=()=>{
   mode='all';search.value='';one('.atlas-title button').click()
   if(scope&&scope!=='all')location.hash='species/all'
 }
 sort.onchange=()=>{if(!scope&&!search.value.trim())location.hash='species/all';else reset()}
 search.onkeydown=e=>{if(e.key==='Enter')shown[0]?.a.click()}
 all('a[href="#species"]:not(.photo-back),.show-all').forEach(a=>a.onclick=()=>{search.value='';if(a.hash===location.hash)reset()})
 const rail=one('.species-rail'),toggle=one('.rail-toggle'),railList=one('.rail-list'),letters=one('.letters'),jump=one('.rail-search')
 const compact=matchMedia('(max-width:760px)')
 const expand=open=>toggle.setAttribute('aria-expanded',String(open))
 function resizeRail(){expand(!compact.matches);toggle.disabled=!compact.matches}
 resizeRail();compact.addEventListener('change',resizeRail)
 toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true')
 rail.onkeydown=e=>{if(e.key==='Escape'&&compact.matches){expand(false);toggle.focus()}}
 function jumpUp(top){
   expand(!compact.matches)
   const target=top?document.querySelector('.mast h1'):one('.field-bar')
   target.tabIndex=-1
   target.focus({preventScroll:true})
   if(top)window.scrollTo({top:0,behavior:'instant'})
   else one('.photo-modes').scrollIntoView({block:'start',behavior:'instant'})
 }
 one('.to-top').onclick=()=>jumpUp(true)
 one('.to-filters').onclick=()=>jumpUp(false)
 let highlighted,raf,pinned
 function mark(t){
   if(!t||highlighted===t)return
   if(highlighted)current(highlighted.btn,false)
   highlighted=t;current(t.btn,true)
   toggle.textContent='Index · '+(shown.indexOf(t)+1)+' / '+shown.length
   if(!rail.matches(':hover,:focus-within')&&!jump.value){
    const y=t.btn.offsetTop
    if(y<railList.scrollTop||y+t.btn.offsetHeight>railList.scrollTop+railList.clientHeight)
      railList.scrollTop=y-railList.clientHeight/3
   }
   for(const b of letters.children)current(b,b.textContent===t.initial)
 }
 const shortcuts=one('.rail-shortcuts')
 panels.get('species').append(shortcuts)
 shortcuts.hidden=true
 function track(){
   shortcuts.hidden=panels.get('species').hidden||tools.getBoundingClientRect().bottom>0
   raf=0
   if(layout.hidden||panels.get('species').hidden||!shown.length)return
   if(pinned&&Math.abs(scrollY-pinned.y)<8){mark(pinned.t);return}
   pinned=null
   let lo=0,hi=shown.length
   while(lo<hi){
    const m=(lo+hi)>>1
    if(shown[m].a.getBoundingClientRect().bottom<innerHeight*.25)lo=m+1
    else hi=m
   }
   mark(shown[lo]||shown.at(-1))
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(track)}
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',schedule)
 function locate(t){
   expand(!compact.matches)
   t.a.focus({preventScroll:true})
   t.a.scrollIntoView({block:'center',behavior:'instant'})
   t.a.classList.remove('located');void t.a.offsetWidth;t.a.classList.add('located')
   pinned={t,y:scrollY};mark(t)
   railList.scrollTop=t.btn.offsetTop-railList.clientHeight/3
 }
 function rebuildRail(){
   highlighted=null;pinned=null;expand(!compact.matches);jump.value=''
   letters.replaceChildren();railList.replaceChildren()
   const seen=new Set()
   for(const t of shown){
    const primary=sort.value==='la'?t.la:sort.value==='zh'?t.zh:t.title
    t.initial=primary[0].toUpperCase()
    if(['en','la'].includes(sort.value)&&!seen.has(t.initial)){
      const b=document.createElement('button')
      b.textContent=t.initial;b.onclick=()=>{jump.value='';jump.oninput();locate(t)}
      letters.append(b);seen.add(t.initial)
    }
    const b=t.btn=document.createElement('button'),sub=document.createElement('small')
    b.textContent=primary;sub.textContent=t.title===primary?t.zh:t.title
    b.append(sub);b.onclick=()=>locate(t);railList.append(b)
   }
   railList.scrollTop=0;schedule()
 }
 jump.oninput=()=>{
   const q=clean(jump.value)
   for(const t of shown)t.btn.hidden=!t.text.includes(q)
   railList.scrollTop=0
 }
 jump.onkeydown=e=>{if(e.key==='Enter')railList.querySelector('button:not([hidden])')?.click()}

 window.addEventListener('hashchange',go)
 go();filter(filters[0])
 photoGlobe(root,id=>{
   area=id;reset()
   mapButton.querySelector('span').textContent=id?one('.atlas-title select').selectedOptions[0].textContent:'World map'
 })
})()
