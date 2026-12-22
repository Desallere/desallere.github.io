// A silent shutter. The thumbnail stays in memory and is never uploaded.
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
 function review(print,special){
  clear()
  const modal=document.createElement('dialog')
  modal.className='postcard'
  modal.setAttribute('aria-label','Pixel snapshot')
  const frame=document.createElement('div')
  frame.className='frame'
  const close=document.createElement('button')
  close.textContent='×';close.setAttribute('aria-label','Close')
  const save=document.createElement('a')
  save.textContent='Save PNG ↓'
  save.download='desallere-'+document.body.dataset.page+'-'+Date.now()+'.png'
  const full=document.createElement('canvas')
  full.width=print.width*5;full.height=print.height*5
  const c=full.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(print,0,0,full.width,full.height)
  save.href=full.toDataURL()
  const note=document.createElement('div')
  note.textContent=(special?'✦  ':'')+'desallere   ·   '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
  note.append(save)
  frame.append(print,note)
  modal.append(close,frame)
  close.onclick=()=>modal.close()
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  modal.onclose=()=>{modal.remove();button.focus({preventScroll:true})}
  document.body.append(modal);modal.showModal()
 }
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
  let print,special=false
  if(landscape&&landscape.width){
   landscape.dispatchEvent(new Event('snapshot'))
   special=landscape.dataset.moment==='special'
   print=document.createElement('canvas')
   const h=landscape.height,w=Math.min(landscape.width,Math.round(h*1.7))
   const center=Number(landscape.dataset.focus)*landscape.width
   const left=Math.max(0,Math.min(landscape.width-w,Math.round(center-w*.43)))
   print.width=w;print.height=h
   print.getContext('2d').drawImage(landscape,left,0,w,h,0,0,w,h)
  }else{
   print=document.createElement('img')
   print.alt=''
   print.src=picture?.src||'/'+document.body.dataset.section+'.svg'
   if(print.src.endsWith('.svg'))print.style.objectPosition='85% center'
  }
  print.className='print'
  print.setAttribute('aria-hidden','true')
  if(!banner){
    button.querySelector('.print')?.remove()
    button.append(print);timer=setTimeout(()=>print.remove(),1550);return
  }
  const proof=document.createElement('button')
  proof.className='proof'+(special?' rare':'')
  proof.setAttribute('aria-label','View snapshot')
  proof.append(print)
  banner.append(proof)
  proof.onclick=()=>review(print,special)
  const fade=()=>{timer=setTimeout(()=>{if(!proof.matches(':focus,:hover'))proof.remove()},3500)}
  proof.onpointerleave=proof.onblur=()=>{clearTimeout(timer);fade()}
  fade()
  if(!prefers.matches)landscape.animate([{filter:'brightness(1.28)'},{filter:'brightness(1)'}],{duration:260})
 }
})()

