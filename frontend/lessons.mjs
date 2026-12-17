import {budget,base} from './water.mjs'
const lessons=[
 ['Banjir','Mengapa air bisa tersisa?','d',0,'Ketika tanah dan saluran tidak dapat menerima seluruh hujan, sisanya terkumpul.','Air dari langkah sebelumnya dibawa ke langkah berikutnya. Genangan rata-rata tidak menunjukkan titik terdalam.','Jika aliran keluar berhenti, apa yang masih bisa mengurangi sisa air?',['Air meresap','Hujan bertambah'],0],
 ['Curah hujan','Apa yang berubah jika hujan makin deras?','r',45,'Selama waktu yang sama, hujan lebih deras memasukkan lebih banyak air.','Curah total adalah intensitas dikalikan durasi. Model menganggap intensitas tetap dalam setiap percobaan.','Bagaimana menguji intensitas saja?',['Ubah durasi juga','Samakan durasi dan kondisi kota'],1],
 ['Vegetasi','Ke mana perginya air saat beton diganti taman?','g',50,'Tanah terbuka memberi air lebih banyak ruang untuk meresap.','Kapasitas infiltrasi tanah diasumsikan 20 mm/jam. Model mengabaikan perubahan kejenuhan tanah dan penahanan air oleh daun.','Mengapa sisa air bisa turun?',['Air masuk ke tanah','Taman menghentikan hujan'],0],
 ['Urbanisasi','Apa akibat menutup tanah dengan beton?','g',0,'Air sulit meresap melalui permukaan kedap sehingga lebih banyak air perlu ditampung atau dialirkan.','Persentase tanah terbuka adalah asumsi per kawasan, bukan pengukuran berdasarkan ukuran rumah di layar.','Apa yang berubah ketika tanah terbuka menyusut?',['Hujan pasti bertambah','Batas resapan menurun'],1],
 ['Saluran','Apakah saluran lebih besar selalu mengalirkan lebih banyak air?','d',18,'Saluran hanya bisa membawa air yang masih ada setelah sebagian meresap.','Aliran aktual dibatasi oleh nilai terkecil antara air tersedia dan kapasitas per langkah.','Tersedia 3 mm dan saluran mampu membawa 8 mm. Berapa yang keluar?',['8 mm','3 mm'],1],
 ['Sampah','Apa yang terjadi jika saluran tersumbat?','d',2,'Kita meniru sumbatan dengan menurunkan kapasitas. Lebih sedikit air yang dapat keluar.','Angka sumbatan bersifat ilustratif. Tidak ada data tentang volume atau jenis sampah, bentuk saluran atau pemeliharaan.','Apa yang mewakili sumbatan di sini?',['Turunnya kapasitas saluran','Bertambahnya curah hujan'],0],
 ['Sungai','Apa akibat aliran ke sungai terhambat?','d',4,'Ketika air sulit keluar, lebih banyak air dapat tertahan di kawasan.','Ini hanya pendekatan lewat kapasitas keluar. Luapan dari hulu dan arus balik sungai tidak dimodelkan.','Bisakah kita menghitung air yang meluap dari sungai di sini?',['Bisa, dari warna sungai','Belum, aliran masuk tidak dihitung'],1],
 ['Mitigasi','Apakah taman saja selalu cukup?','g',80,'Meski banyak tanah terbuka, kemampuan menyerap air tetap terbatas.','Bandingkan kombinasi tindakan dalam Tantangan. Kelayakan nyata memerlukan data tanah, elevasi, hidrologi serta biaya setempat.','Apa langkah berikutnya untuk warga?',['Periksa data dan kondisi setempat','Anggap angka simulasi pasti terjadi'],0]
]
const names={r:'Intensitas hujan',g:'Luas resapan',d:'Kapasitas saluran'}
const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2})
export function lessonPage(main,index,adult,choose){
 const $=id=>document.getElementById(id)
 const [title,q,key,target,why,note,check,choices,right]=lessons[index]
 const a=budget(base,24)
 const unit=key==='g'?'%':' mm/jam'
 main.innerHTML='<div class="narrow"><div class="tag">Belajar · '+(index+1)+' dari 8</div><h1>'+title+'</h1><div class="row lesson-list">'+lessons.map(([n],i)=>'<button id="l'+i+'" aria-pressed="'+(i===index)+'">'+(i+1)+' '+n+'</button>').join('')+'</div><section class="card lesson"><h2>'+q+'</h2><p>Mulai dengan hujan 30 mm/jam, resapan 20% dan saluran 8 mm/jam selama satu jam. Ubah satu nilai. Tebak dahulu apakah sisa air akan naik, turun atau tetap.</p><label>'+names[key]+'<input id="slider" type="range" min="0" max="'+({r:80,g:100,d:40})[key]+'" value="'+target+'"><output for="slider" id="target"></output></label><div class="row"><button class="sun" id="try">Coba perubahan</button><button id="default">Nilai contoh</button></div><div id="obs" aria-live="polite"></div></section><section class="panel"><h3>Diskusi warga</h3>Bayangkan jalan fiktif yang mirip dengan lingkunganmu. Bandingkan taman dan perbaikan saluran. Apa yang perlu diukur sebelum mengusulkan tindakan? Lihat Tantangan untuk mencoba keduanya.</section></div>'
 lessons.forEach((_,i)=>$('l'+i).onclick=()=>choose(i))
 const slider=$('slider')
 slider.oninput=()=>{$('target').textContent=base[key]+unit+' → '+slider.value+unit;$('obs').innerHTML=''}
 $('default').onclick=()=>{slider.value=target;slider.oninput()}
 slider.oninput()
 $('try').onclick=()=>{
  const b=budget({...base,[key]:+slider.value},24)
  $('obs').innerHTML='<table><thead><tr><th>Air (mm)</th><th>Awal</th><th>Setelah</th></tr></thead><tbody>'+['Hujan','Meresap','Tersalur','Sisa'].map((n,i)=>'<tr><th>'+n+'</th><td>'+fmt(a[i])+'</td><td>'+fmt(b[i])+'</td></tr>').join('')+'</tbody></table><p><b>Pengamatan.</b> Sisa air '+(b[3]===a[3]?'tetap.':(b[3]>a[3]?'naik ':'turun ')+fmt(Math.abs(a[3]-b[3]))+' mm.')+'</p><p>'+why+' '+(adult||index===6?note:'')+'</p><h3>'+check+'</h3><div class="row"><button id="up">'+choices[0]+'</button><button id="down">'+choices[1]+'</button></div><p id="quiz"></p><button id="advance">Lanjut →</button>'
  ;['up','down'].forEach((id,i)=>$(id).onclick=()=>{$('quiz').textContent=i===right?'Tepat. '+note:'Coba lagi. '+why})
  $('advance').onclick=()=>index===7?$('n3').click():choose(index+1)
 }
}

