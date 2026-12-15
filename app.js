(() => {
'use strict';
const D=window.STORY_GEO_DATA;
const features=D?.facilities?.features||[];
const counts=D?.counts||{};
const colors={'Bank Sampah':'#079b48','TPS':'#087dea','TPS3R':'#f56b12'};
const activeTypes=new Set(Object.keys(colors));
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=sel=>document.querySelector(sel);
if(!features.length){console.warn('Data GeoJSON tidak ditemukan. Pastikan data/geo-data.js berada satu folder dengan index.html.');return}
const selected={
  school:{photoLocal:'assets/foto/bank-sampah-sekolah.jpg',find:p=>p.jenis==='Bank Sampah'&&p.nama==='SDN Tangerang 4',title:'SDN Tangerang 4',label:'Bank Sampah Sekolah',kind:'Bank Sampah',chapter:'03 / 08',district:'Tangerang',lead:'Edukasi pemilahan sampah di lingkungan sekolah',description:'Bank sampah sekolah membantu peserta didik mengenali jenis sampah yang masih dapat dimanfaatkan, seperti kertas dan plastik tertentu. Melalui kegiatan pengumpulan dan pencatatan sampah, siswa belajar menjaga kebersihan sekolah sekaligus memahami bahwa sebagian sampah masih memiliki nilai guna. SDN Tangerang 4 menjadi salah satu contoh Bank Sampah Sekolah di Kecamatan Tangerang.',photo:'https://tangerangkota.go.id/assets/storage/files/photos/162779-ea571676ce9b75b0730a5d56350ae93e-162779.jpeg',photoLabel:'Foto kegiatan pemilahan sampah sebagai ilustrasi edukasi Bank Sampah Sekolah; foto ini bukan dokumentasi bangunan SDN Tangerang 4.',source:'https://tangerangkota.go.id/berita/detail/53821/melihat-lebih-dekat-bank-sampah-meranti-kota-tangerang-dari-panggilan-hati-jadi-peluang-ekonomi',sourceLabel:'Dokumentasi Bank Sampah Meranti',moreSource:'https://www.tangerangkota.go.id/berita/detail/67641/bank-sampah-meranti-edukasi-siswa-sdn-4-tangerang-kelola-sampah-sejak-dini',moreSourceLabel:'Kegiatan di SDN Tangerang 4'},
  community:{photoLocal:'assets/foto/bank-sampah-masyarakat.jpg',find:p=>p.jenis==='Bank Sampah'&&p.nama==='Gawe Rukun, Bank Sampah',title:'Bank Sampah Gawe Rukun',label:'Bank Sampah Masyarakat',kind:'Bank Sampah',chapter:'04 / 08',district:'Pinang',lead:'Pengelolaan sampah berbasis partisipasi warga',description:'Bank Sampah Gawe Rukun berada di Kunciran Indah, Kecamatan Pinang. Melalui kegiatan pemilahan dan pengumpulan sampah anorganik yang masih bernilai, warga dapat berpartisipasi dalam mengurangi sampah yang dibuang. Kegiatan Bank Sampah juga memberi ruang bagi masyarakat untuk belajar memilah sampah secara konsisten dan memahami manfaat ekonominya.',photo:'https://i.ytimg.com/vi/RNoPzHharqE/hqdefault.jpg',photoLabel:'Cuplikan video dokumenter kegiatan Bank Sampah Gawe Rukun, Tangerang TV (2016).',source:'https://www.youtube.com/watch?v=RNoPzHharqE',sourceLabel:'Video dokumenter Gawe Rukun',moreSource:'https://www.uph.edu/2016/11/01/teknik-elektro-uph-membuatkan-sistem-penerangan-bertenaga-surya-untuk-bank-sampah-gawe-rukun-kunciran-tangerang-selatan/',moreSourceLabel:'Dokumentasi Universitas Pelita Harapan'},
  tps:{photoLocal:'assets/foto/tps.jpg',find:p=>p.jenis==='TPS'&&p.nama==='Jl. Juanda, Karang Anyar, Neglasari',title:'TPS Jalan Juanda',label:'Tempat Penampungan Sementara',kind:'TPS',chapter:'05 / 08',district:'Neglasari',lead:'Tempat penampungan sampah sebelum diangkut',description:'TPS di Jalan Juanda, Karang Anyar, Kecamatan Neglasari, merupakan salah satu titik yang ditampilkan dalam peta. TPS berfungsi sebagai tempat penampungan sementara sebelum sampah diangkut untuk pengolahan atau pemrosesan lebih lanjut. Penggunaan TPS yang tertib membantu mengurangi penumpukan sampah di jalan dan lingkungan permukiman.',photo:'https://www.tangerangkota.go.id/assets/storage/files/photos/166041-182845aceb39c9e413e28fd549058cf8-166041.jpeg',photoLabel:'Dokumentasi penertiban lokasi pembuangan liar di Kecamatan Tangerang sebagai contoh visual, bukan foto TPS Jalan Juanda, Neglasari.',source:'https://www.tangerangkota.go.id/berita/detail/54623/pemerintah-dan-warga-bersinergi-enam-tps-liar-di-kecamatan-tangerang-dibongkar',sourceLabel:'Dokumentasi penanganan sampah Kota Tangerang'},
  tps3r:{photoLocal:'assets/foto/tps3r.jpg',find:p=>p.jenis==='TPS3R'&&p.nama.includes('Sapu Pengki'),title:'TPS3R Sapu Pengki',label:'Tempat Pengolahan Sampah 3R',kind:'TPS3R',chapter:'06 / 08',district:'Cipondoh',lead:'Pengolahan sampah melalui pengurangan, penggunaan kembali, dan daur ulang',description:'TPS3R Sapu Pengki berada di Poris Plawad Utara, Kecamatan Cipondoh. TPS3R merupakan fasilitas yang mendukung pemilahan, pengolahan sampah organik, dan pemanfaatan material yang masih dapat didaur ulang di tingkat kawasan. Pengolahan tersebut membantu mengurangi jumlah residu yang harus diangkut menuju tempat pemrosesan akhir.',photo:'https://lensabanten.co.id/wp-content/uploads/2024/05/TPS3R-di-Poris-Plawad-3.jpeg',photoLabel:'Dokumentasi papan nama TPS3R Sapu Pengki di Poris Plawad Utara (Lensa Banten, 2024).',source:'https://lensabanten.co.id/foto-pengolahan-sampah-reduce-reuse-recycle-di-poris-plawad-utara/',sourceLabel:'Dokumentasi TPS3R Sapu Pengki'}
};
const entries=Object.entries(selected).map(([key,item])=>{
 const record=features.find(f=>item.find(f.properties));
 if(!record)console.warn('Tidak menemukan contoh fasilitas dalam GeoJSON:',key);
 return {key,...item,record};
});
// Mobile navigation.
const toggle=$('#menu-toggle'),mobile=$('#menu-mobile');
if(toggle&&mobile){toggle.addEventListener('click',()=>{const opened=!mobile.hidden;mobile.hidden=opened;toggle.setAttribute('aria-expanded',String(!opened))});mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.hidden=true;toggle.setAttribute('aria-expanded','false')}))}

