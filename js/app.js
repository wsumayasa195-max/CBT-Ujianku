window.APP_VER='3.7';
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CFG=window.APP_CONFIG||{};let S={tok:localStorage.getItem('uk_tok')||'',user:JSON.parse(localStorage.getItem('uk_user')||'null')},E=null,mon=null;
async function api(action,data,n){n=n||0;
  if(!CFG.GAS_URL||/GANTI|XXXX/.test(CFG.GAS_URL))throw new Error('Konfigurasi belum lengkap: isi GAS_URL di js/config.js');
  try{const r=await fetch(CFG.GAS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,token:S.tok,data})});const j=await r.json();window.LMS=j.ms;window.BEV=j.v;
    if(!j.success){if(action!=='login'&&/^Sesi (tidak valid|kedaluwarsa)/.test(j.message||'')){logout();loginView(j.message);}throw Object.assign(new Error(j.message),{app:1});}return j.data;}
  catch(e){if(e.app||n>=4)throw e;await new Promise(r=>setTimeout(r,1000*2**n+Math.random()*500));return api(action,data,n+1);}}
let BR=null;try{BR=JSON.parse(localStorage.getItem('uk_brand')||'null');}catch(_){}
const view=h=>{$('#app').innerHTML=h;applyBrand(BR);};
function logout(){stopExam();localStorage.removeItem('uk_tok');localStorage.removeItem('uk_user');clearInterval(mon);S={tok:'',user:null};loginView();}
const LXSVG=`<svg class="lxi" viewBox="0 0 280 230" aria-hidden="true"><circle cx="140" cy="118" r="98" fill="#fff" opacity=".13"/><ellipse cx="140" cy="206" rx="112" ry="9" fill="#0b2f7a" opacity=".35"/><ellipse cx="205" cy="214" rx="46" ry="4" fill="#fff" opacity=".3"/><ellipse cx="62" cy="214" rx="36" ry="4" fill="#fff" opacity=".3"/>
<g><rect x="26" y="176" width="86" height="15" rx="3" fill="#fff"/><rect x="26" y="176" width="86" height="4" fill="#BFD4FF"/><rect x="32" y="160" width="76" height="15" rx="3" fill="#7fb0ff"/><rect x="32" y="160" width="76" height="4" fill="#4f8df5"/><rect x="38" y="145" width="68" height="14" rx="3" fill="#fff"/><rect x="38" y="145" width="68" height="4" fill="#BFD4FF"/></g>
<g><rect x="30" y="96" width="14" height="46" rx="2" fill="#dbe8ff"/><path d="M30 106h7M30 114h7M30 122h7M30 130h7" stroke="#4f8df5" stroke-width="1.5"/></g>
<g><path d="M58 142c-16-4-22-18-14-30 6 10 14 14 20 16-2-10 2-20 12-26-2 14 0 24 6 32" fill="#22A55B"/><path d="M70 142c14-6 20-18 14-30-6 8-12 12-18 12" fill="#34c477"/></g>
<g><rect x="114" y="62" width="82" height="128" rx="12" fill="#0b2f7a"/><rect x="119" y="68" width="72" height="116" rx="8" fill="#fff"/><rect x="119" y="68" width="72" height="116" rx="8" fill="#EAF1FF"/>
<circle cx="155" cy="108" r="17" fill="#FFD84D"/><rect x="148" y="123" width="14" height="9" rx="2" fill="#b8c4d8"/><path d="M148 100l7 9 7-9M155 109v8" stroke="#F59E0B" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M119 160c14-10 22 6 36-2s22-4 36 4v22H119z" fill="#4f8df5"/><path d="M119 170c16-8 24 4 36-2s24-2 36 4v12H119z" fill="#1F4FD8"/></g>
<g><path d="M155 50l-42 17 42 17 42-17z" fill="#12356b"/><path d="M133 77v14c0 6 10 11 22 11s22-5 22-11V77l-22 9z" fill="#1F4FD8"/><path d="M197 67v22" stroke="#FFD84D" stroke-width="2.5"/><circle cx="197" cy="92" r="3.5" fill="#FFD84D"/></g>
<g><path d="M214 178V98" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M215 98l30 8-30 10z" fill="#F59E0B"/></g>
<g><path d="M178 200c14-10 28-10 40 0 12-10 26-10 40 0v-14c-14-10-28-10-40 0-12-10-26-10-40 0z" fill="#fff"/><path d="M218 186v14" stroke="#BFD4FF" stroke-width="2"/></g></svg>`;
function loginView(msg){const un=localStorage.getItem('uk_un')||'';
  view(`<div class="lx"><i class="lxc a"></i><i class="lxc b"></i><div class="lxs"><section class="lxl"><div class="lx-brand"><span class="lg">U</span><b>UjianKu CBT</b></div><h2>Ujian Online</h2><p>Platform ujian berbasis komputer yang jujur, cepat, dan nyaman: soal teracak, timer dari server, dan pengawasan real-time.</p>${LXSVG}</section>
<section class="lxr"><form id="lf" autocomplete="on"><h3>LOGIN PENGGUNA</h3><p class="lxw">Selamat datang di UjianKu CBT</p><p class="err" id="le" role="alert">${esc(msg||'')}</p>
<div class="pill-in">${ico('user',18)}<input id="u" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username" value="${esc(un)}"></div>
<div class="pill-in">${ico('lock',18)}<input id="p" name="password" type="password" autocomplete="current-password" placeholder="Password"><button type="button" class="eye" id="eye" aria-label="Tampilkan kata sandi" aria-pressed="false">${ico('eye',20)}</button></div>
<p class="caps" id="cp" hidden>⚠ Caps Lock aktif</p><div class="lxrow"><label class="rm"><input type="checkbox" id="rm" ${un?'checked':''}> Ingat saya</label><a href="#" onclick="lupaSandi();return false">Lupa password?</a></div>
<button type="submit" id="go" class="lx-btn">LOGIN</button><p class="lxn">Belum memiliki akun? Hubungi admin sekolah.</p><p class="lxv">UjianKu CBT v${window.APP_VER}</p></form></section></div></div>`);
  const pw=$('#p'),eye=$('#eye');eye.onclick=()=>{const h=pw.type==='password';pw.type=h?'text':'password';eye.innerHTML=ico(h?'eyeoff':'eye',20);eye.setAttribute('aria-label',h?'Sembunyikan kata sandi':'Tampilkan kata sandi');eye.setAttribute('aria-pressed',String(h));pw.focus();};
  pw.addEventListener('keyup',e=>{$('#cp').hidden=!(e.getModifierState&&e.getModifierState('CapsLock'));});
  (un?pw:$('#u')).focus();
  $('#lf').onsubmit=async e=>{e.preventDefault();const b=$('#go'),u=$('#u').value.trim();if(!u||!pw.value){$('#le').textContent='Username dan kata sandi wajib diisi.';return;}
    b.disabled=true;b.innerHTML='<span class="sp"></span> MEMPROSES…';$('#le').textContent='';
    try{const r=await api('login',{username:u,password:pw.value});if($('#rm').checked)localStorage.setItem('uk_un',u);else localStorage.removeItem('uk_un');S={tok:r.token,user:r.user};localStorage.setItem('uk_tok',r.token);localStorage.setItem('uk_user',JSON.stringify(r.user));home();}
    catch(err){b.disabled=false;b.textContent='LOGIN';$('#le').textContent=err.message;pw.select();}};}
