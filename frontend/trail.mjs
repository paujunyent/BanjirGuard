import {template,start,edit,clearDrains,affected,items,C,storms,N,coverage} from './island.mjs'
import {advise} from './advisor.mjs'
import {learner} from './advisor-model.mjs'
import {draw,thumb,project,supports3D} from './scene.mjs'
import {owl} from './owl.mjs'

// Every option starts from a fresh copy of the same practice town.
export const lessons=[
 ['Mulai bersama Bubu','house'],
 ['Pohon & akar','tree',1,'Ganti sepetak beton. Bandingkan air yang meresap lewat rumput dan tanah di sekitar pohon.',
 ['grass','tree'],'Mengapa tanah di bawah pohon perlu dibiarkan terbuka?',['Supaya air punya jalan masuk ke tanah','Supaya hujan berhenti di atas pohon'],0,'Akar membantu tanah menyerap air. Satu pohon belum tentu langsung mengurangi luas genangan.'],
 ['Taman resapan','garden',2,'Ubah halaman beton menjadi taman cekung atau area main berpasir. Amati resapan dan bangunan terdampak.',
 ['garden','play'],'Apa manfaat cekungan taman saat hujan?',['Mendorong semua air langsung ke jalan','Menahan air agar sempat meresap'],1,'Tanah terbuka membantu resapan. Taman juga dapat menampung air sementara. Luas kedua pilihan berbeda.'],
 ['Selokan bersih','drain',1,'Bandingkan satu selokan baru yang tersumbat dengan kondisi setelah seluruh kisi dibersihkan.',
 ['drain','clear'],'Selokan baru sudah dipasang. Mengapa masih perlu diperiksa?',['Sampah dapat menutup jalan masuk air','Selokan baru membuat tanah berhenti menyerap air'],0,'Kisi yang tertutup tidak bisa membuang air lewat pipa. Di lingkunganmu, laporkan sumbatan kepada orang dewasa atau petugas.'],
 ['Sumur resapan','well',2,'Ruang di halaman hanya satu petak. Uji sumur resapan dan pasir pada tempat yang sama.',
 ['well','beach'],'Mengapa air bisa terlihat di dalam sumur meski resapan naik?',['Sumur menutup seluruh tanah','Cekungan menerima air dari petak di sekitarnya'],1,'Sumur di permainan lebih rendah. Air mengalir ke dalamnya sambil meresap. Genangan di satu titik perlu dibaca bersama hasil seluruh kota.'],
 ['Hutan & kebun','forest',1,'Sekolah punya lahan untuk ditanami. Bandingkan hutan dengan kebun buah.',
 ['forest','orchard'],'Apa yang harus diperhatikan saat membandingkan resapan total?',['Luas lahan serta jenis penutup tanah','Hanya warna daun pada pohonnya'],0,'Hutan memakai sembilan petak, kebun enam. Luas dan daya serap tiap petak sama-sama memengaruhi hasil.'],
 ['Halaman sekolah','field',1,'Bandingkan lapangan berumput dan area main dengan halaman beton. Coba juga jalan beraspal.',
 ['field','play','road'],'Halaman tetap digunakan untuk bermain. Apa yang membantu mengurangi limpasan?',['Mengaspal semua lahan kosong','Menyisakan permukaan yang bisa menyerap air'],1,'Lapangan dan pasir area main masih menerima air. Jalan dan beton di permainan tidak menyerap air.'],
 ['Sawah & rawa','rice',2,'Amati dua lahan rendah yang menerima aliran dari sekitarnya. Periksa bangunan terdampak juga.',
 ['rice','marsh'],'Mengapa persentase genangan saja bisa menyesatkan?',['Semua petak air dianggap bangunan','Rawa tidak masuk hitungan daratan yang tergenang'],1,'Sawah dihitung sebagai daratan dan rawa sebagai perairan. Bandingkan juga resapan serta bangunan di sekelilingnya.'],
 ['Kolam & waduk','basin',2,'Bandingkan ruang penampung kecil dan besar di tengah kawasan. Lihat ke mana air berkumpul.',
 ['pond','basin'],'Apa yang terjadi jika ruang penampung penuh?',['Air tambahan bisa meluap ke sekitarnya','Semua hujan berikutnya akan hilang'],0,'Kolam dan waduk menyediakan ruang simpan terbatas. Keduanya tidak dihitung sebagai petak darat.'],
 ['Jalur sungai','bridge',2,'Jalan memutus aliran dari hulu. Buka kembali jalurnya dengan sungai atau jembatan.',
 ['river','bridge'],'Pilihan mana yang menjaga jalur air sekaligus menghubungkan jalan?',['Menimbun sungai dengan aspal','Membangun jembatan di atas aliran'],1,'Air dapat mengalir di bawah jembatan. Ikuti sungai sampai tepi pulau dan periksa apakah ada bagian lain yang terputus.'],
 ['Bukit & tanggul','wall',2,'Uji tanah tinggi dan tanggul. Periksa apakah luas genangan di seluruh kota ikut turun.',
 ['wall','hill'],'Jika petak tinggi kering, apa yang masih perlu diperiksa?',['Ke mana air berpindah dan siapa yang terdampak','Apakah petak tinggi terlihat lebih bagus'],0,'Tanggul membelokkan aliran. Bukit juga mengalirkan air ke tempat rendah. Petak yang dilindungi bisa kering sementara tetangganya lebih basah.'],
 ['Lokasi bangunan','school',2,'Di pulau kosong, bandingkan lokasi sekolah di dekat hulu dan di tengah pulau. Hujannya sama.',
 ['near','far'],'Apa pelajaran untuk rumah, toko, pasar, apartemen, halte dan rumah sakit?',['Periksa jalur air sebelum memilih lokasi','Bangun semuanya di titik paling dekat dengan hulu'],0,'Lokasi memengaruhi paparan. Perhatikan juga akses jalan. Hasil ini hanya berlaku pada bentuk pulau dan cuaca yang diuji.'],
 ['Uji tiga cuaca','tower',0,'Kotanya tetap sama. Coba hujan deras dan luapan dari hulu, lalu bandingkan dengan gerimis.',
 ['storm','overflow'],'Bagaimana cara menguji satu perubahan kota secara adil?',['Pilih hujan yang lebih ringan setelah perubahan','Pakai cuaca dan durasi yang sama sebelum dan sesudah'],1,'Cuaca yang berbeda menguji ketahanan kota. Untuk menilai satu tindakan, ubah tindakan itu saja.'],
 ['Tantangan Ruru','owl',1,'Ruru menguji kampung awal. Coba saran terbaiknya, lalu tambahkan satu tindakan lain. Bandingkan hasilnya.',
 ['ai','combo'],'Mengapa saran Ruru masih perlu diuji?',['Ruru menjamin tidak ada banjir lagi','Ruru hanya memeriksa sebagian pilihan dalam simulasi'],1,'Resapan, penampungan dan saluran bekerja bersama. Uji satu perubahan setiap kali. Memadukan tindakan belum tentu memperbaiki semua ukuran.']
]
const labels={near:'Dekat hulu',far:'Tengah pulau',storm:'Hujan deras',overflow:'Sungai meluap',ai:'Saran Ruru',combo:'Gabungkan',clear:'Bersihkan semua'}
const goal=lessons.length
const $=id=>document.getElementById(id)
const fmt=v=>v.toLocaleString('id-ID',{maximumFractionDigits:2})
const at=(a,i,k)=>edit(a,i,k)
export async function experiment(n,active=()=>true){
 const [, ,weather,,keys]=lessons[n]
 const base=n===11?template('blank'):n>=12?template():template('tour')
 const point=n===9?106:312
 if(n===9)base[point]='road'
 if(n===3)base[point]='drain'
 let first,second
 if(n===13){
  const a=await advise(base,weather,learner,active)
  if(!active())return
  first=a.options[0]
  const next=first.k==='clear'?clearDrains(base):at(base,first.i,first.k)
  const b=await advise(next,weather,learner,active)
  if(!active())return
  second=b.options[0]
 }
 const doAction=(a,o)=>o.k==='clear'?clearDrains(a):at(a,o.i,o.k)
 const actionName=o=>o.k==='clear'?'bersihkan semua selokan':items[o.k][0].toLowerCase()+' di baris '+(1+Math.floor(o.i/N))+', kolom '+(1+o.i%N)
 return ['base',...keys].map((key,j)=>{
  let map=base,event=weather,i=point,k=key,tag=labels[key]||items[key]?.[0],description=''
  if(n===11){
   i=key==='near'?7:312;k='school'
   if(j)map=at(base,i,k)
  }else if(n===12){event=j;i=-1}
  else if(n===13){
   if(j){
    const o=j===1?first:second
    map=doAction(base,first)
    if(j===2)map=doAction(map,second)
    i=o.i;k=o.k
    description=(j===1?'Pertama, ':'Lalu, ')+actionName(o)+'.'
   }else i=-1
  }else if(key==='clear')map=clearDrains(base)
  else if(j)map=at(base,i,key)
  else k=base[i]
  if(!j)tag=n===12?'Gerimis':n===3?'Kisi tersumbat':n===9?'Jalan':n===11?'Lahan kosong':n===13?'Awal':'Beton'
  if(n===3&&key==='drain'){
   // The first comparison adds a clogged inlet. The second opens every outlet.
   tag='Tambah selokan';i=point+1;map=at(base,i,'drain')
  }
  if(n===3&&key==='clear'){i=point+1;map=clearDrains(at(base,point+1,'drain'))}
  const sim=start(map,event)
  while(sim.t<60)sim.step()
  return {map,sim,tag,i,k,description,values:[sim.wet,affected(map,sim.water),sim.absorbed/C,sim.exit/C]}
 })
}

