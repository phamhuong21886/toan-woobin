/* ---------- Từ vựng ~6000 từ: học mỗi ngày, tra cứu, ghi chú ngữ pháp, ví dụ kính ngữ ----------
   VOC_RAW (tu-vung-data.js): {mã nhóm: [[từ, từ loại, nghĩa, ghi chú ngữ pháp, ví dụ, dịch ví dụ, cấp TOPIK], …]} */
const VOC_DOM=[['01','🔢','Cơ bản'],['02','👨‍👩‍👧','Con người, gia đình'],['03','🏠','Nhà ở, sinh hoạt'],['04','🛒','Ăn uống, mua sắm'],['05','🏥','Sức khỏe, cảm xúc'],
 ['06','🚌','Đi lại, tự nhiên'],['07','🎒','Giáo dục, nuôi con'],['08','💼','Công việc, văn phòng'],['09','💰','Kinh tế, tiền bạc'],['10','⚖️','Xã hội, pháp luật'],
 ['11','🎎','Văn hóa, giải trí'],['12','🔬','Khoa học, môi trường'],['13','🏃','Động từ thông dụng'],['14','✨','Tính từ, phó từ'],['15','📚','Hán-Hàn nâng cao, thành ngữ']];
const VOC=(()=>{const seen=new Set(),out=[];
  const EXTRA={'12':'16','13':'17','14':'18','15':'19'};
  for(const [d] of VOC_DOM)for(const e of [...((typeof VOC_RAW!=='undefined'&&VOC_RAW[d])||[]),...((typeof VOC_RAW!=='undefined'&&VOC_RAW[EXTRA[d]])||[])]){const k=e[0];if(!k||seen.has(k))continue;seen.add(k);
    out.push({ko:e[0],pos:e[1],vi:e[2],note:e[3],ek:e[4],ev:e[5],lv:+e[6]||0,d})}
  return out})();
const vKnown=()=>jget('wbvc:k',{});
const vSetKnown=m=>store.set('wbvc:k',JSON.stringify(m));
let vDom=store.get('wbvc:dom')||'*',vLv=store.get('wbvc:lv')||'*',vQ='',vShow=40,vMode='day';

function vPool(){return VOC.filter(w=>(vDom==='*'||w.d===vDom)&&(vLv==='*'||String(w.lv)===vLv))}
// 20 từ mỗi ngày: từ chưa thuộc, dễ trước khó sau; giữ nguyên trong ngày
function vToday(){const key='wbvc:day:'+ymd(new Date())+':'+vDom+':'+vLv,s=jget(key,null);if(s&&s.length)return s.map(k=>VOC.find(w=>w.ko===k)).filter(Boolean);
  const K=vKnown(),list=vPool().filter(w=>!K[w.ko]).sort((a,b)=>a.lv-b.lv).slice(0,20);store.set(key,JSON.stringify(list.map(w=>w.ko)));return list}

function vCard(w,K,open){return `<article class="vcard${K[w.ko]?' known':''}${open?' open':''}" data-vk="${esc(w.ko)}">
  <div class="vtop">${sayBtn(w.ko,'sm')}<span class="vko" lang="ko">${esc(w.ko)}</span><span class="vpos">${esc(w.pos)}</span>${w.lv?`<span class="vlv">${w.lv}급</span>`:''}<span class="vvi">${esc(w.vi)}</span></div>
  <div class="vmore"><div class="snote">📘 ${esc(w.note)}</div>
   <div class="krow">${sayBtn(w.ek,'sm')}<div><div class="sko" lang="ko">${esc(w.ek)}</div><div class="svi">${esc(w.ev)}</div></div></div>
   <label class="pvchk"><input type="checkbox" data-vknow="${esc(w.ko)}" ${K[w.ko]?'checked':''}> Đã thuộc</label></div></article>`}

