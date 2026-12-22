// Original low-resolution landscape. Draw the static layers once per resize.
const scene=document.querySelector('#landscape')
if(scene){
const ctx=scene.getContext('2d'),back=document.createElement('canvas'),front=document.createElement('canvas')
let c,w,h,sx,sy,edge,ground,small,seed,clock=0,phase
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.ceil(a),Math.ceil(b))}
function disk(x,y,r,color){for(let i=-r;i<=r;i++){let d=Math.round(Math.sqrt(r*r-i*i));box(x-d,y+i,d*2+1,1,color)}}
function pine(x,y,size,col){
box(x-size*.012,y-size,size*.03,size,col)
for(let j=1;j<size*.89;j++){
let d=j*(.13+.085*((j%Math.ceil(size*.16))/(size*.16)))+rand()*size*.025
box(x-d,y-size+j,d*2,1,col)
if(rand()<.45)box(x-d-1,y-size+j+1,2*d+2,1,col)
}}
function sprite(rows,x,y,colors,k=1,dir=1){
rows.forEach((row,i)=>[...row].forEach((ch,j)=>{if(colors[ch])box(x+j*k*dir,y+i*k,k,k,colors[ch])}))
}
let daylightLow=1
function paint(light,palette,skyTime){
daylightLow=skyTime.low
phase=light
let r=scene.getBoundingClientRect()
small=r.width<740;w=Math.round(r.width/(small?1.75:2.35));h=Math.round(r.height/(small?1.75:2.35))
if(!w||!h)return
for(let el of [scene,back,front]){el.width=w;el.height=h}
seed=308;c=back.getContext('2d')
sx=Math.round(w*(small?.42:.69));sy=Math.round(h*(.33+.135*daylightLow));edge=Math.round(w*(small?.625:.797));ground=Math.floor(.793*h)
let horizon=Math.round(h*.674),rad=Math.round(h*.105)
let sky=c.createLinearGradient(0,0,0,h)
palette.forEach((v,i)=>sky.addColorStop([0,.18,.36,.48,.64,.68,.84,1][i],v))
box(0,0,w,h,sky)
for(let i=0;i<w*.23;i++)box(rand()*w,rand()*h*.35,1,1,phase==='day'?'#ffffff16':'#fff1d092')
for(let i=0;i<42;i++){
let x=rand()*w,y=(.19+rand()*.34)*h
for(let j=0;j<7;j++)box(x+rand()*42,y+rand()*6,rand()*39+3,1+rand()*1.6,y>h*.38?'#ffc49055':'#d48f9960')
}
let glow=c.createRadialGradient(sx,sy,rad,sx,sy,rad*3.5)
glow.addColorStop(0,phase==='night'?'#85caff71':phase==='day'?'#ffe3a57a':'#ffba5d9c');glow.addColorStop(1,'#ff995500');box(0,0,w,h,glow)
disk(sx,sy,rad,phase==='night'?'#dff4ff':'#fff1ba')
for(let i=0;i<13;i++)box(sx-rad*1.7+rand()*rad*2,sy+rad*(.4+rand()*.7),rand()*rad*2,1,phase==='night'?'#92b3e588':'#ffb775aa')
for(let z=0;z<4;z++){
let col=(phase==='night'?['#414b73','#343e60','#293659','#1c2b46']:phase==='day'?['#828499','#656882','#455671','#273e52']:['#ac6570','#805473','#4c4566','#293854'])[z],noise=0
for(let x=0;x<w;x++){
let d=Math.min(1,Math.abs(x-sx)/(h*.64)),j=x*.041+z*42
noise=noise*.87+rand()*2-1
let y=Math.round(horizon-3-(3-z)*h*.033-d*h*(.07+.04*Math.sin(j)+.018*Math.sin(j*2.6)+.035*Math.sin(j*.51))+noise)
box(x,y,1,Math.max(1,horizon-y),col)
if(z>=2&&rand()<.26)pine(x,y+2,3+rand()*d*9,col)
}}
for(let y=horizon;y<h;y++){
let d=(y-horizon)/(h-horizon)
for(let j=0;j<14;j++)box(rand()*w,y,rand()*21,1,rand()>.5?'#f0a48a40':'#23294844')
for(let j=0;j<3;j++)box(sx+(rand()-.5)*(rad*2+d*25),y,1+rand()*12,1,'#ffda8c90')
}
for(let side of [-1,1])for(let x=0;x<w*.34;x+=2){
let xx=side==1?w-x:x,k=1-x/(w*.34),color='#192d44'
if(side==1&&xx<edge+10)break
box(xx,horizon-1,2,h*.1*k,color);pine(xx,horizon+1,(.04+rand()*.45)*h*k,color)
}
c=front.getContext('2d')
let dark='#0c1928'
for(let x=edge-6;x<w;x++){
let top=ground-Math.floor(Math.max(0,x-edge-26)*.16+rand()*2)
if(x<edge+27)top=ground
box(x,top,1,h,dark)
box(x,top,1,rand()*2+1,phase==='night'?'#59617f':'#d88a52')
if(x>edge+25&&rand()<.32)box(x,top-rand()*6,1,7,dark)
}
for(let j=0;j<29;j++)box(edge-5+rand()*32,ground+rand()*9+3,rand()*16,rand()*11,rand()<.4?'#172d39':dark)
for(let j=0;j<9;j++)box(edge-6+rand()*10,ground+5+j*3,9,5,'#0c1928')
for(let j=0;j<24;j++)pine(w-rand()*(w-edge)*.53,ground,h*(.26+rand()*.59),j<10?'#152738':dark)
pine(w-4,ground,h*.94,dark)
if(!small){
for(let x=0;x<w*.59;x+=3){
let k=1-x/(w*.59)
pine(x,h+8,(.15+rand()*.88)*k*h+rand()*12,dark)
}
let shade=c.createLinearGradient(0,0,w,0)
shade.addColorStop(0,'#0c1928');shade.addColorStop(.32,'#0c1928fa');shade.addColorStop(.46,'#0c1928e8');shade.addColorStop(.62,'#0c192800')
box(0,0,w,h,shade)
}
for(let j=0;j<90;j++)box(rand()*w,h-1-rand()*6,rand()*6,7,dark)
}
// Three-quarter back view, camera raised toward the sun.
const atlas=new Image()
let pose=0
function photographer(t){
 if(!atlas.naturalWidth)return
 const height=Math.round(h*(small?.303:.245)),scale=height/48
 const left=edge-7
 const wind=Math.round(1+Math.sin(t*2.1+.33*Math.sin(t*4)))
 // Keep both heels planted. Shadows shorten at noon and cool after sunset.
 const len=phase==='night'?6:Math.round(6+daylightLow*7)
 box(left+8*scale,ground,8*scale,1,'#312333')
 box(left+19*scale,ground,len*scale,1,phase==='night'?'#171931':'#392934')
 box(left+21*scale,ground+1,(len-2)*scale,1,'#211d29')
 c.imageSmoothingEnabled=false
 c.drawImage(atlas,pose*38,wind*48,38,48,left,ground-height+Math.round(scale),Math.round(38*scale),height)
}

