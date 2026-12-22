// Postcards are stored only in this browser.
;(()=>{
 const banner=document.querySelector('.night,.mast')
 const back=document.querySelector('.project>div>.back,.paper>a:first-child,.project>a:first-child')
 if(!banner&&!back)return
 const button=document.createElement('button')
 button.type='button'
 button.className='shutter'
 button.setAttribute('aria-label','Take a snapshot')
 button.innerHTML='<svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M0 4h6V1h10v3h6v14H0zm6 4v6h2v2h6v-2h2V8h-2V6H8v2zm2 1h1V8h4v1h1v4h-1v1H9v-1H8z"/></svg>'
 if(banner)banner.append(button)
 else{
  const row=document.createElement('div')
  row.className='perch'
  back.before(row);row.append(back,button)
 }
 let timer
 const landscape=banner?.querySelector('canvas')
 const prefers=matchMedia('(prefers-reduced-motion: reduce)')
 function clear(){clearTimeout(timer);button.parentElement.querySelector('.proof')?.remove()}
 const book=landscape?makeAlbum(banner,button,clear):null
 button.onclick=()=>{
  if(landscape?.takePhoto){
   landscape.takePhoto(capture,prefers.matches)
   return
  }
  capture()
 }
 function capture(){
  clear()
  const picture=document.querySelector('.mast>img,.dossier .zoom img,.gallery .zoom img')
  let print,record,rank='R'
  if(landscape&&landscape.width){
   rank=landscape.dataset.rank||'R'
   print=document.createElement('canvas')
   const h=landscape.height,w=Math.min(landscape.width,Math.round(h*1.7))
   const center=Number(landscape.dataset.focus)*landscape.width
   const left=Math.max(0,Math.min(landscape.width-w,Math.round(center-w*.43)))
   print.width=w;print.height=h
   print.getContext('2d').drawImage(landscape,left,0,w,h,0,0,w,h)
   record=book.capture(print,landscape.dataset)
   document.dispatchEvent(new CustomEvent('portfolio-snapshot',{detail:{rank,subject:landscape.dataset.subject}}))
   landscape.dispatchEvent(new Event('snapshot'))
  }else{
   print=document.createElement('img')
   print.alt=''
   print.src=picture?.src||'/'+document.body.dataset.section+'.svg'
   if(print.src.endsWith('.svg'))print.style.objectPosition='85% center'
  }
  print.className='print'
  print.setAttribute('aria-hidden','true')
  if(!book||!record){
    button.querySelector('.print')?.remove()
    button.append(print);timer=setTimeout(()=>print.remove(),1550);return
  }
  const proof=document.createElement('button')
  proof.className='proof'
  proof.dataset.rank=rank
  proof.setAttribute('aria-label','View snapshot · '+rank)
  const stamp=document.createElement('span')
  stamp.className='grade'
  const stars=document.createElement('i')
  stars.setAttribute('aria-hidden','true')
  for(let i=0;i<({R:1,SR:2,UR:3})[rank];i++){
   const star=document.createElement('b')
   star.style.setProperty('--delay',(.34+i*.12)+'s')
   stars.append(star)
  }
  stamp.append(stars,rank)
  proof.append(print,stamp)
  banner.append(proof)
  book.stamp(record,stamp)
  proof.onclick=()=>book.open(record)
  const fade=()=>{timer=setTimeout(()=>{if(!proof.matches(':focus,:hover'))proof.remove()},5100)}
  proof.onpointerleave=proof.onblur=()=>{clearTimeout(timer);fade()}
  fade()
  if(!prefers.matches)landscape.animate([{filter:'brightness(1.28)'},{filter:'brightness(1)'}],{duration:260})
 }
 function makeAlbum(host,shutter,dismiss){
  const sites={index:'Lake',games:'City',research:'Observatory',publications:'Library',photos:'Shore',poems:'Lighthouse'}
  const place=document.body.dataset.section
  const scenes={index:'Lake glow',games:'Neon tide',research:'Meteor shower',publications:'Falling stars',photos:'Aurora',poems:'Air mail'}
  const creatures={fox:'Red fox',hare:'Snow hare',squirrel:'Squirrel',deer:'Deer',bird:'Egret',owl:'Owl',swallow:'Swallows',bat:'Bats'}
  const light={dawn:'Dawn',day:'Daylight',dusk:'Dusk',night:'Night'}
  const wonders={rainbow:'Rainbow',lantern:'Lanterns',stars:'Constellation',eclipse:'Eclipse'}
  const groups={'Wildlife':creatures,'Places':scenes,'Sky':{...light,...wonders}}
  const names={...creatures,...scenes,...light,...wonders}
  const weight={R:1,SR:2,UR:3}
  const el=(tag,cls,text)=>{
   const node=document.createElement(tag)
   if(cls)node.className=cls
   if(text)node.textContent=text
   return node
  }
  const action=(title,fn,cls)=>{
   const b=el('button',cls,title);b.type='button';b.onclick=fn;return b
  }
  const trigger=action('',()=>open(),'shutter collection')
  trigger.setAttribute('aria-label','Open photo collection')
  trigger.title='Photo collection'
  trigger.innerHTML='<svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M0 4h2v12h15v2H0zM4 0h16v14H4zM6 2v10h12V2zM7 10V8h2V6h2v2h2v1h2V7h2v4H7zm7-7h2v2h-2z"/></svg>'
  host.insertBefore(trigger,shutter)
  let database,pending=Promise.resolve(),auto=false,tab='Collection',section='Wildlife',page=0
  const supports=!!(navigator.clipboard?.write&&window.ClipboardItem)
  try{auto=supports&&localStorage.getItem('snapshot-auto-copy')==='yes'}catch{}
  function db(){
   if(!database)database=new Promise((ok,fail)=>{
    const request=indexedDB.open('desallere-photos',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('shots',{keyPath:'id',autoIncrement:true}).createIndex('subject','key')
    request.onsuccess=()=>ok(request.result)
    request.onerror=()=>fail(request.error)
   })
   return database
  }
  async function transact(mode,work){
   const connection=await db()
   return new Promise((ok,fail)=>{
    const t=connection.transaction('shots',mode)
    t.onabort=()=>fail(t.error)
    const result=work(t.objectStore('shots'))
    t.oncomplete=()=>ok(result())
   })
  }
  function capture(canvas,data){
   const key=data.subject==='original'?place:data.subject
   const photo={key,place,rank:data.rank,weather:data.weather,date:Date.now(),image:canvas.toDataURL('image/png')}
   const item={photo}
   if(auto)item.copy=copy(photo).then(()=>true,()=>false)
   pending=pending.then(()=>transact('readwrite',store=>{
    const count=store.index('subject').count(key)
    const save=store.add(photo)
    return ()=>{photo.id=save.result;item.fresh=count.result===0}
   })).catch(()=>{item.failed=true})
   item.done=pending
   return item
  }
  function enlarged(photo){
   return new Promise((resolve,reject)=>{
    const img=new Image()
    img.onerror=reject
    img.onload=()=>{
     const canvas=el('canvas')
     canvas.width=img.width*5;canvas.height=img.height*5
     const c=canvas.getContext('2d');c.imageSmoothingEnabled=false
     c.drawImage(img,0,0,canvas.width,canvas.height)
     canvas.toBlob(blob=>blob?resolve(blob):reject(Error('PNG unavailable')),'image/png')
    }
    img.src=photo.image
   })
  }
  async function copy(photo){
   await navigator.clipboard.write([new ClipboardItem({'image/png':enlarged(photo)})])
  }
  async function stamp(item,row){
   await item.done
   const label=item.failed?'Unsaved':item.copy?await item.copy?'Copied':'Copy failed':item.fresh?'New':''
   if(label)row.insertBefore(el('small','',label),row.lastChild)
  }
  async function open(item){
   dismiss()
   const modal=el('dialog','fieldbook')
   modal.setAttribute('aria-label','Photo collection')
   const panel=el('section','folio'),top=el('div','booktop'),body=el('div','bookbody')
   const close=action('×',()=>modal.close(),'bookclose')
   close.setAttribute('aria-label','Close collection')
   const head=el('div','booktitle','Photo collection')
   top.append(head,close);panel.append(top,body);modal.append(panel)
   modal.onclick=e=>{if(e.target===modal)modal.close()}
   modal.onclose=()=>{modal.remove();trigger.focus({preventScroll:true})}
   document.body.append(modal);modal.showModal()
   let photos=[],offline=false
   await pending
   try{photos=await transact('readonly',store=>{const all=store.getAll();return ()=>all.result.reverse()})}catch{offline=true}
   function photoView(photo){
    const controls=el('div','bookrow')
    const img=el('img','bigshot');img.src=photo.image;img.alt=names[photo.key]
    const note=el('div','booknote',sites[photo.place]+' · '+photo.weather+' · '+new Date(photo.date).toLocaleString())
    const caption=el('div','caption',names[photo.key])
    caption.append(el('span','rarity '+photo.rank,photo.rank))
    const save=action('Save PNG ↓',async()=>{
     const a=el('a');a.href=URL.createObjectURL(await enlarged(photo))
     a.download='desallere-'+photo.key+'-'+photo.date+'.png';a.click()
     setTimeout(()=>URL.revokeObjectURL(a.href),30000)
    })
    controls.append(action('← Album',list),save)
    if(supports)controls.append(action('Copy image',async e=>{
     const b=e.currentTarget
     try{await copy(photo);b.textContent='Copied ✓'}catch{b.textContent='Copy blocked'}
    }))
    if(photo.id)controls.append(action('Remove',async e=>{
     const b=e.currentTarget
     if(b.textContent==='Remove'){b.textContent='Confirm removal';return}
     try{
      await transact('readwrite',store=>{store.delete(photo.id);return ()=>true})
      photos=photos.filter(p=>p.id!==photo.id);list()
     }catch{b.textContent='Removal failed'}
    },'remove'))
    else note.textContent+=' · Not saved'
    body.replaceChildren(controls,img,caption,note)
    panel.scrollTop=0
   }
   function list(){
    const best=new Map(),counts=new Map()
    for(const p of photos){
     if(!best.has(p.key)||weight[p.rank]>weight[best.get(p.key).rank])best.set(p.key,p)
     counts.set(p.key,(counts.get(p.key)||0)+1)
    }
    const tabs=el('div','bookrow'),sub=el('div','bookrow sections'),grid=el('div','contactsheet')
    function choice(row,label,active,fn){
     const b=action(label,fn);b.setAttribute('aria-pressed',String(active));row.append(b)
    }
    for(const t of ['Collection','All photos'])choice(tabs,t,tab===t,()=>{tab=t;page=0;list()})
    tabs.append(el('span','tally',best.size+' / '+Object.keys(names).length+' found'))
    function card(key,p,index){
     const tile=action('',()=>photoView(p),'specimen')
     const line=el('span','cardline')
     if(p){
      const img=el('img');img.src=p.image;img.alt=''
      tile.append(img);line.append(el('strong','',names[key]),el('span','rarity '+p.rank,p.rank))
      if(tab==='Collection'&&counts.get(key)>1)tile.append(el('span','copies','×'+counts.get(key)))
     }else{
      tile.disabled=true
      tile.append(el('span','unseen',String(index+1).padStart(2,'0')))
      line.append(el('span','',sites[key]||names[key]))
     }
     tile.append(line);grid.append(tile)
    }
    body.replaceChildren(tabs,sub,grid)
    if(tab==='Collection'){
     for(const [g,items] of Object.entries(groups)){
      const keys=Object.keys(items)
      choice(sub,g+' '+keys.filter(k=>best.has(k)).length+'/'+keys.length,g===section,()=>{section=g;list()})
     }
     Object.keys(groups[section]).forEach((k,i)=>card(k,best.get(k),i))
    }else{
     page=Math.min(page,Math.max(0,Math.ceil(photos.length/8)-1))
     sub.append(el('span','',photos.length+' photo'+(photos.length===1?'':'s')))
     if(page)sub.append(action('Newer',()=>{page--;list()}))
     if((page+1)*8<photos.length)sub.append(action('Older',()=>{page++;list()}))
     photos.slice(page*8,page*8+8).forEach(p=>card(p.key,p))
    }
    const foot=el('div','bookfoot')
    foot.append(el('span','',offline?'Storage unavailable. Save your snapshots as PNG.':photos.length?'Saved in this browser only.':'Take a photo to start. Saved in this browser only.'))
    if(supports){
     const label=el('label'),toggle=el('input');toggle.type='checkbox';toggle.checked=auto
     toggle.onchange=()=>{auto=toggle.checked;try{localStorage.setItem('snapshot-auto-copy',auto?'yes':'no')}catch{}}
     label.append(toggle,' Auto-copy to clipboard');foot.append(label)
    }
    body.append(foot);panel.scrollTop=0
   }
   if(item)photoView(item.photo)
   else list()
  }
  return {capture,open,stamp}
 }
})()

