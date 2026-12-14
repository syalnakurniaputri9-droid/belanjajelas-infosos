/* Navigasi antar layar (#s1-#s4), data produk, dan sinkronisasi harga */
(function(){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const cards=all('#s1 a.product-card');
const src=cards.map(c=>c.querySelector('img').getAttribute('src'));
const P=[{n:'Beras Organik Cianjur Pulen',t:'Koperasi Tani Cianjur',h:89000,o:15000,i:['Panen baru bulan ini, tanpa pemutih atau pewangi buatan.','Ongkos kirim estimasi Rp 15.000 (tiba 2–3 hari).','Bisa dikembalikan gratis dalam 7 hari jika kemasan rusak.']},
{n:'Blender Dapur Ringkas 350W',t:'Toko Dapur',h:245000,o:18000,i:['Garansi resmi 1 tahun.','Ongkos kirim estimasi Rp 18.000.','Retur gratis 7 hari.']},
{n:'Kemeja Batik Katun Halus',t:'UMKM Solo',h:165000,o:12000,i:['Bahan katun halus dengan panduan ukuran jelas.','Ongkos kirim estimasi Rp 12.000.','Periksa panduan ukuran sebelum membeli.']}];
let cur=0,harga=89000;
function setImg(el,i){el.alt=P[i].n;el.src=src[i]}
const note=document.createElement('p');note.className='font-body text-body-md text-center text-light-on-surface-variant mt-gutter-xs';$('#s2 footer').append(note);
function totals(){
 const p=P[cur],size=cur==0?(harga==89000?' 5kg':' 2kg'):'';
 note.textContent='Total '+rp(harga+p.o+1000)+' termasuk ongkir dan biaya layanan';
 const item=$('#s3 section[aria-label="Barang yang dibeli"]'),sp=item.querySelectorAll('span');
 sp[0].textContent=(cur==0?'Beras Organik Cianjur':p.n)+size;sp[1].textContent='1 barang · '+p.t;sp[2].textContent=rp(harga);
 all('#s3 article span').forEach(e=>{const t=e.textContent.trim();if(t==='Harga barang'){e.nextElementSibling.textContent=rp(harga)}if(t==='Ongkos kirim reguler'){e.nextElementSibling.textContent=rp(p.o)}});
 window.baseTotal=harga+p.o+1000;
 all('#s3 .addon-toggle[aria-checked="true"]').forEach(b=>b.click());
 $('#total-price').textContent=rp(window.baseTotal);$('#pay-btn-label').textContent='Bayar Total '+rp(window.baseTotal);
}
function pilih(i){
 cur=i;const p=P[i];
 setImg($('#s2 main img'),i);setImg($('#s3 section[aria-label="Barang yang dibeli"] img'),i);
 const hero=$('#s2 main img');if(i===0)hero.src=HERO;hero.style.objectFit=i===0?'cover':'contain';
 $('#s2 main h2').textContent=p.n;$('#s2 main section span.text-light-tertiary.font-label').textContent=p.t+' · Toko Terverifikasi';
 all('#s2 article li span:last-child').forEach((e,k)=>e.textContent=p.i[k]);
 $('#s2 section[aria-label="Pilih ukuran kemasan"]').hidden=i!==0;
 $('#s2 main span.text-light-on-surface-variant.font-body').hidden=i!==0;
 if(i==0)all('.variant-btn')[0].click();
 harga=p.h;$('#detail-price').textContent=rp(harga);$('#cta-text').textContent='Lanjut ke Checkout ('+rp(harga)+')';totals();
}
window.ringkas=()=>P[cur].n+', harga '+harga+' rupiah. '+P[cur].i.join(' ');
all('.variant-btn').forEach(b=>b.addEventListener('click',()=>{harga=+b.dataset.price.replace(/\D/g,'');totals()}));
function buka(id){all('.screen').forEach(s=>s.hidden=s.id!==id);try{speechSynthesis.cancel()}catch(e){}
 if(!$('#speak-feedback').hidden)$('#speak-btn').click();scrollTo(0,0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#s"]');if(!a)return;e.preventDefault();
 const i=cards.indexOf(a);if(i>=0)pilih(i);buka(a.getAttribute('href').slice(1))});
$('#pay-btn').addEventListener('click',()=>{$('#pay-btn-label').textContent='Pesanan simulasi dibuat ✓'});
totals();
})();
