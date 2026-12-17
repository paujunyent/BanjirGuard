// One short, locally synthesised click per button activation, including keyboard clicks.
let audio,enabled=true
try{enabled=localStorage.bgSound!=='off'}catch{}
const toggle=document.getElementById('sound')
function indicate(){
 if(!toggle)return
 toggle.title=enabled?'Matikan suara':'Aktifkan suara'
 toggle.setAttribute('aria-label',toggle.title)
 toggle.setAttribute('aria-pressed',String(enabled))
 toggle.querySelector('path').setAttribute('d','M3 9h4l5-4v14l-5-4H3z '+(enabled?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6'))
}
indicate()
function ping(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  audio??=new Audio()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
  const tone=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
  tone.type='sine'
  tone.frequency.setValueAtTime(850,t)
  tone.frequency.exponentialRampToValueAtTime(490,t+.066)
  gain.gain.setValueAtTime(.0001,t)
  gain.gain.exponentialRampToValueAtTime(.088,t+.004)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.078)
  tone.connect(gain).connect(audio.destination)
  tone.onended=()=>{tone.disconnect();gain.disconnect()}
  tone.start(t);tone.stop(t+.08)
 }catch{} // Audio support is optional. Controls must remain usable.
}
document.addEventListener('click',e=>{
 const button=e.target.closest?.('button:not(:disabled),summary')
 if(!button)return
 if(button===toggle){
  if(enabled)ping()
  enabled=!enabled
  try{localStorage.bgSound=enabled?'on':'off'}catch{}
  indicate()
 }
 if(enabled)ping()
},true)

// Original birdsong and procedural stereo weather. One looping source at a time.
let climate='sun',playing=null
const tracks=new Map()
function makeTrack(name){
 const rate=24000,seconds=name==='sun'?32:9,count=rate*seconds
 const buffer=audio.createBuffer(2,count,rate)
 const tau=Math.PI*2
 for(let ch=0;ch<2;ch++){
  const out=buffer.getChannelData(ch)
  if(name==='sun'){
   // Distant air and two original bird calls. Smooth frequency curves avoid hard clicks.
   let breeze=0
   for(let i=0;i<count;i++){
    breeze=.976*breeze+.024*(Math.random()-.5)
    out[i]=breeze*.55*(.8+.2*Math.sin(tau*i*5/count))
   }
   function chirp(start,duration,lo,hi,bend,level,tremolo){
    const first=Math.round(start*rate)
    let phase=0
    for(let i=0;i<duration*rate;i++){
     const t=i/rate,u=t/duration
     const hz=lo+(hi-lo)*u+bend*Math.sin(Math.PI*u)+tremolo*Math.sin(tau*t*31)
     phase+=tau*hz/rate
     const envelope=Math.sin(Math.PI*u)**1.35*(1-.2*u)
     const value=level*envelope*(Math.sin(phase)+.105*Math.sin(phase*2))
     out[first+i]+=value
     out[first+i+1632]+=value*.12
    }
   }
   for(const [at,pitch,vol] of [[.24,1,.12],[5.8,.94,.078],[12.6,1.07,.099],[20.7,.89,.105],[28.4,1,.078]]){
    chirp(at,.18,1480*pitch,2520*pitch,430,vol,26)
    chirp(at+.22,.11,2160*pitch,1690*pitch,360,vol*.86,36)
    if(pitch>.9)chirp(at+.45,.21,1750*pitch,1300*pitch,710,vol*.66,52)
   }
   for(const [at,n,base] of [[2.3,3,2480],[8.7,5,2050],[16.2,4,2350],[23.8,3,2180],[26.4,2,2600]]){
    for(let j=0;j<n;j++)chirp(at+j*.16,.105,base-48*j,base-680,470,.059-j*.004,34)
   }
  }else{
   const river=name==='river',soft=name==='drizzle'
   let low=0,mid=0,prev=0
   for(let i=0;i<count;i++){
    const t=i/count,n=Math.random()*2-1
    low+=.048*(n-low);mid+=.46*(n-mid)
    const surge=.9+.14*Math.sin(tau*2*t)+.08*Math.sin(tau*5*t)
    out[i]=surge*(river?low*1.24+mid*.14:soft?.044*(n-prev)+mid*.048:.30*mid+.13*n+.32*low)
    prev=n
   }
   for(let j=0;j<(soft?175:river?570:2400);j++){
    const at=Math.floor(Math.random()*count),hz=(river?130:soft?930:430)*(1+Math.random()*2)
    const amp=(.3+Math.random())*(soft?.13:.085)
    for(let n=0;n<1300;n++){
     const t=n/rate
     out[(at+n)%count]+=amp*Math.min(1,t*1400)*Math.exp(-105*t)*(Math.sin(tau*hz*t*(1+5*t))+.35*(Math.random()-.5))
    }
   }
   for(let i=0;i<240;i++){out[i]*=i/240;out[count-1-i]*=i/240}
  }
 }
 return buffer
}
function mix(){
 const wanted=enabled&&!document.hidden&&audio?climate:null
 if((playing?.name||null)===wanted)return
 if(playing){
  const {source,volume}=playing,t=audio.currentTime
  volume.gain.cancelScheduledValues(t);volume.gain.setValueAtTime(volume.gain.value,t)
  volume.gain.linearRampToValueAtTime(0,t+.12);source.stop(t+.13);playing=null
 }
 if(wanted){
  if(!tracks.has(wanted))tracks.set(wanted,makeTrack(wanted))
  const source=audio.createBufferSource(),volume=audio.createGain()
  source.buffer=tracks.get(wanted);source.loop=true
  volume.gain.value=0
  volume.gain.linearRampToValueAtTime(wanted==='sun'?.32:wanted==='drizzle'?.63:.39,audio.currentTime+.35)
  source.connect(volume).connect(audio.destination);source.start()
  playing={name:wanted,source,volume}
 }
 document.body.dataset.audio=playing?.name||'off'
}
export function ambience(name){
 climate=name
 try{mix()}catch{}
}
document.addEventListener('visibilitychange',()=>ambience(climate))
document.addEventListener('click',()=>ambience(climate),true)

// Short two-note call for the owl, independent of the weather loop.
export function hoot(){
 if(!enabled||!audio||document.hidden)return
 try{
  const rate=24000,clip=audio.createBuffer(1,rate*.53,rate)
  const data=clip.getChannelData(0)
  for(const [at,len,hz] of [[0,.145,515],[.17,.32,396]]){
   let phase=0
   for(let i=0;i<rate*len;i++){
    const u=i/(rate*len)
    phase+=Math.PI*2*(hz+60*Math.sin(Math.PI*u)-48*u)/rate
    data[Math.floor(at*rate)+i]=.068*Math.sin(Math.PI*u)**2*(Math.sin(phase)+.18*Math.sin(phase*2))
   }
  }
  const src=audio.createBufferSource()
  src.buffer=clip;src.connect(audio.destination);src.start()
 }catch{}
}