// Photo sources: documented photographs only, never AI-generated artwork.
// A photo placed in assets/foto/ overrides the web-based alternatives.
const PHOTO_REMOTES = {
  cover: [
    'https://www.tangerangkota.go.id/assets/storage/files/photos/bank-foto-QR4d6Adh5AFccBXebtsy1761541179.jpg',
    'https://image.idntimes.com/post/20250914/1000184028_dec8ad03-6b25-4d12-a126-839d1dc30360.jpg'
  ],
  intro: [
    'https://beritanasional.com/storage/2024/12/begini-proses-pengolahan-sampah-menjadi-pupuk-kompos-10122024-095953.jpg',
    'https://images.bisnis.com/photos/2024/12/10/211336/antarafoto-teknologi-pengolahan-sampah-di-tpa-rawa-kucing-1733732667.jpg'
  ],
  school: [
    'https://tangerangkota.go.id/assets/storage/files/photos/162781-182845aceb39c9e413e28fd549058cf8-162781.jpeg',
    'https://tangerangkota.go.id/assets/storage/files/photos/162779-ea571676ce9b75b0730a5d56350ae93e-162779.jpeg'
  ],
  community: [
    'https://i.ytimg.com/vi/RNoPzHharqE/hqdefault.jpg'
  ],
  tps: [
    'https://www.tangerangkota.go.id/assets/storage/files/photos/166041-182845aceb39c9e413e28fd549058cf8-166041.jpeg',
    'https://www.tangerangnews.com/assets/uploaded/photo/2025/09/12/d391be7fa1f245b297382ae3f706902e.jpg'
  ],
  tps3r: [
    'https://lensabanten.co.id/wp-content/uploads/2024/05/TPS3R-di-Poris-Plawad-3.jpeg'
  ]
};
function photoCandidates(key,local,primary){
  const result = [];
  if(local)result.push(local);
  for(const url of [primary,...(PHOTO_REMOTES[key]||[])]){
    if(!url||!url.startsWith('https://'))continue;
    // A second provider mitigates common anti-hotlink / referrer restrictions.
    result.push(url);
    result.push('https://images.weserv.nl/?url='+encodeURIComponent(url)+'&w=1400&output=webp');
  }
  return [...new Set(result)];
}
function setBackgroundWithCandidates(el,local,urls){
  if(!el)return;
  const sources=photoCandidates('cover',local,urls?.[0]);
  let pos=0;
  const attempt=()=>{
    if(pos>=sources.length){el.style.backgroundImage='linear-gradient(0deg,#0b313666,#0b313609)';return;}
    const src=sources[pos++],probe=new Image();
    probe.onload=()=>{el.style.backgroundImage=`linear-gradient(0deg,#0b313666,#0b313609), url("${src}")`};
    probe.onerror=attempt;
    probe.src=src;
  };
  attempt();
}
setBackgroundWithCandidates(document.querySelector('.hero-photo'),'assets/foto/sampul.jpg',PHOTO_REMOTES.cover);