const memory='bgJourney44'
const done=new Set()
try{
 const saved=JSON.parse(localStorage.getItem(memory)||'[]')
 if(Array.isArray(saved))for(const id of saved)if(Number.isInteger(id)&&id>=0&&id<goal)done.add(id)
}catch{}
let localOnly=false
const next=()=>lessons.findIndex((_,n)=>!done.has(n))
export function mark(n){
 done.add(n)
 try{localStorage.setItem(memory,JSON.stringify([...done]));localOnly=false}catch{localOnly=true}
}
const decor=()=>`<div class="shoal" aria-hidden="true">
 <svg class="reef" viewBox="0 0 1440 200" preserveAspectRatio="none">
 <defs><g id="kelp"><path d="M0 0Q-40-68-24-96Q-11-102-11-64L0-25Q22-126 31-107Q43-91 0 0M3-5Q19-69 56-64Q58-55 3-5M-1 0Q-70-53-59-64Q-42-69-1 0"/></g></defs>
 <path fill="#087dba" opacity=".19" d="M0 125Q120 60 290 135T660 143T1050 143T1440 99V200H0Z"/>
 <g fill="#097fb1" opacity=".4">
 <use href="#kelp" transform="translate(90 190) scale(1.4)"/><use href="#kelp" transform="translate(215 183) scale(.58)"/>
 <use href="#kelp" transform="translate(980 200) scale(.57)"/><use href="#kelp" transform="translate(1330 176) scale(-1.1 1.15)"/>
 <use href="#kelp" transform="translate(1240 190) scale(-.65 .72)"/></g>
 <path fill="#067cac" opacity=".34" d="M0 155Q100 140 310 181T810 184T1250 161T1440 148V200H0Z"/>
 </svg>`+Array.from({length:31},(_,n)=>'<i style="left:'+((n*61+23)%99)+'%;top:'+((n*43+6)%91)+'%;width:'+(6+(n*29)%26)+'px;animation-delay:-'+n*.7+'s"></i>').join('')+
 [0,1,2,3,4,5].map(n=>'<svg class="fish" style="left:'+(n<3?9+n*3:65+4*n)+'%;top:'+(n<3?[61,57,62][n]:[0,0,0,21,27,20][n])+'%;width:'+(n%3===1?38:25)+'px" viewBox="0 0 44 22"><path fill="currentColor" d="M0 1L11 9Q26 -7 44 11Q27 29 11 13L0 21Z"/><circle fill="white" cx="34" cy="9" r="2"/></svg>').join('')+'</div>'

