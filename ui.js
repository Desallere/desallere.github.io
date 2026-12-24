const menu=document.querySelector('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
const modal=document.querySelector('dialog'),images=[...document.querySelectorAll('.zoom')],buttons=modal.querySelectorAll('button')
const detail=document.createElement('button')
detail.className='detail-toggle'
detail.hidden=true
modal.append(detail)
let current=0,sequence=images
function show(i){
 current=(i+sequence.length)%sequence.length
 const item=sequence[current],img=modal.querySelector('img')
 img.src=item.href
 img.alt=item.querySelector('img').alt
 const caption=item.closest('figure')?.querySelector('figcaption')?.textContent
 modal.querySelector('output').textContent=[caption,(current+1)+' / '+sequence.length].filter(Boolean).join('   ·   ')
 buttons[1].hidden=buttons[2].hidden=sequence.length<2
 detail.hidden=!item.dataset.detail
 detail.textContent='View detail'
 detail.setAttribute('aria-pressed','false')
}
detail.onclick=()=>{
 const item=sequence[current],crop=detail.getAttribute('aria-pressed')==='false'
 modal.querySelector('img').src=crop?item.dataset.detail:item.href
 detail.textContent=crop?'View full image':'View detail'
 detail.setAttribute('aria-pressed',String(crop))
}
images.forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 const album=a.closest('.story .plates')
 const view=a.closest('[data-panel]')
 sequence=view?[...view.querySelectorAll('.zoom')].filter(link=>!link.closest('[hidden]')):album?[...album.querySelectorAll('.zoom')]:images
 show(sequence.indexOf(a));modal.showModal()
})

buttons[0].onclick=()=>modal.close()
buttons[1].onclick=()=>show(current-1)
buttons[2].onclick=()=>show(current+1)
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onkeydown=e=>{if(e.key=='ArrowLeft')show(current-1);if(e.key=='ArrowRight')show(current+1)}
function swipe(el,go){
if(!el)return
let x,y
el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
el.addEventListener('touchend',e=>{let t=e.changedTouches[0],dx=x-t.clientX;if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(t.clientY-y)*1.5)go(Math.sign(dx))},{passive:true})
}
swipe(modal,step=>show(current+step))

document.addEventListener('keydown',e=>{if(e.key=='Escape'){menu.setAttribute('aria-expanded','false');document.querySelector('header nav').classList.remove('open')}})
const copyButton=document.querySelector('.copyref')
if(copyButton)copyButton.onclick=async()=>{
const citation=document.querySelector('#citation')
try{await navigator.clipboard.writeText(citation.textContent);copyButton.textContent='Copied'}
catch{const r=document.createRange();r.selectNodeContents(citation);let selection=getSelection();selection.removeAllRanges();selection.addRange(r);copyButton.textContent='Citation selected'}
setTimeout(()=>copyButton.textContent='Copy citation',2400)
}
const anchors=[...document.querySelectorAll('.toc a')]
if(anchors.length){
const sections=anchors.map(a=>document.getElementById(a.hash.slice(1)))
function highlight(){
let active=0
sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<100)active=i})
anchors.forEach((a,i)=>a.classList.toggle('current',i===active))
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()
}