function photoFailure(img){
 if(img.dataset.photoFallback==='yes')return;
 img.dataset.photoFallback='yes';img.style.display='none';
 const ph=document.createElement('div');ph.className='picture-placeholder';
 ph.textContent='Foto dokumentasi belum dapat dimuat. Buka tautan sumber atau gunakan berkas foto lokal.';
 img.parentElement.insertBefore(ph,img);
}
function watchPhoto(img){
 // Local image (if available), public-source photograph, then proxy alternative.
 const key=img.dataset.photoKey||'', original=img.dataset.fallbackSrc||'';
 const local=img.getAttribute('src');
 const sources=photoCandidates(key,local,original);
 let idx=0;let active=true;
 img.addEventListener('load',()=>{active=false;img.style.display='block'});
 const tryNext=()=>{
   if(!active)return;
   if(idx>=sources.length){photoFailure(img);return}
   const url=sources[idx++];
   img.src=url;
 };
 img.addEventListener('error',tryNext);
 // No 10-second forced hiding: images on slow connections may still be loading.
 tryNext();
}
document.querySelectorAll('img[data-real-photo]').forEach(watchPhoto);
const tagClass=k=>k==='TPS'?' tps':k==='TPS3R'?' tps3r':'';
function mapsUrl(f){const c=f?.geometry?.coordinates;if(!Array.isArray(c)||c.length<2)return 'https://www.google.com/maps';return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${c[1]},${c[0]}`)}`}
function createCard(item){const addr=item.record?.properties?.alamat||'Alamat belum tersedia';return `<article class="profile-card"><img loading="lazy" data-photo-key="${esc(item.key)}" src="${esc(item.photoLocal||item.photo)}" data-fallback-src="${esc(item.photo)}" alt="Dokumentasi fotografi terkait ${esc(item.title)}"><div class="profile-card-body"><span class="tag${tagClass(item.kind)}">${esc(item.chapter)} · ${esc(item.label)}</span><h3>${esc(item.title)}</h3><div class="place-address">⌖ ${esc(addr)}</div><p class="place-desc">${esc(item.lead)}.</p>${item.key==='tps'?'<p class="photo-label">Foto menggambarkan contoh TPS lain di Kota Tangerang, bukan TPS Jalan Juanda.</p>':''}<div class="card-actions"><button class="btn-primary" type="button" data-detail="${item.key}">Baca profil ↗</button><button class="btn-secondary" type="button" data-focus="${item.key}">Lihat pada peta</button><a class="btn-directions" href="${esc(mapsUrl(item.record))}" target="_blank" rel="noopener noreferrer" aria-label="Petunjuk arah menuju ${esc(item.title)} melalui Google Maps">Petunjuk arah ↗</a></div></div></article>`}
function renderCards(){const q=$('#profile-search').value.trim().toLocaleLowerCase('id-ID'),filter=$('#profile-filter').value;const matching=entries.filter(item=>(!filter||item.kind===filter)&&(!q||[item.title,item.label,item.district,item.record?.properties?.alamat,item.lead].join(' ').toLocaleLowerCase('id-ID').includes(q)));$('#profile-cards').innerHTML=matching.length?matching.map(createCard).join(''):'<p class="empty-results">Tidak ada profil yang cocok. Coba kata kunci atau jenis fasilitas lain.</p>';$('#profile-count').textContent=`Menampilkan ${matching.length} dari ${entries.length} profil`;$('#profile-cards').querySelectorAll('.profile-card img').forEach(watchPhoto)}
$('#profile-search').addEventListener('input',renderCards);$('#profile-filter').addEventListener('change',renderCards);renderCards();
// Detail pop-up with verified geospatial attributes and explicitly qualified documentary images.
const modal=$('#profile-modal'),modalBody=$('#modal-body'),closeModalBtn=$('#modal-close');let lastFocus=null;
function showDetail(key){
 const x=selected[key],f=entries.find(e=>e.key===key)?.record;
 if(!x||!f)return;
 lastFocus=document.activeElement;
 const p=f.properties,coords=f.geometry.coordinates;
 const facts=[
  ['Nama fasilitas',p.nama],
  ['Jenis fasilitas',p.kategori||p.jenis],
  ['Alamat',p.alamat],
  ['Kecamatan',p.kecamatan],
  ['Koordinat',`${coords[1].toFixed(6)}, ${coords[0].toFixed(6)}`]
 ];
 const photoContext=key==='tps'?'Foto menunjukkan contoh TPS lain di Kota Tangerang, bukan TPS Jalan Juanda.':
   key==='school'?'Foto merupakan ilustrasi kegiatan pemilahan sampah di lingkungan sekolah; bukan verifikasi foto fasilitas SDN Tangerang 4.':
   key==='community'?'Dokumentasi kegiatan Bank Sampah berbasis masyarakat.':
   'Dokumentasi fasilitas TPS3R Sapu Pengki.';
 modalBody.innerHTML=`
  <div class="modal-media">
    <img class="modal-photo" data-photo-key="${esc(key)}" src="${esc(x.photoLocal||x.photo)}" data-fallback-src="${esc(x.photo)}" alt="Foto dokumentasi terkait ${esc(x.title)}">
    <p class="modal-media-note">${esc(photoContext)}</p>
  </div>
  <div class="modal-body">
    <span class="tag${tagClass(x.kind)}">${esc(x.label)}</span>
    <h2>${esc(x.title)}</h2>
    <p class="modal-description">${esc(x.description)}</p>
    <h3 class="modal-subtitle">Informasi lokasi</h3>
    <dl class="modal-facts">${facts.map(([n,v])=>`<div class="modal-fact"><dt>${esc(n)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <div class="modal-actions"><button class="btn-secondary" type="button" data-close="1">Tutup profil</button></div>
  </div>`;
 const image=modalBody.querySelector('.modal-photo');watchPhoto(image);
 modal.hidden=false;modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 closeModalBtn.focus();
}
function closeDetail(){modal.hidden=true;modal.setAttribute('aria-hidden','true');document.body.style.overflow='';modalBody.innerHTML='';if(lastFocus?.focus)lastFocus.focus()}
closeModalBtn.addEventListener('click',closeDetail);modal.addEventListener('click',e=>{if(e.target===modal)closeDetail()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeDetail()});document.addEventListener('click',e=>{const detail=e.target.closest('[data-detail]');const focus=e.target.closest('[data-focus]');const close=e.target.closest('[data-close]');if(detail)showDetail(detail.dataset.detail);if(focus){if(!modal.hidden)closeDetail();focusMap(focus.dataset.focus)}if(close)closeDetail()});
// District bar chart.
const dist=Object.entries(counts).sort(([a],[b])=>a.localeCompare(b,'id'));
const largest=Math.max(1,...dist.map(([,d])=>(d['Bank Sampah']||0)+(d.TPS||0)+(d.TPS3R||0)));
$('#district-chart').innerHTML=dist.map(([name,d])=>{const a=d['Bank Sampah']||0,b=d.TPS||0,c=d.TPS3R||0,total=a+b+c;return `<div class="district-row" title="${esc(name)}: ${a} Bank Sampah, ${b} TPS, ${c} TPS3R"><strong>${esc(name)}</strong><div class="district-bars"><i style="width:${100*a/largest}%"></i><i class="tps" style="width:${100*b/largest}%"></i><i class="tps3r" style="width:${100*c/largest}%"></i></div><em>${total}</em></div>`}).join('');
// Shared map data. OpenFreeMap provides map tiles; OpenStreetMap attribution remains visible on the map.
let map=null,mapReady=false,fallback=false,selectedKey=null;const geoFeatureCollection=(kind)=>({type:'FeatureCollection',features:features.filter(f=>f.properties.jenis===kind)});
const bounds=[[106.53,-6.28],[106.78,-6.07]];
function setVisibility(){if(mapReady&&map){for(const kind of Object.keys(colors)){const layer='dots-'+(kind==='Bank Sampah'?'bank':kind==='TPS'?'tps':'tps3r');if(map.getLayer(layer))map.setLayoutProperty(layer,'visibility',activeTypes.has(kind)?'visible':'none')}}if(selectedKey){const chosen=entries.find(e=>e.key===selectedKey);if(chosen&&!activeTypes.has(chosen.kind)){selectedKey=null;if(mapReady&&map?.getSource('focus'))map.getSource('focus').setData({type:'FeatureCollection',features:[]})}}if(fallback)renderFallback(selectedKey);const count=features.filter(f=>activeTypes.has(f.properties.jenis)).length;$('#point-count').textContent=`${count} dari ${features.length} titik ditampilkan`}
const project=([lon,lat])=>[(lon-106.52)/(106.78-106.52)*900,( -6.07-lat )/(-6.07+6.28)*660];
function renderFallback(key){const el=$('#map-fallback');if(!el)return;let polygons=[];for(const f of D.districts.features){const g=f.geometry,polys=g.type==='MultiPolygon'?g.coordinates:g.type==='Polygon'?[g.coordinates]:[];for(const poly of polys){let ring=poly[0]||[];const every=Math.max(1,Math.floor(ring.length/130));const pts=ring.filter((_,i)=>i%every===0).map(c=>project(c).map(v=>v.toFixed(1)).join(',')).join(' ');if(pts)polygons.push(`<polygon points="${pts}" stroke="#90b19a" stroke-width="1.2" fill="#dceadd"/>`)}}
const selectedFeature=key?entries.find(e=>e.key===key)?.record:null;
const circles=features.filter(f=>activeTypes.has(f.properties.jenis)).map(f=>{const [x,y]=project(f.geometry.coordinates),chosen=f===selectedFeature;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${chosen?9:f.properties.jenis==='TPS3R'?5:3.2}" stroke="${chosen?'#133f2c':'white'}" stroke-width="${chosen?3:1.1}" fill="${chosen?'#f5c879':colors[f.properties.jenis]}"><title>${esc(f.properties.nama)} · ${esc(f.properties.alamat)}</title></circle>`}).join('');el.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 660" role="img" aria-label="Peta cadangan batas kecamatan dan titik fasilitas"><rect width="900" height="660" fill="#edf5ef"/>${polygons.join('')}${circles}<text x="24" y="38" fill="#2b664c" font-weight="700" font-size="18">KOTA TANGERANG</text><text x="24" y="58" fill="#54846b" font-size="12">Peta cadangan berbasis koordinat GeoJSON</text><text x="845" y="619" fill="#486b53" font-size="21">N ↑</text></svg>`}
function showFallback(){if(fallback)return;fallback=true;$('#map-fallback').hidden=false;$('#map-load-note').hidden=false;$('#overview-map').style.visibility='hidden';try{map?.remove()}catch(e){}map=null;mapReady=false;renderFallback(selectedKey);setVisibility()}
function focusMap(key){selectedKey=key;const item=entries.find(e=>e.key===key),f=item?.record;if(!f)return;if(!activeTypes.has(item.kind)){activeTypes.add(item.kind);const checkbox=document.querySelector(`.map-filters input[data-layer="${item.kind}"]`);if(checkbox)checkbox.checked=true;setVisibility()}$('#persebaran').scrollIntoView({behavior:'smooth',block:'start'});const [lon,lat]=f.geometry.coordinates;if(mapReady&&map){const fc={type:'FeatureCollection',features:[f]};if(map.getSource('focus'))map.getSource('focus').setData(fc);map.flyTo({center:[lon,lat],zoom:14.2,duration:850,essential:true});new maplibregl.Popup({offset:12}).setLngLat([lon,lat]).setHTML(`<strong>${esc(f.properties.nama)}</strong><br>${esc(f.properties.kategori||f.properties.jenis)}<br>${esc(f.properties.alamat)}`).addTo(map)}else if(fallback){renderFallback(key)}}
function initializeMap(){if(typeof maplibregl==='undefined'){showFallback();return}try{map=new maplibregl.Map({container:'overview-map',style:'https://tiles.openfreemap.org/styles/positron',center:[106.65,-6.18],zoom:11.3,minZoom:8,maxZoom:18,attributionControl:true});map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');map.on('load',()=>{if(fallback)return;mapReady=true;map.addSource('districts',{type:'geojson',data:D.districts});map.addLayer({id:'district-fill',type:'fill',source:'districts',paint:{'fill-color':'#60ae87','fill-opacity':.08}});map.addLayer({id:'district-line',type:'line',source:'districts',paint:{'line-color':'#339967','line-opacity':.74,'line-width':1.2}});for(const kind of Object.keys(colors)){const id=kind==='Bank Sampah'?'bank':kind==='TPS'?'tps':'tps3r';map.addSource(id,{type:'geojson',data:geoFeatureCollection(kind)});map.addLayer({id:'dots-'+id,type:'circle',source:id,paint:{'circle-radius':kind==='TPS3R'?6:4.5,'circle-color':colors[kind],'circle-stroke-color':'white','circle-stroke-width':1.3,'circle-opacity':.95}});map.on('click','dots-'+id,e=>{const p=e.features?.[0]?.properties||{};new maplibregl.Popup({offset:12}).setLngLat(e.lngLat).setHTML(`<strong>${esc(p.nama)}</strong><br>${esc(p.kategori||p.jenis)}<br>${esc(p.alamat)}<br>Kecamatan ${esc(p.kecamatan)}`).addTo(map)});map.on('mouseenter','dots-'+id,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave','dots-'+id,()=>map.getCanvas().style.cursor='')}map.addSource('focus',{type:'geojson',data:{type:'FeatureCollection',features:[]}});map.addLayer({id:'focus-glow',type:'circle',source:'focus',paint:{'circle-radius':18,'circle-color':'#ffdd8a','circle-opacity':.7,'circle-stroke-color':'#144c36','circle-stroke-width':2}});map.fitBounds(bounds,{padding:36,duration:0,maxZoom:12});setVisibility()});map.on('error',e=>{const text=String(e?.error?.message||'');if(!mapReady&&/style|network|fetch|failed|load|403|401/i.test(text))showFallback()});setTimeout(()=>{if(!mapReady&&!fallback)showFallback()},8500)}catch(e){console.warn('Peta daring tidak tersedia; menampilkan peta cadangan.',e);showFallback()}}
initializeMap();document.querySelectorAll('.map-filters input').forEach(el=>el.addEventListener('change',()=>{if(el.checked)activeTypes.add(el.dataset.layer);else activeTypes.delete(el.dataset.layer);setVisibility()}));$('#reset-map').addEventListener('click',()=>{selectedKey=null;if(mapReady&&map){map.getSource('focus')?.setData({type:'FeatureCollection',features:[]});map.fitBounds(bounds,{padding:36,duration:800,maxZoom:12})}else if(fallback)renderFallback(null)});window.addEventListener('resize',()=>map?.resize());
})();
