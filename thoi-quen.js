/* ---------- Thói quen hằng ngày: mỗi thói quen có mục tiêu phút/ngày và 2 cột
   "Tự làm" / "Nhờ AI hoặc người khác" để biết mình tự làm được bao nhiêu ----------
   wbhb:list = [{id,name,min}]   wbhb:d:YYYY-MM-DD = {id:{s:phút tự làm, a:phút nhờ, w:nhờ ai/việc gì}} */
const HB_DEF=[{id:'h1',name:'Học cùng con',min:120},{id:'h2',name:'Tự học tiếng Hàn',min:60},{id:'h3',name:'Đọc sách',min:30},{id:'h4',name:'Tập thể dục',min:30},{id:'h5',name:'Việc nhà, nấu ăn',min:60}];
const hbList=()=>jget('wbhb:list',null)||HB_DEF.map(h=>({...h}));
const hbSaveList=l=>store.set('wbhb:list',JSON.stringify(l));
const hbDay=k=>jget('wbhb:d:'+k,{});
const hbSaveDay=(k,v)=>store.set('wbhb:d:'+k,JSON.stringify(v));
let hbDate=ymd(new Date()),hbEdit=false;
const hbShift=(k,n)=>{const [y,m,d]=k.split('-').map(Number);return ymd(new Date(y,m-1,d+n))};
const hbFmt=k=>{const [y,m,d]=k.split('-').map(Number),t=new Date(y,m-1,d);return `${DV[t.getDay()]}, ${d}/${m}/${y}`};
const hbH=m=>m>=60?`${Math.floor(m/60)}h${m%60?String(m%60).padStart(2,'0'):''}`:`${m}'`;
const hbN=v=>Math.max(0,Math.min(1440,Math.round(+v||0)));

function hbBar(s,a,min){const T=Math.max(min,s+a,1);
  return `<div class="hbbar" title="Tự làm ${s} phút, nhờ ${a} phút / mục tiêu ${min} phút"><i class="hs" style="width:${s/T*100}%"></i><i class="ha" style="width:${a/T*100}%"></i>${min<T?`<b style="left:${min/T*100}%"></b>`:''}</div>`}

function hbRow(h,D){const r=D[h.id]||{},s=r.s||0,a=r.a||0,done=s+a>=h.min;
  return `<tr data-hb="${h.id}"${done?' class="done"':''}><th scope="row">${done?'✅ ':''}${esc(h.name)}<small>Mục tiêu ${hbH(h.min)}/ngày</small>${hbBar(s,a,h.min)}</th>
   <td><input type="number" inputmode="numeric" min="0" step="5" data-hbs value="${s||''}" placeholder="0" aria-label="${esc(h.name)}: phút tự làm"><span>phút</span></td>
   <td><input type="number" inputmode="numeric" min="0" step="5" data-hba value="${a||''}" placeholder="0" aria-label="${esc(h.name)}: phút nhờ AI hoặc người khác"><span>phút</span>
    <input type="text" data-hbw value="${esc(r.w||'')}" placeholder="Nhờ ai, việc gì? (VD: AI giảng bài, bố kèm con)" aria-label="${esc(h.name)}: nhờ ai làm việc gì"></td></tr>`}