function lupaSandi(){alert('Untuk mengatur ulang kata sandi, hubungi admin atau pengawas ujian sekolah Anda.');}
function bar(extra){return `<div class="top"><b>UjianKu CBT</b><span>${extra||''} ${esc(S.user.nama)} <button class="b2" style="padding:4px 12px" onclick="logout()">Keluar</button></span></div>`;}
function home(){if(!S.user)return loginView();adminView();}
function tokenViewOld(msg){view(`${bar()}<div class="wrap"><div class="card hero"><h1>Halo, ${esc(S.user.nama)} 👋</h1><p>Masukkan token ujian dari pengawas untuk mulai.</p></div>
<div class="card narrow" style="margin-top:0"><p class="err">${esc(msg||'')}</p><label>Token ujian</label><input id="t" style="text-transform:uppercase" placeholder="mis. DEMO123"><button id="go" style="width:100%">Mulai Ujian</button><p class="sv" style="margin-top:8px">Ujian berjalan layar penuh. Pindah tab/aplikasi dicatat sebagai pelanggaran.</p></div></div>`);
  $('#go').onclick=async()=>{const b=$('#go');b.disabled=true;b.textContent='Menunggu giliran…';
    try{const r=await api('mulai',{token:$('#t').value});try{await document.documentElement.requestFullscreen();}catch(_){}startExam(r);}catch(e){tokenView(e.message);}};}
