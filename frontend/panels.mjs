import {budget,base} from './water.mjs'
const $=id=>document.getElementById(id)
const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:3})
const metric=n=>Math.abs(n)>0&&Math.abs(n)<.0001?n.toExponential(3).replace('.',','):n.toLocaleString('id-ID',{maximumFractionDigits:6})
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const rows=items=>items.map(r=>'<tr>'+r.map((v,i)=>i?'<td>'+esc(v)+'</td>':'<th scope="row">'+esc(v)+'</th>').join('')+'</tr>').join('')
const table=(head,body)=>'<div class="scroll"><table><thead><tr>'+head.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows(body)+'</tbody></table></div>'
export function compare(records){
 const [a,b]=records.map(r=>r.state)
 const labels=['Hujan masuk','Meresap','Tersalur','Sisa air']
 const cells=[]
 function add(title,get,unit=''){
  const first=get(a),last=get(b)
  const show=x=>x==null?'—':typeof x==='number'?fmt(x)+unit:x
  cells.push([title,show(first),show(last),typeof first==='number'&&typeof last==='number'?show(+(last-first).toFixed(8)):'—'])
 }
 add('Hujan',r=>r.params[0].r,' mm/jam')
 add('Durasi',r=>r.params[0].h,' jam')
 add('Waktu berlalu',r=>r.tick*r.params[0].h*2.5,' menit')
 add('Resapan B',r=>r.params[1].g,' %')
 add('Saluran B',r=>r.params[1].d,' mm/jam')
 for(const i of [0,1])labels.forEach((n,j)=>add('AB'[i]+' · '+n,r=>r.outputs[i][j],' mm'))
 add('Biaya rekaan',r=>r.mode===3?100-r.budget:null,' juta Rp')
 add('Versi air',r=>r.version)
 add('Versi AI',r=>r.ai?.version||r.modelVersion)
 if(a.ai||b.ai){
  add('Indeks awal',r=>r.ai?.a)
  add('Indeks akhir',r=>r.ai?.b)
  add('Fitur pilihan',r=>r.ai?.features?.[r.ai.feature])
  if(a.ai?.version!==b.ai?.version)for(let row of cells.slice(-3))row[3]='—'
 }
 const comparable=a.version===b.version&&a.params[0].r===b.params[0].r&&a.params[0].h===b.params[0].h&&a.tick===b.tick
 return '<h2>Dua skenario tersimpan</h2><p>Perubahan dihitung dari kolom pertama ke kolom kedua. Selisih luas resapan dibaca dalam poin persentase.</p>'+
 (comparable?'':'<p class="tip">Hujan, durasi, waktu pengamatan atau versi berbeda. Jangan mengaitkan selisih dengan satu tindakan saja.</p>')+
 table(['Pengamatan',...records.map(r=>r.name),'Perubahan'],cells)+'<p>— berarti tidak tersedia atau tidak sebanding. Angka diambil dari catatan asli.</p>'
}

