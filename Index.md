<!DOCTYPE html>
<html lang="id">
<head>
  <base target="_top">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    :root{--bg:#f4f6fb;--card:#fff;--ink:#172033;--muted:#687386;--line:#e6eaf1;--primary:#3157d5;--green:#16865b;--red:#d84b55;--row-in:#e9f8f0;--row-out:#fff0f0;--soft:#edf0f6}
    body.dark{--bg:#101827;--card:#1b2638;--ink:#edf2fb;--muted:#aab6c8;--line:#334155;--primary:#7895ff;--green:#5bd49c;--red:#ff8189;--row-in:#18392f;--row-out:#42262d;--soft:#29364a}
    body.dark input,body.dark select{background:#111c2c;color:var(--ink);border-color:var(--line)} body.dark .tab{background:var(--soft);color:var(--ink)} body.dark button.secondary{background:var(--soft);color:var(--ink)} body.dark button.danger{background:#482b34;color:#ff9aa1}
    *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 Arial,sans-serif}
    .wrap{max-width:1100px;margin:auto;padding:28px 18px 50px}.top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
    h1{font-size:27px;margin:0}.sub{color:var(--muted);margin:4px 0 22px}.status{font-size:13px;color:var(--muted)}
    .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin:18px 0}.balance-card{grid-column:1/-1}.tx-income{background:var(--row-in)}.tx-expense{background:var(--row-out)}.pie-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:14px 0}.pie-layout{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.pie{width:170px;height:170px;flex:0 0 170px;border-radius:50%;background:conic-gradient(#dce2ec 0 100%);position:relative}.pie:after{content:"";position:absolute;inset:38px;background:var(--card);border-radius:50%}.legend{flex:1;min-width:150px}.legend-row{display:flex;justify-content:space-between;gap:12px;margin:7px 0;font-size:13px}.dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}.theme-btn{white-space:nowrap}
    .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;box-shadow:0 3px 12px #17203308}
    .metric-label{color:var(--muted);font-size:13px}.metric{font-size:24px;font-weight:700;margin-top:5px}.income{color:var(--green)}.expense{color:var(--red)}
    .tabs{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0 14px}.tab,button{border:0;border-radius:9px;padding:10px 14px;cursor:pointer;font-weight:600}
    .tab{background:#e9edf7;color:#46516a}.tab.active,button.primary{background:var(--primary);color:white}button.secondary{background:#edf0f6;color:#35415a}button.danger{background:#fff0f0;color:var(--red)}
    .panel{display:none}.panel.active{display:block}.panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
    h2{font-size:18px;margin:0 0 12px}.form{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0 18px}
    input,select{width:100%;padding:11px;border:1px solid #dce2ec;border-radius:8px;background:white;color:var(--ink);font:inherit}
    label{font-size:12px;color:var(--muted);display:block;margin-bottom:5px}.field{min-width:0}
    .table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:570px}th,td{text-align:left;padding:11px 9px;border-bottom:1px solid var(--line);font-size:14px}th{color:var(--muted);font-weight:600}
    .empty{text-align:center;color:var(--muted);padding:24px}.actions{display:flex;gap:6px}.actions button{padding:7px 9px;font-size:12px}
    .goal{margin:12px 0}.goal-top{display:flex;justify-content:space-between;gap:10px}.bar{height:9px;border-radius:20px;background:#edf0f6;overflow:hidden;margin-top:8px}.bar span{display:block;height:100%;background:var(--primary)}
    .small{font-size:12px;color:var(--muted)}.inline{display:flex;gap:8px;align-items:end}.inline .field{flex:1}
    @media(max-width:700px){.grid{grid-template-columns:1fr}.form{grid-template-columns:1fr 1fr}.wrap{padding:20px 12px}}
    @media(max-width:430px){.form{grid-template-columns:1fr}.metric{font-size:22px}}
  </style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div><h1>Keuangan Pribadi</h1><div class="sub">Catat pemasukan, pengeluaran, dan target tabungan.</div></div>
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div class="status" id="status">Menghubungkan ke spreadsheet…</div><button class="secondary theme-btn" id="themeToggle" type="button">🌙 Tema gelap</button></div>
  </div>
  <div class="grid">
    <div class="card balance-card"><div class="metric-label">Saldo</div><div class="metric" id="balance">Rp0</div></div>
    <div class="card"><div class="metric-label">Total Pemasukan</div><div class="metric income" id="income">Rp0</div></div>
    <div class="card"><div class="metric-label">Total Pengeluaran</div><div class="metric expense" id="expense">Rp0</div></div>
  </div>
  <div class="pie-grid">
    <div class="card"><h2>Komposisi Pemasukan</h2><div class="pie-layout"><div class="pie" id="incomePie"></div><div class="legend" id="incomeLegend"></div></div></div>
    <div class="card"><h2>Komposisi Pengeluaran</h2><div class="pie-layout"><div class="pie" id="expensePie"></div><div class="legend" id="expenseLegend"></div></div></div>
  </div>

  <div class="tabs">
    <button class="tab active" data-tab="transactions">Transaksi</button>
    <button class="tab" data-tab="goals">Target</button>
    <button class="tab" data-tab="categories">Kategori</button>
  </div>

  <section class="panel active" id="transactions">
    <div class="card">
      <h2>Tambah transaksi</h2>
      <form id="txForm" class="form">
        <div class="field"><label>Tipe</label><select id="txType"><option value="Pemasukan">Pemasukan</option><option value="Pengeluaran">Pengeluaran</option></select></div>
        <div class="field"><label>Kategori</label><select id="txCategory" required></select></div>
        <div class="field"><label>Jumlah (Rp)</label><input id="txAmount" type="number" min="1" step="1" required placeholder="Contoh: 50000"></div>
        <div class="field"><label>Tanggal</label><input id="txDate" type="date" required></div>
        <div class="field"><label>Catatan</label><input id="txNote" maxlength="150" placeholder="Opsional"></div>
        <div class="field"><button class="primary" type="submit">Simpan transaksi</button></div>
      </form>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="panel-head"><h2>Riwayat transaksi</h2><span class="small" id="txCount"></span></div>
      <div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Tipe</th><th>Kategori</th><th>Jumlah</th><th>Catatan</th><th>Aksi</th></tr></thead><tbody id="txRows"></tbody></table></div>
    </div>
  </section>

  <section class="panel" id="goals">
    <div class="card">
      <h2>Buat target tabungan</h2>
      <form id="goalForm" class="form">
        <div class="field"><label>Kategori pengeluaran untuk target</label><select id="goalName" required></select></div>
        <div class="field"><label>Nominal target (Rp)</label><input id="goalTarget" type="number" min="1" required></div>
        <div class="field"><label>Sudah terkumpul (Rp)</label><input id="goalSaved" type="number" min="0" value="0" required></div>
        <div class="field"><button class="primary" type="submit">Simpan target</button></div>
      </form>
    </div>
    <div class="card" style="margin-top:14px"><h2>Daftar target</h2><div id="goalList"></div></div>
  </section>

  <section class="panel" id="categories">
    <div class="card">
      <h2>Kelola kategori</h2>
      <form id="catForm" class="inline">
        <div class="field"><label>Tipe kategori</label><select id="catType"><option value="Pemasukan">Pemasukan</option><option value="Pengeluaran">Pengeluaran</option></select></div>
        <div class="field"><label>Nama kategori</label><input id="catName" required maxlength="50" placeholder="Contoh: Gaji"></div>
        <button class="primary" type="submit">Tambah</button>
      </form>
      <div class="table-wrap"><table><thead><tr><th>Tipe</th><th>Nama kategori</th><th>Aksi</th></tr></thead><tbody id="catRows"></tbody></table></div>
    </div>
  </section>
</div>

<script>
const state = {tx:[], goals:[], cats:[]};
const chartColors = ["#3157d5","#16a085","#e67e22","#d84b55","#8e44ad","#2d98da","#a3cb38","#f368e0","#576574","#01a3a4"];
const defaults = [
  {tipe:"Pemasukan",nama:"Gaji"},{tipe:"Pemasukan",nama:"Bonus"},{tipe:"Pemasukan",nama:"Lainnya"},
  {tipe:"Pengeluaran",nama:"Makanan"},{tipe:"Pengeluaran",nama:"Transportasi"},{tipe:"Pengeluaran",nama:"Tagihan"},{tipe:"Pengeluaran",nama:"Belanja"},{tipe:"Pengeluaran",nama:"Lainnya"}
];
const $ = id => document.getElementById(id);
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0);
const today = () => new Date().toLocaleDateString("en-CA");
const id = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())+Math.random().toString(16).slice(2));
function setStatus(s){$("status").textContent=s;}
function initTheme(){const dark=localStorage.getItem("finance-theme")==="dark";document.body.classList.toggle("dark",dark);updateThemeButton();}
function updateThemeButton(){$("themeToggle").textContent=document.body.classList.contains("dark")?"☀️ Tema terang":"🌙 Tema gelap";}
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("finance-theme",document.body.classList.contains("dark")?"dark":"light");updateThemeButton();});
function renderPie(type,pieId,legendId){
  const totals={};state.tx.filter(x=>x.tipe===type).forEach(x=>{const k=x.kat||"Tanpa kategori";totals[k]=(totals[k]||0)+Number(x.jml||0);});
  const entries=Object.entries(totals).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);const total=entries.reduce((a,x)=>a+x[1],0);
  if(!total){$(pieId).style.background="conic-gradient(var(--soft) 0 100%)";$(legendId).innerHTML="<div class=small>Belum ada data.</div>";return;}
  let cursor=0;const parts=entries.map(([name,value],i)=>{const start=cursor;cursor+=value/total*100;return `${chartColors[i%chartColors.length]} ${start}% ${cursor}%`;});
  $(pieId).style.background=`conic-gradient(${parts.join(",")})`;
  $(legendId).innerHTML=entries.map(([name,value],i)=>`<div class="legend-row"><span><i class="dot" style="background:${chartColors[i%chartColors.length]}"></i>${escapeHtml(name)}</span><strong>${(value/total*100).toFixed(1)}%</strong></div>`).join("")+`<div class="small" style="margin-top:10px">Total: ${rupiah(total)}</div>`;
}

