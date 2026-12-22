// Scene clock shared by the lake and the section landscapes.
const daylight=(()=>{
const palettes={
 dawn:['#0c1928','#464774','#bd7785','#ffac84','#ffdda3','#cc8585','#674f73','#313451'],
 day:['#0c1928','#235779','#5594b2','#94bed0','#ffe6b7','#73a3b1','#30536c','#193043'],
 dusk:['#0c1928','#384369','#916382','#ed896e','#ffbd79','#d87965','#663f62','#302f50'],
 night:['#0c1928','#132345','#24385c','#424e78','#826d90','#354d70','#1a344c','#101e30']
}
const wild={
 fox:['   r   r','   rrorrr','   rbrrrb       ww','  rrrroro      wwr',' bwwwwworrrrr rro','    wwwrrrorrrro','     wrrrrroooo','     orr  oro','     b b  b b'],

 hare:[' w  w',' aw w',' aww','  www',' wbwww',' wwwawwww','  awwwwwww','   awwaawww w','  www  wwww'],
 deer:['   o o   o','  o o o o','   oo oo',' r  ooo  r','  rrrrrrr','  rrbrro',' bwwrrro','  wwrrro','    wrrro','    wrrrrrrrrrrr w','    wrrlrrrlrrrrrw','    wrrrrlrrrrroo','     wwrrrrrrrroo','     ooowwwwwrro','     o o     oro','     o o     o o','     b b     b b'],
 squirrel:['         rrrr',' r  r   rroorr',' rrrr   ro  rr',' rbrrr  ro  r','rrwrrr  rro','  wwwrr  rr','  rwwrrrrr','   wrrrrr','  bb   bb'],

}
// Separate wing poses keep the primaries folded on the upstroke.
// Both birds fly left in profile, with the far wing behind the body.
const owlWings=[
 ['           l','         llc','        lccu','       lcccub','      lccucub','     lccucub','    lkkcuubb','   lkckcuub','  lkckcuub',' lkckuuub','lkccuubb','ccuubb','uubb'],
 ['            lll','         lllccu','       llccccuub','     llkccucub','   llkccucuubb',' llkkccucuub','lkkcucuubb','cccuuubb','uuubb'],
 ['     lllllllll','  lllkcccccccuub','llkkkccuucucuub','kkccuucuububb','ccuuuubbb b','uuubb'],
 ['llllll','kkkccclll','ucckcccucll','buuccucuuccl',' bbuucbuucuul','    bbuubbuub','       bb  bb'],
 ['llll','kkkkll','uccckkl','buucuccl',' buucuccl','  bbuucuc','    buubuc','     bubub','      b b'],
 ['llll','kkkcll','uccckcll','buccucccll',' buuccucucl','   bbuubuucb','      bb bb']
]
const heronWings=[
 ['          w','        ww','       www w','      wwwww','     wwwww w','    wwwwwww','    wwwwwwa','   wwwwwwaa','   wwwwawa','  wwwwwaaa','  wwwwawa',' wwwwwaa',' wwwwaa','wwwwaa','wwwaa','aaa'],
 ['           www','        wwwww','      wwwwwwww','    wwwwwwwa','   wwwwwwwwwa','  wwwwwawaaa','  wwwwwwaaa',' wwwwwaaa','wwwwaaa','wwaaa'],
 ['      wwwwwwww','   wwwwwwwwwwwaa',' wwwwwwwwwawaaa','wwwwwwwaaaaaa','wwwwaaaaaa','aaaaa'],
 ['wwwwwwwww',' wwwwwwwwww',' wwwwwawwwwww','  wwwwaawwaaa','   wwaa aaaaaa','    aaa   aa'],
 ['wwwwww',' wwwwww','  wwwwww','  wwwwwwa','   wwwwwa','   wwwwawa','    wwwawa','     wwaaa','      wa a','       a'],
 ['wwww','wwwww',' wwwwa',' wwwwa','  wwwa','  wwaa','   waa','   w a']
]
function flight(ctx,animal,p,cx,cy,night){
 const owl=animal==='owl'
 const ink=owl
  ?{w:'#b7a6a0',b:'#161d32',c:'#534759',k:'#776172',u:'#303049',l:'#98808a',y:'#d59b60'}
  :{w:night?'#b6cadb':'#fff9e1',a:night?'#8ca7c0':'#c0d5e4',s:'#657e9c',b:'#192036',y:night?'#c59c6e':'#ffb331'}
 const phase=(p*(owl?10:8))%1
 const beat=owl?[2,2,2,2,1,0,0,1,2,3,4,4,5,3,2,2]:[2,1,0,0,1,2,3,4,4,5,5,3]
 const f=beat[Math.floor(phase*beat.length)]
 const x=Math.round(cx),y=Math.round(cy+Math.sin(phase*2*Math.PI)*1.4)
 function mark(rows,dx,dy,flip=1,shade=false){
  rows.forEach((row,i)=>{
   for(let j=0;j<row.length;j++){
    const key=row[j]
    if(key===' ')continue
    ctx.fillStyle=ink[shade?(key==='w'?'a':'s'):key]
    ctx.fillRect(x+dx+j*flip,y+dy+i,1,1)
   }
  })
 }
 if(owl){
  const far=[
   ['     k','    kc','   kccu','  kccu',' cccuu',' ccuu',' ccuu','ccuu','cuu'],
   ['    kkk','   cccu','  cccuu',' cccuu','cccuu','cuuu'],
   ['  ccccccc',' cccuuuu','ccuuuu'],
   ['cccccc',' ucccu','  uuuu'],
   ['ccccc',' ccccu',' cccuu',' ccuu',' cuu',' uu',' u'],
   ['ccccc',' cccu',' ccuu',' cuu',' uu']
  ]
  mark(far[f],-4,[-10,-7,-4,0,0,0][f])
  mark(['    kkkk','  kkkkkcc',' kwwwlkccc',' wyywwckcckkk',' wbbwwcclkkkkccc','ywbbwlccckkcccccccuuu','y wwwlkkcccucuccuuccuu','  lwlllkcccuuuuu  uuuub','   kllklklcuuu     bbb','     cclccuu','       uu'],-11,-6)
  mark(owlWings[f],-3,[-12,-8,-4,-2,-1,-1][f])
 }else{
  const lift=[-14,-9,-4,0,0,0][f]
  const far=[
   ['s','sa','saa','saaa','saaaa','saaaaa','saaaaa',' saaaaa',' saaaaa','  saaaa','  saaaaa','   saaaa'],
   ['ss',' saa',' saaaa','  saaaa','  saaaaa','   saaaa','   saaaaa','    saaaa'],
   ['  ssaaa','  ssaaaaa','   ssaaaaa','    sssaaa'],
   ['   aaaaaa','  aaaaa',' saaaa','ssaa','ss'],
   ['   aaa','   aaa','  aaaa','  aaass','  aaas','  aas',' saas',' sas',' ss'],
   ['   aaaa','  aaaa','  aaas','  aas','  as','  s']
  ]
  mark(far[f],-4,[-11,-7,-3,0,0,0][f])
  mark(['       www','      wwbww','yyyyyywwwwa','     y  swa','        awa','       wwa   wwwwwww','       wwwwwwwwwwwwwwa','        wwwwwwwwwwwwaabbbbbbb','         aawwwwwaaass   bbbbbbb','           aaaaaa'],-14,-6)
  mark(heronWings[f],-1,lift)
 }
}




// A pair of swallows glide between strokes. Bats bank and dart in shorter arcs.
function flock(c,bat,p,x,y,h){
 for(let i=0;i<2;i++){
  const t=p*Math.PI*2,beat=Math.sin((bat?33:18)*t+i)
  const u=Math.round(x+i*20+Math.cos(t*2+i)*4)
  const v=Math.round(y+(i?6:-5)+Math.sin(t*(bat?4:1)+i)*h*(bat?.045:.023))
  c.fillStyle=bat?'#151a32':'#1f3046'
  c.fillRect(u-2,v,5,2)
  if(bat){c.fillRect(u-2,v-1,1,1);c.fillRect(u,v-1,1,1)}
  else{c.fillRect(u+3,v-1,2,1);c.fillRect(u+3,v+2,2,1);c.fillRect(u-3,v,1,1)}
  for(let j=1;j<=7;j++){
   const lift=Math.round((bat?beat:Math.max(-.1,beat))*j*.58)
   const depth=bat?Math.round((7-j)*.42)+(j===2||j===5?1:0):j<4?2:1
   for(const side of [-1,1])c.fillRect(u+side*j,v-lift-Math.round(Math.sin(j*.48)*2),1,Math.max(1,depth))
  }
 }
}
function visitor(c,time,p,kind,home,focus,variant){
 const {width:w,height:h}=c.canvas
 const scale=home&&h>175&&kind!=='ground'?2:1
 const night=time.light==='night'
 const twilight=time.light==='dawn'||time.light==='dusk'
 const woodland=twilight?['fox','deer','hare']:time.type==='snow'?['hare','hare','fox']:night?['fox','fox','hare']:['fox','squirrel','hare']
 const flying=night?'owl':'bird'
 const animal=kind==='ground'?woodland[variant]:kind==='flock'?(night||time.light==='dusk'?'bat':'swallow'):flying
 const palette={l:'#ffcf8a',w:'#fff4d9',a:'#a7bdc6',b:'#142239',o:'#813935',r:'#ed7938',y:'#ffbc47'}
 const put=(x,y,col)=>{c.fillStyle=palette[col];c.fillRect(Math.round(x),Math.round(y),scale,scale)}
 let x=focus*w+h*(.4-.8*p),y=h*(.27-.09*Math.sin(p*Math.PI))
 if(kind==='ground'){
  const small=focus<.55
  const edge=Math.round(w*(small?.625:.797))
  const progress=Math.min(1,p*3.3,(1-p)*3.3)
  const travel=progress*progress*(3-2*progress)
  const perch=edge+Math.round(h*(small?.303:.245)*.54)
  const width=animal==='fox'||animal==='deer'?18:animal==='squirrel'?14:13
  x=Math.round(w+(perch-w)*travel)
  const step=Math.abs(Math.sin(p*(animal==='hare'?46:65)))
  const feet=Math.floor(h*.793)-Math.floor(Math.max(0,x+6-edge-26)*.16)
  y=feet-wild[animal].length-(progress<1?Math.round(step*(animal==='hare'?3:1)):0)
  c.fillStyle='#372c40';c.fillRect(x+3,feet,width-6,1)
  if(night)Object.assign(palette,{w:'#b7bdce',r:'#bb6644',o:'#673646'})
  if(p>.696)x+=width-1
 }else{
  const arc=Math.sin(p*Math.PI)
  if(animal==='owl'){
   x=focus*w+h*(.24-.48*p)
   y=h*(.175+.10*arc)
  }else{
   y=h*(.31-.115*arc)
  }
  c.save()
  c.globalAlpha=Math.min(1,p*12,(1-p)*12)
  if(animal==='bat'||animal==='swallow')flock(c,animal==='bat',p,x,y,h)
  else flight(c,animal,p,x,y,night)
  c.restore()
  return animal
 }
 wild[animal].forEach((row,i)=>[...row].forEach((key,j)=>{
  if(key===' ')return
  const wind=animal==='fox'&&j>12?Math.sin(25*p)*(j-12)*.32:0
  put(x+j*scale*(kind==='ground'&&p>.696?-1:1),y+(i+Math.round(wind))*scale,key)
 }))
 return animal
}
// No network or location reads. Use a shared three-hour forecast for every banner.
function conditions(date=new Date()){
 const hour=date.getHours()+date.getMinutes()/60
 const day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
 const season=Math.floor((date.getMonth()+1)%12/3)
 const span=[5,6.4,7.4,5.9][season],rise=12-span,set=12+span
 const points=[[0,'night'],[rise-1,'night'],[rise+.18,'dawn'],[rise+2,'day'],[set-2,'day'],[set-.2,'dusk'],[set+1,'night'],[24,'night']]
 const index=points.findIndex(q=>q[0]>hour)
 const [a,from]=points[index-1],[b,to]=points[index]
 const blend=(hour-a)/(b-a)
 const light=blend<.5?from:to
 const palette=palettes[from].map((col,i)=>{
  const other=palettes[to][i]
  const mixed=[1,3,5].map(j=>Math.round(parseInt(col.slice(j,j+2),16)*(1-blend)+parseInt(other.slice(j,j+2),16)*blend))
  return 'rgb('+mixed.join(',')+')'
 })
 const low=light==='night'?.34+.45*Math.abs(hour-12>0?24-hour:hour)/8:Math.min(1,Math.abs(hour-12)/span)
 const seed=(day*8+Math.floor(hour/3))*12.9898
 const roll=Math.sin(seed)*43758.5453%1
 const weather=['snow','rain','rain','leaves'][season]
 const type=Math.abs(roll)<.38?'clear':Math.abs(roll)<.58?'mist':Math.abs(roll)<.9?weather:['mist','petals','mist','rain'][season]
 return {light,palette,low,type,wish:date.getMinutes()===11&&date.getHours()%12===11}
}
function atmosphere(canvas,time,t,event,variant){
 const {light,type}=time,w=canvas.width,h=canvas.height
 const c=canvas.getContext('2d'),night=light==='night'
 const home=canvas.id==='landscape'
 const left=home?(Number(canvas.dataset.focus)<.55?0:.44):.32
 const dot=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),a,b)}
 c.save()
 const wet=type==='rain'||type==='snow'
 if(type!=='clear'){
  const veil=c.createLinearGradient(0,0,w,0)
  veil.addColorStop(left,'#354a6400')
  veil.addColorStop(1,wet?'#43577149':'#8eaab01b')
  dot(0,0,w,h,veil)
 }
 if(type==='mist'||wet){
  for(let i=0;i<3;i++){
   const y=h*(.49+i*.08),x=w*(.69+.15*Math.sin(t*.11+i*8))
   c.save();c.translate(x,y);c.scale(w*.31,h*.085)
   const g=c.createRadialGradient(0,0,0,0,0,1)
   g.addColorStop(0,type==='mist'?'#e2efff52':'#abbdd424');g.addColorStop(1,'#d2dfee00')
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
 }
 if(wet||type==='leaves'||type==='petals'){
  const rain=type==='rain'
  const n=Math.floor(w*h/(rain?630:wet?1200:3900))
  for(let i=0;i<n;i++){
   const z=(i*31%43)/43
   const y=((i*71.5+t*(rain?112+90*z:9+14*z))%(h+10))-5
   const x=((i*137.53+(rain?-y*.27:Math.cos(t*1.6+i)*6+t*4))+w*3)%w
   if(x<w*left)continue
   c.globalAlpha=(.25+z*.55)*Math.min(1,(x/w-left)*6)
   if(rain){dot(x,y,1,2,'#b9dafa');dot(x-1,y+2,1,2,'#b9dafa')}
   else if(wet)dot(x,y,z>.8?2:1,1,'#f0fbff')
   else{dot(x,y,2,1,type==='leaves'?'#ffb440':'#ffdada');dot(x+1,y+1,1,1,type==='leaves'?'#d86036':'#ff9baa')}
  }
 }
 c.globalAlpha=1
 if(event!==null){
  const peak=Math.sin(Math.PI*event),cx=Number(canvas.dataset.focus||.65)*w
  const stars=time.wish||night||type==='snow'||variant===2
  if(stars){
   canvas.dataset.effect='stars'
   // A small constellation draws itself above the horizon.
   const pts=[[0,0],[9,-6],[18,-2],[26,-6],[34,-2],[29,6],[18,-2]]
   const s=h/140
   for(let i=0;i<pts.length;i++){
    const x=cx+(pts[i][0]-17)*s,y=h*.129+pts[i][1]*s
    c.globalAlpha=peak
    if(i){
     const x0=cx+(pts[i-1][0]-17)*s,y0=h*.129+pts[i-1][1]*s
     for(let j=0;j<12;j++)dot(x0+(x-x0)*j/12,y0+(y-y0)*j/12,1,1,'#ffefd777')
    }
    dot(x-1,y,3,1,'#fff3cc');dot(x,y-1,1,3,'#fff3cc')
   }
  }else if(type==='rain'||variant===1){
   canvas.dataset.effect='rainbow'
   const bands=['#ff9574','#ffce7a','#fff3aa','#93debf','#90ccf5']
   c.globalAlpha=peak*.54
   bands.forEach((col,i)=>{
    const r=h*.39-i*2
    for(let dx=-r;dx<=r;dx+=.65)dot(cx+dx,h*.57-Math.sqrt(r*r-dx*dx),1,2,col)
   })
  }else{
   canvas.dataset.effect='lantern'
   c.globalAlpha=peak
   for(let i=0;i<6;i++){
    const x=cx+h*(.35*Math.sin(i*3.7)+.05*event),y=h*(.57-event*.46+i%3*.06)
    dot(x-2,y,5,5,'#ea7248');dot(x-1,y,3,4,'#ffe8a0');dot(x-1,y+5,3,1,'#68404b')
   }
  }
 }
 c.restore()
}
// The eclipse uses the same focal point and radius as the painted sun or moon.
function eclipse(canvas,focus,p){
 const c=canvas.getContext('2d'),h=canvas.height
 const x=Math.round(canvas.width*focus.x),y=Math.round(h*focus.y)
 const r=focus.radius||Math.round(h*.105),peak=Math.sin(Math.PI*p)**4
 c.save()
 c.fillStyle='rgba(11,19,47,'+(.6*peak)+')';c.fillRect(0,0,canvas.width,h)
 const halo=c.createRadialGradient(x,y,r*.82,x,y,r*2.5)
 halo.addColorStop(0,'#ffcca4');halo.addColorStop(.18,'#f79a6477');halo.addColorStop(1,'#ffb16c00')
 c.globalAlpha=peak;c.fillStyle=halo;c.fillRect(x-3*r,y-3*r,6*r,6*r)
 function circle(cx,size,col){
  c.fillStyle=col
  for(let j=-size;j<=size;j++){
   const a=Math.round(Math.sqrt(size*size-j*j))
   c.fillRect(cx-a,y+j,2*a+1,1)
  }
 }
 circle(x,r,'#ffdfa0')
 circle(x+Math.round((p-.5)*r*3),r-1,'#17213b')
 c.restore()
}
function attach(canvas,setup,draw,where,foreground){
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let last=0,elapsed=0,frame,visible=true,hold=0,count=0,until=-1,next=14+Math.random()*12,sky=conditions(),timer
 const home=canvas.id==='landscape'
 let kind='original',variant=0
 let bag=[]
 function choose(){
  const pool=home?['ground','sky','flock','original','magic']:['sky','original','magic','flock']
  if(!bag.length){
   bag=pool.slice()
   if(Math.random()<.37)bag.push('eclipse')
  }
  const options=bag.length===1?bag:bag.filter(item=>item!==kind)
  kind=options[Math.floor(Math.random()*options.length)]
  bag.splice(bag.indexOf(kind),1)
  variant=Math.floor(Math.random()*3)
 }
 function render(){
  const active=elapsed<until
  const p=active?Math.max(0,(elapsed-until+8)/8):null
  let animal
  const visit=()=>animal=visitor(canvas.getContext('2d'),sky,p,kind,home,where().x,variant)
  const air=()=>{
   if(active&&kind==='eclipse')eclipse(canvas,where(),p)
   if(active&&(kind==='sky'||kind==='flock'))visit()
   atmosphere(canvas,sky,elapsed,active&&kind==='magic'?p:null,variant)
  }
  draw(elapsed,active&&kind==='original'?p:null,active,air)
  if(foreground){
   air()
   foreground(elapsed,active&&kind==='ground'?visit:null)
  }
  const visibleEvent=active&&(kind==='ground'?p>.23&&p<.77:p>.07&&p<.93)
  const rare=kind==='eclipse'||animal==='deer'||(kind==='magic'&&sky.wish)
  canvas.dataset.rank=!visibleEvent?'R':rare&&p>.32&&p<.68?'UR':'SR'
  canvas.dataset.subject=visibleEvent?(animal||(kind==='magic'?canvas.dataset.effect:kind)):sky.light
  canvas.dataset.weather=sky.type
  canvas.dataset.moment=active?'special':'normal'
  canvas.dataset.light=sky.light
 }
 function resize(){setup(sky.light,sky.palette,sky);render()}
 function tick(t){
  if(t>=hold&&t-last>=40){
   elapsed+=Math.min(.075,Math.max(0,(t-last)/1000));last=t
   if(elapsed>=next){choose();until=elapsed+8;next=elapsed+32+Math.random()*18}
   render()
  }
  frame=requestAnimationFrame(tick)
 }
 function resume(){
  cancelAnimationFrame(frame)
  if(visible&&!document.hidden&&!motion.matches){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function celebrate(){
  choose()
  clearTimeout(timer)
  until=elapsed+(motion.matches?4:8);next=elapsed+38;hold=0;render()
  if(motion.matches)timer=setTimeout(()=>{until=-1;render()},5200)
 }
 canvas.addEventListener('snapshot',()=>{
  count++
  if(count%3===0&&until<elapsed)celebrate()
  if(canvas.id!=='landscape')hold=performance.now()+850
 })
 const hit=document.createElement('button')
 hit.className='sky-touch';hit.type='button';hit.setAttribute('aria-label','Discover a hidden scene')
 canvas.parentNode.append(hit)
 hit.onclick=celebrate
 function layout(){
  resize()
  const r=canvas.getBoundingClientRect(),parent=hit.parentNode.getBoundingClientRect(),p=where()
  canvas.dataset.focus=p.x;hit.style.left=(r.left-parent.left+p.x*r.width)+'px'
  hit.style.top=(r.top-parent.top+p.y*r.height)+'px'
  hit.style.width=hit.style.height=Math.max(44,p.d*r.height)+'px'
 }
 function check(){
  const before=sky.wish
  sky=conditions()
  layout()
  if(sky.wish&&!before&&!motion.matches){celebrate();kind='magic'}
 }
 new ResizeObserver(layout).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()}).observe(canvas)
 document.addEventListener('visibilitychange',()=>{check();resume()})
 motion.addEventListener('change',()=>{until=-1;render();resume()})
 setInterval(check,30000)
 layout();resume()
 if(sky.wish&&!motion.matches){celebrate();kind='magic'}
 return render
}
return {attach}
})()