export function dashboard(root,model,adult){
 const {metrics:m,version}=model
 if(!m||m.version!==version){
  root.innerHTML='<h1>Evaluasi versi ini belum tersedia</h1>';return
 }
 const t=m.test
 const sets=Object.entries(m.validation)
 const max=Math.max(...sets.map(([,v])=>v.mae))
 root.innerHTML='<div class="narrow board"><div class="tag">Tentang AI · '+esc(version)+'</div><h1>Seberapa dekat tebakan model?</h1>'+
 '<p>Komputer belajar dari 20 skor di setiap baris. Di tabel ini, jumlah skor dibagi 200 hampir persis sama dengan jawaban bernama FloodProbability. Menguasai rumus itu belum membuktikan kemampuan meramal banjir.</p>'+
 '<section class="card"><h2>Uji akhir · '+fmt(t.n)+' profil</h2><div class="kpis">'+[['MAE',t.mae],['RMSE',t.rmse],['R²',t.r2]].map(([n,v])=>'<div>'+n+'<b>'+metric(v)+'</b></div>').join('')+'</div><p>MAE menunjukkan rata-rata besar kesalahan. RMSE memberi bobot lebih pada kesalahan besar. R² mengukur kecocokan dengan variasi jawaban. R² bukan persentase akurasi.</p>'+
 (adult?'<p>Koefisien '+fmt(model.slope)+', konstanta mendekati nol. Pelatihan '+metric(t.fit_s)+' detik. Prediksi numerik seluruh data uji '+metric(t.predict_s)+' detik tanpa HTTP. Galat setingkat pembulatan komputer menuntut pemeriksaan cara label dibuat.</p>':'')+'</section>'+
 '<section class="card"><h2>Perbandingan validasi</h2><p>Semakin pendek batang, semakin kecil galat rata-rata. Regresi jumlah dipilih karena sederhana dan galatnya terendah pada validasi.</p>'+
 sets.map(([name,v])=>'<div class="rank"><b>'+esc(name)+'</b><div><i style="width:'+100*v.mae/max+'%"></i></div><span>'+metric(v.mae)+'</span></div>').join('')+
 '<details><summary>Semua angka validasi</summary>'+table(['Model','MAE','RMSE','R²','Latih (d)','Prediksi (d)'],sets.map(([n,v])=>[n,...[v.mae,v.rmse,v.r2,v.fit_s,v.predict_s].map(metric)]))+'<p>Waktu dalam detik untuk satu kelompok. Semua kandidat memakai profil validasi yang sama.</p></details></section>'+
 '<section id="graphs" class="card" aria-live="polite">Memuat grafik…</section>'+
 '<section class="card"><h2>Apa yang boleh disimpulkan?</h2><p>Model menemukan pola angka dalam tabel. Wilayah, waktu, arti fisik skor dan asal label belum terverifikasi. Indeks tanpa satuan ini tidak menentukan peluang banjir, kedalaman jalan atau manfaat ekonomi.</p><p>Hujan, luas taman dan kapasitas saluran di Eksperimen Air memakai satuan fisik. Tidak ada konversi terverifikasi ke skor tabel. Karena itu, kedua kegiatan berjalan terpisah.</p>'+
 '<details><summary>20 fitur dan nilai yang diterima</summary>'+table(['Fitur','Skor teramati pada data latih'],model.features.map((f,i)=>[f,model.support[i].join(', ')]))+'</details>'+
 '<details><summary>Sumber dan pembagian data</summary><p>flood.csv · sumber acuan Naiya Khalid, Kaggle. Profil identik dikelompokkan dengan benih 42. Rerata, rentang, profil dan parameter hanya dipelajari dari bagian latih. Pembanding dipilih pada validasi sebelum satu pengujian akhir. Tidak ada ID sebagai fitur.</p><p>SHA-256 '+esc(model.sha256)+'</p></details></section></div>'
 const area=$('graphs')
 fetch('/api/evaluation').then(r=>r.json()).then(data=>{
  if(data.version!==version)throw Error()
  area.innerHTML='<h2>Telusuri data validasi</h2><p>Latih '+fmt(data.counts[0])+' · Validasi '+fmt(data.counts[1])+' · Uji '+fmt(data.counts[2])+' profil. Tidak ada profil yang melintasi kelompok.</p><div class="row" id="plots"></div><figure><img id="chart" alt=""><figcaption id="caption"></figcaption></figure><details><summary>Nilai pengacakan per fitur</summary>'+table(['Fitur','Kenaikan MAE'],Object.entries(data.importance).map(([k,v])=>[k,metric(v)]))+'</details>'
  const plots=[
   ['prediksi','Prediksi','Titik mendekati garis diagonal karena tebakan hampir sama dengan target. Titik yang sama bertumpuk.'],
   ['residu','Residu','Prediksi dikurangi target hampir nol. Skala vertikal yang sangat kecil memperbesar galat pembulatan.'],
   ['permutasi','Pengacakan','Setiap kolom diacak lima kali. Batang lebih panjang berarti MAE lebih meningkat. Korelasi dan kombinasi buatan dapat memengaruhi hasil. Ini bukan bukti sebab akibat.']]
  area.querySelector('#plots').innerHTML=plots.map(([k,n])=>'<button id="plot-'+k+'">'+n+'</button>').join('')
  const button=k=>area.querySelector('#plot-'+k)
  for(const [k,n,desc] of plots)button(k).onclick=()=>{
   for(const [other] of plots)button(other).setAttribute('aria-pressed',k===other)
   const img=area.querySelector('img')
   img.src='/api/plot/'+k;img.alt=n+'. '+desc
   area.querySelector('figcaption').textContent=desc
  }
  button('prediksi').click()
 }).catch(()=>area.textContent='Grafik untuk versi ini belum tersedia.')
}