export function route({ui,open,finish},focusIndex){
 let idx=focusIndex??Math.max(0,next())
 const renderProgress=()=>{
  $('journeyCount').textContent=done.size+' / '+goal+' selesai'
  $('trackFill').style.width=100*done.size/goal+'%'
  $('jump').textContent=next()<0?'Bangun kota →':done.size?'Lanjutkan →':'Mulai →'
  $('trailHint').textContent=localOnly?'Kemajuan hanya tersimpan selama sesi ini.':next()<0?'Semua gelembung selesai! Pilih lagi untuk mengulang.':'Pilih gelembung untuk mencoba cara mengurangi banjir.'
 }
 ui.innerHTML='<section id="trail"><div class="trailTitle">'+owl()+'<div><h2>Jelajah Pulau Hujan</h2><p id="trailHint"></p></div></div>'+
 '<div class="ocean">'+decor()+'<div id="riverScroll" tabindex="0" aria-label="Jalur belajar. Geser ke samping untuk melihat semua gelembung."><div id="course"><svg id="dashes" aria-hidden="true"></svg>'+
 lessons.map(([title,k],n)=>'<button id="bubble'+n+'" class="station" aria-label="'+(n+1)+'. '+title+'"><span class="orb">'+(k==='owl'?owl():'<img draggable="false" alt="" src="'+thumb(k)+'">')+'<b>'+(n+1)+'</b></span><span class="bubbleLabel">'+title+'</span></button>').join('')+
 '</div></div></div><div class="trailFoot"><div class="scrollKeys"><button id="prevWave" aria-label="Geser ke kiri">←</button><button id="nextWave" aria-label="Geser ke kanan">→</button></div><div class="meter"><div><b>Kemajuan</b><span id="journeyCount" aria-live="polite"></span></div><div class="track"><i id="trackFill"></i></div></div><button id="jump" class="yellow"></button></div></section>'
 const scroll=$('riverScroll'),course=$('course')
 let step=160,origin=120
 function show(n,smooth=true){
  scroll.scrollTo({left:origin+n*step-scroll.clientWidth/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
 }
 function layout(){
  const w=scroll.clientWidth,h=scroll.clientHeight
  if(!w||!h)return
  step=Math.min(252,Math.max(w<500?149:164,w/6.45))
  origin=Math.round(step*.63)
  const radius=Math.max(26,Math.min(70,h*.135,step*.345))
  course.style.width=(origin*2+step*(goal-1))+'px'
  course.style.setProperty('--diam',radius*2+'px')
  const amplitude=Math.max(0,(h-2*radius-98)*.46)
  let prior='',d=''
  lessons.forEach(([title],n)=>{
   const x=origin+step*n,y=h*.5-16+amplitude*[0,-1,0,1][n%4]
   if(n)d+=' C'+(x-step*.44)+' '+prior+' '+(x-step*.56)+' '+y+' '+x+' '+y
   else d='M'+x+' '+y
   const node=$('bubble'+n)
   node.style.left=x+'px';node.style.top=y+'px'
   node.style.setProperty('--shift',-(n%4)*.62+'s')
   node.classList.toggle('done',done.has(n));node.classList.toggle('here',next()===n)
   node.querySelector('b').textContent=done.has(n)?'✓':n+1
   node.setAttribute('aria-label',(n+1)+'. '+title+(done.has(n)?', selesai':''))
   prior=y
  })
  $('dashes').innerHTML='<path class="shadowPath" d="'+d+'"/><path d="'+d+'"/>'
 }
 function scrollKeys(){
  $('prevWave').disabled=scroll.scrollLeft<=1
  $('nextWave').disabled=scroll.scrollLeft+scroll.clientWidth>=scroll.scrollWidth-2
 }
 function refresh(){
  renderProgress();layout();scrollKeys()
 }
 const activate=n=>{
  idx=n
  if(n===0)return open()
  visit(n,()=>{refresh();show(next()===-1?n:next())},m=>{show(m);activate(m)})
 }
 lessons.forEach((_,n)=>{
  const node=$('bubble'+n)
  node.onclick=()=>activate(n)
  node.onfocus=()=>{idx=n}
  node.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   idx=Math.max(0,Math.min(goal-1,n+(e.key==='ArrowRight'?1:-1)))
   $('bubble'+idx).focus({preventScroll:true});show(idx)
  }
 })
 $('jump').onclick=()=>next()<0?finish():activate(next())
 const move=dir=>{
  const left=scroll.scrollLeft+dir*Math.max(step,Math.floor(scroll.clientWidth/step-1)*step)
  idx=Math.max(0,Math.min(goal-1,Math.round((left+scroll.clientWidth/2-origin)/step)))
  scroll.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 $('prevWave').onclick=()=>move(-1);$('nextWave').onclick=()=>move(1)
 scroll.onscroll=scrollKeys
 scroll.onwheel=e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();scroll.scrollLeft+=e.deltaY*(e.deltaMode?25:1)}}
 let grab=null,dragged=false
 scroll.onpointerdown=e=>{
  dragged=false
  if(e.pointerType==='mouse'&&e.button===0)grab={x:e.clientX,left:scroll.scrollLeft}
 }
 scroll.onpointermove=e=>{
  if(!grab||!e.buttons)return
  const dx=e.clientX-grab.x
  if(Math.abs(dx)>6&&!dragged){scroll.setPointerCapture(e.pointerId);dragged=true}
  if(dragged)scroll.scrollLeft=grab.left-dx
 }
 scroll.onpointerup=scroll.onpointercancel=()=>{grab=null}
 scroll.addEventListener('click',e=>{if(dragged&&e.detail){e.stopPropagation();dragged=false}},true)
 const observer=new ResizeObserver(()=>{if(!scroll.isConnected){observer.disconnect();return}layout();show(idx,false);scrollKeys()})
 refresh();show(idx,false);scrollKeys();observer.observe(scroll)
}

