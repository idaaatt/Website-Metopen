// --- data kambing (10 ekor) ---
const kambingData = [
  { id: 1, nama: "Kambing Garut A", harga: 1900000, kelamin: "Jantan", berat: "30 kg", umur: "1 tahun", status: "Ready", img: "images/k1.jpg" },
  { id: 2, nama: "Kambing Garut B", harga: 1980000, kelamin: "Betina", berat: "32 kg", umur: "2 tahun", status: "Ready", img: "images/k2.jpg" },
  { id: 3, nama: "Kambing Garut C", harga: 2060000, kelamin: "Jantan", berat: "33 kg", umur: "1 tahun", status: "Ready", img: "images/k3.jpg" },
  { id: 4, nama: "Kambing Garut D", harga: 2140000, kelamin: "Betina", berat: "35 kg", umur: "2 tahun", status: "Ready", img: "images/k4.jpg" },
  { id: 5, nama: "Kambing Garut E", harga: 2220000, kelamin: "Jantan", berat: "36 kg", umur: "1 tahun", status: "Ready", img: "images/k5.jpg" },
  { id: 6, nama: "Kambing Garut F", harga: 2300000, kelamin: "Betina", berat: "37 kg", umur: "3 tahun", status: "Ready", img: "images/k6.jpg" },
  { id: 7, nama: "Kambing Garut G", harga: 2380000, kelamin: "Jantan", berat: "38 kg", umur: "2 tahun", status: "Ready", img: "images/k7.jpg" },
  { id: 8, nama: "Kambing Garut H", harga: 2460000, kelamin: "Betina", berat: "40 kg", umur: "1 tahun", status: "Ready", img: "images/k8.jpg" },
  { id: 9, nama: "Kambing Garut I", harga: 2540000, kelamin: "Jantan", berat: "41 kg", umur: "2 tahun", status: "Ready", img: "images/k9.jpg" },
  { id: 10, nama: "Kambing Garut J", harga: 2620000, kelamin: "Betina", berat: "43 kg", umur: "3 tahun", status: "Ready", img: "images/k10.jpg" },
];

// --- favorit disimpan sebagai array id ---
let favorit = JSON.parse(localStorage.getItem('favoritKambing')) || [];
let currentIndex = 0;

// --- build dropdown harga ---
const minSel = document.getElementById('minHargaSelect');
const maxSel = document.getElementById('maxHargaSelect');
function buildPriceOptions(){
  const start=1900000, end=3300000, step=100000;
  minSel.innerHTML='<option value="min">Harga minimal</option>';
  maxSel.innerHTML='<option value="max">Harga maksimal</option>';
  for(let v=start; v<=end; v+=step){
    const o1=document.createElement('option');
    o1.value=v; o1.textContent=`Rp ${v.toLocaleString('id-ID')}`;
    minSel.appendChild(o1);
    const o2=document.createElement('option');
    o2.value=v; o2.textContent=`Rp ${v.toLocaleString('id-ID')}`;
    maxSel.appendChild(o2);
  }
}

// --- tampilkan kambing ---
function tampilkanKambing(data){
  const list = document.getElementById('kambingList');
  list.innerHTML='';
  if(!data.length){ document.getElementById('tidakTersedia').style.display='block'; return; }
  document.getElementById('tidakTersedia').style.display='none';
  data.forEach((k,idx)=>{
    const card=document.createElement('div');
    card.className='kambing-card';
    const isFav=favorit.includes(k.id);
    card.innerHTML=`
      <div class="favorite-icon ${isFav?'active':''}" data-id="${k.id}" title="${isFav?'Hapus Favorit':'Tambah Favorit'}">❤️</div>
      <img src="${k.img}" alt="${k.nama}">
      <div class="info">
        <h3>${k.nama}</h3>
        <p>Harga: Rp ${k.harga.toLocaleString('id-ID')}</p>
      </div>
    `;
    card.querySelector('img').addEventListener('click', ()=>openDetailByIndex(idx));
    card.querySelector('.info').addEventListener('click', ()=>openDetailByIndex(idx));
    card.querySelector('.favorite-icon').addEventListener('click', ev=>{
      ev.stopPropagation(); toggleFavorite(k.id);
    });
    list.appendChild(card);
  });
}

function refreshHome() {
  window.scrollTo(0,0); // scroll ke atas
  minSel.value = 'min'; // reset filter
  maxSel.value = 'max';
  favorit = []; // hapus semua favorit
  localStorage.removeItem('favoritKambing');
  tampilkanKambing(kambingData); // tampilkan semua kambing
  tampilkanFavorit(); // tampilkan favorit (kosong)
}