document.querySelector('#nav').addEventListener('click',e=>{
 if(e.target.closest('a')){
  menu.setAttribute('aria-expanded','false')
  document.querySelector('#nav').classList.remove('open')
 }
})
// Extend the landscape into the margins and the end of each page.
;(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const margin=document.createElement('div')
 margin.className='map-margin'
 margin.setAttribute('aria-hidden','true')
 let contours=''
 for(let i=0;i<24;i++){
  const r=32+i*12
  let path=''
  for(let j=0;j<=120;j++){
   const a=j*Math.PI/60, d=r*(1+.094*Math.sin(4*a+r/110)+.037*Math.cos(7*a)+.024*Math.sin(11*a))
   path+=(j?'L':'M')+Math.round(d*Math.cos(a))+','+Math.round(d*1.34*Math.sin(a))
  }
  contours+='<path d="'+path+'Z" stroke-width="'+(i%5===0?1.6:.8)+'"/>'
 }
 margin.innerHTML='<svg xmlns="http://www.w3.org/2000/svg"><defs><pattern id="terrain" width="360" height="810" patternUnits="userSpaceOnUse"><g transform="translate(-36 409)" fill="none" stroke="#496f74" stroke-opacity=".22">'+contours+'</g><path stroke="#b77343" opacity=".55" d="M28 370h10m-5-5v10M69 148h8m-4-4v8M99 644h10m-5-5v10"/></pattern></defs><rect width="360" height="100%" fill="url(#terrain)"/><rect style="transform:translate(100%,100%) scale(-1)" width="360" height="100%" fill="url(#terrain)"/></svg>'
 document.body.prepend(margin)
 document.querySelectorAll('.entry>img,.listing>img,.album>img').forEach(img=>{
  const frame=document.createElement('picture')
  frame.className='finder'
  img.before(frame)
  frame.append(img)
 })
 // Re-arm only after the entire item has passed the edge by a comfortable margin.
 const seen=new WeakSet()
 const arrivals=new IntersectionObserver(entries=>{
  let beat=0
  for(const {target,isIntersecting,boundingClientRect:r,rootBounds} of entries){
   if(!isIntersecting||seen.has(target))continue
   seen.add(target)
   if(reduce.matches||target.matches(':focus-within'))continue
   const above=r.top<0||r.bottom<(rootBounds?.height||innerHeight)*.45
   target.style.setProperty('--offset',(above?-1:1)*(target.matches('.row,.resources,.poem-entry')?12:22)+'px')
   target.style.setProperty('--beat',Math.min(beat++,3)*38+'ms')
   target.classList.add('arriving')
  }
 })
 const departures=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting)continue
   seen.delete(target)
   target.classList.remove('arriving')
  }
 },{rootMargin:'56px 0px'})
 document.querySelectorAll('.bird-group,.bird-tile,.photo-row figure,.entry,.listing,.poem-entry,.album,.plates .zoom,.block .row,.block .portrait,.story figure:not(.plates figure),.resources').forEach(el=>{
  arrivals.observe(el)
  departures.observe(el)
 })
 const footer=document.querySelector('footer.wrap')
 if(!footer)return
 const end=document.createElement('div')
 end.className='trail-end'
 end.innerHTML='<canvas aria-hidden="true"></canvas><button type="button" aria-pressed="true" aria-label="Switch cabin light" title="Switch cabin light"></button>'
 footer.before(end)
 const canvas=end.firstChild,light=end.lastChild,base=document.createElement('canvas')
 const ctx=canvas.getContext('2d'),b=base.getContext('2d')
 let w,x,lit=true,visible=false,timer
 function landscape(){
  if(!end.clientHeight)return
  w=canvas.width=base.width=Math.round(76*end.clientWidth/end.clientHeight)
  canvas.height=base.height=76
  x=Math.round(w*.76)
  let seed=413
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const sky=b.createLinearGradient(0,0,0,59)
  ;['#ffdb9900','#ffdc9f80','#ffbc81','#ee9071'].forEach((color,i)=>sky.addColorStop(i/3,color))
  b.fillStyle=sky;b.fillRect(0,0,w,76)
  b.fillStyle='#fff9d1'
  for(let i=-9;i<=9;i++){
   const radius=Math.round(Math.sqrt(81-i*i))
   b.fillRect(Math.round(w*.34)-radius,28+i,radius*2,1)
  }
  for(let i=0;i<w/14;i++)b.fillRect(Math.floor(rand()*w),Math.floor(16+rand()*20),3+Math.floor(rand()*23),1)
  ;['#d48a76','#a9666d','#614d68','#303751','#0c1928'].forEach((color,k)=>{
   b.fillStyle=color
   for(let i=0;i<w;i++){
    const u=i/w, a=u*9+k*4
    let y=26+k*9+8*Math.sin(a)+4*Math.cos(a*2.5)+2*Math.sin(i*.13+k)+rand()*2
    if(k===4)y=61+Math.min(1,Math.abs(i-x)/34)*(4*Math.sin(a)+rand()*2)
    y=Math.round(y)
    b.fillRect(i,y,1,76-y)
    if(k<2||rand()>.18||(k===4&&Math.abs(i-x)<22))continue
    const height=Math.floor(3+rand()*(k===4?21:2*k))
    for(let j=0;j<height;j++){
     const width=Math.floor(j*.19*(j%4===0?.65:1))
     b.fillRect(i-width,y-height+j,1+width*2,1)
    }
   }
  })
  const rect=(dx,y,width,height,color)=>{b.fillStyle=color;b.fillRect(x+dx,y,width,height)}
  rect(-10,51,21,11,'#162036');rect(-9,53,9,8,'#754555')
  rect(4,42,3,8,'#18223a')
  for(let i=0;i<9;i++){
   rect(-5-i,44+i,13+i*2,1,'#111d30')
   rect(-5-i,44+i,1+i*2,1,'#754555')
   rect(-5-i,44+i,2,1,'#ffb16c')
  }
  rect(-13,52,27,1,'#101d31');rect(-4,55,3,7,'#191c32')
  draw()
 }
 function draw(){
  const t=reduce.matches?0:performance.now()/1000
  ctx.drawImage(base,0,0)
  if(lit){
   const halo=ctx.createRadialGradient(x,55,0,x,55,17)
   halo.addColorStop(0,'#ff943873');halo.addColorStop(1,'#ff943800')
   ctx.fillStyle=halo;ctx.fillRect(x-17,38,34,34)
   ctx.fillStyle='#ffe399'
   for(const dx of [-8,2,6])ctx.fillRect(x+dx,55,2,3)
   ctx.fillRect(x-6,49,2,2)
   for(let i=0;i<6;i++){
    const f=(t*.23+i/6)%1
    ctx.fillStyle='rgba(255,244,210,'+(.8-f*.8)+')'
    ctx.fillRect(x+5+Math.round(8*f+Math.sin(t+f*6)),40-Math.floor(f*19),2+Math.floor(f*4),2)
   }
  }
  ctx.fillStyle='#513c52'
  for(let i=0;i<3;i++){
   const p=Math.floor((t*6+w*.47+i*10)%(w+40))-20,q=Math.round(14+Math.sin(t*.7+i)*2+i%2*4)
   const flap=Math.round(Math.sin(t*4+i))
   ctx.fillRect(p,q,1,1);ctx.fillRect(p-2,q-flap,2,1);ctx.fillRect(p+1,q-flap,2,1)
  }
 }
 function sync(){
  clearInterval(timer)
  if(visible&&!document.hidden&&!reduce.matches)timer=setInterval(draw,100)
  draw()
 }
 light.onclick=()=>{lit=!lit;light.setAttribute('aria-pressed',String(lit));draw()}
 landscape()
 new ResizeObserver(landscape).observe(end)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(end)
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',sync)
})()
// Interaction feedback. Navigation and media remain usable without animation.
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const bar=document.createElement('div')
 bar.className='reading-position'
 bar.setAttribute('aria-hidden','true')
 document.body.append(bar)
 let queued=false
 function track(){
  if(queued)return
  queued=true
  requestAnimationFrame(()=>{
   queued=false
   const span=document.documentElement.scrollHeight-innerHeight
   bar.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,span)))+')'
  })
 }
 addEventListener('scroll',track,{passive:true})
 addEventListener('resize',track)
 new ResizeObserver(track).observe(document.body)
 track()
 const covers=new Map()
 for(const frame of document.querySelectorAll('.finder')){
  const card=frame.parentElement
  const link=card.matches('a')?card:card.querySelector('h2 a')
  if(link&&!link.hash)covers.set(link.pathname,frame)
  function aim(e){
   if(reduced.matches)return
   const r=frame.getBoundingClientRect()
   const dx=Math.max(-1,Math.min(1,2*(e.clientX-r.left)/r.width-1))
   const dy=Math.max(-1,Math.min(1,2*(e.clientY-r.top)/r.height-1))
   frame.style.setProperty('--pan-x',(-dx*2.7)+'%')
   frame.style.setProperty('--pan-y',(-dy*2.7)+'%')
   frame.style.setProperty('--aim-x',(dx*5)+'%')
   frame.style.setProperty('--aim-y',(dy*5)+'%')
  }
  card.addEventListener('pointermove',aim,{passive:true})
  card.addEventListener('pointerdown',aim,{passive:true})
  card.addEventListener('pointerleave',()=>{
   for(const key of ['--pan-x','--pan-y','--aim-x','--aim-y'])frame.style.removeProperty(key)
  })
 }
 // Pair just the selected thumbnail and its corresponding detail image.
 function pair(event,url){
  if(!event.viewTransition||!url||reduced.matches)return
  const path=new URL(url).pathname
  const cover=covers.get(path)||(['/','/research','/games'].includes(path)&&document.querySelector('.dossier>figure .zoom'))
  if(!cover||cover.getBoundingClientRect().top>=innerHeight||cover.getBoundingClientRect().bottom<=0)return
  cover.style.viewTransitionName='selected-cover'
  event.viewTransition.finished.finally(()=>cover.style.removeProperty('view-transition-name'))
 }
 addEventListener('pageswap',e=>pair(e,e.activation?.entry?.url))
 addEventListener('pagereveal',e=>pair(e,window.navigation?.activation?.from?.url))
 for(const img of document.querySelectorAll('.finder img,main .zoom img,main .portrait')){
  if(img.complete)continue
  img.classList.add('awaiting-media')
  function ready(){
   img.classList.remove('awaiting-media')
   if(img.naturalWidth&&!reduced.matches)
    img.animate([{opacity:0,filter:'brightness(1.3) saturate(.3)'},{opacity:1,filter:'none'}],{duration:440,easing:'ease-out'})
  }
  img.addEventListener('load',ready,{once:true})
  img.addEventListener('error',ready,{once:true})
 }
 const viewer=modal.querySelector('img')
 let prior=0
 viewer.addEventListener('load',()=>{
  if(!modal.open||reduced.matches)return
  const direction=current===prior?0:current>prior?1:-1
  prior=current
  viewer.animate([{opacity:.25,transform:'translateX('+direction*32+'px) scale(.97)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.16,.72,.24,1)'})
 })
 document.addEventListener('pointerdown',e=>{
  const item=e.target.closest('.finder,.zoom,.actions a,.resources a,.shutter,.trail-end button,.sectiontop a,.study-nav a')
  if(!item||reduced.matches||e.button!==0)return
  item.animate([{scale:'1'},{scale:'.95',offset:.32},{scale:'1'}],{duration:320,easing:'ease-out'})
 },{passive:true})
})()
