// Draw section scenes at a fixed pixel height. Keep the action to the right of the copy.
;(()=>{
 const mast=document.querySelector('.mast')
 if(!mast)return
 const kind=document.body.dataset.section
 const city=kind==='games',sea=kind==='poems',lake=kind==='photos',books=kind==='publications',science=kind==='research'||books
 const canvas=document.createElement('canvas'),bg=document.createElement('canvas')
 canvas.className='horizon';canvas.setAttribute('aria-hidden','true')
 mast.prepend(canvas)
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
   for(let k=0;k<2;k++)for(let a=0;a<w;){
    let b=7+Math.floor(rand()*14),top=65+19*k-Math.floor(rand()*23)
    if(Math.abs(a-x)<21)top+=12
    const color=k?ink:'#25364d'
    rect(a,top,b,110-top,color);rect(a+3,top-3,Math.floor(b/2),3,color)
    if(rand()<.26){rect(a+3,top-12,1,12,color);point(a+3,top-12,'#fa8465')}
    for(let j=2;j<b-2;j+=4)for(let v=top+4;v<109;v+=5)if(rand()<.52){
     rect(a+j,v,2,2,rand()<.43?'#ffc78b':'#8b7778')
     if(k&&rand()<.2)windows.push([a+j,v,rand()*7])
    }
    a+=b+1
   }
  }
  shade=c.createLinearGradient(0,0,w,0)
  shade.addColorStop(0,ink);shade.addColorStop(compact?.29:.1,ink)
  shade.addColorStop(compact?.52:.34,'#0c1928cc');shade.addColorStop(compact?.72:.55,'#0c192800')
 }
 function fish(a,b,k,golden){
  const col=golden?'#ffd256':'#233854'
  rect(a,b,k*9,k*3,col);rect(a+k*2,b-k,k*4,k*5,col)
  rect(a+9*k,b+k,k*2,k,col);rect(a+11*k,b-k,k*2,k*5,golden?'#fff2a3':'#e77454')
  rect(a+k,b+k,k,k,cream);rect(a+k,b+3*k,k*5,k,'#ffc87e')
 }
 function gull(a,b,t,col){
  let v=Math.round(Math.sin(t*3)*2)
  for(let d of [-1,1]){line(a,b,a+3*d,b-1+v,col);line(a+3*d,b-1+v,a+5*d,b+v,col)}
 }
 function draw(t,event,busy){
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
   for(let [u,v,n] of windows)if(Math.sin(t+n)>.4)rect(u,v,2,2,'#78a7b5')
   rect(0,91,w,3,ink)
   for(let i=0;i<w;i+=44)rect(i,92,4,18,ink)
   let train=w-(t*15)%(w+82)
   for(let j=0;j<3;j++){
    let u=train+j*26
    rect(u,83,25,8,'#bb5347');rect(u+1,82,23,1,'#fed797')
    for(let i=2;i<23;i+=4)rect(u+i,84,3,3,cream)
    rect(u,89,25,1,'#ffb468')
   }
   if(!busy)for(let i=0;i<2;i++)fish(x-32+i*21+6*Math.cos(t*.63+i),27+i*4+3*Math.sin(t+i),1,false)
  }
  if(lake){
   if(!busy)for(let i=0;i<2;i++)gull(w-((t*4+i*11)%(w*.62)),44+Math.sin(i*.8)*6+Math.cos(t+i),t+i,ink)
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
   if(!busy)for(let i=0;i<2;i++)gull(x-28+i*12+Math.sin(t*.65+i)*5,27+i*4+Math.cos(t+i),t+i,cream)
  }
  if(special){
   let u=x+(event-.5)*Math.min(149,w*.51),v=35-12*peak
   if(city)fish(u,v,2,true)
   else if(sea){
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
  rect(0,0,w,H,shade)
 }
 function treeFixed(u,v,h){
  rect(u,v-h,2,h,ink)
  for(let j=0;j<h*.85;j++){let z=Math.ceil(j*(.09+.01*(j%9)));rect(u-z,v-h+j,2*z+1,1,ink)}
 }
 daylight.attach(canvas,setup,draw,()=>({x:x/w,y:y/H,d:.26}))
})()