// ---------- ujian ----------
function seed(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};}
function startExam(r){if(!r||!r.sesi||!r.soal)throw new Error('Respons server tidak lengkap. Pastikan backend sudah di-deploy sebagai New version.');if(!r.soal.length)throw new Error('Ujian ini belum memiliki soal. Hubungi pengawas/guru.');const bk=JSON.parse(localStorage.getItem('uk_bk_'+r.sesi.id)||'{}');
  E={sesi:r.sesi,soal:r.soal,jw:Object.assign({},bk,r.sesi.jawaban),i:0,skew:r.sesi.now-Date.now(),dirty:false,done:false,lastV:0,img:{},imgp:{}};
  E.soal.forEach(q=>{const k=Object.keys(q.opsi);if(q.tipe==='pg'){const rnd=seed(E.sesi.id+q.id);for(let i=k.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[k[i],k[j]]=[k[j],k[i]];}}q.k=k;});
  window.addEventListener('blur',()=>viol('Pindah aplikasi / kehilangan fokus'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)viol('Pindah tab');});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&E&&!E.done)viol('Keluar layar penuh');});
  E.tm=setInterval(tick,1000);const loop=()=>{if(E&&!E.done){save();setTimeout(loop,30000+Math.random()*30000);}};setTimeout(loop,30000+Math.random()*30000);render();}
const left=()=>E.sesi.selesai-(Date.now()+E.skew);
function tick(){if(!E||!S.user||S.user.role!=='siswa'){stopExam();return;}const l=left(),el=$('#tm');if(l<=0){if(Date.now()>=(E.nt||0))finish(true);return;}if(!el)return;const s=Math.floor(l/1000);
  el.textContent=[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':');el.className='timer'+(l<18e4?' d':l<6e5?' w':'');}
function render(){const q=E.soal[E.i];if(!q){stopExam();return tokenView('Ujian ini belum memiliki soal. Hubungi pengawas/guru.');}const a=E.jw[q.id]||{};
  const pal=E.soal.map((x,i)=>`<button class="${(E.jw[x.id]||{}).r?'r':(E.jw[x.id]||{}).j?'a':''} ${i===E.i?'c':''}" onclick="go(${i})">${i+1}</button>`).join('');
  const body=q.tipe==='esai'?`<textarea id="es" oninput="ans(this.value)">${esc(a.j||'')}</textarea>`:q.k.map((k,n)=>`<button class="opt ${a.j===k?'on':''}" onclick="ans('${k}')"><b>${q.tipe==='pg'?String.fromCharCode(65+n):''}</b> ${esc(q.opsi[k])}</button>`).join('');
  view(`${bar('<span id="tm" class="timer">--:--:--</span>')}<div class="wrap grid"><div class="card"><p class="sv">Soal ${E.i+1} dari ${E.soal.length}</p><p class="q">${esc(q.teks)}</p>${imgHtml(q)}${body}
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="b2" ${E.i?'':'disabled'} onclick="go(E.i-1)">← Sebelumnya</button><button class="bw" onclick="rg()">${a.r?'Batal Ragu-ragu':'Tandai Ragu-ragu'}</button><button class="b2" ${E.i<E.soal.length-1?'':'disabled'} onclick="go(E.i+1)">Berikutnya →</button></div></div>
<div><div class="card"><h2>Navigasi Soal</h2><div class="pal">${pal}</div><p class="sv" id="sv" style="margin-top:10px">Autosave aktif</p></div><button class="bd" style="width:100%" onclick="finish(false)">Kirim Ujian</button></div></div>`);tick();imgGet(E.i);setTimeout(()=>{if(E&&!E.done)imgGet(E.i+1);},1200);}
const go=i=>{E.i=i;render();};
function ans(v){const q=E.soal[E.i];E.jw[q.id]=Object.assign(E.jw[q.id]||{},{j:v});mark();if(q.tipe!=='esai')render();}
function rg(){const q=E.soal[E.i];E.jw[q.id]=Object.assign(E.jw[q.id]||{},{r:!(E.jw[q.id]||{}).r});mark();render();}
function mark(){E.dirty=true;localStorage.setItem('uk_bk_'+E.sesi.id,JSON.stringify(E.jw));}
async function save(){if(!E||!E.dirty)return;E.dirty=false;try{const r=await api('simpan',{sesiId:E.sesi.id,jawab:E.jw});if(r.status!=='berjalan')endView(r.status);const s=$('#sv');if(s)s.textContent='✓ Tersimpan '+new Date().toLocaleTimeString('id-ID');}catch(e){E.dirty=true;const s=$('#sv');if(s)s.textContent='⚠ Belum tersimpan, mencoba lagi…';}}
async function finish(auto){if(!E||E.done||E.busy)return;if(!auto&&!confirm('Kirim ujian sekarang? Jawaban tidak dapat diubah lagi.'))return;E.busy=true;
  try{const r=await api('kirim',{sesiId:E.sesi.id,jawab:E.jw});E.busy=false;endView(r.status,auto);}
  catch(e){if(!E)return;E.busy=false;if(e.app&&/Sesi ujian tidak ditemukan/.test(e.message)){stopExam();return home();}
    if(auto){E.retry=(E.retry||0)+1;E.nt=Date.now()+Math.min(30000,2000*2**E.retry);const v=$('#sv');if(v)v.textContent='⚠ Waktu habis, mengirim ulang…';if(E.retry>6){stopExam();home();}}
    else alert('Gagal mengirim: '+String(e.message).replace(/\.+$/,'')+'. Coba lagi.');}}
