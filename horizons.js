// Draw section scenes at a fixed pixel height. Keep the action to the right of the copy.
;(()=>{
 const mast=document.querySelector('.mast')
 if(!mast)return
 const kind=document.body.dataset.section
 const city=kind==='games',sea=kind==='poems',lake=kind==='photos',books=kind==='publications',science=kind==='research'||books
 const canvas=document.createElement('canvas'),bg=document.createElement('canvas')
 canvas.className='horizon';canvas.setAttribute('aria-hidden','true')
 mast.prepend(canvas)
 const terrain=document.createElement('canvas'),towers=document.createElement('canvas'),near=document.createElement('canvas')
 const ctx=canvas.getContext('2d'),H=110,ink='#0c1928',cream='#ffecb2',gold='#ffb973'
 let c,w,x,y,p,seed,r,stars,water,shade,windows,night,compact
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const rect=(a,b,d,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(a),Math.round(b),d,h)}
 const point=(a,b,col)=>rect(a,b,1,1,col)
 function line(a,b,d,e,color,n=1){
  const steps=Math.max(1,Math.ceil(Math.max(Math.abs(a-d),Math.abs(b-e))))
  for(let i=0;i<=steps;i++)rect(a+(d-a)*i/steps,b+(e-b)*i/steps,n,n,color)
 }
 function disc(a,b,size,color){for(let j=-size;j<=size;j++){let u=Math.round(Math.sqrt(size*size-j*j));rect(a-u,b+j,2*u+1,1,color)}}
 function star(a,b,color){rect(a-1,b,3,1,color);rect(a,b-1,1,3,color)}
 function tree(a,b,size,color){
  rect(a-1,b-size,2,size,color)
  for(let j=1;j<size*.86;j++){let u=Math.round(j*(.09+.08*(j%8)/8)+rand());rect(a-u,b-size+j,1+2*u,1,color)}
 }
 function setup(phase,palette,skyTime){
  const bounds=canvas.getBoundingClientRect()
  compact=mast.clientWidth<650
  w=Math.max(170,Math.round(bounds.width/bounds.height*H))
  canvas.width=bg.width=w;canvas.height=bg.height=H;c=bg.getContext('2d')
  seed=books?155:city?271:sea?317:lake?95:24
  night=phase==='night';p=palette
  x=Math.round(w*(compact?.72:.61));y=Math.round(29+18*skyTime.low)
  r=compact?9:13
  const sky=c.createLinearGradient(0,0,0,H)
  ;[0,.23,.45,.59,.71,.74,.9,1].forEach((v,i)=>sky.addColorStop(v,p[i]))
  rect(0,0,w,H,sky)
  const haze=c.createRadialGradient(x,y,1,x,y,44)
  haze.addColorStop(0,night?'#a9efff65':'#ffdc7f85');haze.addColorStop(1,'#fff4b200')
  rect(0,0,w,H,haze)
  disc(x,y,r,night?'#d8eff4':cream)
  if(night||books)disc(x-5,y-4,r-1,night?'#253858':p[2])
  stars=Array.from({length:Math.ceil(w*.29)},()=>[rand()*w,5+rand()*35,rand()*7])
  water=[];windows=[]
  terrain.width=towers.width=near.width=w;terrain.height=towers.height=near.height=H
  c=terrain.getContext('2d')
  const horizon=sea?75:lake?72:88
  for(let k=0;k<(sea?1:3);k++){
   let noise=0
   for(let a=0;a<w;a++){
    noise=noise*.78+rand()*2-1
    let top=sea?72+Math.sin(a*.066)*3:Math.round(horizon-(3-k)*5+Math.sin(a*.058+k*3)*5+Math.sin(.15*a+k)*2+noise)
    let col=(night?['#313f62','#263452','#15243e']:['#6d6981','#455472','#233953'])[k]
    rect(a,top,1,horizon-top+2,col)
    if(!city&&!sea&&k===2&&rand()<.28)tree(a,top+2,3+rand()*8,col)
   }
  }
  if(sea||lake){
   for(let i=0;i<220;i++)water.push([rand()*w,horizon+2+rand()*33,1+Math.floor(rand()*12),rand()*7])
  }else rect(0,86,w,24,ink)
  if(city){
   // Distant skyline, occupied towers, then rooftops in front of the viaduct.
   for(let k=0;k<2;k++)for(let a=0;a<w;){
    if(k&&a===0)c=towers.getContext('2d')
    const b=9+Math.floor(rand()*14),top=54+16*k-Math.floor(rand()*26)+(Math.abs(a-x)<23?19:0)
    const body=k?'#171e39':night?'#273357':'#4a4866',accent=rand()<.5?'#54d3df':'#ed73ab'
    rect(a,top,b,H-top,body);rect(a+2,top-3,b-6,3,body)
    rect(a+1,top,2,H-top,k?'#24294a':'#383955')
    if(rand()<.36){rect(a+4,top-13,1,11,body);point(a+4,top-13,'#ff8f96')}
    if(k||rand()<.52)rect(a+1,top,b-2,1,accent+'98')
    if(k&&rand()<.65){
     rect(a+b-4,top+2,3,15,accent+'50')
     rect(a+b-3,top+2,1,13,accent)
    }
    for(let j=3;j<b-4;j+=4)for(let v=top+4;v<106;v+=5){
     if(rand()<.74)windows.push([a+j,v,rand()*6,rand()<.45?accent:'#ffcb95',k])
    }
    a+=b+2
   }
   c=near.getContext('2d')
   for(let a=w-14,i=0;a>-24;a-=58+Math.floor(rand()*26),i++){
    const top=65+Math.floor(rand()*14),b=17+Math.floor(rand()*12),neon=i%2?'#e672ae':'#66cbd4'
    rect(a,top,b,110-top,ink);rect(a-1,top,b+2,2,'#202940')
    rect(a+3,top-4,8,4,ink);rect(a+6,top-12,1,9,ink)
    for(let j=4;j<b-3;j+=5)for(let v=top+6;v<105;v+=6)rect(a+j,v,2,3,rand()<.32?'#675472':'#192a43')
    rect(a-3,top+4,7,19,'#322240');rect(a-2,top+5,5,17,neon+'50')
    for(let v=0;v<3;v++){
     rect(a-1,top+7+5*v,3,1,neon);point(a+v-1,top+8+5*v,neon);rect(a-1,top+9+5*v,3,1,neon)
    }
   }
  }
  shade=c.createLinearGradient(0,0,w,0)
  shade.addColorStop(0,ink);shade.addColorStop(compact?.29:.1,ink)
  shade.addColorStop(compact?.52:.34,'#0c1928cc');shade.addColorStop(compact?.72:.55,'#0c192800')
 }
 function gull(a,b,t,col){
  let v=Math.round(Math.sin(t*3)*2)
  for(let d of [-1,1]){line(a,b,a+3*d,b-1+v,col);line(a+3*d,b-1+v,a+5*d,b+v,col)}
 }
 function draw(t,event,busy,air){
  c=ctx;c.drawImage(bg,0,0)
  let special=event!==null,peak=special?Math.sin(event*Math.PI):0
  const a=Math.round(w*(compact?.84:.78))
  for(let [u,v,n] of stars){
   let b=Math.sin(t*1.6+n)
   if(b>.82&&n<.44)star(u,v,cream)
   else if(b>-.1)point(u,v,'#faf3d8aa')
  }
  for(let i=0;i<9;i++){
   let u=((t*(.8+i%3*.45)+i*73)%(w+56))-46,v=36+(i*17)%22
   rect(u,v,17+i,1,'#fff6dc44');rect(u+7,v-1,10+i,1,'#fff6dc33')
  }
  if(lake&&(night||special)){
   const factor=special?peak:.26
   for(let u=Math.floor(w*.28);u<w;u++){
    let v=33+8*Math.sin(u*.045+t*.42)+4*Math.sin(u*.094-t*.63)
    c.globalAlpha=factor*(.44+.16*Math.sin(u*.27+t))
    rect(u,v-9,1,12,'#65eccf');rect(u,v-19,1,10,'#aa9af3');rect(u,v+3,1,2,'#b6ffdf')
   }
   c.globalAlpha=1
  }
  if(city&&special){
   c.globalAlpha=peak*.36;rect(0,0,w,H,night?'#8d407b':'#151533');c.globalAlpha=1
  }
  if(lake&&!busy)for(let i=0;i<2;i++)gull(w-((t*4+i*11)%(w*.62)),44+Math.sin(i*.8)*6+Math.cos(t+i),t+i,ink)
  if(sea&&!busy)for(let i=0;i<2;i++)gull(x-28+i*12+Math.sin(t*.65+i)*5,27+i*4+Math.cos(t+i),t+i,cream)
  if(special&&!city&&!lake){
   let u=x+(event-.5)*Math.min(149,w*.51),v=35-12*peak
   if(sea){
    for(let j=0;j<5;j++){rect(u+j*2,v+j,2,4,'#fff5d8');rect(u+8+j*2,v+4-j,2,4,'#fff5d8')}
    rect(u,v+5,18,5,'#fbeace');rect(u+8,v+6,3,2,'#bc4d4a')
   }else if(science){
    for(let j=0;j<5;j++){
     let b=x+49-j*21-event*74,d=8+event*42+14*Math.sin(j*5)
     line(b,d,b+11,d-6,'#ffdfa674');star(b,d,cream)
    }
   }
   for(let i=0;i<11;i++)star(u+Math.sin(i*7)*32,v+Math.cos(4*i+t)*10,cream)
  }
  if(air)air()
  c.drawImage(terrain,0,0)
  for(let [u,v,len,n] of water)rect(u+Math.sin(t+n)*4,v,len,1,Math.sin(n+t)>.4?'#ffe3b950':'#19345057')
  if(sea||lake)for(let j=0;j<23;j++)rect(x+Math.sin(t*1.3+j*47)*(7+j*.29)-3,76+j,3+j%8,1,'#ffe2aa98')
  if(science){
   for(let i=0;i<7;i++)treeFixed(w-i*4,91,10+(i*17)%37)
   disc(a,70,16,ink);rect(a-16,69,33,25,ink);rect(a-20,69,41,3,ink)
   rect(a-12,77,25,4,gold)
   for(let j=-9;j<13;j+=5)rect(a+j,77,1,4,ink)
   let angle=.78+Math.sin(t*.46)*.22
   let tx=a-24*Math.cos(angle),ty=59-24*Math.sin(angle)
   line(a-2,59,tx,ty,ink,5);rect(tx-2,ty-1,7,7,ink);rect(tx-2,ty,2,3,cream)
   if(books){
    for(let i=0;i<3;i++){let u=a-48-i*12+Math.sin(t+i)*3,v=46-i*7+Math.cos(t+i)*4;rect(u,v,6,8,cream);rect(u+1,v+2,4,1,'#936451');rect(u+1,v+4,3,1,'#936451')}
   }
  }
  if(city){
   for(const layer of [0,1]){
    if(layer)c.drawImage(towers,0,0)
    for(const [u,v,n,color,k] of windows){
     if(k!==layer)continue
     const delay=(u/w)*.31+n*.013
     const on=special&&event>delay&&event<delay+.5
     const lit=on?event>delay+.13:Math.sin(n+t*.24+Math.floor(u/30)*.7)>(night?-.15:.62)
     if(!lit)continue
     c.globalAlpha=on?1:k?.82:.48
     rect(u,v,2,2,on?(v%3?'#65ecf2':'#fa82bf'):color)
     }
    c.globalAlpha=1
   }
   rect(0,91,w,4,ink);rect(0,91,w,1,'#647394')
   for(let i=0;i<w;i+=44){rect(i,94,4,16,ink);rect(i-2,94,8,3,ink)}
   const train=Math.round(w-(t*16)%(w+86))
   for(let j=0;j<3;j++){
    const u=train+j*26
    rect(u,83,25,7,'#57436a');rect(u+1,82,23,1,'#bc95bf')
    rect(u,84,25,4,'#212947')
    for(let i=2;i<23;i+=4)rect(u+i,85,3,2,i===14?'#559cb5':'#a2e3ea')
    rect(u,88,25,1,'#ef82a9');rect(u+2,90,20,1,ink)
    if(!j){rect(u-2,86,3,4,'#745577');rect(u-2,87,2,1,cream)}
   }
   c.drawImage(near,0,0)
  }
  if(lake){

   for(let i=0;i<68;i++)rect(a-17+i,96+Math.round(Math.sin(i*.14)*3),1,22,ink)
   line(a,80,a-7,100,ink,2);line(a,80,a+8,100,ink,2);rect(a-5,75,12,7,ink);rect(a-10,76,6,5,ink);point(a+4,76,gold)
   treeFixed(a+24,99,43);treeFixed(a+38,101,54)
  }
  if(sea){
   const sweep=Math.sin(t*.55)
   c.fillStyle='#ffedb336';c.beginPath();c.moveTo(a,49);c.lineTo(a-122,51+18*sweep);c.lineTo(a-122,65+18*sweep);c.fill()
   for(let i=0;i<38;i++)rect(a-19+i,83-Math.round(8*Math.sin(i*.08)),1,29,ink)
   rect(a-5,53,11,27,'#fff1cf');rect(a-5,59,11,7,'#be584e');rect(a-7,52,15,3,ink);rect(a-4,46,9,6,gold)
   rect(a-6,44,13,2,ink);rect(a-3,42,7,2,ink);rect(a,39,1,4,ink)

  }
  rect(0,0,w,H,shade)
 }
 function treeFixed(u,v,h){
  rect(u,v-h,2,h,ink)
  for(let j=0;j<h*.85;j++){let z=Math.ceil(j*(.09+.01*(j%9)));rect(u-z,v-h+j,2*z+1,1,ink)}
 }
 daylight.attach(canvas,setup,draw,()=>({x:x/w,y:y/H,d:.26,radius:r}))
})()
