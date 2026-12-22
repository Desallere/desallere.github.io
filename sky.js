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
 whale:['          ww','       wwww         y','    yyyyyyyyy     yy','  yywyyyyyyyyyy  yyy',' ybyyyyyyyyyyyyyyyyy',' yyyyyyyyyyyyyy  yyy','  wwwwwwwwww      yy','     wwwyy         y','         yy'],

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
function flight(ctx,animal,p,cx,cy){
 const ink={w:'#fff9e1',a:'#c0d5e4',s:'#7f9ab5',b:'#192036',c:'#945840',k:'#cf874f',u:'#533246',l:'#ffc680',y:'#ffb331'}
 const owl=animal==='owl'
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




function visitor(c,time,p,kind,home,focus){
 const {width:w,height:h}=c.canvas
 const scale=home&&h>175&&kind!=='ground'?2:1
 const animal=kind==='ground'?(time.type==='snow'?'hare':'fox'):kind==='sky'?(time.light==='night'?'owl':'bird'):'whale'
 const palette={w:'#fff4d9',a:'#a7bdc6',b:'#142239',o:'#813935',r:'#ed7938',y:'#ffbc47'}
 const put=(x,y,col)=>{c.fillStyle=palette[col];c.fillRect(Math.round(x),Math.round(y),scale,scale)}
 let x=focus*w+h*(.4-.8*p),y=h*(.27-.09*Math.sin(p*Math.PI))
 if(kind==='ground'){
  const small=focus<.55
  const edge=Math.round(w*(small?.625:.797))
  const travel=Math.min(1,p*4,(1-p)*4)
  const perch=edge+Math.round(h*(small?.303:.245)*.57)
  x=w+(perch-w)*travel
  y=Math.floor(h*.793)-wild[animal].length*scale-Math.max(0,Math.round((x-edge-20)*.16))-(travel<1?Math.abs(Math.sin(p*47))*2:0)
  if(p>.75)x+=17*scale
 }else if(kind==='sky'){
  const arc=Math.sin(p*Math.PI)
  if(animal==='owl'){
   x=focus*w+h*(.24-.48*p)
   y=h*(.175+.10*arc)
  }else{
   y=h*(.31-.115*arc)
  }
  c.save()
  c.globalAlpha=Math.min(1,p*12,(1-p)*12)
  flight(c,animal,p,x,y)
  c.restore()
  return
 }
 wild[animal].forEach((row,i)=>[...row].forEach((key,j)=>{
  if(key===' ')return
  const wind=animal==='fox'&&j>12?Math.sin(25*p)*(j-12)*.32:0
  put(x+j*scale*(kind==='ground'&&p>.75?-1:1),y+(i+Math.round(wind))*scale,key)
 }))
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
   const bands=['#ff9574','#ffce7a','#fff3aa','#93debf','#90ccf5']
   c.globalAlpha=peak*.54
   bands.forEach((col,i)=>{
    const r=h*.39-i*2
    for(let dx=-r;dx<=r;dx+=.65)dot(cx+dx,h*.57-Math.sqrt(r*r-dx*dx),1,2,col)
   })
  }else{
   c.globalAlpha=peak
   for(let i=0;i<6;i++){
    const x=cx+h*(.35*Math.sin(i*3.7)+.05*event),y=h*(.57-event*.46+i%3*.06)
    dot(x-2,y,5,5,'#ea7248');dot(x-1,y,3,4,'#ffe8a0');dot(x-1,y+5,3,1,'#68404b')
   }
  }
 }
 c.restore()
}
function attach(canvas,setup,draw,where,foreground){
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let last=0,elapsed=0,frame,visible=true,hold=0,count=0,until=-1,next=32+Math.random()*20,sky=conditions(),timer
 const home=canvas.id==='landscape'
 let kind='original',variant=0
 function choose(){
  const pool=home?['ground','sky','original','magic']:['sky','original','magic','whale']
  const options=pool.filter(item=>item!==kind)
  kind=options[Math.floor(Math.random()*options.length)]
  variant=Math.floor(Math.random()*3)
 }
 function render(){
  const active=elapsed<until
  const p=active?(elapsed-until+8)/8:null
  draw(elapsed,active&&kind==='original'?p:null,active)
  atmosphere(canvas,sky,elapsed,active&&kind==='magic'?p:null,variant)
  if(foreground)foreground(elapsed)
  if(active&&['ground','sky','whale'].includes(kind))visitor(canvas.getContext('2d'),sky,p,kind,home,where().x)
  canvas.dataset.weather=sky.type
  canvas.dataset.moment=active?'special':'normal'
  canvas.dataset.light=sky.light
 }
 function resize(){setup(sky.light,sky.palette,sky);render()}
 function tick(t){
  if(t>=hold&&t-last>=40){
   elapsed+=Math.min(.075,Math.max(0,(t-last)/1000));last=t
   if(elapsed>=next){choose();until=elapsed+8;next=elapsed+42+Math.random()*24}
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
  until=elapsed+5.1;next=elapsed+45;hold=0;render()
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