function stopExam(){if(E){E.done=true;clearInterval(E.tm);}E=null;try{if(document.fullscreenElement)document.exitFullscreen();}catch(_){}const m=$('#modal');if(m)m.className='';}
function endView(st,auto){E.done=true;clearInterval(E.tm);localStorage.removeItem('uk_bk_'+E.sesi.id);try{document.exitFullscreen();}catch(_){}$('#modal').className='';
  const pel=st==='terkirim otomatis'&&!auto&&left()>0;
  view(`${bar()}<div class="wrap"><div class="card narrow" style="text-align:center"><h1>${pel?'⛔ Ujian Dihentikan':'✅ Ujian Terkirim'}</h1><p style="margin:12px 0">${pel?'Ujian diakhiri otomatis karena batas pelanggaran tercapai. Jawaban yang tersimpan telah dikirim.':'Jawaban Anda telah dikirim. Terima kasih.'}</p><button onclick="home()">Kembali ke Dashboard</button></div></div>`);}
function viol(j){if(!E||E.done||Date.now()-E.lastV<2500)return;E.lastV=Date.now();
  api('pelanggaran',{sesiId:E.sesi.id,jenis:j,eid:E.sesi.id+Date.now()}).then(r=>{if(r.dihentikan)return endView('terkirim otomatis');
    const bx=[1,2,3].map(n=>{const dn=n<r.ke,nw=n===r.ke;return`<div class="vb ${nw?'now':dn?'done':''}"><b>${dn?'✓':nw?'!':n}</b><span>Pelanggaran ${n}</span><small>${nw?'Baru Saja':n===r.batas&&n>r.ke?'DISKUALIFIKASI':'&nbsp;'}</small></div>`;}).join('');
    const m=$('#modal');m.className='on';m.innerHTML=`<div class="mbox"><div style="display:flex;gap:12px;align-items:center"><span class="wi">⚠</span><div><p class="sv" style="color:var(--bad);font-weight:700;letter-spacing:.04em">SISTEM DETEKSI PENGAWAS ONLINE</p><h2 style="font-size:22px;margin:0">Peringatan Pelanggaran Terdeteksi!</h2></div></div><div class="jb"><b>Jenis Pelanggaran: ${esc(j)}</b><br><span class="sv">Terdeteksi pukul ${new Date().toLocaleTimeString('id-ID')} WIB. Semua kejadian tercatat pada log server.</span></div><p style="display:flex;justify-content:space-between;margin:14px 0 6px"><b>Tingkat Akumulasi Pelanggaran:</b><b style="color:var(--bad)">${r.ke} dari ${r.batas} Batas Maksimal</b></p><div style="display:flex;gap:8px">${bx}</div><div class="wb"><b>PERHATIAN:</b> Jika Anda melakukan ${Math.max(r.batas-r.ke,0)} kali pelanggaran lagi, sistem akan mengunci akun dan otomatis mengirimkan seluruh lembar jawaban ke server secara permanen.</div><button class="bd" style="width:100%" id="ok">🛡 Saya Mengerti &amp; Kembali ke Ujian</button><p class="sv" style="text-align:center;margin-top:8px">Modal pengawas ini tidak dapat ditutup melalui tombol Esc atau klik latar belakang.</p></div>`;
    $('#ok').onclick=async()=>{m.className='';try{await document.documentElement.requestFullscreen();}catch(_){}};}).catch(()=>{});}