function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function callServer(fn,arg){
  return new Promise((resolve,reject)=>{
    const runner=google.script.run.withSuccessHandler(resolve).withFailureHandler(err=>reject(err));
    if(arg===undefined) runner[fn](); else runner[fn](arg);
  });
}
async function load(){
  try{
    const data=await callServer("getData");
    state.tx=data.tx||[]; state.goals=data.goals||[]; state.cats=(data.cats&&data.cats.length)?data.cats:defaults.slice();
    if(!data.cats || !data.cats.length) await save();
    $("txDate").value=today(); render(); setStatus("Terhubung · data tersimpan di Google Sheets");
  }catch(e){setStatus("Gagal memuat: "+(e.message||e));}
}
async function save(){
  setStatus("Menyimpan…");
  try{await callServer("saveData",{tx:state.tx,goals:state.goals,cats:state.cats});setStatus("Semua perubahan tersimpan");}
  catch(e){setStatus("Gagal menyimpan: "+(e.message||e));throw e;}
}
function render(){
  const inc=state.tx.filter(x=>x.tipe==="Pemasukan").reduce((a,x)=>a+Number(x.jml||0),0);
  const exp=state.tx.filter(x=>x.tipe==="Pengeluaran").reduce((a,x)=>a+Number(x.jml||0),0);
  $("income").textContent=rupiah(inc);$("expense").textContent=rupiah(exp);$("balance").textContent=rupiah(inc-exp);
  $("txCount").textContent=state.tx.length+" transaksi";
  renderPie("Pemasukan","incomePie","incomeLegend");renderPie("Pengeluaran","expensePie","expenseLegend");
  const type=$("txType").value;
  const cats=state.cats.filter(c=>c.tipe===type);
  const goalSelect=$("goalName");const oldGoal=goalSelect.value;goalSelect.innerHTML=state.cats.filter(c=>c.tipe==="Pengeluaran").map(c=>`<option value="${escapeHtml(c.nama)}">${escapeHtml(c.nama)}</option>`).join("");if([...goalSelect.options].some(o=>o.value===oldGoal))goalSelect.value=oldGoal;
  $("txCategory").innerHTML=cats.map(c=>`<option value="${escapeHtml(c.nama)}">${escapeHtml(c.nama)}</option>`).join("");
  $("txRows").innerHTML=state.tx.slice().sort((a,b)=>String(b.tgl).localeCompare(String(a.tgl))).map(x=>`<tr class="${x.tipe==='Pemasukan'?'tx-income':'tx-expense'}">
    <td>${escapeHtml(x.tgl)}</td><td>${escapeHtml(x.tipe)}</td><td>${escapeHtml(x.kat)}</td><td>${rupiah(x.jml)}</td><td>${escapeHtml(x.cat)}</td>
    <td><div class="actions"><button class="danger" onclick="deleteTx('${x.id}')">Hapus</button></div></td></tr>`).join("")||'<tr><td colspan="6" class="empty">Belum ada transaksi.</td></tr>';
  $("goalList").innerHTML=state.goals.map(g=>{const p=Math.min(100,Math.round(Number(g.terkumpul||0)/Math.max(1,Number(g.target||1))*100));return `<div class="goal">
    <div class="goal-top"><strong>${escapeHtml(g.nama)}</strong><span>${p}%</span></div>
    <div class="small">${rupiah(g.terkumpul)} dari ${rupiah(g.target)}</div><div class="bar"><span style="width:${p}%"></span></div>
    <div class="actions" style="margin-top:8px"><button class="secondary" onclick="addSaving('${g.id}')">Tambah tabungan</button><button class="danger" onclick="deleteGoal('${g.id}')">Hapus</button></div>
    </div>`;}).join("")||'<div class="empty">Belum ada target tabungan.</div>';
  $("catRows").innerHTML=state.cats.map(c=>`<tr><td>${escapeHtml(c.tipe)}</td><td>${escapeHtml(c.nama)}</td><td><button class="danger" onclick="deleteCat('${encodeURIComponent(c.tipe)}','${encodeURIComponent(c.nama)}')">Hapus</button></td></tr>`).join("")||'<tr><td colspan="3" class="empty">Belum ada kategori.</td></tr>';
}
$("txType").addEventListener("change",render);
$("txForm").addEventListener("submit",async e=>{
  e.preventDefault();const jml=Number($("txAmount").value);if(!(jml>0))return alert("Jumlah harus lebih dari 0.");
  const tipe=$("txType").value,kat=$("txCategory").value;
  state.tx.push({id:id(),tipe,kat,jml,tgl:$("txDate").value,cat:$("txNote").value.trim()});
  if(tipe==="Pengeluaran"){state.goals.filter(g=>g.nama===kat).forEach(g=>{g.terkumpul=Number(g.terkumpul||0)+jml;});}
  try{await save();e.target.reset();$("txDate").value=today();render();}catch(_){}
});
$("goalForm").addEventListener("submit",async e=>{
  e.preventDefault();const target=Number($("goalTarget").value),terkumpul=Number($("goalSaved").value);
  if(!(target>0)||terkumpul<0)return alert("Nominal target harus lebih dari 0 dan tabungan tidak boleh negatif.");
  const nama=$("goalName").value;if(!nama)return alert("Tambahkan kategori pengeluaran terlebih dahulu.");
  if(state.goals.some(g=>g.nama===nama))return alert("Target untuk kategori ini sudah dibuat.");
  state.goals.push({id:id(),nama,target,terkumpul});
  try{await save();e.target.reset();$("goalSaved").value=0;render();}catch(_){}
});
$("catForm").addEventListener("submit",async e=>{
  e.preventDefault();const tipe=$("catType").value,nama=$("catName").value.trim();
  if(state.cats.some(c=>c.tipe===tipe&&c.nama.toLowerCase()===nama.toLowerCase()))return alert("Kategori sudah ada.");
  state.cats.push({tipe,nama});try{await save();e.target.reset();render();}catch(_){}
});
async function deleteTx(key){if(!confirm("Hapus transaksi ini?"))return;state.tx=state.tx.filter(x=>x.id!==key);try{await save();render();}catch(_){}}
async function deleteGoal(key){if(!confirm("Hapus target ini?"))return;state.goals=state.goals.filter(x=>x.id!==key);try{await save();render();}catch(_){}}
async function deleteCat(t,n){t=decodeURIComponent(t);n=decodeURIComponent(n);if(state.tx.some(x=>x.tipe===t&&x.kat===n))return alert("Kategori masih digunakan oleh transaksi.");if(!confirm("Hapus kategori ini?"))return;state.cats=state.cats.filter(c=>!(c.tipe===t&&c.nama===n));try{await save();render();}catch(_){}}
async function addSaving(key){const g=state.goals.find(x=>x.id===key);const n=Number(prompt("Jumlah tabungan yang ditambahkan (Rp):"));if(!(n>0))return;g.terkumpul=Number(g.terkumpul||0)+n;try{await save();render();}catch(_){}}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id===b.dataset.tab));}));
initTheme();
load();
</script>
</body>
</html>