// tổng 7 ngày gần nhất tính đến ngày đang xem
function hbWeek(L){const days=[...Array(7)].map((_,i)=>hbShift(hbDate,i-6)),Ds=days.map(hbDay);
  const rows=L.map(h=>{let s=0,a=0,ok=0;Ds.forEach(D=>{const r=D[h.id]||{};s+=r.s||0;a+=r.a||0;if((r.s||0)+(r.a||0)>=h.min)ok++});return{h,s,a,ok}});
  const S=rows.reduce((x,r)=>x+r.s,0),A=rows.reduce((x,r)=>x+r.a,0),pct=S+A?Math.round(S/(S+A)*100):0;
  return `<section class="tsec"><div class="sec-head"><span class="ko">📊 7 ngày gần nhất</span><span class="vi">${hbFmt(days[0]).split(', ')[1]} – ${hbFmt(days[6]).split(', ')[1]}</span></div>
   <div class="hbwrap"><p class="kstats"><span>Tự làm <b>${hbH(S)}</b></span><span>Nhờ AI / người khác <b>${hbH(A)}</b></span><span>Tỷ lệ tự làm <b>${pct}%</b></span></p>
   <table class="hbt hbsum"><thead><tr><th scope="col">Thói quen</th><th scope="col">Tự làm</th><th scope="col">Nhờ AI / người khác</th><th scope="col">Ngày đạt</th></tr></thead>
   <tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.h.name)}</th><td>${hbH(r.s)}</td><td>${hbH(r.a)}</td><td>${r.ok}/7</td></tr>`).join('')}</tbody></table>
   <p class="qhint">Ngày đạt = tổng tự làm + nhờ ≥ mục tiêu. Nếu cột "Nhờ" nhiều hơn cột "Tự làm", hãy thử tự làm thêm một phần nhỏ mỗi ngày.</p></div></section>`}

function hbEditHTML(L){return `<section class="tsec"><div class="sec-head"><span class="ko">✏️ Sửa danh sách thói quen</span></div><div class="hbwrap">
  ${L.map(h=>`<div class="hbedit" data-hb="${h.id}"><input type="text" data-hbname value="${esc(h.name)}" aria-label="Tên thói quen"><input type="number" inputmode="numeric" min="5" step="5" data-hbmin value="${h.min}" aria-label="Mục tiêu phút mỗi ngày"><span>phút/ngày</span><button class="btn" type="button" data-hbdel="${h.id}">Xóa</button></div>`).join('')}
  <div class="ko-actions"><button class="btn" type="button" data-hbadd>+ Thêm thói quen</button><button class="btn primary" type="button" data-hbedit>Xong</button></div>
  <p class="qhint">Ví dụ: "Học cùng con" 120 phút = 2h/ngày. Xóa thói quen không xóa số liệu đã ghi.</p></div></section>`}

function habitHTML(){const L=hbList(),D=hbDay(hbDate),today=ymd(new Date());
  return `<p class="lead">Mỗi ngày ghi số phút cho từng thói quen vào <b>2 cột</b>: <b>Tự làm</b> (chính mình làm) và <b>Nhờ AI hoặc người khác</b> (ví dụ nhờ AI giảng bài cho con, nhờ chồng kèm con). Thanh màu: <span class="hbkey hs"></span> tự làm, <span class="hbkey ha"></span> nhờ; vạch đen là mục tiêu.</p>
  <div class="ko-actions hbnav"><button class="btn" type="button" data-hbday="-1" aria-label="Ngày trước">‹</button><b>${hbFmt(hbDate)}${hbDate===today?' (hôm nay)':''}</b><button class="btn" type="button" data-hbday="1" aria-label="Ngày sau" ${hbDate>=today?'disabled':''}>›</button>${hbDate!==today?'<button class="btn" type="button" data-hbday="0">Hôm nay</button>':''}</div>
  ${hbEdit?hbEditHTML(L):`<section class="tsec"><div class="hbwrap"><table class="hbt"><thead><tr><th scope="col">Thói quen</th><th scope="col">🙋 Tự làm</th><th scope="col">🤖 Nhờ AI hoặc người khác</th></tr></thead>
   <tbody>${L.map(h=>hbRow(h,D)).join('')}</tbody></table>
   <div class="ko-actions"><button class="btn" type="button" data-hbedit>✏️ Sửa danh sách thói quen</button></div></div></section>`}
  ${hbWeek(L)}`}

function habitClick(b){const d=b.dataset,L=hbList();
  if(d.hbday!==undefined){hbDate=d.hbday==='0'?ymd(new Date()):hbShift(hbDate,+d.hbday);adView();return true}
  if(d.hbedit!==undefined){hbEdit=!hbEdit;adView();return true}
  if(d.hbadd!==undefined){L.push({id:'h'+Date.now().toString(36),name:'Thói quen mới',min:30});hbSaveList(L);adView();
    const x=document.querySelectorAll('#adMain [data-hbname]');if(x.length){x[x.length-1].focus();x[x.length-1].select()}return true}
  if(d.hbdel){const h=L.find(x=>x.id===d.hbdel);if(h&&confirm(`Xóa thói quen "${h.name}" khỏi danh sách?`)){hbSaveList(L.filter(x=>x.id!==d.hbdel));adView()}return true}
  return false}

// lưu ngay khi gõ; cập nhật thanh màu khi rời ô
function habitInput(e){const t=e.target,row=t.closest&&t.closest('[data-hb]');if(!row)return false;const id=row.dataset.hb,ds=t.dataset;
  if(ds.hbname!==undefined||ds.hbmin!==undefined){const L=hbList(),h=L.find(x=>x.id===id);if(!h)return true;
    if(ds.hbname!==undefined)h.name=t.value.trim()||'Thói quen';else h.min=Math.max(5,hbN(t.value));hbSaveList(L);return true}
  if(ds.hbs===undefined&&ds.hba===undefined&&ds.hbw===undefined)return false;
  const D=hbDay(hbDate),r=D[id]||{};
  if(ds.hbs!==undefined)r.s=hbN(t.value);if(ds.hba!==undefined)r.a=hbN(t.value);if(ds.hbw!==undefined)r.w=t.value;
  D[id]=r;hbSaveDay(hbDate,D);
  if(e.type==='change'&&ds.hbw===undefined){const h=hbList().find(x=>x.id===id);if(h){const tmp=document.createElement('tbody');tmp.innerHTML=hbRow(h,D);
    const nr=tmp.firstElementChild;row.className=nr.className;row.querySelector('th').innerHTML=nr.querySelector('th').innerHTML}
    const w=document.querySelector('#adMain .hbsum');if(w){const sec=w.closest('section'),tmp=document.createElement('div');tmp.innerHTML=hbWeek(hbList());sec.replaceWith(tmp.firstElementChild)}}
  return true}
$('tabAd').addEventListener('change',e=>{if(adMode==='habit')habitInput(e)});