function draw(t,event,busy){
clock=t
c=ctx;c.drawImage(back,0,0)
if(!busy)for(let i=0;i<(small?1:2);i++){
let x=sx+h*([-.45,-.29,-.09,.11,.22,-.24][i]+.05*Math.sin(clock*.53+i)),y=h*([.43,.32,.23,.35,.19,.52][i]+.022*Math.cos(clock+i))
let k=i===1&&!small?2:1
sprite(['      b','    bbb    t','  bbbbbbb tt',' aybbbbbbtt','  aaaaaa  tt','     a     t'],x,y,{a:'#ffd482',y:'#fff6c8',b:'#192c44',t:'#b73732'},k)
}
for(let i=0;i<26;i++)box(sx+Math.sin(t+i*17)*h*.102,h*.68+i*h*.009,4+i%8,1,'#fff1b879')
if(event!==null){
 let k=small?1:2,u=sx+h*(.32-.65*event)-12*k,v=h*(.27-.105*Math.sin(event*Math.PI))
 for(let i=0;i<15;i++){
 let a=u+i*3*k,b=v+Math.sin(t+i)*5*k
 box(a,b,1,1,'#fff2c1')
 if(i%4===0){box(a-1,b,3,1,'#ffda74');box(a,b-1,1,3,'#ffda74')}
 }
 sprite(['          ww','       wwww         y','    yyyyyyyyy     yy','  yywyyyyyyyyyy  yyy',' yxwyyyyyyyyyyyyyyyy',' yyyyyyyyyyyyyy  yyy','  wwwwwwwwww      yy','     wwwyy         y','         yy'],u,v,{y:'#ffba39',w:'#fff7c3',x:'#142235'},k)
}
}
function foreground(t){
c.drawImage(front,0,0)
photographer(t)
for(let i=0;i<(phase==='night'?15:5);i++){
let x=edge+Math.cos(i*68)*h*.34+Math.sin(clock+i)*4,y=ground-10+Math.sin(i*58)*h*.17+Math.cos(i+clock)*4
if(x<w&&y<h)box(x,y,1,1,'#ffda89')
}
}
const redraw=daylight.attach(scene,paint,draw,()=>({x:sx/w,y:sy/h,d:.24}),foreground)
atlas.onload=redraw
atlas.src='/photographer.png'
let shooting=false
scene.takePhoto=(capture,reduced)=>{
 if(shooting)return
 shooting=true
 const start=performance.now(),last=7
 let captured=false
 function step(now){
  const ms=now-start
  const progress=reduced||!captured&&ms>=360?1:Math.min(1,ms/360,Math.max(0,(1030-ms)/400))
  const next=Math.round(last*progress*progress*(3-2*progress))
  if(next!==pose){pose=next;redraw()}
  if(!captured&&progress===1&&(reduced||ms>=450)){
   captured=true
   capture()
  }
  if(reduced||captured&&pose===0){
   shooting=false
   if(reduced){pose=0;redraw()}
  }else requestAnimationFrame(step)
 }
 step(start)
}
}
