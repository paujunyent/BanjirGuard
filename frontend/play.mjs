import {route,mark} from './trail.mjs'
import {owl,dialogue,speak} from './owl.mjs'
import {ambience,hoot} from './sound.mjs'
import {advise} from './advisor.mjs'
import {learner} from './advisor-model.mjs'
import {quiz} from './quiz.mjs'
import {items,template,start,storms,N,C,target,rootAt,keyAt,size,cells,edit,affected,expand,clearDrains,quarter,canTurn,turned,turnInPlace,pieceAt,coverage} from './island.mjs'
import {draw,thumb,pick,project,supports3D} from './scene.mjs'
const $=id=>document.getElementById(id),canvas=$('world'),modal=$('modal')
const icons={
 done:'M4 12l5 5L20 6',
 bin:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7',
 sparkle:'M10 3l2.7 7.3L20 13l-7.3 2.7L10 23l-2.7-7.3L0 13l7.3-2.7zM19 2v6M16 5h6',
 quiz:'M8 4H5v17h14V4h-3M9 3h6v4H9zM8 13l3 3 5-6',book:'M12 6Q8 2 2 5v15q5-3 10 0 5-3 10 0V5q-6-3-10 1v14',
 build:'M3 8 12 3l9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',
 go:'M9 5l7 7-7 7',close:'M6 6l12 12M18 6 6 18',undo:'M4 9h10a6 6 0 0 1 0 12h-3M9 4 4 9l5 5',
 erase:'M3 14 14 3l7 7-11 11H9zM7 10l7 7M10 21h11',
 left:'M4 5v6h6M5 10a8 8 0 1 1 2 8',right:'M20 5v6h-6M19 10a8 8 0 1 0-2 8',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 rain:'M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 4 4 0 0 1 1 8M9 13l-2 5m6-4-2 6m6-4-2 5',
 river:'M2 6q3-3 6 0t6 0t7 0M2 12q3-3 6 0t6 0t7 0M2 18q3-3 6 0t6 0t7 0',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M12 7a5 5 0 1 0 .01 0',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 plan:'M3 3h18v18H3zM12 3v18M3 12h18',help:'M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.3'
}
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'
const b=(id,label,icon,cl='')=>'<button id="'+id+'" class="'+cl+'">'+(icon?svg(icon):'')+label+'</button>'
const tool=(id,label,icon,cl='')=>'<button id="'+id+'" class="'+cl+'" title="'+label+'" aria-label="'+label+'">'+svg(icon)+'</button>'
const on=(id,fn)=>{if($(id))$(id).onclick=fn}
const choice=(id,title,text,icon)=>b(id,'<span>'+title+'<small>'+text+'</small></span>',icon,'choice')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let page='home',map=template(),pieces='house',group=0,history=[],focus=-1,guide=0,storm,paused=false,dirty=true,zoom=1,pan=[0,0],moving=null,previous=null,toastId,slots=[],slot=0,tutorial=false
const cam={turn:0,angle:.62,tilt:.67,flat:false}
let panMode=false,selection=-1,angles={}
const oriented=k=>tutorial?k:turned(k,angles[k]||0)
const selectedPiece=()=>oriented(pieces)
try{
 const current=JSON.parse(localStorage.bgIslands45||'[]'),legacy=JSON.parse(localStorage.bgIslands42||'[]'),prior=JSON.parse(localStorage.bgIslands41||'[]'),old=JSON.parse(localStorage.bgIslands4||'[]')
 slots=[0,1,2].map(i=>expand(current?.[i])??expand(legacy?.[i])??expand(prior?.[i]??old?.[i])?.map(k=>k==='drain'?'clear':k))
}catch{slots=[]}
function save(){
 if(tutorial)return
 slots[slot]=map.slice()
 try{localStorage.bgIslands45=JSON.stringify(slots);$('status').textContent='Pulau '+(slot+1)+' • Tersimpan otomatis'}catch{$('status').textContent='Penyimpanan gagal';say('Pulau ini hanya ada selama halaman terbuka.')}
}
function say(s){$('toast').textContent=s;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').textContent='',3200)}
function pop(title,html,goBack=()=>modal.close()){
 deselect()
 say('')
 modal.innerHTML=b('dialogBack','← Kembali')+tool('x','Tutup','close','close')+'<h2 id="title">'+title+'</h2>'+html
 on('dialogBack',goBack);on('x',()=>modal.close());if(!modal.open)modal.showModal();modal.scrollTop=0
}
modal.onclose=()=>{
 dirty=true
 if(page==='rain'&&!modal.open&&storm.t<60){
  last=performance.now()
  if(!paused)ambience(['drizzle','heavy','river'][storm.event])
 }
}
function resetCam(){zoom=1;pan=[0,0];cam.turn=0;cam.flat=false;panMode=false;dirty=true}
function preview(){
 if(page!=='edit')return
 if(suggestion)return {index:suggestion.i,key:suggestion.k,ok:true,all:suggestion.k==='clear'}
 if(guide){
  const step=practiceSteps[guide]
  return step.k?{index:step.i,key:step.k,ok:true,all:step.k==='clear'}:undefined
 }
 if(selection>=0&&!moving?.dragged)return {index:selection,key:map[selection],ok:true,selected:true}
 if(focus<0||panMode)return
 if(!moving&&pieces!=='erase'&&canTurn(pieceAt(map,focus))){
  return {index:rootAt(map,focus),key:pieceAt(map,focus),ok:true,selected:true}
 }
 if(pieces==='erase'&&moving?.kind!=='piece')return {index:rootAt(map,focus),key:pieceAt(map,focus),ok:true}
 const from=moving?.dragged&&moving.kind==='map'&&map[moving.i]!=='grass'?moving.i:-1
 const key=moving?.kind==='piece'?oriented(moving.k):from>=0?pieceAt(map,from):selectedPiece()
 const index=destination(focus,from)
 return {index:index<0?focus:index,key,ok:from>=0?!!edit(map,index,key,from):!!cells(index,key).length}
}
// Preserve the cell grabbed inside a large object when moving it.
function destination(i,from){
 if(i<0||from<0)return i
 const r=rootAt(map,from)
 return i%N<from%N-r%N||i<from-r?-1:i-(from-r)
}
function render(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const ratio=Math.min(1.65,window.devicePixelRatio||1.25,1540/w)
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
 }
 const plan=cam.flat||!supports3D()
 cam.angle=(plan?0:.62)+cam.turn*Math.PI/2
 cam.tilt=plan?Math.PI/2:.67
 canvas.dataset.turn=cam.turn*90
 const U=Math.min(w/(plan?N+1:N*1.48),h/(plan?N+1:N*.98))*ratio*zoom
 Object.assign(cam,{zoom:U,x:canvas.width/2+pan[0]*ratio,y:canvas.height/2+pan[1]*ratio})
 draw(canvas,cam,map,focus,storm,page==='home',reduced?0:performance.now()/1000,page==='rain'&&!paused&&!reduced&&storm?.t<60,preview())
 positionActions()
 dirty=false
}
new ResizeObserver(()=>dirty=true).observe(canvas)
function journey(index){
 resetSuggestion();ambience('sun');modal.close();say('')
 page='journey';guide=0;tutorial=false;storm=null;focus=-1;moving=null
 document.body.className='journey'
 $('status').textContent='';$('top').innerHTML=''
 route({ui:$('ui'),open:()=>story(0),finish:()=>{home();choose()}},index)
}
function home(){
 canvas.style.cursor='';deselect()
 resetSuggestion();ambience('sun')
 modal.close();say('');page='home';guide=0;tutorial=false;storm=null;focus=-1;moving=null;map=template();resetCam()
 document.body.className='home'
 $('status').textContent=''
 $('top').innerHTML=''
 $('ui').innerHTML='<div id="intro"><span class="tag">PETUALANGAN AIR</span><h1>Pulau <span>Hujan</span></h1><p>Bangun kota impianmu. Saat hujan turun, ke mana airnya pergi?</p><div id="playmenu">'+b('learn','Belajar main'+svg('go'),'book','yellow')+b('build','Bangun kota'+svg('go'),'build')+b('quiz','Kuis'+svg('go'),'quiz')+'</div></div><div class="homenote">Simulasi belajar • Bukan prakiraan cuaca</div>'
 on('learn',()=>journey());on('build',choose)
 on('quiz',()=>{
  pop('Kuis','<section id="exam"></section>')
  quiz($('exam'),choose)
 })
}
on('home',()=>tutorial?confirmAction('Keluar dari latihan?','Kota latihan akan dimulai lagi dari awal.',home):home())
on('back',()=>page==='rain'?back():tutorial?confirmAction('Kembali ke jalur?','Latihan ini akan dimulai lagi dari awal.',()=>journey(0)):home())
function confirmAction(title,desc,fn){
 pop(title,'<p>'+desc+'</p><div class="row">'+b('cancel','Batal')+b('yes','Ya, lanjut',null,'yellow')+'</div>')
 on('yes',()=>{modal.close();fn()});on('cancel',()=>modal.close())
}
function choose(){
 pop('Pilih pulaumu','<p>Buat tiga dunia yang berbeda. Kotamu tersimpan di peramban ini.</p>'+[0,1,2].map(j=>choice('slot'+j,'Pulau '+(j+1),slots[j]?'Lanjutkan kotamu':'Mulai kota baru',slots[j]?'build':'plus')).join(''))
 for(let j=0;j<3;j++)on('slot'+j,()=>{slot=j;if(slots[j])enter(slots[j].slice());else land()})
}
function land(){
 pop('Mulai dari mana?',choice('empty','Tanah kosong','Semua petak bebas kamu isi.','plan')+choice('village','Kampung kecil','Ubah rumah, sekolah dan sungai.','build'))
 on('dialogBack',()=>page==='home'?choose():modal.close())
 on('empty',()=>enter(template('blank')));on('village',()=>enter(template()))
}
let guess=0,lessonStart=0
function story(n){
 const slides=[
 ['Halo, aku Bubu!','Aku setetes air hujan. Saat jatuh di tanah, aku bisa meresap. Kalau jatuh di beton, aku mengalir ke tempat yang lebih rendah.'],
 ['Kapan terjadi banjir?','Kalau air datang lebih cepat daripada air yang meresap atau keluar, air akan menumpuk. Sungai yang terlalu penuh juga bisa meluap ke daratan.'],
 ['Bantu kotaku, yuk!','Pohon membantu air masuk ke tanah. Selokan mengalirkan air yang tersisa, asalkan kisinya tidak tertutup sampah. Yuk, uji keduanya dan tambahkan taman!']
 ]
 pop(slides[n][0],'<div id="story"><svg class="mascot" viewBox="0 0 360 130" aria-hidden="true"><path fill="#fff" d="M30 53a14 14 0 0 1 8-27 21 21 0 0 1 39 5 12 12 0 0 1 3 22Z"/><path d="M0 98Q90 72 180 97T360 87V130H0" fill="#91d356"/><path d="M0 123Q130 83 224 115T360 106V130H0" fill="#39bdec"/><path fill="#1399ed" stroke="#fff" stroke-width="4" d="M180 8 Q141 56 141 74a39 38 0 0 0 78 0Q219 56 180 8Z"/><path d="M162 50l10-14" stroke="#aaf5ff" stroke-width="7" stroke-linecap="round"/><g fill="#14304c"><ellipse cx="166" cy="71" ry="6" rx="4"/><ellipse cx="194" cy="71" ry="6" rx="4"/></g><path d="M172 83q8 10 16 0" stroke="#113a62" stroke-width="4" fill="none" stroke-linecap="round"/><path fill="#ffedac" d="M270 70h44v32h-44z"/><path fill="#fc6938" d="M260 71l32-29 32 29Z"/><path fill="#126aa3" d="M287 82h11v20h-11z"/></svg><p>'+slides[n][1]+'</p></div><div class="row"><span>'+(n+1)+' / 3</span>'+b('next',n===2?'Ayo coba!':'Lanjut','go','yellow')+'</div>')
 if(n)on('dialogBack',()=>story(n-1))
 on('next',()=>{
  if(n<2)return story(n+1)
  pop('Tebak dulu, yuk!','<p>Setelah menanam pohon, membersihkan selokan dan membuat taman, bagaimana luas wilayah yang tergenang saat hujan yang sama?</p>'+['Lebih sedikit','Sama saja','Lebih banyak'].map((v,i)=>choice('guess'+i,v,'','go')).join(''))
  on('dialogBack',()=>story(2))
  for(let i=0;i<3;i++)on('guess'+i,()=>{guess=i;enter(template('tour'),true)})
 })
}
function enter(a,t=false){
 modal.close();map=a;tutorial=t;angles={};selection=-1;guide=t?1:0;previous=null;history=[];focus=-1;pieces='house';group=0;resetCam();if(t)return setLesson(1);editor();save()
}
const practiceSteps={
 1:{k:'drain',i:target,text:'Pasang selokan di petak kuning. Perhatikan sampah yang menutup jalur masuk air.'},
 2:{text:'Biarkan selokan tersumbat dulu. Tekan “Turunkan hujan” untuk melihat kondisi awal.'},
 3:{k:'tree',i:target-1,text:'Tanam pohon di petak kuning. Tanah di sekitar akar membantu air meresap.'},
 4:{text:'Ulangi hujan yang sama. Perhatikan angka air meresap meski selokan masih tersumbat.'},
 5:{k:'clear',i:target,text:'Bersihkan semua selokan sekaligus. Sampah yang menutup kisi menghalangi aliran keluar.'},
 6:{text:'Turunkan hujan lagi. Sekarang perhatikan air yang keluar melalui selokan bersih.'},
 7:{k:'garden',i:target+N,text:'Pasang taman di area kuning. Tanah cekung menahan air agar sempat meresap.'},
 8:{text:'Uji ketiganya bersama. Apakah pohon, selokan bersih dan taman bisa mengatasi semua genangan?'}
}
function setLesson(n){
 guide=n
 const step=practiceSteps[n]
 resetCam();zoom=step.k==='clear'?1:step.k?2.1:1
 focus=step.i??-1
 pieces=step.k==='clear'?'drain':step.k||'house'
 group=items[pieces][1]
 editor()
}
function guideText(){
 if(!guide)return ''
 const {k,text}=practiceSteps[guide]
 return '<div class="panel" id="guide"><span>'+guide+'/8</span><div>'+text+'</div>'+
 (k?b('lessonAction',k==='clear'?'Bersihkan':k==='tree'?'Tanam':'Pasang',null,'yellow'):'')+'</div>'
}
function lessonReport(result,old){
 if(guide===2)return 'Selokan sudah dipasang, tetapi sampah menutup kisinya. Air belum bisa keluar lewat sana. Sekarang coba ganti satu petak beton dengan pohon.'
 if(guide===4)return 'Tanah di sekitar akar menyerap air. Rata-rata air yang meresap naik dari '+num(old.absorbed/C)+' menjadi '+num(result.absorbed/C)+' mm. Satu pohon membantu, tetapi air masih bisa menggenang. Bagaimana jika semua selokan dibersihkan?'
 if(guide===6)return 'Kisi yang terbuka memberi sisa air jalan keluar. Rata-rata air yang keluar dari pulau naik dari '+num(old.exit/C)+' menjadi '+num(result.exit/C)+' mm. Selokan melengkapi pohon saat tanah tidak sanggup menyerap semua air.'
 const answer=result.wet<lessonStart?0:result.wet===lessonStart?1:2
 return 'Tebakanmu '+['lebih sedikit','sama saja','lebih banyak'][guess]+'. '+(guess===answer?'Tepat! ':'Coba lihat perubahannya. ')+'Luas kota yang tergenang berubah dari '+coverage(lessonStart)+' menjadi '+coverage(result.wet)+'. Pohon membantu air meresap dan selokan bersih memberi air jalan keluar. Setelah taman ditambah, resapan rata-rata naik dari '+num(old.absorbed/C)+' menjadi '+num(result.absorbed/C)+' mm. Air bisa lebih dangkal meski luas genangan tetap sama.'
}
function controls(edit){
 return '<div id="tools">'+(edit?tool('undo','Urungkan','undo')+tool('erase','Hapus benda','erase',pieces==='erase'?'chosen':''):'')+tool('left','Putar kamera 90° ke kiri','left')+tool('right','Putar kamera 90° ke kanan','right')+tool('minus','Perkecil','minus')+tool('plus','Perbesar','plus')+(edit?tool('pan','Geser kamera','move',panMode?'chosen':''):'')+tool('plan','Peta dari atas atau 3D','plan')+(edit?b('run','Turunkan hujan','rain','yellow'):b('return','Bangun lagi','build','yellow'))+'</div>'
}
function wireCam(){
 on('left',()=>rotate(-1));on('right',()=>rotate(1));on('plus',()=>scale(.16));on('minus',()=>scale(1/1.16-1))
 on('plan',()=>{cam.flat=!cam.flat;pan=[0,0];zoom=1;dirty=true})
 on('pan',()=>{deselect();panMode=!panMode;$('pan').classList.toggle('chosen',panMode);dirty=true})
 on('return',back)
}
function rotate(dir){
 cam.turn=(cam.turn+dir+4)%4
 // Rotate the camera offset around the same world point when zoomed in.
 const aspect=cam.flat||!supports3D()?1:Math.sin(.67)
 pan=[-dir*pan[1]/aspect,dir*pan[0]*aspect]
 dirty=true
}
function scale(q){zoom=Math.max(.65,Math.min(5,zoom*(1+q)));if(zoom<=1)pan=[0,0];dirty=true}
function deselect(){
 if(selection<0)return
 selection=-1
 if($('actions'))$('actions').hidden=true
 focus=-1;dirty=true
 rotationControls()
}
function selectAt(i){
 if(tutorial||pieces==='erase'||!canTurn(pieceAt(map,i)))return false
 selection=rootAt(map,i)
 dirty=true;focus=-1;say('')
 rotationControls()
 return true
}
// Reserve space for both orientations so repeated clicks stay on the same button.
function positionActions(){
 const bar=$('actions')
 if(!bar)return
 bar.hidden=selection<0||!!moving?.dragged
 if(bar.hidden)return
 const key=map[selection],r=canvas.getBoundingClientRect()
 const zone=[...cells(selection,key),...cells(selection,turned(key))]
 const points=zone.map(i=>project(cam,i))
 const xs=points.map(p=>p[0]*r.width/canvas.width),ys=points.map(p=>p[1]*r.height/canvas.height)
 const padding=cam.zoom*r.width/canvas.width*.75+9
 const left=Math.min(...xs)-padding,right=Math.max(...xs)+padding
 const top=Math.min(...ys)-padding,bottom=Math.max(...ys)+padding
 if(left>r.width||right<0||top>r.height||bottom<0){deselect();return}
 const w=bar.offsetWidth,h=bar.offsetHeight
 let x=right,y=(top+bottom-h)/2
 if(x+w>r.width-7){
  if(left-w>20)x=left-w
  else{
   x=(left+right-w)/2
   y=bottom+h<r.height-8?bottom:top-h
  }
 }
 bar.style.left=Math.round(r.left+Math.max(7,Math.min(x,r.width-w-7)))+'px'
 bar.style.top=Math.round(r.top+Math.max(7,Math.min(y,r.height-h-7)))+'px'
}
function rotateExisting(i){
 const key=pieceAt(map,i)
 if(!canTurn(key))return
 const next=turnInPlace(map,i)
 if(!next)return say('Ruang kurang. Geser benda ke tempat kosong dulu.')
 history.push(map);if(history.length>150)history.shift()
 map=next;changed();rotationControls()
 say('')
}
function rotationControls(){
 if(!$('rotatePiece'))return
 $('rotatePiece').disabled=!canTurn(pieces)||selection>=0
 $('rotatePiece').title='Putar benda pilihan 90° (R)'
 $('rotatePiece').setAttribute('aria-keyshortcuts','R')
 const active=selection>=0
 $('pieces').classList.toggle('selecting',active)
 if(active){
  const k=map[selection],name=items[keyAt(map,selection)][0]
  $('selectionName').textContent=name+' · '+size(k).join(' × ')+' · '+quarter(k)*90+'°'
  $('hint').textContent='Seret untuk memindahkan. Klik ✓ atau tekan Esc untuk selesai.'
 }else if(pieces!=='erase'){
  $('hint').textContent='Klik bangunan untuk memutarnya. '+items[pieces][4]
 }
}
window.addEventListener('keydown',e=>{
 if(page!=='edit'||tutorial||modal.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'&&selection>=0){deselect();canvas.focus();return}
 if(e.key.toLowerCase()!=='r'||(moving&&moving.kind!=='piece'))return
 if(selection>=0&&!moving){e.preventDefault();rotateExisting(selection);return}
 if(moving)pieces=moving.k
 if(!canTurn(pieces))return
 e.preventDefault();rotateSelection()
})
function rotateSelection(){
 angles[pieces]=((angles[pieces]||0)+1)%4
 markPiece()
 const k=selectedPiece(),img=$('p-'+pieces).querySelector('img')
 img.src=thumb(k)
 $('p-'+pieces).querySelector('small').textContent=size(k).join(' × ')
 if(moving&&$('ghost').querySelector('img'))$('ghost').querySelector('img').src=img.src
 say(items[pieces][0]+' · '+angles[pieces]*90+'° · '+size(k).join(' × '))
}
function editor(){
 canvas.style.cursor='';selection=-1
 resetSuggestion();ambience('sun')
 page='edit';storm=null;dirty=true;paused=false;moving=null
 document.body.className=guide?'guided':''
 $('status').textContent=tutorial?'Kota latihan':'Pulau '+(slot+1)
 $('top').innerHTML=(tutorial?'':b('advisor',owl()+'Tanya Ruru')+b('trash','','bin'))+tool('tips','Cara bermain','help')+b('new','Ulang','undo')
 $('ui').innerHTML='<aside id="tray" class="panel"><div class="row"><h2>Kotak benda</h2><span class="gridSize">25 × 25</span></div>'+(tutorial?'':'<div id="rotateRow">'+b('rotatePiece','Putar benda <kbd>R</kbd>','right')+'</div>')+'<div id="tabs"></div><div id="pieces"></div><div id="hint"></div></aside>'+guideText()+controls(true)
 wireCam();palette();updateTrash()
 on('rotatePiece',rotateSelection)
 if(!tutorial){
  $('ui').insertAdjacentHTML('beforeend','<div hidden id="actions" role="group" aria-label="Ubah benda"><div id="selectionName" aria-live="polite"></div><div>'+b('turnPlaced','Putar <kbd>R</kbd>','right','yellow')+tool('finishTurn','Selesai (Esc)','done')+'</div></div>')
  $('turnPlaced').setAttribute('aria-keyshortcuts','R')
  $('finishTurn').setAttribute('aria-keyshortcuts','Escape')
  on('turnPlaced',()=>rotateExisting(selection))
  on('finishTurn',()=>{deselect();canvas.focus()})
 }
 on('advisor',advisorMenu)
 on('trash',cleanAll)
 on('lessonAction',()=>{const step=practiceSteps[guide];if(step.k==='clear')cleanAll();else place(step.i,step.k)})
 if(guide&&practiceSteps[guide].k)$('p-'+pieces)?.scrollIntoView({block:'nearest',inline:'nearest'})
 on('tips',()=>pop('Cara membangun','<p>Seret benda ke petak atau ketuk benda lalu ketuk petak. Ukuran menunjukkan lebar × panjang dalam petak. Bingkai merah berarti tidak muat. Benda baru menggantikan seluruh benda yang disentuh. Seret benda ke tempat kosong atau tukar dengan benda berukuran sama.</p><p>Pilih benda lalu tekan <b>Putar benda</b> atau tombol R untuk memutarnya 90°. Klik bangunan di peta untuk memilihnya. Tekan <b>Putar</b> atau <b>R</b> berulang kali. Klik ✓, petak kosong atau tekan Esc untuk selesai. Setiap putaran langsung tersimpan. Gunakan Urungkan untuk membatalkannya.</p><p>Pakai penghapus untuk mengembalikan rumput. Panah melingkar memutar kamera 90°. Aktifkan panah empat arah untuk menggeser kamera. Tekan ikon kotak untuk melihat dari atas.</p><p>Gunakan roda tetikus untuk memperbesar. Geser dengan tombol kanan. Panah papan ketik memilih petak, Enter memasang dan Delete menghapus.</p><p>Setelah membangun, pilih hujan. Ubah kotamu, lalu coba cuaca yang sama lagi!</p>'))
 on('new',()=>confirmAction('Mulai dari awal?','Isi pulau ini akan diganti.',()=>tutorial?enter(template('tour'),true):land()))
 on('run',()=>guide?(guide%2?say(practiceSteps[guide].text):run(1)):weather())
 on('undo',()=>{if(history.length){
  deselect();say('');map=history.pop()
  if(guide)setLesson(guide-1)
  changed()
 }})
 on('erase',()=>{pieces='erase';palette()})
 $('undo').disabled=!history.length||guide%2===1
}
function palette(){
 $('tabs').innerHTML=['Kota','Alam','Air'].map((v,i)=>b('g'+i,v,null,group===i?'chosen':'')).join('')
 for(let j=0;j<3;j++)on('g'+j,()=>{group=j;pieces=Object.keys(items).find(k=>items[k][1]===j);palette()})
 const keys=Object.keys(items).filter(k=>items[k][1]===group)
 $('pieces').innerHTML=keys.map(k=>b('p-'+k,'<img draggable="false" alt="" src="'+thumb(oriented(k))+'">'+items[k][0]+'<small>'+size(oriented(k)).join(' × ')+'</small>',null,'piece '+(pieces===k?'chosen':''))).join('')
 for(const k of keys){
  const el=$('p-'+k)
  el.setAttribute('aria-pressed',pieces===k)
  el.onpointerdown=e=>{if(e.button!==0)return;moving={kind:'piece',id:e.pointerId,k,x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)}
  el.onclick=()=>{pieces=k;markPiece()}
 }
 markPiece()
}
function markPiece(){
 deselect()
 resetSuggestion()
 panMode=false;$('pan').classList.remove('chosen');dirty=true
 for(const el of document.querySelectorAll('.piece')){
  const active=el.id==='p-'+pieces;el.classList.toggle('chosen',active);el.setAttribute('aria-pressed',active)
 }
 $('erase').classList.toggle('chosen',pieces==='erase')
 $('hint').textContent=guide&&pieces==='drain'?'Kisi tertutup sampah menahan aliran. Ikuti petunjuk kuning di atas.':pieces==='erase'?'Ketuk petak untuk menghapus benda.':'Seret atau ketuk. '+items[pieces][4]
 rotationControls()
}
function changed(){resetSuggestion();updateTrash();dirty=true;$('undo').disabled=!history.length||guide%2===1;save()}
function place(i,k,from=-1){
 if(i<0||page!=='edit')return
 if(guide){
  const step=practiceSteps[guide]
  if(!step.k||from>=0)return say(step.text)
  if(step.k==='clear')return map[i]==='drain'?cleanAll():say(step.text)
  if(!cells(step.i,step.k).includes(i)||k!==step.k)return say(step.text)
  i=step.i
 }
 if(from<0&&!guide&&map[i]==='clear'&&k==='drain')return say('Selokan ini sudah bersih. Coba turunkan hujan!')
 if(from<0&&!guide&&map[i]==='drain'&&k!=='clear'&&k!=='erase'&&k!=='grass')return cleanAll()
 const dest=destination(i,from)
 const next=edit(map,dest,k,from)
 if(!next)return say(cells(dest,k).length?'Pilih tempat kosong atau benda berukuran sama.':'Tidak muat. Pilih petak lebih ke tengah.')
 if(next.every((v,j)=>v===map[j]))return
 history.push(map);if(history.length>150)history.shift()
 map=next
 if(k==='drain'&&from<0&&!guide)say('Selokan tersumbat! Ketuk tombol sampah untuk membersihkan semuanya.')
 if(guide)setLesson(guide+1)
 changed()
}

let suggestion=null,adviceJob=0
const locationOf=i=>'baris '+(1+Math.floor(i/N))+', kolom '+(i%N+1)
function resetSuggestion(){
 suggestion=null
 $('recommendation')?.remove()
 dirty=true
}
function updateTrash(){
 const el=$('trash')
 if(!el)return
 const total=map.filter(k=>k==='drain').length
 el.hidden=!total
 el.innerHTML=svg('bin')+'<span class="cleanLabel">Bersihkan semua</span><span class="count">'+total+'</span>'
 el.title='Bersihkan semua selokan tersumbat ('+total+')'
 el.setAttribute('aria-label',el.title)
}
function cleanAll(){
 if(page!=='edit'||guide&&guide!==5)return
 const count=map.filter(k=>k==='drain').length
 if(!count)return
 history.push(map);if(history.length>150)history.shift()
 map=clearDrains(map)
 if(guide)setLesson(6)
 changed()
 say(count+' selokan sudah bersih! Kini air bisa keluar lewat kisi.')
}
function owlPop(line,html,back){
 pop('Tanya Ruru',dialogue(line)+html,back)
 speak(modal)
}
function advisorMenu(){
 deselect()
 resetSuggestion()
 hoot()
 owlPop('Huu-huu! Aku Ruru. Dari dahan ini aku bisa melihat seluruh kotamu. Mau kita periksa aliran air saat cuaca apa?',
 storms.map(([name,,,desc],j)=>choice('advice'+j,name,desc,['sun','rain','river'][j])).join('')+
 '<details><summary>Bagaimana AI memilih?</summary><p class="note">AI belajar dari 96 kota simulasi. Ia memilih lokasi untuk taman, hutan, pohon, sumur resapan atau membersihkan selokan. Permainan menguji ulang hingga empat lokasi tiap jenis. Bangunan diutamakan. Hasil hanya berlaku di permainan dan belum tentu pilihan terbaik di seluruh peta.</p></details>')
 for(let j=0;j<3;j++)on('advice'+j,()=>recommend(j))
}
function rainGuide(){
 hoot()
 if(storm.t<60)ambience(null)
 recommend(storm.event)
}
async function recommend(event){
 const inRain=page==='rain'
 const leave=inRain?()=>modal.close():advisorMenu
 const job=++adviceJob,snapshot=map
 owlPop('Sebentar, ya… Aku sedang memeriksa kotamu.','<progress id="thinking"></progress>',leave)
 const active=()=>job===adviceJob&&modal.open&&!!$('thinking')&&snapshot===map
 await new Promise(resolve=>setTimeout(resolve,35))
 if(!active())return
 const result=await advise(map,event,learner,active)
 if(!active()||!result)return
 const {base,options}=result
 const info='<p>'+storms[event][0]+' · Setelah satu jam, <b>'+coverage(base.wet)+' wilayah kota</b> tergenang dan <b>'+base.homes+' bangunan</b> terdampak.</p>'
 const rows=options.map(({i,k,after},j)=>{
  const caption=k==='clear'?'Bersihkan semua selokan':k==='well'?'Tambahkan sumur resapan':'Tambahkan '+items[k][0].toLowerCase()
  const effect=after.wet===base.wet&&after.homes===base.homes?'Jumlah tetap, tetapi air di atas ambang genangan berkurang.':coverage(after.wet)+' wilayah kota tergenang · '+after.homes+' bangunan terdampak'
  return '<button class="choice option" id="option'+j+'"><img alt="" src="'+thumb(k)+'"><span>'+caption+'<small>'+(k==='clear'?map.filter(k=>k==='drain').length+' selokan tersumbat':locationOf(i))+'</small><small class="gain">'+effect+'</small></span>'+svg('go')+'</button>'
 }).join('')
 const first=options[0]
 const line=first?({clear:'Huu! Aku melihat sampah di kisi. Bagaimana kalau kita bersihkan semua selokan supaya air punya jalan keluar?',garden:'Ada ruang untuk taman! Cekungan kecil bisa menahan air sambil menunggu air meresap.',tree:'Aku menemukan tempat untuk pohon baru. Akar membantu air meresap. Boleh aku bertengger di sana nanti?',well:'Bagaimana kalau kita coba sumur resapan? Aku sudah menandai tempat yang bisa membantu air masuk ke tanah.',forest:'Hutan kecil bisa membantu tanah menyerap lebih banyak air. Mungkin teman-temanku juga akan mampir!'})[first.k]:base.wet?'Hmm… Aku belum menemukan perbaikan yang cocok. Mari periksa ruang kosong dan jalur air.':'Huu, kotamu kering di akhir uji ini! Mau mencoba cuaca lain?'
 owlPop(line,info+(rows?'<p class="note">'+(inRain?'Pilih saran untuk mengakhiri hujan dan melihat lokasinya. Tutup untuk kembali.':'Pilih satu untuk melihat lokasinya. Aku menguji tiap saran secara terpisah.')+'</p>'+rows:
 '<p>'+(base.wet?'Belum ada perubahan yang membantu dari pilihan yang diuji. Coba sediakan ruang hijau atau periksa jalur air.':'Tidak ada petak tergenang pada akhir uji. Coba cuaca lain sebelum mengubah kota.')+'</p>')+
 '<p class="note">Hasil simulasi permainan. Banjir masih bisa terjadi.</p>',leave)
 options.forEach((a,j)=>on('option'+j,()=>{if(inRain)editor();showSite(a,event)}))
}
function showSite(a,event){
 modal.close()
 resetSuggestion()
 const {i,k}=a
 panMode=false;$('pan').classList.remove('chosen')
 const [w,h]=size(k)
 zoom=k==='clear'?1:2.15;pan=[0,0];render()
 const [u,v]=project(cam,i),[x,y]=project(cam,i+(h-1)*N+w-1)
 pan=k==='clear'?[0,0]:[(canvas.width-u-x)*canvas.clientWidth/canvas.width/2,(canvas.height-v-y)*canvas.clientHeight/canvas.height/2]
 suggestion=a;dirty=true;say('')
 const why={clear:'Sampah menutup kisi. Bersihkan agar air bisa keluar.',garden:'Taman cekung menahan air dan memberi waktu untuk meresap.',tree:'Tanah di sekitar akar membantu air meresap.',forest:'Tanah hutan menyerap air di banyak petak.',well:'Sumur resapan membantu air masuk ke tanah di sini.'}
 $('ui').insertAdjacentHTML('beforeend','<div id="recommendation" class="panel">'+owl()+'<div><b>'+(k==='clear'?'Semua selokan':items[k][0])+(event===null?' tersumbat':' · '+storms[event][0])+'</b><small>'+why[k]+'</small></div>'+b('accept',k==='clear'?'Bersihkan':'Pasang',null,'yellow')+tool('cancelAI','Tutup saran','close')+'</div>')
 on('accept',()=>{
  resetSuggestion()
  if(k==='clear')cleanAll()
  else{place(i,k);say('Coba '+storms[event][0].toLowerCase()+' untuk melihat hasilnya.')}
 })
 on('cancelAI',resetSuggestion)
}

function weather(){
 pop('Pilih cuaca',storms.map(([name,r,u,desc],j)=>choice('w'+j,name,desc,['sun','rain','river'][j])).join('')+'<p class="note">Satu jam di pulau berlangsung sekitar 18 detik. Ini permainan belajar, bukan ramalan banjir.</p>')
 for(let j=0;j<3;j++)on('w'+j,()=>run(j))
}
let last=0
function run(event){
 canvas.style.cursor=''
 say('');resetSuggestion();ambience(['drizzle','heavy','river'][event])
 modal.close();page='rain';focus=-1;paused=false;dirty=true;storm=start(map,event);last=performance.now()
 document.body.className='raining';$('status').textContent='Simulasi • 1 jam';$('top').innerHTML=(guide?'':b('advisor',owl()+'Tanya Ruru'))+b('pause','Jeda')+b('skip','Lihat hasil')
 $('ui').innerHTML='<aside class="panel" id="tray"><h2>'+storms[event][0]+'</h2><progress id="clock" max="60"></progress><div id="stats"></div><div id="soilStatus" hidden><div>Daya serap tanah <b id="soilPct"></b></div><div class="soilBar"><i></i></div></div><p class="note wetNote">Biru tua menandai genangan di darat.</p></aside>'+controls(false)
 on('advisor',rainGuide)
 on('pause',()=>{paused=!paused;ambience(paused?null:['drizzle','heavy','river'][event]);last=performance.now();$('pause').textContent=paused?'Lanjut':'Jeda';dirty=true})
 on('skip',()=>{while(storm.t<60)storm.step();update()})
 wireCam();update()
}
const num=n=>n.toLocaleString('id-ID',{maximumFractionDigits:1})
// Plot the measured state of this run. The chart uses the same capacities as the solver.
function soilReport(result){
 if(!result.soilCells)return '<p class="note">Tidak ada lahan tanah yang memakai model resapan di pulau ini.</p>'
 const points=result.capacityLog.map((v,i)=>(i*5)+','+(72-66*v/result.initialCapacity).toFixed(2)).join(' ')
 return '<section class="soilReport"><strong>Daya serap tanah</strong><p>Tanah yang makin basah biasanya menyerap air lebih lambat. Perhatikan perubahan selama hujan ini.</p>'+
  '<svg viewBox="0 0 300 75" role="img" aria-label="Kapasitas resapan rata-rata dari '+num(result.initialCapacity)+' menjadi '+num(result.capacity)+' mm per jam"><polygon points="0,72 '+points+' 300,72" fill="#b0e9d6"/><polyline points="'+points+'" fill="none" stroke="#077865" stroke-width="3"/></svg>'+
  '<div><b>Awal · '+num(result.initialCapacity)+'</b><b>Akhir · '+num(result.capacity)+' mm/jam</b></div>'+
  '<p>Garis menunjukkan seberapa cepat tanah bisa menyerap air jika airnya cukup. Angka Air meresap menunjukkan air yang sudah masuk ke tanah.</p>'+
  '<small>Regresi linear belajar dari 12 titik uji di dua lokasi UMY. Hanya pola perubahan yang dipakai. Laju awal tiap jenis lahan mengikuti rancangan permainan.</small></section>'
}
function update(){
 $('clock').value=storm.t
 if(storm.soilCells){
  const percent=Math.round(100*storm.capacity/storm.initialCapacity)
  $('soilStatus').hidden=false
  $('soilPct').textContent=percent+'% dari awal'
  $('soilStatus').querySelector('i').style.width=percent+'%'
 }
 $('stats').innerHTML='<p>Menit ke<strong>'+storm.t+'</strong></p><p>Luas tergenang<strong>'+coverage(storm.wet)+'</strong></p><p>Air meresap<strong>'+num(storm.absorbed/C)+' mm</strong></p>'
 dirty=true
 if(storm.t===60){
  ambience('sun')
  $('top').innerHTML=(guide?'':b('advisor',owl()+'Tanya Ruru'))+b('replay','Ulangi','undo')+b('summary','Hasil','book')
  on('advisor',rainGuide)
  const result=storm,old=previous?.event===result.event&&(!guide||previous.step===guide-2)?previous:null,delta=old?result.wet-old.wet:0
  const compare=old?'<p>Dengan cuaca yang sama, luas genangan '+(delta?(delta<0?'turun':'naik')+' dari <b>'+coverage(old.wet)+'</b> menjadi <b>'+coverage(result.wet)+'</b>.':'tetap <b>'+coverage(result.wet)+'</b>.')+'</p>':''
  if(guide===2)lessonStart=result.wet
  if(guide===8)mark(0)
  const explanation=guide?lessonReport(result,previous):result.event===2?'Air masuk dari hulu. Coba sambungkan petak hulu ke tepi pulau dengan sungai.':'Coba ganti beberapa petak beton dengan taman. Jalankan cuaca yang sama dan bandingkan hasilnya.'
  const homes=affected(map,result.water)
  const report=(map.includes('drain')&&!guide?'<p class="blocked">Ada '+map.filter(k=>k==='drain').length+' selokan tersumbat. Air tidak bisa keluar lewat kisi itu. Bersihkan lalu uji cuaca yang sama.</p>':'')+'<p><b>'+coverage(result.wet)+' wilayah kota</b> tergenang setelah satu jam. <b>'+homes+' bangunan</b> terdampak.</p>'+compare+'<p>'+explanation+'</p><details><summary>Ke mana air pergi?</summary>'+soilReport(result)+'<p class="note">Rata-rata seluruh pulau dalam mm. Masuk '+num(result.input/C)+', meresap '+num(result.absorbed/C)+', keluar '+num(result.exit/C)+', tersisa '+num(result.stored/C)+'. Persentase membandingkan luas daratan yang tergenang dengan luas seluruh kota. Daratan dihitung tergenang mulai 20 mm air. Perairan dan jembatan tidak dianggap tergenang. Tampilan air diperbesar supaya mudah dilihat. Ini bukan ukuran banjir sungguhan.</p></details><div class="row">'+b('see','Lihat pulau')+b('restart',({2:'Tanam pohon',4:'Cek selokan',6:'Buat taman',8:'Lihat jalur'})[guide]||'Bangun lagi','build','yellow')+'</div>'
  if(!guide)previous={wet:result.wet,event:result.event,absorbed:result.absorbed}
  function show(){
   pop('Setelah hujan',report+(guide?'':b('afterAI',owl()+'Tanya Ruru untuk cuaca ini',null,'blue')))
   on('see',()=>modal.close());on('restart',back)
   on('afterAI',()=>{hoot();editor();recommend(result.event)})
  }
  on('summary',show);on('replay',()=>run(result.event));show()
 }
}
function back(){
 modal.close()
 if(guide&&storm.t===60){
  if(guide===8){journey();return}
  previous={wet:storm.wet,event:storm.event,absorbed:storm.absorbed,exit:storm.exit,step:guide}
  setLesson(guide+1);return
 }
 editor()
}
const at=e=>pick(canvas,cam,e.clientX,e.clientY)
function grab(e){
 if(cam.flat||!supports3D())return at(e)
 const rise=cam.zoom*Math.cos(cam.tilt)*canvas.clientHeight/canvas.height
 const heights={tower:3.12,tree:1.25,school:1.65,shop:.81,house:.91,hill:1.06,wall:.66,market:.84,hospital:1.36,play:1.1,bus:.94,forest:1.6,orchard:1.1}
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width
 for(let z=3.15;z>.06;z-=.06){
  const i=pick(canvas,cam,e.clientX,e.clientY+rise*z)
  if(i<0||!(heights[keyAt(map,i)]>=z))continue
  const [a,b]=project(cam,i,z)
  if(Math.abs(x-a)<cam.zoom*.41&&Math.abs((e.clientY-r.top)*canvas.height/r.height-b)<cam.zoom*.23)return i
 }
 return at(e)
}
canvas.onpointerdown=e=>{
 if(page==='home'||moving)return
 if(suggestion&&e.button===0&&!panMode){if(suggestion.k==='clear'?map[at(e)]==='drain':cells(suggestion.i,suggestion.k).includes(at(e)))$('accept').click();else resetSuggestion();return}
 const i=guide||['drain','clear'].includes(map[at(e)])?at(e):grab(e)
 moving={id:e.pointerId,x:e.clientX,y:e.clientY,i,kind:page==='rain'||panMode||e.button!==0||e.shiftKey||i<0?'pan':'map',pan:pan.slice()}
 canvas.setPointerCapture(e.pointerId)
}
canvas.addEventListener('pointermove',e=>{
 if(moving||page!=='edit'||panMode||guide||e.pointerType==='touch')return
 const touched=grab(e),selectable=pieces!=='erase'&&canTurn(pieceAt(map,touched))
 canvas.style.cursor=selectable?'pointer':selection>=0?'default':''
 const i=pieces==='erase'||selectable?touched:at(e)
 if(i!==focus){focus=i;dirty=true}
})
canvas.addEventListener('pointerleave',()=>{if(!moving&&!guide){focus=-1;dirty=true}})
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{if(page!=='home'){e.preventDefault();scale(-Math.sign(e.deltaY)*.1)}}
window.addEventListener('pointermove',e=>{
 const m=moving
 if(!m||m.id!==e.pointerId)return
 const dx=e.clientX-m.x,dy=e.clientY-m.y
 if(!m.dragged&&Math.hypot(dx,dy)<6)return
 if(!m.dragged&&m.kind!=='pan')deselect()
 m.dragged=true;dirty=true
 if(m.kind==='pan'){
  const bounds=[canvas.clientWidth,canvas.clientHeight].map(v=>v*Math.max(.45,zoom*.5))
  pan=[dx,dy].map((v,j)=>Math.max(-bounds[j],Math.min(bounds[j],v+m.pan[j])))
  return
 }
 const k=m.kind==='piece'?oriented(m.k):map[m.i]==='grass'||pieces==='erase'?selectedPiece():pieceAt(map,m.i)
 const g=$('ghost')
 if(g.hidden){g.hidden=false;g.innerHTML='<img alt="" src="'+thumb(k==='erase'?'grass':k)+'">'}
 g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'
 focus=guide?practiceSteps[guide].i??-1:at(e)
})
function release(){moving=null;$('ghost').hidden=true;dirty=true;focus=guide?practiceSteps[guide].i??-1:-1}
window.addEventListener('pointercancel',release)
window.addEventListener('pointerup',e=>{
 const m=moving
 if(!m||m.id!==e.pointerId)return
 const i=at(e)
 release()
 if(page!=='edit')return
 if(m.kind==='pan'){
  if(!m.dragged&&m.i<0&&e.button===0)deselect()
  return
 }
 if(m.kind==='piece'){pieces=m.k;markPiece();if(m.dragged)place(i,selectedPiece());return}
 if(!m.dragged){
  if(selectAt(m.i))return
  if(selection>=0){deselect();return}
 }
 if(m.dragged&&map[m.i]!=='grass'&&pieces!=='erase')place(i,pieceAt(map,m.i),m.i)
 else place(pieces==='erase'&&!m.dragged?m.i:i,selectedPiece())
})
canvas.onkeydown=e=>{
 if(page!=='edit')return
 let n=focus<0?target:focus
 if(e.key.startsWith('Arrow')){
  if(selection>=0){n=selection;deselect();focus=n}
  if(focus>=0){
   const dir=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key)
   const step=[-N,1,N,-1][(dir-cam.turn+4)%4]
   if(n+step>=0&&n+step<C&&Math.abs((n+step)%N-n%N)<2)n+=step
  }
  focus=Math.max(0,Math.min(C-1,n));dirty=true;e.preventDefault()
 }else if(['Enter',' ','Delete'].includes(e.key)){e.preventDefault();if(selection>=0){
   const i=selection;deselect();if(e.key==='Delete')place(i,'erase')
  }else if(e.key==='Delete')place(n,'erase')
  else if(!selectAt(n))place(n,selectedPiece())}
}
let frameTime=0
function frame(t){
 if(storm&&storm.t<60&&!paused&&!modal.open){
  if(t-last>=300){
   const count=Math.min(6,Math.floor((t-last)/300))
   for(let i=0;i<count;i++)storm.step()
   last+=count*300;update()
  }
  if(!reduced&&t-frameTime>40)dirty=true
 }
 if(dirty){render();frameTime=t}
 requestAnimationFrame(frame)
}
home();requestAnimationFrame(frame)