function vocHTML(){const K=vKnown(),nk=VOC.filter(w=>K[w.ko]).length;
  if(!VOC.length)return `<p class="note">Đang soạn bộ từ vựng, sẽ có trong bản cập nhật tới.</p>`;
  const cnt=d=>VOC.filter(w=>w.d===d).length,kn=d=>VOC.filter(w=>w.d===d&&K[w.ko]).length;
  const seg=(id,l)=>`<button type="button" data-vmode="${id}" aria-selected="${vMode===id}">${l}</button>`;
  return `<p class="lead">Bộ <b>${VOC.length.toLocaleString('vi')} từ</b> chia theo 15 nhóm và cấp TOPIK 1–6. Mỗi từ có từ loại, <b>📘 ghi chú ngữ pháp</b> (đi với tiểu từ nào, cách chia, bất quy tắc, dạng kính ngữ) và <b>câu ví dụ ở dạng kính ngữ</b>. Đã thuộc <b>${nk.toLocaleString('vi')}</b> từ.</p>
  <div class="tgrid">${[['*','🌐','Tất cả nhóm']].concat(VOC_DOM).map(([d,ic,vi])=>`<button type="button" class="tchip${vDom===d?' on':''}" data-vdom="${d}"><span class="ti">${ic}</span><span class="tv"><b>${vi}</b></span><span class="tt">${d==='*'?VOC.length:kn(d)+'/'+cnt(d)}</span></button>`).join('')}</div>
  <div class="vfilter"><span>Cấp:</span>${['*','1','2','3','4','5','6'].map(l=>`<button type="button" class="vchip${vLv===l?' on':''}" data-vlv="${l}">${l==='*'?'Tất cả':l+'급'}</button>`).join('')}</div>
  <div class="seg">${seg('day','Học 20 từ hôm nay')}${seg('list','Tra cứu, xem cả nhóm')}</div>
  <div id="vbody">${vBody()}</div>`}

function vBody(){const K=vKnown();
  if(vMode==='day'){const t=vToday();
    if(!t.length)return `<p class="note">Bạn đã thuộc hết các từ trong nhóm/cấp này. Chọn nhóm hoặc cấp khác nhé!</p>`;
    return `<p class="qhint">Bấm từng từ để xem ghi chú và ví dụ. Đọc to câu ví dụ 2–3 lần, thuộc rồi thì đánh dấu "Đã thuộc". Hôm sau app tự đưa 20 từ mới.</p><div class="vlist">${t.map(w=>vCard(w,K,true)).join('')}</div>`}
  const q=vQ.trim().toLowerCase(),list=vPool().filter(w=>!q||w.ko.includes(q)||w.vi.toLowerCase().includes(q));
  return `<input class="vsearch" type="search" data-vsearch placeholder="Tìm từ tiếng Hàn hoặc nghĩa tiếng Việt…" value="${esc(vQ)}">
   <div id="vres"><p class="qhint">${list.length.toLocaleString('vi')} từ</p><div class="vlist">${list.slice(0,vShow).map(w=>vCard(w,K,false)).join('')}</div>
   ${list.length>vShow?`<div class="ko-actions"><button class="btn" type="button" data-vmore>Xem thêm ${Math.min(40,list.length-vShow)} từ</button></div>`:''}</div>`}

function vocClick(b){const d=b.dataset;
  if(d.vdom){vDom=d.vdom;store.set('wbvc:dom',vDom);vShow=40;adView();return true}
  if(d.vlv){vLv=d.vlv;store.set('wbvc:lv',vLv);vShow=40;adView();return true}
  if(d.vmode){vMode=d.vmode;adView();return true}
  if(d.vmore!==undefined){vShow+=40;$('vbody').innerHTML=vBody();return true}
  return false}
// mở/đóng thẻ từ, đánh dấu đã thuộc, ô tìm kiếm
function vocEvent(e){const t=e.target;
  if(e.type==='input'&&t.dataset&&t.dataset.vsearch!==undefined){vQ=t.value;vShow=40;const tmp=document.createElement('div');tmp.innerHTML=vBody();$('vres').replaceWith(tmp.querySelector('#vres'));return true}
  if(e.type==='click'){const cb=t.closest('[data-vknow]');
    if(cb){const K=vKnown();if(cb.checked)K[cb.dataset.vknow]=1;else delete K[cb.dataset.vknow];vSetKnown(K);cb.closest('.vcard').classList.toggle('known',cb.checked);return true}
    if(t.closest('button,label,input'))return false;const c=t.closest('.vcard .vtop');if(c){c.parentNode.classList.toggle('open');return true}}
  return false}