export function community(root){
 const ideas=[
  ['Gang Kenanga · kawasan padat',0,8,'Periksa ketersediaan lahan, akses warga dan daya resap tanah.'],
  ['Jalan Sawo · saluran terhambat',20,2,'Periksa lokasi sumbatan, pemeliharaan dan kondisi aliran hilir.'],
  ['Lapangan Anggrek · ruang terbuka',50,10,'Periksa kejenuhan tanah dan aliran dari luar kawasan.']
 ]
 root.innerHTML='<h3>Diskusi warga</h3><p>Pilih kampung rekaan yang mirip dengan jalan yang kamu kenal. Tidak perlu menyebutkan alamat.</p><label>Kampung <select id="kampung">'+ideas.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label><div id="forum" aria-live="polite"></div>'
 const choice=root.querySelector('select')
 choice.onchange=()=>{
  const [,g,d,tip]=ideas[+choice.value]
  const situations=[{...base,g,d},{...base,g:g+30,d},{...base,g,d:d+6}]
  root.querySelector('#forum').innerHTML='<p>Hujan sama selama satu jam, 30 mm/jam. Kondisi awal memiliki resapan '+g+'% dan kapasitas saluran '+d+' mm/jam.</p><table><tr><th>Tindakan</th><th>Meresap</th><th>Tersalur</th><th>Sisa</th></tr>'+situations.map((p,i)=>'<tr><th>'+['Awal','Taman +30 poin %','Saluran +6 mm/jam'][i]+'</th>'+budget(p,24).slice(1).map(v=>'<td>'+fmt(v)+' mm</td>').join('')+'</tr>').join('')+'</table><p>Ke mana air berpindah? Apa yang perlu diketahui sebelum mengusulkan perubahan di lingkungan nyata?</p><details><summary>Buka bahan diskusi</summary>'+tip+' Data hujan dan elevasi setempat juga diperlukan. Hasil rekaan ini tidak menentukan tindakan teknik di lapangan.</details>'
 }
 choice.onchange()
}

