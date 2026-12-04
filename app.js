// 帰宅あわせ 試作（案B＋案C）— index.html と board.html で共通のしくみ
// 日付・会社名（かもめ運輸・ひばり便は架空）・伝票番号・電話番号・記録の回数はすべて仮のデータ
{
const I={
warn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3z" fill="currentColor"/><path d="M11 10h2v5h-2zm0 6.5h2v2h-2z" fill="#fff"/></svg>',
ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7 12 3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
wait:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/></svg>',
home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor"/></svg>',
box:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2"/></svg>',
back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>',
menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.5"/></svg>',
plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4h2v16h-2zM4 11h16v2H4z" fill="currentColor"/></svg>',
chart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18" stroke="currentColor" stroke-width="2"/><rect x="6" y="9" width="6" height="6" fill="currentColor"/></svg>',
copy:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 16V4h11" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
camera:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4v13H4z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h4l1 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 1v4a3 3 0 0 1-3 3A16 16 0 0 1 3 6a3 3 0 0 1 3-3z" fill="currentColor"/></svg>',
open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 5l14 14" stroke="currentColor" stroke-width="2"/></svg>',
device:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 18h2" stroke="currentColor" stroke-width="2"/></svg>',
door:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18H6z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>',
key:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12h9M18 12v3M21 12v2" stroke="currentColor" stroke-width="2"/></svg>',
cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2"/></svg>',
appicon:'<svg viewBox="0 0 112 112" aria-hidden="true"><path d="M10 54 56 14l46 40v48H10z" fill="#fff"/><circle cx="56" cy="68" r="25" fill="#1d4e89"/><circle cx="56" cy="68" r="19" fill="#fff"/><path d="M56 68V54M56 68l9 6" stroke="#1d4e89" stroke-width="6" stroke-linecap="round"/></svg>'
};
// 曜日ごとの記録の回数（仮）
const HABIT={'水':{n:6,b19:5,b18:3},'金':{n:5,b19:4,b18:2},'木':{n:5,am:4},'土':{n:4,am:3}};
const NEXT={'水':['12月3日(木)','木'],'金':['12月5日(土)','土']};
const WEEK=[['12月2日(水)','水'],['12月3日(木)','木'],['12月4日(金)','金'],['12月5日(土)','土'],['12月6日(日)','日'],['12月7日(月)','月'],['12月8日(火)','火']];
const LOG0=[['11月30日(月)','8:05','19:20'],['11月29日(日)','—','—'],['11月28日(土)','10:30','15:10'],['11月27日(金)','8:10','19:40'],['11月26日(木)','—','—'],['11月25日(水)','8:12','19:05'],['11月24日(火)','8:00','19:15']];
const fresh=()=>({
  parcels:[
   {id:'p1',carrier:'かもめ運輸',trk:'401234567890',day:'あした',date:'12月2日(水)',wd:'水',s:14,e:16,st:'mis',chosen:null,reason:'ふだん 19時すぎに帰宅しています。'},
   {id:'p2',carrier:'ひばり便',trk:'512345678901',day:'12月4日(金)',date:'12月4日(金)',wd:'金',s:19,e:21,st:'ok',chosen:null},
   {id:'p3',carrier:'ひばり便',trk:'623456789012',day:'12月4日(金)',date:'12月4日(金)',wd:'金',s:8,e:12,st:'mis',chosen:null,cod:true,reason:'ふだん 8時10分ごろに家を出ています。'}],
  stack:[MODE==='A'?'lock':'splash'],cur:'p1',slot:0,fs:16,rec:MODE==='A',consented:MODE==='A',hasData:MODE==='A',input:'',err:null,tried:false,toast:null,sheet:null,siteDone:false,
  week:{},log:LOG0.map(x=>x.slice()),enter:false});
const MODE=(()=>{try{const m=new URLSearchParams(location.search).get('mode');return ['A','B','C'].includes((m||'').toUpperCase())?m.toUpperCase():'C'}catch(_){return 'C'}})();
const MODE_LABEL={A:'A：公式通知だけの見本（帰宅予測と「合わない」の判定なし）',B:'B：帰宅あわせ（時間変更だけ）',C:'C：帰宅あわせ（時間変更＋置き配など）'};
let A=fresh();
const P=id=>A.parcels.find(x=>x.id===id);
const fmt=t=>t.replace(/(\d{4})(?=\d)/g,'$1 ');
const pretty=t=>t.slice(0,4)+'-'+t.slice(4,8)+'-'+t.slice(8);
const tlabel=p=>p.s<12&&p.e<=12?'午前中':`${p.s}〜${p.e}時`;
const KEEP=['このまま受け取る','この日は家にいる','家族が受け取る','不在になってもよい'];
const chip=p=>MODE==='A'?'':(!A.rec&&!A.hasData)?`<span class="chip s">${I.wait}確かめられません</span>`:p.st==='mis'?`<span class="chip w">${I.warn}合わない</span>`:p.st==='wait'?`<span class="chip s">${I.wait}判定中</span>`:KEEP.includes(p.chosen)?`<span class="chip s">${I.ok}このまま</span>`:`<span class="chip g">${I.ok}${p.chosen?'変更ずみ':'合う'}</span>`;
const LV={hi:['●','高い','lv-hi'],mid:['◐','ふつう','lv-mid'],lo:['○','低い','lv-lo']};
const lv=k=>`<span class="lv ${LV[k][2]}">家にいる見込み：${LV[k][0]} ${LV[k][1]}</span>`;
function slotsFor(p){
  const h=HABIT[p.wd]||{n:5,b19:4,b18:2};const [nd,nwd]=NEXT[p.wd]||['次の日',''];const hn=HABIT[nwd]||{n:4,am:3};
  return [
   {k:'time',t:'同じ日の 19〜21時',short:'19〜21時',s:19,e:21,lv:'hi',rec:true,ev:`${p.wd}曜日の記録 ${h.n}回のうち${h.b19}回、19時30分には家にいた`},
   {k:'time',t:'同じ日の 18〜20時',short:'18〜20時',s:18,e:20,lv:'mid',ev:`${p.wd}曜日の記録 ${h.n}回のうち${h.b18}回、18時30分には家にいた`},
   {k:'time',t:`次の日 ${nd} 午前中`,short:`${nd} 午前中`,s:8,e:12,next:[nd,nwd],lv:'hi',ev:`${nwd}曜日の記録 ${hn.n}回のうち${hn.am}回、8時30分には家にいた`},
   {k:'away',t:'玄関の前に置いてもらう（置き配）',short:'置き配',ok:!p.cod,sub:p.cod?'代金引換のため使えません':'この荷物は使えます'},
   {k:'away',t:'宅配ボックス',short:'宅配ボックス',ok:!p.cod,sub:p.cod?'代金引換のため使えません（仮）':'マンションのボックス'},
   {k:'away',t:'コンビニで受け取る',short:'コンビニ受け取り',ok:!p.cod,sub:p.cod?'代金引換のため使えません（仮）':'駅前店（家から徒歩3分）'}].filter(x=>MODE!=='B'||x.k==='time');
}
const top=(title,backLabel='戻る',right='')=>`<div class="top"><button class="btn txt" data-a="back" style="width:auto">${I.back}${backLabel}</button><span class="ttl" style="flex:1">${title}</span>${right}</div>`;
const tabs=on=>`<nav class="tabs" aria-label="画面の切り替え">${[['home','home','きょう'],['list','box','荷物'],['set','gear','設定']].map(([k,i,l])=>`<button data-a="tab" data-v="${k}" ${on===k?'aria-current="page"':''}>${I[i]}${l}</button>`).join('')}</nav>`;
const steps=n=>`<div class="steps" aria-label="2つのうち${n}つめ">${['選ぶ','配送会社で変更'].map((t,i)=>`<div class="${i+1===n?'on':i+1<n?'done':''}">${i+1<n?'✓ ':''}${i+1}. ${t}</div>`).join('')}</div>`;
function dayMode(p){const w=A.week[p.date];if(w==='home')return'home';if(w==='away')return'away';return['木','土','日'].includes(p.wd)?'home':'off'}
function timeline(p){
  const T0=6,ph=42,y=h=>(h-T0)/2*ph+8,H=y(24),mode=dayMode(p);
  const hrs=[6,8,10,12,14,16,18,20,22,24].map(h=>`<div style="position:absolute;left:0;top:${y(h)}px;transform:translateY(-50%);font-size:.8125em;color:var(--sub)">${h}時</div><div style="position:absolute;left:3.2em;right:0;top:${y(h)}px;border-top:1px solid #d6d0c6"></div>`).join('');
  const blk=(a,b,st,txt)=>`<div style="position:absolute;left:3.6em;width:40%;top:${y(a)}px;height:${y(b)-y(a)}px;${st};font-size:.8125em;padding:3px 6px;border-radius:4px;overflow:hidden">${txt}</div>`;
  const mis=p.st==='mis';
  const lab=mis?'合わない':KEEP.includes(p.chosen)?'このまま':p.chosen?'変更ずみ':'合う';
  const away=p.chosen&&!KEEP.includes(p.chosen)&&!p.chosen.startsWith('時間');
  const dv=`<div style="position:absolute;left:calc(3.6em + 40% + 10px);right:0;top:${y(p.s)}px;min-height:${y(p.e)-y(p.s)}px;z-index:1;border:3px solid ${mis?'var(--warn)':'var(--ok)'};background:${mis?'var(--warnbg)':'var(--okbg)'};border-radius:6px;padding:1px 8px;font-size:.8125em;line-height:1.3"><b class="${mis?'w':'g'}" style="display:flex;gap:3px;align-items:center;white-space:nowrap">${mis?I.warn:I.ok}${lab}</b>${away?p.chosen:'配達 '+tlabel(p)}</div>`;
  const rec=mis?`<div style="position:absolute;left:calc(3.6em + 40% + 10px);right:0;top:${y(19)}px;height:${y(21)-y(19)}px;border:2px dashed var(--ok);border-radius:6px;padding:2px 8px;font-size:.8125em"><b class="g">おすすめ</b><br>19〜21時へ</div>`:'';
  const out='border:1px solid #6b655c;background:repeating-linear-gradient(45deg,#e4dfd7 0 3px,#fff 3px 8px)';
  const body=mode==='off'?blk(6,8.17,'background:var(--ok);color:#fff','家（〜8:10）')+blk(8.17,19.17,out,'<span style="background:#fff;padding:0 2px">外出の見込み</span>')+blk(19.17,24,'background:var(--ok);color:#fff','家（19:10ごろ〜）')
    :mode==='away'?blk(6,24,out,'<span style="background:#fff;padding:0 2px">一日いない（教えてもらった日）</span>')
    :blk(6,24,'background:var(--ok);color:#fff',A.week[p.date]==='home'?'家にいる（教えてもらった日）':'家にいる見込み（この曜日はふだん家にいる日・仮）');
  const desc=mode==='off'?'8時10分まで家、19時10分ごろまで外出、その後は家':mode==='away'?'一日いない':'一日じゅう家';
  const legend=`<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:.8125em;margin:4px 0 8px"><span class="row" style="gap:4px"><i style="width:18px;height:14px;background:var(--ok);border-radius:3px"></i>家にいる見込み</span><span class="row" style="gap:4px"><i style="width:18px;height:14px;border:1px solid #6b655c;background:repeating-linear-gradient(45deg,#6b655c 0 2px,#fff 2px 6px)"></i>外出の見込み</span><span class="row" style="gap:4px"><i style="width:18px;height:14px;border:3px solid var(--warn)"></i>配達の時間</span></div>`;
  const h=HABIT[p.wd];
  const basis=mode==='off'&&h?`<p class="s" style="margin:10px 0 0">${p.wd}曜日の記録 ${h.n}回から出した見込みです（家を出る 8:10ごろ・帰る 19:10ごろ）。</p>`:A.week[p.date]?`<p class="s" style="margin:10px 0 0">「いつもと違う日」で教えてもらった予定です。</p>`:h?`<p class="s" style="margin:10px 0 0">${p.wd}曜日の記録 ${h.n}回から出した見込みです。</p>`:'';
  const list=A.fs>=21?`<ul class="tlist" aria-label="時刻の一覧">${mode==='off'?'<li><b>8:10ごろ</b>家を出る</li><li><b>19:10ごろ</b>帰る</li>':`<li><b>一日</b>${mode==='away'?'家にいない':'家にいる'}</li>`}<li><b>${tlabel(p)}</b>配達（${lab}${away?'・'+p.chosen:''}）</li></ul>`:'';
  return `${legend}<div class="tl" role="img" aria-label="${p.date}の見込み。${desc}。配達は${tlabel(p)}で${mis?'家にいない時間と重なります':'家にいる時間です'}。" style="height:${H}px">${hrs}${body}${dv}${rec}</div>${basis}${list}`;
}
function whyText(p){
  const c=p.carrier+'の荷物は、';
  if(p.st==='mis')return c+'家にいない時間に届く見込みです';
  if(!p.chosen)return dayMode(p)==='away'?c+'家にいない日に届きます':c+tlabel(p)+'に届きます（家にいる時間です）';
  if(p.chosen.startsWith('時間'))return `${c}${tlabel(p)}に届きます（家にいる見込み：${LV[p.lv||'hi'][0]} ${LV[p.lv||'hi'][1]}）`;
  if(p.chosen==='この日は家にいる')return 'この日は家にいる、と記録してあります';
  if(p.chosen==='家族が受け取る')return c+'家族が受け取ります';
  if(p.chosen==='不在になってもよい')return '不在になってもよい、と選んであります';
  if(p.chosen==='このまま受け取る')return c+'このままの時間で受け取ります';
  return c+p.chosen+'で受け取ります';
}
const errBox=e=>`<div class="err" role="alert"><span style="color:var(--err);flex:none">${I.warn}</span><div><b>${e[0]}</b>${e[1]}</div></div>`;
const S={
splash(){return `<div class="bsp" role="status" aria-label="帰宅あわせを起動しています">
<div class="bsp-ring" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="bsp-shine" aria-hidden="true"></div>
<div class="bsp-logo" aria-hidden="true"><svg style="width:132px;height:132px" viewBox="0 0 112 112"><path d="M10 54 56 14l46 40v48H10z" fill="#fff"/><circle cx="56" cy="68" r="25" fill="#1d4e89"/><circle cx="56" cy="68" r="19" fill="#fff"/><g class="bsp-hand"><path d="M56 68V54" stroke="#1d4e89" stroke-width="5" stroke-linecap="round"/></g><path d="M56 68l9 6" stroke="#1d4e89" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="68" r="3.5" fill="#f2a93b"/></svg></div>
<div class="bsp-name" aria-hidden="true">${'帰宅あわせ'.split('').map((c,i)=>`<span style="animation-delay:${.55+i*.08}s">${c}</span>`).join('')}</div>
<div class="bsp-tag">合わない日だけ、<b>先に</b>知らせます</div>
<div class="bsp-load"><div class="bsp-bar" aria-hidden="true"><i></i></div><span>読みこんでいます…</span></div></div>`},
consent(){
  return `<div class="scr consent"><div style="margin-top:20px;color:var(--pri)">${I.clock.replace('<svg','<svg style="width:56px;height:56px"')}</div>
  <h2 style="font-size:1.45em;line-height:1.35;margin:12px 0 0">帰宅の時刻を<br>記録してもよいですか？</h2>
  <ul>
   <li>${I.clock}<span>記録するのは<b>「家を出た時刻・帰った時刻」だけ</b>です</span></li>
   <li>${I.pin}<span><b>どこへ行ったかは記録しません</b></span></li>
   <li>${I.device}<span>これまでの記録は、<b>このスマホの中</b>に残します</span></li>
   <li>${I.box}<span><b>配達の当日の情報だけ</b>を、ドライバーに伝えるためにクラウドに保存します</span></li>
  </ul>
  <p class="s">記録は、配達の時間と合うかを確かめ、ドライバーに伝えるためだけに使います。設定からいつでも止められ、すべて消せます。</p></div>
  <div class="bar stack"><button class="btn fill big" data-a="consent" data-v="yes">記録をはじめる</button><button class="btn line" data-a="consent" data-v="no">あとで決める</button></div>`;
},
later(){
  return `<button class="lock" data-a="later2" style="border:0;justify-content:center;gap:14px;cursor:pointer;font:inherit" aria-label="数日後。押すと次へ進みます">
  <div style="font-size:2.4em;font-weight:700;letter-spacing:.1em">数日後…</div>
  <div style="font-size:1.06em">帰宅の記録がたまってきました</div>
  <div class="s" style="color:#fff;opacity:.9">画面を押すと次へ進みます</div></button>`;
},
lock(){
  if(MODE==='A')return `<div class="lock"><div style="opacity:.9">${I.lock.replace('<svg','<svg style="width:20px;height:20px"')}</div>
  <div><div class="lk-date">12月1日(火)</div><div class="lk-time">20:00</div></div>
  <button class="lk-note" data-a="open" aria-label="かもめ運輸の通知。あした12月2日(水)14〜16時にお届け予定です。タップして開く">
   <span class="lk-head"><span class="lk-icon" style="background:#0f5c5c">${I.box.replace('currentColor','#fff')}</span><b style="color:#1c1a17">かもめ運輸（見本）</b><span style="margin-left:auto">いま</span></span>
   <span class="lk-title" style="display:block">お届け予定のお知らせ</span>
   <span class="lk-body" style="display:block">あした 12月2日(水) 14〜16時にお届け予定です</span></button>
  <div class="lk-hint"><span>通知をタップすると開きます</span><i aria-hidden="true"></i></div></div>`;
  return `<div class="lock"><div style="opacity:.9">${I.lock.replace('<svg','<svg style="width:20px;height:20px"')}</div>
  <div><div class="lk-date">12月1日(火)</div><div class="lk-time">20:00</div></div>
  <button class="lk-note" data-a="open" aria-label="帰宅あわせの通知。あしたの荷物、家にいない時間に届きそうです。かもめ運輸 14〜16時。ふだんの帰宅 19時すぎ。タップして開く">
   <span class="lk-head"><span class="lk-icon">${I.appicon}</span><b style="color:#1c1a17">帰宅あわせ</b><span style="margin-left:auto">いま</span></span>
   <span class="lk-title" style="display:block">あしたの荷物、家にいない時間に届きそうです</span>
   <span class="lk-body" style="display:block">かもめ運輸 14〜16時／ふだんの帰宅 19時すぎ</span></button>
  <div class="lk-hint"><span>通知をタップすると開きます</span><i aria-hidden="true"></i></div></div>`;
},
home(){
  const head=`<div class="top"><span class="s" style="font-size:.94em">12月1日(火)</span><button class="btn line" data-a="menu" style="width:auto;font-size:.94em">${I.menu}メニュー</button></div>`;
  if(MODE==='A')return `<div class="scr">${head}<div style="font-size:1.25em;font-weight:700;margin-bottom:10px">配達予定</div><div class="stack">${A.parcels.map(p=>`<div class="card"><b style="font-size:1.12em">${p.date} ${tlabel(p)}</b><div class="s">${p.carrier}（伝票 …${p.trk.slice(-4)}）${p.cod?'　代金引換':''}</div></div>`).join('')}</div><p class="s" style="margin-top:12px">配送会社から届いた配達予定を並べています（公式通知だけの見本。家にいるかどうかの判定はしません）。</p></div>${tabs('home')}`;
  if(!A.rec&&!A.hasData)return `<div class="scr">${head}<div class="card" style="text-align:center;border:3px solid var(--line)"><div class="hd" style="color:var(--sub)">${I.wait}まだ確かめられません</div><p style="margin:10px 0 0">記録がまだないので、合うかどうかを確かめられません。</p></div>
   <button class="btn fill big" data-a="startrec" style="margin-top:16px">記録をはじめる</button>
   <p class="s" style="margin-top:10px;text-align:center">記録するのは、家を出た時刻・帰った時刻だけです。</p></div>${tabs('home')}`;
  const mis=A.parcels.filter(p=>p.st==='mis');const nxt=A.parcels.filter(p=>p.st!=='mis')[0];
  let body;
  if(mis.length){const p=mis[0];A.cur=p.id;
   body=`<div class="wcard"><div class="hd w">${I.warn}合わない配達があります</div>
   <div style="margin-top:10px">${p.day} ${p.date===p.day?'':p.date}</div><div class="huge">${tlabel(p)}</div>
   <div class="s">${p.carrier}の荷物（伝票 …${p.trk.slice(-4)}）</div>
   <div class="box" style="background:var(--warnbg);margin-top:12px">この時間は<b>家にいない見込み</b>です。<br>${p.reason||''}</div>
   <button class="btn txt" data-a="go" data-v="why" style="margin:8px auto 0">${I.chart}なぜ？ 1日の図で見る</button></div>
   <div style="font-weight:700;margin:16px 0 8px;text-align:center">どうしますか？</div>
   <div class="stack"><button class="btn fill big" data-a="go" data-v="slot" style="flex-direction:column;gap:0">受け取り方を変える<span style="font-size:.78em;font-weight:400">おすすめ：同じ日の 19〜21時</span></button>
   <button class="btn line big" data-a="keep">このままでよい</button></div>
   <div class="s" style="text-align:center;margin-top:10px">${mis.length}件中 1件目　・　あとで選び直せます</div>`;
  }else{
   body=`<div class="ocard"><div class="hd g">${I.ok}いま対応が必要な荷物はありません</div>
   <p style="margin:10px 0 0">${A.parcels.some(p=>p.chosen)?'合わない配達は、受け取り方を変えたか「このままでよい」を選んであります。':'登録した荷物は、家にいる見込みの時間に届く予定です。'}</p></div>
   ${nxt?`<div class="card" style="margin-top:16px"><div class="s">次に届く荷物</div><div class="row" style="justify-content:space-between;flex-wrap:wrap;margin-top:4px"><b style="font-size:1.12em">${nxt.date} ${tlabel(nxt)}</b>${chip(nxt)}</div><div class="s">${nxt.carrier}（伝票 …${nxt.trk.slice(-4)}）${nxt.chosen&&!nxt.chosen.startsWith('時間')?`　${nxt.chosen}`:''}</div>
   <button class="btn line" data-a="why2" data-v="${nxt.id}" style="margin-top:12px">${I.chart}1日の図で見る</button></div>`:''}
   <button class="btn fill big" data-a="go" data-v="addpick" style="margin-top:16px">${I.plus}荷物を登録</button>`;
  }
  return `<div class="scr">${head}${body}</div>${tabs('home')}`;
},
why(){const p=P(A.cur);const mis=p.st==='mis';
  return `<div class="scr">${top(p.date===p.day?p.date:`${p.day} ${p.date}`)}${timeline(p)}</div>
  <div class="bar"><div style="font-weight:700;margin-bottom:8px">${whyText(p)}</div>
  ${mis?`<div class="row"><button class="btn fill" data-a="go" data-v="slot" style="min-height:56px">受け取り方を変える</button><button class="btn line" data-a="keep" style="min-height:56px">このままでよい</button></div>`:`<button class="btn line" data-a="back" style="min-height:56px">戻る</button>`}</div>`;
},
slot(){const p=P(A.cur);const L=slotsFor(p);
  const opt=(s,i)=>{const dis=s.k==='away'&&!s.ok;return `<button class="opt" role="radio" aria-checked="${!dis&&A.slot===i}" ${dis?'aria-disabled="true"':''} data-a="slot" data-v="${i}"><span class="rad"></span><span style="flex:1"><b>${s.t}</b>${s.rec?' <span class="chip g" style="font-size:.78em">★ おすすめ</span>':''}<br>${s.k==='time'?`${lv(s.lv)}<span class="ev">${s.ev}</span>`:dis?`<span class="why-off">${I.warn.replace('<svg','<svg style="width:1.1em;height:1.1em"')}${s.sub}</span>`:`<span class="s">${s.sub}</span>`}</span></button>`};
  return `<div class="scr">${top('受け取り方を変える')}${steps(1)}
  <div class="s">いまの予定：${p.date} ${tlabel(p)}（${p.carrier}${p.cod?'・代金引換':''}）</div>
  <div class="grp">${I.clock}時間を変える</div>
  <div class="stack" role="radiogroup" aria-label="時間を変える">${L.slice(0,3).map((s,i)=>opt(s,i)).join('')}</div>
  ${L.length>3?`<div class="grp">${I.box}家にいなくても受け取る</div>
  <div class="stack" role="radiogroup" aria-label="家にいなくても受け取る">${L.slice(3).map((s,i)=>opt(s,i+3)).join('')}</div>`:''}
  <p class="s" style="margin-top:12px">見込みは、配達の時間帯が始まって30分以内に家にいた回数から出しています。</p></div>
  <div class="bar"><button class="btn fill big" data-a="go" data-v="carrier">これで、配送会社の画面へ</button></div>`;
},
carrier(){const p=P(A.cur);const s=slotsFor(p)[A.slot];
  return `<div class="scr">${top('配送会社で変更')}${steps(2)}
  <div class="card stack"><div><b>① 伝票番号をコピーする</b></div><div style="font-size:1.5em;font-weight:700;letter-spacing:.04em">${pretty(p.trk)}</div>
  <button class="btn line" data-a="copy">${I.copy}番号をコピーする</button></div>
  <div class="card stack" style="margin-top:12px"><div><b>② ${p.carrier}の画面で変更する</b></div><p style="margin:0">番号を貼り付けて「${s.short}」を選びます。帰宅あわせが代わりに変更することはありません。</p>
  <button class="btn line" data-a="go" data-v="site">${I.open}${p.carrier}の画面を開く</button>
  ${A.siteDone?`<div class="g" style="display:flex;gap:6px;align-items:center;font-weight:700">${I.ok}見本の画面で「${s.short}」に変更しました</div>`:''}</div></div>
  <div class="bar stack"><button class="btn fill big" data-a="done">${I.ok}変更できた</button><button class="btn line" data-a="fail">うまくいかなかった</button><button class="btn txt" data-a="later" style="margin:8px auto 0;text-decoration:underline">あとでやる</button></div>`;
},
site(){const p=P(A.cur);const s=slotsFor(p)[A.slot];
  return `<div class="scr">${top('配送会社の画面（見本）')}
  <div class="site-hd"><span>${p.carrier}</span><span style="font-weight:400;font-size:.88em">お届け予定の変更</span></div>
  <div class="mock-note">これは試作用の見本です。本物の配送会社のページではありません。</div>
  <div class="card" style="margin-top:12px"><div class="s">お問い合わせ伝票番号</div><div style="font-size:1.25em;font-weight:700">${pretty(p.trk)}</div><div class="g s" style="font-weight:700">貼り付けました</div></div>
  <div class="card" style="margin-top:12px"><div class="s">お届け方法・日時</div><div style="font-weight:700;font-size:1.1em">${s.k==='time'?(s.next?s.next[0]+' 午前中':p.date+' '+s.short):s.short}</div></div></div>
  <div class="bar"><button class="btn fill big" data-a="siteok" style="background:#0f5c5c">この内容で変更する</button></div>`;
},
list(){
  return `<div class="scr"><div class="top"><span class="ttl">荷物</span></div>
  <button class="btn fill big" data-a="go" data-v="addpick">${I.plus}荷物を登録</button>
  <div class="stack" style="margin-top:16px">${A.parcels.map(p=>`<button class="card" ${MODE==='A'?'':`data-a="why2" data-v="${p.id}"`} style="width:100%;text-align:left;display:block;border:${p.st==='mis'?'3px solid var(--warn)':'1px solid #ddd6cc'}"><span class="row" style="justify-content:space-between;flex-wrap:wrap"><b style="font-size:1.06em">${p.date} ${tlabel(p)}</b>${chip(p)}</span><span class="s" style="display:block">${p.carrier}　伝票 ${pretty(p.trk)}${p.cod?'　代金引換':''}</span>${p.chosen?`<span class="s" style="display:block">変更：${p.chosen}</span>`:''}${MODE==='A'?'':'<span style="display:block;color:var(--pri);font-weight:700;margin-top:4px">1日の図で見る ›</span>'}</button>`).join('')}</div></div>${tabs('list')}`;
},
addpick(){
  return `<div class="scr">${top('荷物を登録')}
  <p style="margin:4px 0 16px">どの方法で登録しますか？</p>
  <div class="stack"><button class="btn fill big" data-a="go" data-v="mail" style="flex-direction:column;gap:0"><span class="row" style="gap:6px">${I.mail}配達予定メールから取り込む</span><span style="font-size:.78em;font-weight:400">いちばん手間がかかりません</span></button>
  <button class="btn line big" data-a="go" data-v="cam">${I.camera}伝票の写真を撮る</button>
  <button class="btn txt" data-a="manual" style="margin:8px auto 0;text-decoration:underline">番号を手で入れる</button></div>
  <p class="s" style="margin-top:16px">メールの共有は、配送会社や通販のお知らせメールを「共有」から帰宅あわせに送る使い方です（試作では見本を出します）。</p></div>`;
},
mail(){
  return `<div class="scr">${top('メールから取り込む')}
  <div class="box" style="background:var(--okbg);display:flex;gap:6px"><span class="g" style="flex:none">${I.ok}</span><span><b>メールの共有で、この荷物が届きました</b></span></div>
  <div class="mail" style="margin-top:12px"><div class="mh">差出人：かもめ運輸 お届け予定のお知らせ（見本）</div>
  <div class="mb">お荷物のお届け予定をお知らせします。<br>お問い合わせ伝票番号：<span class="mark">5678-9012-3456</span><br>お届け予定：<span class="mark">12月3日(木) 午前中</span></div></div>
  <div class="card" style="margin-top:12px"><div class="s">自動で入った伝票番号</div><div style="font-size:1.25em;font-weight:700">5678-9012-3456</div></div></div>
  <div class="bar stack"><button class="btn fill big" data-a="take" data-from="mail" data-v="567890123456">この番号で次へ</button><button class="btn line" data-a="back">ちがう方法にする</button></div>`;
},
cam(){
  return `<div class="cam"><div style="font-weight:700">伝票の番号が枠に入るように写してください</div>
  <div class="frame" aria-label="カメラの画面（見本）"><div style="text-align:center"><div class="s">お問い合わせ伝票番号</div><div style="font-size:1.3em;font-weight:700;letter-spacing:.04em">3456-7890-1234</div><div class="s">ひばり便（見本の伝票）</div></div></div>
  <div style="font-size:.88em;opacity:.9">試作では、撮ると番号を読み取ったことにして次へ進みます</div>
  <button class="shutter" data-a="take" data-v="345678901234" aria-label="撮影する"></button>
  <button class="btn txt" data-a="back" style="color:#fff;width:auto">やめる</button></div>`;
},
add(){const bad=!!A.err;
  return `<div class="scr">${top('','戻る','<span class="s">2つのうち 1つめ</span>')}
  <label for="trk" style="display:block;font-size:1.5em;font-weight:700;line-height:1.35">伝票番号を<br>入れてください</label>
  <p class="s" id="trkh" style="margin:4px 0 14px">数字だけで大丈夫です。区切りは自動で入ります。全角の数字も使えます。</p>
  <input id="trk" class="inp${bad?' bad':''}" inputmode="numeric" autocomplete="off" aria-describedby="trkh trke" aria-invalid="${bad}" value="${fmt(A.input)}">
  <div class="s" style="margin-top:6px">いま ${A.input.length}けた（12けた）</div>
  <div id="trke" style="margin-top:10px">${bad?errBox(A.err):''}</div>
  ${bad&&A.err[2]?`<button class="btn line" data-a="tab" data-v="list" style="margin-top:12px">荷物の一覧を見る</button>`:''}
  <button class="btn fill big" data-a="next" style="margin-top:16px">次へ</button></div>`;
},
add2(){const t=A.input;const c=/^[36]/.test(t)?'ひばり便':'かもめ運輸';A.regCarrier=c;
  if(A.regFrom==='mail'){const ok=true;
   return `<div class="scr">${top('')}
  <div style="font-size:1.5em;font-weight:700;line-height:1.35">この荷物で<br>よいですか？</div>
  <div class="card" style="margin-top:14px"><div class="s">伝票番号</div><div style="font-size:1.25em;font-weight:700">${pretty(t)}</div>
  <div class="s" style="margin-top:8px">配送会社</div><div style="font-weight:700">かもめ運輸（メールから）</div>
  <div class="s" style="margin-top:8px">お届け予定</div><div style="font-weight:700">12月3日(木) 午前中</div></div>
  <div class="box" style="margin-top:12px;background:var(--okbg);border:2px solid var(--ok)"><div class="g" style="font-weight:700;display:flex;gap:6px;align-items:center">${I.ok}合う：家にいる時間に届きます</div><div style="margin-top:4px">${lv('hi')}<span class="ev">木曜日の記録 5回のうち4回、8時30分には家にいた</span></div></div>
  <p class="s" style="margin-top:12px">配達予定は、メールの内容から読み取ります。</p>
  <button class="btn fill big" data-a="reg" style="margin-top:8px">登録する</button>
  <button class="btn line" data-a="other" style="margin-top:12px">ちがう方法にする</button></div>`;}
  return `<div class="scr">${top('','戻る','<span class="s">2つのうち 2つめ</span>')}
  <div style="font-size:1.5em;font-weight:700;line-height:1.35">この荷物で<br>よいですか？</div>
  <div class="card" style="margin-top:14px"><div class="s">伝票番号</div><div style="font-size:1.25em;font-weight:700">${pretty(t)}</div>
  <div class="s" style="margin-top:8px">配送会社（番号から判断・仮）</div><div style="font-weight:700">${c}</div></div>
  <p class="s" style="margin-top:12px">登録すると、配達予定を配送会社の公開情報から読み取り、帰宅の見込みと合うかを確かめます（試作では仮の予定を使います）。</p>
  <button class="btn fill big" data-a="reg" style="margin-top:8px">登録する</button>
  <button class="btn line" data-a="back" style="margin-top:12px">番号を直す</button></div>`;
},
set(){
  return `<div class="scr"><div class="top"><span class="ttl">設定</span></div>
  <div style="font-weight:700;margin-bottom:8px">文字の大きさ</div>
  <div class="row" role="radiogroup" aria-label="文字の大きさ">${[['標準',16],['大きい',18],['特大',21]].map(([l,v])=>`<button class="btn ${A.fs===v?'fill':'line'}" role="radio" aria-checked="${A.fs===v}" data-a="fs" data-v="${v}" style="flex:1 1 0;white-space:nowrap;padding-left:4px;padding-right:4px">${A.fs===v?'✓ ':''}${l}</button>`).join('')}</div>
  <p class="s" style="margin-top:6px">アプリ全体の文字が変わります。</p>
  <button class="card row" data-a="rec" role="switch" aria-checked="${A.rec}" style="width:100%;text-align:left;margin-top:16px;min-height:72px"><span style="flex:1"><b>家の出入りの記録</b><br><span class="${A.rec?'g':'w'}" style="font-weight:700">いま：${A.rec?'記録中':'止めています'}</span></span><span class="sw ${A.rec?'on':''}" aria-hidden="true"></span></button>
  ${A.rec?'':`<div class="box" style="background:var(--warnbg);margin-top:10px;display:flex;gap:6px"><span class="w" style="flex:none">${I.warn}</span><span>記録を止めているあいだは、新しい荷物の「合う・合わない」を確かめられません。</span></div>`}
  <div class="card" style="margin-top:12px"><b>記録のしかた</b>
   <div class="src" style="margin-top:8px">${I.device}<span style="flex:1">スマホの位置</span><span class="chip ${A.rec?'g':'s'}">${A.rec?I.ok+'いま使用中':'止めています'}</span></div>
   <div class="src off">${I.door}<span style="flex:1">玄関のドアセンサー</span><span class="chip gray">連携予定</span></div>
   <div class="src off">${I.key}<span style="flex:1">スマートロック</span><span class="chip gray">連携予定</span></div></div>
  <div class="row" style="margin-top:12px"><button class="btn line" data-a="go" data-v="log">記録を見る</button><button class="btn line" data-a="wipe" style="color:var(--err);border-color:var(--err)">記録をすべて消す</button></div>
  <div class="card" style="margin-top:12px"><b>知らせるタイミング</b><br><span class="s">前の日の 20時（仮）</span></div></div>${tabs('set')}`;
},
log(){
  return `<div class="scr">${top('家の出入りの記録')}
  <p class="s" style="margin:0 0 10px">記録しているのは、家を出た時刻・帰った時刻だけです。どこへ行ったかは記録していません。</p>
  ${A.log.length?`<div class="card" style="padding:4px 14px"><ul class="tlist" style="margin:0">${A.log.map(([d,o,i])=>`<li style="justify-content:space-between;flex-wrap:wrap"><b>${d}</b><span>${o==='—'?'一日 家にいた':`出 ${o}　帰 ${i}`}</span></li>`).join('')}</ul></div>`:`<div class="card" style="text-align:center">記録はありません</div>`}
  <p class="s" style="margin-top:10px">表示しているのは仮の記録です。</p></div>`;
},
week(){
  const opts=[['usual','いつも通り'],['home','家にいる'],['away','一日いない']];
  return `<div class="scr">${top('いつもと違う日')}
  <p style="margin:0 0 12px">出張や休みの日を教えてください。予測に使います。</p>
  <div class="stack">${WEEK.map(([d])=>{const v=A.week[d]||'usual';return `<div class="day" role="radiogroup" aria-label="${d}"><b>${d}</b><div class="seg">${opts.map(([k,l])=>`<button role="radio" aria-checked="${v===k}" data-a="wk" data-d="${d}" data-v="${k}">${l}</button>`).join('')}</div></div>`}).join('')}</div></div>`;
}};
const meta={
splash:['起動画面',['初めて起動したときは、このあと記録の同意へ。通知から起動したときは、ホームへ。','家と時計のロゴ、名前、ひとことを出す（約3秒）。','動きを減らす設定の端末では、動きをすべて止める。']],
consent:['記録の説明と同意',['初めて起動したとき、起動画面のあとに出す。「あとで決める」ではホームに「まだ確かめられません」と出す。設定で記録をオンにするときにも出す。','「何を記録するか」と「何をしないか」を先に書く。','記録をスマホの中だけに残すのは、試作の仮の設計。']],
later:['数日後（つなぎの画面）',['同意のあと、記録がたまるまでの時間を飛ばす。約2秒で、または押すと次へ進む。']],
lock:['ロック画面の通知（前の日の20時）',['この案の価値「合わない日だけ前日に知らせる」場面。時刻は設定の「前の日の20時」と合わせた。','通知を押すとアプリが起動し、起動画面のあとホームへ進む。']],
home:['ホーム（案B）',['警告1つ＋ボタン2つの形。主な操作は高さ64で、画面の中央〜やや下に置いた。','状態は「色＋三角の印＋文字」で示す（WCAG 1.4.1）。','答えると下に「元にもどす」が出る。']],
why:['1日の図（案C）',['家にいる＝塗り、外出＝斜線と、模様と文字でも区別。','図の文字は、文字の大きさの設定に合わせて変わる。「特大」では図の下に時刻の一覧も出す。','図の下に、見込みの根拠（記録の回数）を書く。']],
slot:['受け取り方を変える',['「時間を変える」と「家にいなくても受け取る」の2つのまとまりに分けた。','見込みは「●高い／◐ふつう／○低い」の印と文字で示し、根拠を記録の回数で書く。','使えない選択肢は灰色にして、理由を文で出す（例：代金引換の荷物では置き配は使えない）。']],
carrier:['配送会社で変更',['確認は1回だけ。「変更できた」「うまくいかなかった」「あとでやる」から選ぶ。','「帰宅あわせが代わりに変更することはない」と書く。','配送会社の画面を開くボタンを、番号のコピーと並べた。']],
site:['配送会社の画面（見本）',['試作用の見本。本物の配送会社のページではないことを画面に書いた。']],
list:['荷物の一覧',['合わない荷物は太い枠＋印＋文字。代金引換などの条件も文字で出す。']],
addpick:['荷物の登録（方法を選ぶ）',['メールから取り込むのを主にした。手で入れるのは文字のリンクにした。']],
mail:['メールから取り込む（見本）',['共有されたメールから、伝票番号と配達予定を読み取ったていの見本。']],
cam:['伝票の写真を撮る（見本）',['カメラの見本。撮ると番号を読み取ったことにして次へ進む。']],
add:['荷物の登録（手で入れる）',['エラーは「次へ」を押してから出す。何が・いくつ足りないか・どうすればよいかを書く。','試してみる番号：401234567890（登録ずみ）、123412341234（新しい番号）']],
add2:['荷物の登録（確認）',['登録の前に、番号と配送会社を見て確かめられる。']],
set:['設定',['文字の大きさを3段階で変えられる。','「記録のしかた」に、スマホの位置（使用中）と、ドアセンサー・スマートロック（連携予定）を出した。','記録を見る・すべて消すを置いた。']],
log:['家の出入りの記録',['何を記録しているかを、そのまま見せる。']],
week:['いつもと違う日',['1週間分の日ごとに「いつも通り／家にいる／一日いない」から選ぶだけ。','選ぶと、その日の荷物の「合う・合わない」が変わる。']]};
const ph=document.getElementById('ph');
let toastT;
const sheets={
menu:()=>`<div class="row" style="justify-content:space-between"><b style="font-size:1.2em">メニュー</b><button class="btn txt" data-a="close">閉じる</button></div><div class="stack" style="margin-top:8px"><button class="btn line" data-a="tab" data-v="set">${I.gear}設定</button><button class="btn line" data-a="tab" data-v="week">${I.cal}いつもと違う日を教える</button><button class="btn line" data-a="reset">試作を最初の状態に戻す</button></div><p class="s" style="margin-top:10px">「よくある質問」は、この試作にはまだ入れていません。</p>`,
keep:()=>`<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b style="font-size:1.15em;white-space:nowrap">このままでよいのは…</b><button class="btn txt" data-a="keepas" data-v="このまま受け取る" style="white-space:nowrap">閉じる</button></div><p class="s" style="margin:2px 0 8px">選ばなくても大丈夫です。</p><div class="stack"><button class="btn line" data-a="keepas" data-v="この日は家にいる" style="flex-direction:column;gap:0"><span class="row" style="gap:6px;white-space:nowrap">${I.home}この日は家にいる</span><span class="s" style="font-weight:400;font-size:.82em">（予測にも使います）</span></button><button class="btn line" data-a="keepas" data-v="家族が受け取る">家族が受け取る</button><button class="btn line" data-a="keepas" data-v="不在になってもよい">不在になってもよい</button></div>`,
fail:()=>{const p=P(A.cur);return `<div class="row" style="justify-content:space-between"><b style="font-size:1.15em">うまくいかなかったとき</b><button class="btn txt" data-a="close">閉じる</button></div><div class="card" style="margin-top:8px"><b>電話で変える</b><div class="row" style="margin-top:6px">${I.phone}<span><span class="s">${p.carrier}</span><br><span class="tel">0120-000-000</span><span class="s">（仮）</span></span></div></div><div class="stack" style="margin-top:10px"><button class="btn fill" data-a="remind">あとでもう一度知らせる</button></div>`},
wipe:()=>`<b style="font-size:1.15em">記録をすべて消しますか？</b><p class="s" style="margin:6px 0 10px">消すと、帰宅の見込みはしばらく出せません。</p><div class="row"><button class="btn line" data-a="close">やめる</button><button class="btn fill" data-a="wipeok" style="background:var(--err)">すべて消す</button></div>`};
function render(){
  const k=A.stack[A.stack.length-1];
  ph.style.setProperty('--fs',A.fs+'px');
  ph.classList.toggle('dark',k==='lock'||k==='cam'||k==='later');
  clearTimeout(window.__lt);if(k==='later')window.__lt=setTimeout(()=>{if(A.stack[A.stack.length-1]==='later'){A.hasData=true;A.stack=['lock'];A.enter=!still();render()}},2000);
  ph.innerHTML='<div class="sb">20:00</div>'+S[k]()+
   (A.toast?`<div class="toast" role="status"><span style="flex:1">${A.toast[0]}</span>${A.toast[1]?'<button data-a="undo">元にもどす</button>':''}</div>`:'')+
   (A.sheet?`<div class="sheetbg" data-a="close"></div><div class="sheet" role="dialog" aria-label="${A.sheet==='menu'?'メニュー':'選択'}">${sheets[A.sheet]()}</div>`:'');
  const why=document.getElementById('why');
  if(why){const m=meta[k]||[k,[]];why.innerHTML=`<p><b>${m[0]}</b></p><ul>${m[1].map(x=>`<li>${x}</li>`).join('')}</ul>`;}
  document.querySelectorAll('#jump button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===k));
  const inp=document.getElementById('trk');if(inp){inp.addEventListener('input',onInput);}
  clearTimeout(window.__sp);if(k==='splash')window.__sp=setTimeout(leaveSplash,3200);
  if(A.enter){A.enter=false;ph.classList.add('enter');clearTimeout(window.__en);window.__en=setTimeout(()=>ph.classList.remove('enter'),900)}
  const bar=ph.querySelector('.bar'),tt=ph.querySelector('.toast');if(bar&&tt)tt.style.bottom=(bar.offsetHeight+8)+'px';
  requestAnimationFrame(measure);
}
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function leaveSplash(){
  const b=ph.querySelector('.bsp');
  const go=()=>{if(A.stack[A.stack.length-1]!=='splash')return;A.stack=[A.consented?'home':'consent'];A.enter=!still();render()};
  if(!b||still()){go();return}
  b.classList.add('out');setTimeout(go,430);
}
function toast(msg,undo){A.toast=[msg,undo];clearTimeout(toastT);toastT=setTimeout(()=>{A.toast=null;render()},6000)}
function validate(t){
  if(!t.length)return['伝票番号が入っていません','伝票に書かれた番号（12けた）を入れてください。'];
  if(t.length<12)return[`伝票番号が${12-t.length}けた足りません`,`いま${t.length}けた入っています。伝票に書かれた番号（12けた）をもう一度確かめて、続きを入れてください。`];
  if(t.length>12)return[`伝票番号が${t.length-12}けた多いです`,'12けたになるように、多い数字を消してください。'];
  const d=A.parcels.find(p=>p.trk===t);
  if(d)return['この荷物はもう登録されています',`${d.carrier}の ${d.date} の荷物として登録ずみです。荷物の一覧で確かめられます。`,1];
  return null;
}
function onInput(e){
  const el=e.target;const raw=el.value.replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0)).replace(/\D/g,'').slice(0,16);
  const hadErr=!!A.err;A.input=raw;if(A.tried)A.err=validate(raw);
  const pos=fmt(raw).length;
  if(hadErr!==!!A.err||A.tried){render();const n=document.getElementById('trk');n.focus();n.setSelectionRange(pos,pos)}
  else{el.value=fmt(raw);el.setSelectionRange(pos,pos);el.nextElementSibling.textContent=`いま ${raw.length}けた（12けた）`}
}
function applyWeek(d,v){
  A.parcels.filter(p=>p.date===d).forEach(p=>{
    if(v==='home'&&p.st==='mis'){p.st='ok';p.chosen='この日は家にいる';p.byWeek=true}
    else if(v==='away'&&p.st==='ok'&&(!p.chosen||p.byWeek)){p.st='mis';p.chosen=null;p.byWeek=false}
    else if(v==='usual'&&p.byWeek){p.st=p.id==='p2'?'ok':'mis';p.chosen=null;p.byWeek=false}
  });
}
const go=v=>{A.stack.push(v);A.toast=null};
ph.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;const p=P(A.cur);
  if(a==='go'){if(v==='slot'){A.slot=0;A.siteDone=false}go(v)}
  else if(a==='back'){if(A.stack.length>1)A.stack.pop();else A.stack=['home']}
  else if(a==='tab'){A.sheet=null;A.stack=v==='week'?['home','week']:[v];if(v==='list')A.err=null}
  else if(a==='why2'){A.cur=v;go('why')}
  else if(a==='consent'){A.consented=true;const fromSet=A.stack[0]==='set';
    if(v==='yes'){A.rec=true;if(fromSet){A.stack=['set'];toast('記録を始めました')}else{A.stack=['later'];A.enter=!still()}}
    else{A.rec=false;A.stack=[fromSet?'set':'home'];if(!fromSet)A.enter=!still()}}
  else if(a==='later2'){clearTimeout(window.__lt);A.hasData=true;A.stack=['lock'];A.enter=!still()}
  else if(a==='open'){const lk=ph.querySelector('.lock');const toSplash=()=>{A.stack=[MODE==='A'?'home':'splash'];if(MODE==='A')A.enter=!still();render()};if(lk&&!still()){lk.classList.add('out');setTimeout(toSplash,380);return}toSplash();return}
  else if(a==='keep'){A.sheet='keep'}
  else if(a==='startrec'){go('consent')}
  else if(a==='keepas'){const prev={st:p.st,chosen:p.chosen};const wprev=A.week[p.date];p.st='ok';p.chosen=v;A.sheet=null;
    if(v==='この日は家にいる')A.week[p.date]='home';
    A.stack=['home'];toast(v==='この日は家にいる'?'この日は家にいる、と記録しました。予測にも使います':`「このままでよい」にしました${v==='このまま受け取る'?'':'（'+v+'）'}`,()=>{Object.assign(p,prev);if(wprev)A.week[p.date]=wprev;else delete A.week[p.date]})}
  else if(a==='slot'){if(b.getAttribute('aria-disabled')==='true'){toast(slotsFor(p)[+v].sub);render();return}A.slot=+v;A.siteDone=false}
  else if(a==='copy'){try{navigator.clipboard&&navigator.clipboard.writeText(p.trk).catch(()=>{})}catch(_){};toast('伝票番号をコピーしました')}
  else if(a==='siteok'){A.siteDone=true;A.stack.pop();toast('見本の画面で変更しました。「変更できた」を押して記録してください')}
  else if(a==='done'){const s=slotsFor(p)[A.slot];const old={s:p.s,e:p.e,date:p.date,day:p.day,wd:p.wd,st:p.st,chosen:p.chosen};p.st='ok';
    if(s.k==='time'){p.chosen='時間変更（'+s.short+'）';p.lv=s.lv;if(s.next){p.date=s.next[0];p.day=s.next[0];p.wd=s.next[1]}p.s=s.s;p.e=s.e;A.stack=['home'];toast('記録しました。配達は '+tlabel(p)+' です',()=>Object.assign(p,old))}
    else{p.chosen=s.short;A.stack=['home'];toast(`記録しました。${s.short}で受け取ります`,()=>Object.assign(p,old))}}
  else if(a==='fail'){A.sheet='fail'}
  else if(a==='remind'){A.sheet=null;A.stack=['home'];toast('あしたの朝 7時に、もう一度知らせます（仮）')}
  else if(a==='later'){A.stack=['home'];toast('あとでやる：合わない配達のまま残しました')}
  else if(a==='manual'){A.regFrom='';A.input='';A.err=null;A.tried=false;go('add')}
  else if(a==='other'){A.stack=A.stack.slice(0,A.stack.lastIndexOf('addpick')+1)}
  else if(a==='take'){A.regFrom=b.dataset.from||'';A.input=v;A.err=validate(v);if(A.err){go('add');A.tried=true}else go('add2')}
  else if(a==='next'){A.tried=true;A.err=validate(A.input);if(!A.err)go('add2');else{render();document.getElementById('trk').focus();return}}
  else if(a==='reg'){const id='p'+Date.now();const fromMail=A.regFrom==='mail';A.parcels.push({id,carrier:A.regCarrier||'かもめ運輸',trk:A.input,day:'12月3日(木)',date:'12月3日(木)',wd:'木',s:8,e:12,st:fromMail?'ok':'wait',chosen:null});A.stack=['list'];A.regFrom='';toast(fromMail?'登録しました。家にいる時間に届きます':'登録しました。合うかどうかを確かめています');setTimeout(()=>{const q=P(id);if(q){q.st='ok';render()}},2000)}
  else if(a==='fs'){A.fs=+v}
  else if(a==='rec'){if(!A.rec){go('consent');render();return}const was=A.rec;A.rec=!A.rec;toast(A.rec?'記録を始めました':'記録を止めました',()=>{A.rec=was})}
  else if(a==='wipe'){A.sheet='wipe'}
  else if(a==='wipeok'){const old=A.log;A.log=[];A.sheet=null;toast('記録をすべて消しました',()=>{A.log=old})}
  else if(a==='wk'){const d=b.dataset.d;const prev=A.week[d]||'usual';if(v==='usual')delete A.week[d];else A.week[d]=v;applyWeek(d,v);
    const hit=A.parcels.some(q=>q.date===d);toast(`${d}を「${b.textContent}」にしました${hit?'。この日の荷物の見込みも変わりました':''}`,()=>{if(prev==='usual')delete A.week[d];else A.week[d]=prev;applyWeek(d,prev)})}
  else if(a==='menu'){A.sheet='menu'}
  else if(a==='close'){A.sheet=null}
  else if(a==='reset'){A=fresh()}
  else if(a==='undo'){const f=A.toast&&A.toast[1];A.toast=null;clearTimeout(toastT);if(f)f();}
  render();
});
// 発表用の移動（board.html だけにある）
const J=[['splash','起動画面'],['consent','記録の同意'],['later','数日後'],['lock','ロック画面の通知'],['home','ホーム'],['why','1日の図'],['slot','受け取り方'],['carrier','配送会社で変更'],['list','荷物'],['addpick','登録の方法'],['add','登録（エラー）'],['set','設定'],['week','いつもと違う日']];
const jump=document.getElementById('jump');
const side=document.querySelector('.side');
if(side){const sec=document.createElement('section');sec.innerHTML=`<h2>いまの条件</h2><p><b>${MODE_LABEL[MODE]}</b></p><div class="jump">${['A','B','C'].map(m=>`<a href="?mode=${m}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:10px;border:2px solid var(--ink);color:var(--ink);text-decoration:none;${m===MODE?'background:var(--ink);color:var(--bg)':''}">${m}</a>`).join('')}</div><p class="note" style="margin-top:8px">URLの最後に ?mode=A・?mode=B・?mode=C を付けて切り替えます。付けないときは C です。</p>`;side.prepend(sec)}
if(jump){
  jump.innerHTML=J.map(([k,l])=>`<button data-v="${k}">${l}</button>`).join('');
  jump.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.v;A.sheet=null;A.toast=null;
    if(k==='add'){A.input='4012345678';A.tried=true;A.err=validate(A.input)}
    if(['why','slot','carrier'].includes(k)){A.cur=(A.parcels.find(p=>p.st==='mis')||A.parcels[0]).id;if(k!=='why'){A.slot=0}}
    if(['later','lock','home','why','slot','carrier','list','addpick','add','set','week'].includes(k)){A.consented=true;A.rec=true;A.hasData=true}
    A.stack=['splash','consent','later','lock','home','list','set'].includes(k)?[k]:['home',k];render()});
}
const tapbtn=document.getElementById('tapbtn');
if(tapbtn)tapbtn.addEventListener('click',e=>{const on=document.body.classList.toggle('show-t');e.target.setAttribute('aria-pressed',on)});
function measure(){
  const meas=document.getElementById('meas');if(!meas)return;
  const els=[...ph.querySelectorAll('button,input')].filter(e=>!e.closest('.sheetbg')&&e.offsetParent);
  const zone=e=>e.closest('.scr')?'scr':e.closest('.bar,.tabs')?'fix':'other';
  const r=els.map(e=>Object.assign(e.getBoundingClientRect().toJSON(),{z:zone(e)})).filter(x=>x.width>0);
  if(!r.length){meas.innerHTML='<p class="note">この画面には押せる部品がありません。</p>';return}
  let w=1e9,h=1e9,g=1e9;r.forEach(a=>{w=Math.min(w,a.width);h=Math.min(h,a.height)});
  for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i],b=r[j];if(a.z!==b.z&&(a.z==='fix'||b.z==='fix'))continue;const dx=Math.max(0,b.left-a.right,a.left-b.right),dy=Math.max(0,b.top-a.bottom,a.top-b.bottom);g=Math.min(g,Math.max(dx,dy))}
  const sz=`<span class="${w>=48&&h>=48?'ok':'ng'}">${w>=48&&h>=48?'満たす':'満たさない'}</span>`;const gp=g===1e9?'—':`<span class="${g>=8?'ok':'ng'}">${g>=8?'満たす':'満たさない'}</span>`;
  meas.innerHTML=`<table><tr><td>押せる部品の数</td><td class="n">${r.length}個</td><td></td></tr><tr><td>最小の幅×高さ（基準 48×48 以上）</td><td class="n">${Math.round(w)}×${Math.round(h)}</td><td>${sz}</td></tr><tr><td>部品どうしの最小のすき間（基準 8 以上）</td><td class="n">${g===1e9?'—':Math.round(g)}</td><td>${gp}</td></tr></table><p class="note" style="margin-top:6px">文字の大きさを変えると数値も変わります。スクロールで隠れた部品も含めて計測しています（下に固定したボタンと、その裏に隠れた部品のすき間は数えません）。</p>`;
}
const ctr=document.getElementById('ctr');
if(ctr){
const lin=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
const L=h=>{const[r,g,b]=lin(h);return .2126*r+.7152*g+.0722*b};
const R=(a,b)=>{const x=L(a),y=L(b);return Math.floor((Math.max(x,y)+.05)/(Math.min(x,y)+.05)*100)/100};
const C=[['本文 / 地','#1c1a17','#fffaf3',4.5],['補足 / 白','#4f4a43','#ffffff',4.5],['補足 / 地','#4f4a43','#fffaf3',4.5],['白文字 / 主色ボタン','#ffffff','#1d4e89',4.5],['主色 / 選んだタブの地','#1d4e89','#e8eef6',4.5],['「合わない」/ 注意の地','#9a3a00','#ffe9d6',4.5],['「合わない」/ 白','#9a3a00','#ffffff',4.5],['「合う」/ 白','#1b6e35','#ffffff',4.5],['「合う」/ 合うの地','#1b6e35','#e6f4ea',4.5],['見込み「ふつう」/ 白','#5c4f00','#ffffff',4.5],['灰色の選択肢の文字 / 灰色の地','#5b564f','#efedea',4.5],['エラー見出し / エラーの地','#b3261e','#fdecea',4.5],['白文字 / 家にいる帯','#ffffff','#1b6e35',4.5],['白文字 / ロック画面の青','#ffffff','#1d4e89',4.5],['白文字 / 配送会社（見本）の色','#ffffff','#0f5c5c',4.5],['お知らせの文字 / 黒地','#ffffff','#22252a',4.5],['「元にもどす」/ 黒地','#a9cbff','#22252a',4.5],['入力欄の枠 / 白（部品）','#6b655c','#ffffff',3],['スイッチ（オフ）/ 白（部品）','#8a8378','#ffffff',3],['外出の斜線 / 白（図）','#6b655c','#ffffff',3]];
ctr.innerHTML='<tr><th>組み合わせ</th><th>比</th><th>基準</th><th></th></tr>'+C.map(([l,a,b,t])=>{const r=R(a,b);return `<tr><td>${l}</td><td class="n">${r.toFixed(2)}:1</td><td class="n">${t}:1</td><td>${r>=t?'<span class="ok">満たす</span>':'<span class="ng">満たさない</span>'}</td></tr>`}).join('');
}
render();
document.fonts&&document.fonts.ready.then(measure);
}
