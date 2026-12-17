import {quiz} from './quiz.mjs'
import {camera,city,objectAt} from './terrain.mjs'
import {compare,dashboard} from './panels.mjs'
import {lessonPage,community} from './lessons.mjs'
import {budget,base,mission,missions} from './water.mjs'
const $=id=>document.getElementById(id), main=$('main'), fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:3})
const labels=['Eksperimen Air','Uji Model AI','Belajar','Tantangan','Riwayat','Tentang AI','Kuis']
const btn=(id,title,cls='',disabled=false)=>'<button id="'+id+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+title+'</button>'
const on=(id,fn)=>{if($(id))$(id).onclick=fn}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const modal=html=>{$('content').innerHTML=html;$('pop').showModal()}
let timer
function say(text){$('notice').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',4200)}
async function api(url,method='GET',data){
 const r=await fetch('/api/'+url,{method,body:JSON.stringify(data)}),obj=await r.json()
 if(!r.ok)throw Error(obj.error)
 return obj
}
let badges=new Set()
try{badges=new Set(JSON.parse(localStorage.bgBadges||'[]'))}catch{}
let page=0,adult=false,phone=0,model,ai=null,feature=11,lesson=0,records=[],serial=0
const fresh=(mode=0)=>({mode,params:[{...base},{...base}],tick:0,guess:'',reason:'',moves:[],budget:100,mi:0,seed:7,version:'air-1'})
let s=fresh(-1),running=false,startTime=0,lastFrame=0
try{const last=JSON.parse(localStorage.bg);if(last.version==='air-1'&&Number.isInteger(last.tick)&&last.tick>=0&&last.tick<=24&&Array.isArray(last.params)&&last.params.length===2){s=last;ai=s.ai;page=last.screen===1?1:s.mode===3?3:0}}catch{}
const outputs=()=>s.params.map(p=>budget(p,s.tick))
const snapshot=()=>({...s,outputs:outputs(),ai,screen:page,modelVersion:model?.version||ai?.version||null})
function cache(){try{localStorage.bg=JSON.stringify(snapshot())}catch{}}
function reset(mode=s.mode){phone=0;s=fresh(mode);running=false;render()}
function render(){
 main.className=''
 serial++
 cache()
 $('nav').innerHTML=labels.map((n,i)=>btn('n'+i,n)).join('')
 on('brand',()=>{page=0;reset(-1)})
 labels.forEach((n,i)=>{$('n'+i).setAttribute('aria-pressed',page===i);on('n'+i,()=>{running=false;$('notice').textContent='';page=i;if(i===0&&s.mode===-1)reset(0);else if(i===3&&s.mode!==3)chooseMission(0);else if(i===0&&s.mode===3)reset(0);else render()})})
 $('level').textContent=adult?'Mode Umum':'Mode Anak'
 ;[lab,labAI,learn,lab,historyPage,about,()=>quiz(main)][page]()
}
on('level',()=>{adult=!adult;render()})
function chooseMission(i){
 const moves=s.mi===i&&s.mode===3?s.moves:[]
 const {a,b,cash}=mission(i,moves)
 s={...fresh(3),mi:i,moves,budget:cash,params:[a,b]};running=false;render()
}
function change(move){
 const next=move?s.moves.concat(move):s.moves.slice(0,-1)
 if(!mission(s.mi,next))return say('Pilihan melebihi anggaran atau batas misi.')
 phone=1;s.moves=next;chooseMission(s.mi)
}
const options=(list,sel)=>list.map((v,i)=>'<option value="'+i+'" '+(i===sel?'selected':'')+'>'+v+'</option>').join('')
function lab(){
 main.className=s.mode<0?'home':'lab'
 const m=s.mode,home=m<0,task=m===3,[a,b]=s.params,done=s.tick===24,changed=a.g!==b.g||a.d!==b.d
 const title=task?missions[s.mi][0]:'Hujan yang Sama, Kota yang Berbeda'
 const top='<div class="row between"><div><div class="tag">'+(task?'Tantangan · Misi '+(s.mi+1):'Kampung Melati · Eksperimen Air')+'</div><h1>'+title+'</h1></div>'+
 (home?btn('intro','Panduan singkat')+btn('begin','Mulai Eksperimen →','sun'):task?'<select aria-label="Misi" id="mi">'+options(missions.map(x=>x[0]),s.mi)+'</select>':'<select aria-label="Percobaan" id="mode">'+options(['1 · Halaman dan taman','2 · Kapasitas saluran','Eksplorasi bebas'],m)+'</select>')+'</div>'
 let controls=''
 if(task){
  let goal=missions[s.mi][4],only=missions[s.mi][5]
  controls='<b id="badges">★ '+badges.size+'/5</b> <b>Target B ≤ '+goal+' mm • Sisa Rp'+fmt(s.budget*1000000)+'</b> Biaya rekaan. '+(s.mi===4?'Gunakan taman dan saluran. ':'')+(s.moves.length?'Pilihan: '+s.moves.map(k=>k==='p'?'taman':'saluran').join(' + ')+'. ':'')+(only==='d'?'':btn('park','Taman +30 poin % • Rp40 juta','',s.budget<40))+(only==='p'?'':btn('drain','Saluran +6 mm/jam • Rp60 juta','',s.budget<60))+btn('undo','Batalkan','',!s.moves.length)+'<meter aria-label="Anggaran tersisa" min="0" max="100" value="'+s.budget+'"></meter><span class="hint">'+['Kurangi sisa air dengan anggaran awal Rp100 juta.','Gunakan taman untuk meningkatkan resapan.','Pulihkan saluran tanpa mengubah luas taman.','Mulai dari permukaan kedap dan buka ruang untuk resapan.','Hadapi hujan 46 mm/jam dengan kedua jenis tindakan.'][s.mi]+'</span>'
 }else if(m===2){
  controls=[['r','Hujan (mm/jam)',80],['h','Durasi (jam)',4],['g','Resapan B (%)',100],['d','Saluran B (mm/jam)',40]].map(([k,n,max])=>'<label>'+n+'<input type="number" id="'+k+'" min="'+(k==='h'?1:0)+'" max="'+max+'" value="'+b[k]+'"></label>').join('')
 }else if(!home){
  controls='<b>'+(m?'Jika saluran B lebih besar':'Jika beton di B diganti taman')+', berapa sisa air di B dibanding A?</b> <select id="guess" aria-label="Dugaan" '+(changed?'disabled':'')+'>'+options(['Pilih dugaan','Lebih sedikit','Sama','Lebih banyak'],Number(s.guess))+'</select>'+btn('apply',changed?'✓ Perubahan diterapkan':m?'Perbesar saluran B':'Ubah beton jadi taman','sun',!+s.guess||changed)
 }
 main.innerHTML=top+(home?'<p>Dua kampung, satu hujan. Ke mana air pergi jika satu halaman beton diganti taman?</p>':'<div class="row panel">'+controls+'</div>')+
 '<div class="row between weather"><b>☂ '+a.r+' mm/jam &nbsp; · &nbsp; '+a.h+' jam '+(m===2?'':' · Hujan terkunci')+'</b><div class="toolbar">'+btn('left','↶ Putar')+btn('right','Putar ↷')+btn('minus','−')+btn('plus','+')+btn('tilt','Sudut')+btn('view',camera.flat?'3D':'2D')+btn('cam','Pusatkan')+btn('obj','Kenali objek')+'</div></div>'+
 '<div class="phone row">'+btn('pa','Kota A')+btn('pb','Kota B')+'</div><div class="grid">'+[a,b].map((p,i)=>'<section class="card town '+(phone===i?'':'off')+'"><div class="scene"><canvas width="640" height="450" id="c'+i+'" aria-label="Kota '+('AB'[i])+' dengan sekolah, sungai, jembatan dan '+(p.g>20?'taman':'beton')+'"></canvas><h3>'+('AB'[i])+' · '+(i&&changed?(m===0?'Taman baru':m===1?'Saluran baru':'Setelah perubahan'):'Kondisi awal')+'</h3><span>Resapan '+p.g+'%  ·  Saluran '+p.d+' mm/jam</span></div>'+(home?'':'<div class="stats" id="v'+i+'"></div>')+'</section>').join('')+'</div>'+
 (home?'<div class="steps"><span><em>1</em>Buat dugaan</span><span><em>2</em>Ubah satu hal</span><span><em>3</em>Amati hujan</span><span><em>4</em>Jelaskan hasil</span></div>':
 '<div id="status" role="status"></div><div class="row panel actions">'+btn('run','▶ Jalankan','primary',running||done||(m<2&&!changed))+btn('pause','Jeda','',!running)+btn('repeat','Ulangi','',!s.tick)+btn('reset','Atur Ulang')+btn('compare','Bandingkan','',!done)+btn('save','Simpan','',!done)+'</div>'+
 '<p>'+(m<2?'Tetap sama di kedua kota: hujan, durasi, tanah, air awal, dan '+(m?'luas resapan.':'kapasitas saluran.'):'Kota A tetap sebagai pembanding.')+' Sisa air dalam simulasi (mm rata-rata kawasan) bukan kedalaman banjir di jalan. Peta bersifat ilustratif.</p><div id="explain"></div>')
 on('begin',()=>reset(0));on('intro',()=>modal('<h2>Panduan singkat</h2><p>Klik objek di peta untuk mengenalinya. Seret peta atau gunakan tombol panah saat peta dipilih. Tebak sisa air di B. Ganti beton dengan taman dan jalankan hujan. Bandingkan keempat batang. Coba lagi dengan saluran yang lebih besar, lalu uji pola angka di Uji Model AI.</p>'))
 if($('mode'))$('mode').onchange=e=>reset(+e.target.value)
 if($('mi'))$('mi').onchange=e=>chooseMission(+e.target.value)
 if($('guess'))$('guess').onchange=e=>{s.guess=e.target.value;render();$('apply').focus()}
 on('apply',()=>{phone=1;if(m)b.d=14;else b.g=50;render();$('run').focus()})
 for(const k of ['r','g','d','h'])if($(k))$(k).onchange=e=>{
  if(!e.target.checkValidity()||e.target.value===''){say('Masukkan bilangan bulat dalam batas yang tersedia.');return render()}
  phone=1;b[k]=+e.target.value;if('rh'.includes(k))a[k]=b[k];s.tick=0;s.reason='';running=false;render()
 }
 on('park',()=>change('p'));on('drain',()=>change('d'));on('undo',()=>change())
 on('run',()=>{running=true;startTime=performance.now()-s.tick*160;render();$('pause').focus()});on('pause',()=>{running=false;render();$('run').focus()})
 on('repeat',()=>{s.tick=0;s.reason='';running=true;startTime=performance.now()-s.tick*160;render()})
 on('reset',()=>{if(task){s.moves=[];chooseMission(s.mi)}else reset()})
 on('compare',()=>{$('explain').scrollIntoView();$('ans0').focus({preventScroll:true})});on('save',save)
 on('pa',()=>{phone=0;render()});on('pb',()=>{phone=1;render()})
 setupCamera();draw();if(done)explain()
 for(const [id,title] of [['plus','Perbesar peta'],['minus','Perkecil peta'],['left','Putar kiri'],['right','Putar kanan']])$(id).setAttribute('aria-label',title)
 for(let i=0;i<2;i++)$(i?'pb':'pa').setAttribute('aria-pressed',phone===i)
 
}
function setupCamera(){
 for(const [id,k,delta] of [['left','angle',-.35],['right','angle',.35],['plus','zoom',.1],['minus','zoom',-.1]])on(id,()=>{camera[k]+=delta;camera.zoom=Math.max(.6,Math.min(2,camera.zoom));draw()})
 on('tilt',()=>{camera.tilt=camera.tilt>.86?.42:camera.tilt+.25;draw()})
 on('cam',()=>{Object.assign(camera,{tilt:.59,angle:.63,zoom:1,x:0,y:0});draw()})
 on('view',()=>{camera.flat=!camera.flat;render()})
 on('obj',()=>{modal('<h2>Pilih objek</h2>'+['Taman|Tanah yang terbuka memberi air jalan untuk meresap.','Saluran|Garis biru di sisi jalan menyalurkan air keluar.','Sungai|Aliran dari hulu tidak masuk hitungan.','Sekolah|Atap dan beton menutupi tanah.'].map(t=>'<details><summary>'+t.split('|')[0]+'</summary>'+t.split('|')[1]+'</details>').join(''))})
 for(const c of document.querySelectorAll('canvas')){
  let start
  c.onpointerdown=e=>{start=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}
  c.onpointerup=e=>{
   if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
   const hit=objectAt(c,e)
   if(hit)modal('<h2>'+hit[0]+'</h2><p>'+hit[1]+'</p>')
  }
  c.tabIndex=0
  c.onkeydown=e=>{
   const d={ArrowUp:[0,-15],ArrowDown:[0,15],ArrowLeft:[-15,0],ArrowRight:[15,0]}[e.key]
   if(d){e.preventDefault();camera.x+=d[0];camera.y+=d[1];draw()}
   if(e.key==='Enter')$('obj').click()
  }
  c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){camera.x+=e.movementX;camera.y+=e.movementY;draw()}}
 }
}
function draw(phase=s.tick,onlyScene=false){
 const vals=outputs()
 vals.forEach((v,i)=>{
  const smooth=running&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const water=smooth?v[3]+(budget(s.params[i],s.tick+1)[3]-v[3])*(phase-s.tick):v[3]
  city($('c'+i),s.params[i],water,s.tick,(i&&s.params[0].g!==s.params[1].g?'p':'')+(i&&s.params[0].d!==s.params[1].d?'d':''),running,phase,s.seed)
  if(onlyScene)return
  if($('v'+i))$('v'+i).innerHTML=v.map((n,k)=>'<div class="bar">'+['Hujan','Meresap','Tersalur','Sisa air'][k]+'<i style="background:'+['#448dda','#159061','#654fba','#e19517'][k]+';width:'+100*n/Math.max(1,v[0])+'%"></i><b>'+fmt(n)+' mm</b></div>').join('')
 })
 if(onlyScene)return
 const flat=$('c0').dataset.renderer==='2d'
 $('view').textContent=flat?'Coba 3D':'2D'
 $('tilt').disabled=flat
 $('view').title=flat?'Tampilan 2D aktif. Coba 3D jika WebGL2 tersedia.':'Beralih ke denah 2D'
 if($('status'))$('status').textContent=(running?'Berjalan':s.tick===24?'Selesai':s.tick?'Dijeda':'Siap')+' · Menit '+fmt(s.tick*2.5*s.params[0].h)+' · Sisa A '+fmt(vals[0][3])+' mm / B '+fmt(vals[1][3])+' mm'
}
// Waktu simulasi diskret. Interpolasi hanya untuk penampilan air.
function frame(now){
 requestAnimationFrame(frame)
 if(!running||now-lastFrame<32)return
 lastFrame=now
 const phase=Math.min(24,Math.max(0,(now-startTime)/160))
 const tick=Math.floor(phase)
 if(tick!==s.tick){
  s.tick=tick;cache()
  if(tick===24){
   running=false;render();$('compare').focus({preventScroll:true});$('status').scrollIntoView({block:'nearest'})
  }else draw(phase)
 }else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)draw(phase,true)
}
requestAnimationFrame(frame)
function explain(){
 const [a,b]=outputs(),diff=a[3]-b[3],goal=s.mode===3?missions[s.mi][4]:null
 const achieved=goal!==null&&b[3]<=goal&&(s.mi!==4||new Set(s.moves).size===2)
 const correct=(b[1]>a[1]?1:0)+(b[2]>a[2]?2:0)
 $('explain').innerHTML='<div class="card"><h2>Ke mana air pergi?</h2><p>Sisa di B '+(diff===0?'sama dengan A':fmt(Math.abs(diff))+' mm lebih '+(diff>0?'sedikit':'banyak')+' daripada A')+'. '+(s.guess?(+s.guess===(diff>0?1:diff<0?3:2)?'Dugaanmu tepat.':'Dugaanmu berbeda. Periksa kembali batang di atas.'):'')+(goal!==null?(achieved?' Target air tercapai.':' Target belum tercapai. Coba strategi lain.'):'')+'</p><p>Bagian mana yang menerima lebih banyak air di B?</p><div class="row">'+['Tidak ada','Tanah','Saluran','Keduanya'].map((n,i)=>btn('ans'+i,n)).join('')+'</div><p id="result" role="status"></p>'+btn('next',s.mode===0?'Lanjut ke saluran →':'Uji Model AI →','primary')+'</div>'
 const feedback=()=>{
  if(achieved&&+s.reason===correct){badges.add(s.mi);$('badges').textContent='★ '+badges.size+'/5';try{localStorage.bgBadges=JSON.stringify([...badges])}catch{}}
  $('result').textContent=(+s.reason===correct?'Tepat! '+(achieved?'★ Misi tuntas. ':''):'Coba lagi. ')+ 'Air yang meresap berubah dari '+fmt(a[1])+' ke '+fmt(b[1])+' mm, air yang tersalur dari '+fmt(a[2])+' ke '+fmt(b[2])+' mm. Sisanya tetap di kawasan. '+(s.mode===0?'Taman menambah luas tanah yang menerima air.':s.mode===1?'Saluran yang lebih besar memberi jalan keluar tambahan.':'Bandingkan kedua jalur air sebelum mengambil keputusan.')}
 if(goal!==null){
  const debrief=document.createElement('p')
  debrief.className='tip'
  debrief.textContent='Biaya Rp'+fmt((100-s.budget)*1000000)+' dari Rp100.000.000. '+(achieved?'Target air terpenuhi. Jelaskan jalur air untuk memperoleh lencana.':'Periksa anggaran dan kedua jalur air. Batalkan satu pilihan untuk mencoba strategi lain.')+' '+['Apakah ada strategi lain yang lebih murah?','Apa yang membatasi resapan tanah?','Bagaimana jika air yang tersedia sedikit?','Di mana warga bisa menyediakan tanah terbuka?','Mengapa satu tindakan saja belum memenuhi tugas?'][s.mi]
  $('explain').append(debrief)
  if(s.mi<4){
   const nextMission=document.createElement('button')
   nextMission.textContent='Misi berikutnya →'
   nextMission.onclick=()=>{chooseMission(s.mi+1);window.scrollTo(0,0)}
   $('explain').append(nextMission)
  }
 }
 if(s.reason!=='')feedback()
 for(let i=0;i<4;i++)on('ans'+i,()=>{s.reason=String(i);feedback();cache()})
 on('next',()=>{if(s.mode===0)reset(1);else{page=1;render()}window.scrollTo(0,0)})
}
function save(){
 modal('<h2>Simpan di perangkat ini</h2><label>Judul tanpa data pribadi<input id="title" maxlength="60" value="Percobaan Melati"></label>'+btn('confirm','Simpan','primary'))
 on('confirm',async()=>{try{await api('history','POST',{name:$('title').value,state:snapshot()});$('pop').close();say('Tersimpan di Riwayat.')}catch{say('Periksa judul dan server lokal.')}})
}
async function historyPage(){
 main.innerHTML='<h1>Riwayat</h1><p>Memuat…</p>'
 try{records=await api('history')}catch{if(page===4)main.innerHTML='<h1>Riwayat tidak tersedia</h1><p>Periksa izin tulis folder aplikasi.</p>';return}
 if(page!==4)return
 main.innerHTML='<h1>Riwayat</h1><p>Pilih dua catatan untuk membandingkan parameter, jalur air, biaya dan indeks AI.</p>'+btn('diff','Bandingkan')+(records.length?'':'<p>Belum ada percobaan tersimpan.</p>')+records.map(({name,id,state:v})=>'<div class="panel row"><label><input type="checkbox" value="'+id+'">'+esc(name)+'</label> A '+fmt(v.outputs[0][3])+' / B '+fmt(v.outputs[1][3])+' mm '+((v.modelVersion&&v.modelVersion!==model?.version)||(v.ai&&v.ai.version!==model?.version)?' • Hasil AI lama':v.ai?' • AI '+fmt(v.ai.a)+' → '+fmt(v.ai.b):'')+btn('open'+id,'Buka')+btn('rename'+id,'Ganti nama')+btn('export'+id,'Ekspor')+btn('del'+id,'Hapus')+'</div>').join('')
 on('diff',()=>{const vs=records.filter(r=>document.querySelector('input[value="'+r.id+'"]').checked);if(vs.length!==2)return say('Pilih tepat dua catatan.');modal(compare(vs))})
 for(const r of records){
  const {id,state:v}=r
  on('open'+id,()=>{if(v.version!=='air-1'||(v.modelVersion&&v.modelVersion!==model?.version)||(v.ai&&v.ai.version!==model?.version)||JSON.stringify(v.outputs)!==JSON.stringify(v.params.map(p=>budget(p,v.tick))))return modal('<h2>Hasil historis</h2><div class="scroll"><pre>'+esc(JSON.stringify(v,null,2))+'</pre></div>')
   s=structuredClone(v);ai=v.ai;page=v.screen===1?1:s.mode===3?3:0;render()})
  on('rename'+id,async()=>{const name=prompt('Judul baru',r.name);if(name){try{await api('history/'+id,'PATCH',{name});historyPage()}catch{say('Judul tidak tersimpan.')}}})
  on('del'+id,async()=>{if(confirm('Hapus catatan ini?')){try{await api('history/'+id,'DELETE');historyPage()}catch{say('Catatan tidak dapat dihapus.')}}})
  on('export'+id,()=>{const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));link.download='Melati-'+id+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)})
 }
}
function labAI(){
 if(model===undefined){main.innerHTML='<p role="status">Memuat model…</p>';return}
 if(!model){main.innerHTML='<h1>Model AI belum tersedia</h1><p>Eksperimen Air tetap bisa digunakan. Periksa berkas model lokal dan mulai ulang server.</p>';return}
 if(ai?.version===model.version)feature=ai.feature
 const {features,profile,support,version}=model
 const v=ai?.version===version?ai.after[feature]:profile[feature]
 main.innerHTML='<section class="narrow"><div class="tag">Uji Model AI · '+esc(version)+'</div><h1>Indeks Risiko Banjir Simulasi</h1><p>Dua salinan satu profil anonim dari data latih. Ubah satu skor di B. Semua skor tanpa satuan.</p><div class="panel row"><label>Fitur<select id="feat">'+options(features,feature)+'</select></label><label>Skor B<select id="score">'+options(support[feature],support[feature].indexOf(v))+'</select></label>'+btn('original','Atur Ulang')+'</div><div id="prediction" aria-live="polite"></div><p class="tip">Skor saluran yang tinggi belum tentu berarti saluran lebih baik. Indeks ini bukan peluang banjir di kampungmu. Tidak ada konversi dari hujan, taman atau saluran kota ke skor data.</p><h2>Apa yang bisa kita simpulkan dari perubahan skor ini?</h2>'+btn('pattern','Model mengikuti pola data')+btn('event','Banjir pasti terjadi')+'<p id="why"></p><details><summary>Periksa semua masukan</summary><div id="profiles"></div></details></section>'
 $('feat').onchange=e=>{feature=+e.target.value;ai=null;labAI()}
 on('original',()=>{ai=null;labAI()})
 on('event',()=>$('why').textContent='Belum tentu. Model tidak membaca cuaca dan lokasi kita.')
 on('pattern',()=>$('why').textContent='Tepat. Skor bisa berubah atau tetap. Eksperimen air memakai aturan fisik sederhana dan masukan berbeda.')
 async function test(){
  const id=++serial,after=[...profile]
  after[feature]=support[feature][+$('score').value]
  ai=null;cache();$('prediction').textContent='Menghitung…'
  $('profiles').innerHTML='<table><tr><th>Fitur</th><th>A</th><th>B</th></tr>'+features.map((f,i)=>'<tr><td>'+esc(f)+(after[i]===profile[i]?'':' • berubah')+'</td><td>'+profile[i]+'</td><td>'+after[i]+'</td></tr>').join('')+'</table>'
  try{
   const pair=await Promise.all([profile,after].map(p=>api('predict','POST',Object.fromEntries(features.map((k,i)=>[k,p[i]])))))
   if(id!==serial||page!==1)return
   if(pair.some(q=>q.version!==version))throw Error()
   const [a,b]=pair.map(p=>p.score)
   ai={before:profile,after,feature,version,a,b,features};cache()
   $('prediction').innerHTML='<div class="grid"><div class="card">A · Awal<div class="num" id="before">'+fmt(a)+'</div></div><div class="card">B · Pembanding<div class="num" id="after">'+fmt(b)+'</div></div></div><b>Perubahan indeks: '+fmt(b-a)+'</b> · '+esc(features[feature])+' '+profile[feature]+' → '+after[feature]+(profile[feature]===after[feature]?' • Profil sama':' • Kombinasi buatan ini mungkin tidak pernah muncul bersama dalam data latih.')+' '+btn('saveai','Simpan')
   on('saveai',save)
  }catch{if(id===serial&&$('prediction'))$('prediction').textContent='Model AI belum tersedia'}
 }
 $('score').onchange=test;test()
}
function about(){
 if(!model)return labAI()
 dashboard(main,model,adult)
}
function learn(){
 lessonPage(main,lesson,adult,i=>{lesson=i;learn()})
 community(main.querySelector('.panel'))
}

render()
api('model').then(m=>{model=m;if(page===1||page===5)render()}).catch(()=>{model=null;if(page===1||page===5)render()})

