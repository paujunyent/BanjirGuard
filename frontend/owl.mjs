// Ruru is an original guide drawn with vector shapes. No external assets.
export function owl(){
 return `<svg class="ruru" viewBox="0 0 112 116" aria-hidden="true">
 <ellipse cx="56" cy="108" rx="44" ry="6" fill="#62492c" opacity=".19"/>
 <g stroke="#482d32" stroke-width="3" stroke-linejoin="round">
 <path fill="#a85e3c" d="M29 48Q12 56 13 100Q27 98 31 89Q53 116 86 93L100 99Q101 61 84 49Z"/>
 <ellipse fill="#ffdea1" cx="56" cy="79" rx="31" ry="27"/>
 <path fill="#ef9133" d="M30 107q2-13 10-7 8-6 11 7Zm31 0q2-13 11-7 8-6 11 7Z"/>
 <path fill="#dc8e51" d="M12 9 34 19Q57 9 79 19L100 9 94 34Q111 67 82 77Q56 89 27 77Q1 67 18 34Z"/>
 <path fill="#805034" stroke="none" d="M19 18 32 24 22 32M93 18 80 24 90 32M39 21 56 37 73 21Q58 16 39 21"/>
 <path fill="#fff3cd" stroke="none" d="M56 40C20 7 0 61 34 72Q56 83 78 72C112 61 92 7 56 40"/>
 <path fill="#12988e" d="M27 72Q56 85 85 72L83 82 92 95 77 92 71 84Q47 91 28 81Z"/>
 <path fill="#ffce58" d="M50 81 56 76 62 81 56 89Z"/>
 <path d="M30 86 38 91M82 85 76 90M48 93l4 3m8-3 4 3" fill="none" stroke="#c37b48" stroke-linecap="round"/>
 <g class="blink">
 <g fill="#ffbe44"><circle cx="35" cy="48" r="15"/><circle cx="77" cy="48" r="15"/></g>
 <g fill="#34283a" stroke="none"><circle cx="36" cy="48" r="11"/><circle cx="76" cy="48" r="11"/></g>
 <g fill="white" stroke="none"><circle cx="32" cy="44" r="4"/><circle cx="72" cy="44" r="4"/><circle cx="40" cy="52" r="2"/><circle cx="80" cy="52" r="2"/></g>
 </g>
 <path d="M25 65h8m46 0h8" stroke="#ee916c" stroke-linecap="round" stroke-width="4"/>
 <path class="beak" fill="#ffb82f" d="M49 56Q56 49 63 56L56 65Z"/>
 <path fill="#59bd65" d="M65 17Q60 4 78 4Q80 16 65 17ZM65 17Q44 15 48 3Q62 3 65 17Z"/>
 </g></svg>`
}
export function dialogue(line){
 return '<div class="talk">'+owl()+'<div class="bubble"><b>Ruru</b><span class="speech">'+line+'</span><span class="caret" aria-hidden="true">▼</span></div></div>'
}
export function speak(container){
 const block=container.querySelector('.talk')
 if(!block||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const speech=block.querySelector('.speech'),line=speech.textContent
 const text=document.createElement('span')
 text.className='typed';text.setAttribute('aria-hidden','true')
 speech.after(text);speech.classList.add('ghostText')
 block.classList.add('speaking')
 const start=performance.now()
 function finish(){
  block.classList.remove('speaking')
  speech.classList.remove('ghostText');text.remove()
 }
 block.onclick=finish
 function frame(now){
  if(!text.isConnected)return
  const n=Math.ceil((now-start)/18)
  if(n>=line.length)return finish()
  text.textContent=line.slice(0,n)
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
