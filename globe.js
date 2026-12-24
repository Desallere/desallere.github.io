// Land mask derived from Natural Earth 1:110m land polygons, public domain.
function photoGlobe(root,select){
 const sites=[
  ['van','Vancouver',49,-123],['ca','California',37,-120],['fl','South Florida',26,-81],
  ['pit','Pittsburgh',40,-80],['bos','Boston area',43,-71],['sc','Sichuan',31,103],['sh','Shanghai',31,121]
 ]
 const sky=root.querySelector('.planet canvas'),ctx=sky.getContext('2d'),spin=root.querySelector('.spin')
 const pins=root.querySelector('.pins'),buttons=[root.querySelector('[data-region]')]
 for(const [id,label] of sites){
   const b=document.createElement('button')
   b.dataset.region=id;b.textContent=label;pins.append(b);buttons.push(b)
 }
 const menu=document.createElement('select')
 menu.setAttribute('aria-label','Filter by region')
 buttons.forEach(b=>menu.add(new Option(b.textContent,b.dataset.region)))
 menu.onchange=()=>choose(menu.value)
 root.querySelector('.atlas-title').append(menu)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduce.matches,selected='',center=-99,tilt=32,target=null,drag=null,visible=false,last=0,frame=0,land,points=[]
 const rad=Math.PI/180,half=144,mid=74,radius=63
 const texture=document.createElement('canvas');texture.width=720;texture.height=360
 const img=new Image()
 img.onload=()=>{
  const tc=texture.getContext('2d',{willReadFrequently:true})
  tc.drawImage(img,0,0);land=tc.getImageData(0,0,720,360).data;draw();wake()
 }
 img.src='/earth-land.png'
 const disk=ctx.createImageData(288,148)
 const colors=[[21,50,79],[26,66,96],[37,86,116],[47,107,131],[58,124,145],[34,77,76],[48,106,90],[72,138,105],[122,164,110],[173,185,121],[205,222,206],[112,170,171]]
 function draw(){
  if(!land)return
  const st=Math.sin(tilt*rad),ct=Math.cos(tilt*rad),data=disk.data
  data.fill(0)
  for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
   const z2=radius*radius-x*x-y*y
   if(z2<0)continue
   const z=Math.sqrt(z2),lat=Math.asin(Math.min(1,Math.max(-1,(z*st-y*ct)/radius)))/rad
   const lng=(Math.atan2(x,z*ct+y*st)/rad+center+540)%360
   const u=Math.floor(lng*2),v=Math.min(359,Math.floor((90-lat)*2))
   const dry=land[(720*v+u)*4]>105
   const light=(z*.74-x*.48-y*.44)/radius
   const rough=(Math.sin(u*.2+v*.4)+Math.cos(v*.85-u*.24))*.085
   let i=Math.max(0,Math.min(4,Math.floor(1.1+light*3.3+rough)))
   let shade=dry?5+i:i
   if(dry&&Math.abs(lat)>68)shade=10
   if(!dry&&(u%60<2||v%40<2))shade=Math.min(4,shade+1)
   if(z<10)shade=11
   let offset=((mid+y)*288+half+x)*4
   data[offset]=colors[shade][0];data[offset+1]=colors[shade][1];data[offset+2]=colors[shade][2];data[offset+3]=255
  }
  ctx.putImageData(disk,0,0)
  for(let i=0;i<92;i++){
   let x=(i*73+7)%288,y=(i*i*11+i*3+7)%148
   if((x-half)**2+(y-mid)**2<4850)continue
   ctx.fillStyle=i%7?'#628ca5':'#f5dfae';ctx.fillRect(x,y,1,1)
   if(i%13===0){ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}
  }
  points=[]
  for(const [id,label,lat,lng] of sites){
    const a=(lng-center)*rad,cl=Math.cos(lat*rad),sl=Math.sin(lat*rad)
    if(cl*Math.cos(a)*ct+sl*st<.04)continue
    const x=half+Math.round(radius*cl*Math.sin(a)),y=mid-Math.round(radius*(sl*ct-cl*Math.cos(a)*st))
    points.push({id,label,x,y})
    ctx.fillStyle='#112434';ctx.fillRect(x-2,y-2,5,5);ctx.fillStyle=selected===id?'#fff6dc':'#ffb259';ctx.fillRect(x-1,y-1,3,3)
    if(selected===id){ctx.strokeStyle='#ffdb80';ctx.strokeRect(x-4.5,y-4.5,10,10)}
  }
 }
 function loop(t){
  frame=0
  if(!visible||!land)return
  if(t-last>49){
   const dt=Math.min(100,t-last);last=t
   if(target){
    const diff=(target[0]-center+540)%360-180
    center+=diff*.2;tilt+=(target[1]-tilt)*.2
    if(Math.abs(diff)<.2&&Math.abs(target[1]-tilt)<.2)target=null
   }else if(!paused&&!drag)center+=dt*.003
   center=(center+540)%360-180;draw()
  }
  if(target||!paused)wake()
 }
 function wake(){if(!frame&&visible&&land)frame=requestAnimationFrame(loop)}
 function pause(value){
  paused=value;spin.textContent=paused?'▶':'Ⅱ';spin.setAttribute('aria-label',paused?'Start rotation':'Pause rotation')
  if(!paused)wake()
 }
 function choose(id){
  selected=id;menu.value=id
  for(const b of buttons)b.setAttribute('aria-pressed',b.dataset.region===id)
  const site=sites.find(p=>p[0]===id)
  if(site){
   pause(true);target=[site[3],site[2]]
   if(reduce.matches){[center,tilt]=target;target=null}
  }else{target=null;pause(reduce.matches)}
  draw();wake();select(id)
 }
 spin.onclick=()=>pause(!paused)
 for(const b of buttons)b.onclick=()=>choose(b.dataset.region)
 function hit(e){
  const r=sky.getBoundingClientRect(),x=(e.clientX-r.left)*288/r.width,y=(e.clientY-r.top)*148/r.height
  return points.map(p=>({...p,d:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.d-b.d).find(p=>p.d<7)
 }
 sky.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,c:center,t:tilt,moved:false};sky.setPointerCapture(e.pointerId);target=null;pause(true)}
 sky.onpointermove=e=>{
  if(!drag){let pt=hit(e);sky.title=pt?.label||'Drag to rotate';sky.style.cursor=pt?'pointer':'grab';return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>3)drag.moved=true
  center=((drag.c-dx*.6)%360+540)%360-180;tilt=Math.max(-70,Math.min(70,drag.t+dy*.4));draw()
 }
 sky.onpointerup=e=>{const pt=hit(e);if(drag&&!drag.moved&&pt)choose(pt.id);drag=null}
 sky.onpointercancel=()=>drag=null
 sky.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();target=null;pause(true);center=(center+540+(e.key==='ArrowLeft'?-15:15))%360-180;draw()}}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){draw();wake()}}).observe(sky)
 reduce.addEventListener('change',()=>{if(reduce.matches){target=null;pause(true)}})
 pause(paused);buttons[0].setAttribute('aria-pressed','true')
}