let request=0
async function visit(n,refresh,advance){
 const dialog=$('modal'),token=++request
 const [title,,,intro,,question,answers,correct,reason]=lessons[n]
 const active=()=>token===request&&dialog.open&&!!$('fieldLab')
 dialog.innerHTML='<section id="fieldLab"><div class="labHeader"><button id="returnPath">← Jalur belajar</button><span>Gelembung '+(n+1)+' / '+goal+'</span></div><h2 id="title">'+title+'</h2><p>'+intro+'</p><div id="lessonBody"><progress></progress><p>Ruru sedang menguji kota…</p></div></section>'
 const close=()=>{dialog.close();refresh()}
 $('returnPath').onclick=close
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('returnPath').focus()
 const list=await experiment(n,active)
 if(!active())return
 const seen=new Set([0])
 let selected=0,flooded=false,zoomed=n!==11&&n!==12&&n!==13,solved=false
 $('lessonBody').innerHTML='<div id="trialButtons">'+list.map(({tag},j)=>'<button id="trial'+j+'">'+tag+'</button>').join('')+'</div>'+
 '<div class="trialGrid"><div id="sceneBox"><canvas width="720" height="440" id="trialCity" aria-label="Peta percobaan"></canvas><div class="trialActions"><button id="floodView"></button><button id="trialZoom"></button></div></div>'+
 '<div class="numbers"><b id="measure"></b><table><thead><tr><th>Setelah 1 jam</th><th>Awal</th><th>Uji</th></tr></thead><tbody id="trialData"></tbody></table><small id="noted"></small></div></div>'+
 '<div id="checkLab"></div>'
 function render(){
  const {map,sim,tag,i,k,description,values}=list[selected]
  list.forEach((_,j)=>{
   const button=$('trial'+j)
   button.setAttribute('aria-pressed',selected===j)
   button.classList.toggle('tried',seen.has(j))
  })
  const c=$('trialCity'),flat=!supports3D()
  const scale=flat?16:18
  const cam={x:360,y:220,flat,turn:0,tilt:flat?Math.PI/2:.73,angle:flat?0:.57,zoom:zoomed&&i>=0?scale*3.35:scale}
  if(zoomed&&i>=0){
   const [x,y]=project(cam,i)
   cam.x+=360-x;cam.y+=215-y
  }
  const preview=i<0||n===11&&!selected?null:{index:i,key:k,ok:true}
  draw(c,cam,map,-1,flooded?sim:null,false,0,false,preview)
  $('floodView').textContent=flooded?'Sebelum hujan':'Lihat genangan'
  $('trialZoom').hidden=i<0
  $('trialZoom').textContent=zoomed?'Seluruh kota':'Perbesar'
  $('measure').textContent=storms[sim.event][0]+' · '+tag
  $('trialData').innerHTML=['Luas tergenang','Bangunan basah','Meresap (mm)','Keluar (mm)'].map((label,j)=>{
   const a=list[0].values[j],b=values[j],format=j===0?coverage:fmt
   return '<tr><th>'+label+'</th><td>'+format(a)+'</td><td class="'+(format(a)!==format(b)?'diff':'')+'">'+format(b)+'</td></tr>'
  }).join('')
  $('noted').textContent=description||'Air meresap dan keluar dihitung rata-rata per petak. Angka berasal dari simulasi.'
 }
 function check(){
  if(solved)return
  const pending=list.filter((_,j)=>!seen.has(j))
  if(pending.length){
   $('checkLab').innerHTML='<div class="coach">'+owl()+'<div><b>Coba pilihan lain</b><br>Ketuk '+pending.map(a=>a.tag).join(' dan ')+' untuk membandingkan hasil.</div></div>'
   return
  }
  if($('answer0'))return
  $('checkLab').innerHTML='<h3>'+question+'</h3><div class="decide">'+answers.map((v,j)=>'<button id="answer'+j+'">'+v+'</button>').join('')+'</div><div role="status" id="response"></div>'
  $('checkLab').scrollIntoView({block:'nearest'})
  answers.forEach((_,j)=>$('answer'+j).onclick=()=>{
   if(solved)return
   const good=j===correct
   $('answer'+j).classList.add(good?'yes':'no')
   $('answer'+j).disabled=true
   $('response').innerHTML='<div class="coach">'+owl()+'<div><b>'+(good?'✓ Tepat!':'Coba lagi.')+'</b> '+reason+'</div></div>'
   if(good){
    solved=true;mark(n);refresh()
    $('answer'+(1-j)).disabled=true
    const m=next()<0?-1:n+1<goal?n+1:next()
    $('response').insertAdjacentHTML('beforeend','<div class="labEnd"><button id="toTrail">Lihat jalur</button>'+(m>=0?'<button class="yellow" id="goNext">Lanjut →</button>':'')+'</div>')
    $('toTrail').onclick=close
    if(m>=0)$('goNext').onclick=()=>{if(m===0)dialog.close();advance(m)}
   }
   $('response').scrollIntoView({block:'nearest'})
  })
 }
 list.forEach((_,j)=>$('trial'+j).onclick=()=>{seen.add(j);selected=j;render();check()})
 $('trialZoom').onclick=()=>{zoomed=!zoomed;render()}
 $('floodView').onclick=()=>{flooded=!flooded;render()}
 render();check()
}
