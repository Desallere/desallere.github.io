// Only load the tracker on the public site. Never inspect album or clipboard contents.
;(()=>{
 const id=document.currentScript?.dataset.websiteId
 if(!id||location.hostname!=='desallere.me'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return
 const tracker=document.createElement('script')
 tracker.src='https://cloud.umami.is/script.js'
 tracker.async=true
 tracker.referrerPolicy='origin'
 Object.assign(tracker.dataset,{websiteId:id,domains:'desallere.me',excludeSearch:'true',excludeHash:'true',doNotTrack:'true',beforeSend:'cleanPageStats'})
 window.cleanPageStats=(_type,payload)=>{
  if(payload.referrer){
   try{payload.referrer=new URL(payload.referrer).origin}catch{payload.referrer=''}
  }
  if(payload.url)payload.url=payload.url.split(/[?#]/)[0]
  return payload
 }
 document.head.append(tracker)
 const track=(name,data)=>{try{window.umami?.track(name,data)?.catch?.(()=>{})}catch{}}
 const papers=new Set(['dl.acm.org','arxiv.org','ojs.aaai.org','aclanthology.org','ieeexplore.ieee.org','doi.org','hai-gen.github.io'])
 document.addEventListener('click',e=>{
  const target=e.target
  if(target.closest('.shutter.collection'))return track('album-open')
  if(target.closest('.proof'))return track('snapshot-view')
  const a=target.closest('main a[href]')
  if(!a)return
  const host=a.hostname,path=a.pathname,label=a.textContent.trim()
  if(path==='/cv.pdf')track('cv-click')
  else if(path.startsWith('/papers/')||papers.has(host))track('paper-click',{source:host==='desallere.me'?'pdf':host,paper:path.slice(0,140)})
  else if(host==='scholar.google.com')track('scholar-click')
  else if(/^Download for Windows/i.test(label))track('game-download-click')
  else if(/^Play /i.test(label))track('play-click')
  else if(['www.youtube.com','www.bilibili.com','youtube.com','bilibili.com'].includes(host))track('video-link-click',{source:host})
 },true)
 const played=new WeakSet()
 document.addEventListener('playing',e=>{
  if(e.target.tagName!=='VIDEO'||played.has(e.target))return
  played.add(e.target)
  track('video-start')
 },true)
 document.addEventListener('portfolio-snapshot',e=>{
  const {rank,subject}=e.detail
  if(!['R','SR','UR'].includes(rank))return
  const subjects=['fox','hare','squirrel','deer','bird','owl','swallow','bat','rainbow','lantern','stars','eclipse','dawn','day','dusk','night','original']
  track('snapshot',{rank,subject:subjects.includes(subject)?subject:'scene'})
 })
})()