// --- toggle favorit ---
function toggleFavorite(id){
  if(favorit.includes(id)) favorit = favorit.filter(x=>x!==id);
  else favorit.push(id);
  localStorage.setItem('favoritKambing', JSON.stringify(favorit));
  tampilkanKambing(applyCurrentFilter());
  tampilkanFavorit();
}

// --- tampilkan favorit ---
function tampilkanFavorit(){
  const favContainer = document.getElementById('favoritList');
  favContainer.innerHTML='';
  if(!favorit.length){ 
    favContainer.innerHTML=`<p style="text-align:center;color:#777;font-weight:500;width:100%;">Belum ada kambing favorit</p>`; 
    return; 
  }
  favorit.forEach(id=>{
    const k = kambingData.find(x=>x.id===id);
    if(!k) return;
    const card=document.createElement('div');
    card.className='kambing-card';
    card.innerHTML=`
      <div class="favorite-icon active" data-id="${k.id}" title="Hapus Favorit">❤️</div>
      <img src="${k.img}" alt="${k.nama}">
      <div class="info">
        <h3>${k.nama}</h3>
        <p>Harga: Rp ${k.harga.toLocaleString('id-ID')}</p>
      </div>
    `;
    card.querySelector('img').addEventListener('click', ()=>openDetailByIndex(kambingData.findIndex(x=>x.id===k.id)));
    card.querySelector('.info').addEventListener('click', ()=>openDetailByIndex(kambingData.findIndex(x=>x.id===k.id)));
    card.querySelector('.favorite-icon').addEventListener('click', ev=>{
      ev.stopPropagation(); toggleFavorite(k.id);
    });
    favContainer.appendChild(card);
  });
}

// --- filter ---
function getSelectedMinMax(){
  const min = minSel.value==='min'?0:parseInt(minSel.value);
  const max = maxSel.value==='max'?Infinity:parseInt(maxSel.value);
  return {min,max};
}
function applyCurrentFilter(){
  const {min,max} = getSelectedMinMax();
  return kambingData.filter(k=>k.harga>=min && k.harga<=max);
}
function applyFilter(){ tampilkanKambing(applyCurrentFilter()); }
function resetFilter(){ minSel.value='min'; maxSel.value='max'; tampilkanKambing(kambingData); }

// --- popup detail ---
function openDetailByIndex(idx){ currentIndex=idx; showKambingDetail(idx); openPopup('popupDetail'); }
function showKambingDetail(idx){
  const k=kambingData[idx]; if(!k) return;
  document.getElementById('detailNama').innerText=k.nama;
  document.getElementById('detailImg').src=k.img;
  document.getElementById('detailImg').alt=k.nama;
  document.getElementById('detailHarga').innerText='Harga: Rp '+k.harga.toLocaleString('id-ID');
  document.getElementById('detailKelamin').innerText='Kelamin: '+k.kelamin;
  document.getElementById('detailBerat').innerText='Berat: '+k.berat;
  document.getElementById('detailUmur').innerText='Umur: '+k.umur;
  document.getElementById('detailStatus').innerText='Status: '+k.status;
  document.getElementById('popupDetail').dataset.currentId=k.id;
}
function nextKambing(){ currentIndex=(currentIndex+1)%kambingData.length; showKambingDetail(currentIndex); }
function prevKambing(){ currentIndex=(currentIndex-1+kambingData.length)%kambingData.length; showKambingDetail(currentIndex); }

// --- popup umum ---
function openPopup(id){ document.getElementById(id).style.display='flex'; }
function closePopup(id){ document.getElementById(id).style.display='none'; }

// --- hubungi via WhatsApp ---
function hubungiDariDetail(){
  const id=parseInt(document.getElementById('popupDetail').dataset.currentId);
  const k=kambingData.find(x=>x.id===id);
  if(!k) return;
  const waNumber='6289525532924';
  const text=encodeURIComponent(`Halo JS Farm, saya tertarik dengan ${k.nama} (Harga Rp ${k.harga.toLocaleString('id-ID')}). Apakah masih tersedia?`);
  window.open(`https://wa.me/${waNumber}?text=${text}`,'_blank');
}

// --- init ---
function init(){ buildPriceOptions(); tampilkanKambing(kambingData); tampilkanFavorit(); }
document.addEventListener('DOMContentLoaded', init);
