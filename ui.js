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
 sequence=album?[...album.querySelectorAll('.zoom')]:images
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