// ---------- pengawas ----------
async function monView(id){clearInterval(mon);const load=async()=>{if(document.hidden)return;try{const r=await api('monitor',{jadwalId:id});
  const rows=r.sesi.map(s=>`<tr><td>${esc(s.nama)}<br><small class="sv">${esc(s.kelas)}</small></td><td><span class="pill">${esc(s.status)}</span></td><td>${s.jawab}/${s.total}</td><td style="color:${s.pelanggaran?'var(--bad)':'inherit'}">${s.pelanggaran}x</td><td>${S.user.role==='admin'&&s.status!=='berjalan'?`<button class="b2" style="padding:2px 10px" onclick="reopen('${s.id}')">Buka</button>`:''}</td></tr>`).join('');
  view(`${bar()}<div class="wrap"><div class="card"><h2>Monitoring Ujian Real-time</h2><select id="js" onchange="monView(this.value)">${r.jadwal.map(j=>`<option value="${esc(j.id)}" ${j.id===r.aktif?'selected':''}>${esc(j.id)} · token ${esc(j.token)}</option>`).join('')}</select>
<p class="sv" style="margin:8px 0">${r.sesi.length} peserta · otomatis diperbarui tiap 10 dtk</p><div style="overflow:auto"><table><tr><th>Peserta</th><th>Status</th><th>Terjawab</th><th>Pelanggaran</th><th></th></tr>${rows||'<tr><td colspan=5>Belum ada peserta.</td></tr>'}</table></div></div></div>`);}catch(e){view(`${bar()}<div class="wrap"><p class="err">${esc(e.message)}</p></div>`);}};
  id=id||undefined;await load();mon=setInterval(load,10000);}
async function reopen(id){if(!confirm('Buka kembali sesi ini (+10 menit)?'))return;try{await api('bukaSesi',{sesiId:id,menit:10});admPage('monitor');}catch(e){alert(e.message);}}
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
verifOrHome();

const imgTag=u=>`<img class="qi" src="${u}" alt="Gambar soal" draggable="false">`;
function imgHtml(q){return`<div id="qimg">${!q.gambar?'':E.img[q.id]?imgTag(E.img[q.id]):'<p class="sv">Memuat gambar…</p>'}</div>`;}
async function imgGet(i){const q=E&&E.soal[i];if(!q||!q.gambar||E.img[q.id]||E.imgp[q.id])return;E.imgp[q.id]=1;let ok=false;
  try{const r=await api('gambar',{sesiId:E.sesi.id,soalId:q.id});if(!E)return;E.img[q.id]=r.uri;ok=true;}catch(e){if(E)E.imgp[q.id]=0;}
  const cur=E&&E.soal[E.i],el=$('#qimg');if(cur&&el&&cur.id===q.id)el.innerHTML=ok?imgTag(E.img[q.id]):`<p class="err">Gambar gagal dimuat. <button class="b2" style="padding:2px 10px" onclick="imgGet(E.i)">Muat ulang gambar</button></p>`;}

async function cekVersi(){try{const r=await fetch('./version.json?t='+Date.now(),{cache:'no-store'}),j=await r.json();
  if(j.v&&j.v!==window.APP_VER&&!E&&!document.querySelector('.upd')){const b=document.createElement('div');b.className='upd';b.innerHTML='Versi baru tersedia ('+j.v+'). <button id="updb">Muat ulang sekarang</button>';document.body.appendChild(b);
   $('#updb').onclick=async()=>{try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(x=>x.unregister()));const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));}catch(_){}location.reload();};}}catch(_){}}
cekVersi();setInterval(cekVersi,600000);

function applyBrand(b){if(!b)return;
 if(b.ikon){document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]').forEach(x=>x.remove());['icon','apple-touch-icon'].forEach(r=>{const l=document.createElement('link');l.rel=r;l.href=b.ikon;document.head.appendChild(l);});document.querySelectorAll('.lg').forEach(e=>{e.textContent='';e.style.background='url('+b.ikon+') center/cover';});}
 if(b.nama)document.title=b.nama;if(b.tema){const m=document.querySelector('meta[name=theme-color]');if(m)m.content=b.tema;}}
async function muatBrand(paksa){try{const b=await api('branding',{v:paksa?0:(BR||{}).v||0},4);if(b&&!b.same){BR=b;localStorage.setItem('uk_brand',JSON.stringify(b));applyBrand(b);}}catch(_){}}
muatBrand();
