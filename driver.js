// 帰宅あわせ 配送業者用 — ドライバーが、きょうの配達先の「在宅の見込み」を見て回る
// 2人のペルソナに合わせて表示を2つ用意する
//  ・ベテラン向け：道と混み具合を知っている。片手で操作する → 一覧で手早く。順番は自分で決め、提案は参考だけ。主なボタンは画面の下（親指の届く所）
//  ・新人向け：道をほとんど知らない。路地に入って困ったことがある。スマホを見ながらの操作が苦手 → 1件ずつ案内。道の注意と停める場所を先に出す。読み上げる。停めてから押す
// 名前・住所・時刻・在宅の見込み・道の注意・件数はすべて仮のデータ。配送会社のシステム・地図・利用者のアプリにはつながっていない
{
const I={
warn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3z" fill="currentColor"/><path d="M11 10h2v5h-2zm0 6.5h2v2h-2z" fill="#fff"/></svg>',
ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7 12 3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
okw:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="m7 12 3.5 3.5L17 9" stroke="#1d4e89" stroke-width="2.5" fill="none"/></svg>',
wait:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/></svg>',
box:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>',
truck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h12v10H2zM14 9h4l3 4v3h-7z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="18" r="2" fill="currentColor"/><circle cx="17" cy="18" r="2" fill="currentColor"/></svg>',
lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
swap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v14M3 14l4 4 4-4M17 20V6M13 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 21h4" stroke="currentColor" stroke-width="2"/></svg>',
moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z" fill="currentColor"/></svg>',
eyeoff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="2"/></svg>',
gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2"/></svg>',
menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.5"/></svg>',
up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" stroke="currentColor" stroke-width="3" fill="none"/></svg>',
down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" stroke="currentColor" stroke-width="3" fill="none"/></svg>',
road:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2 4 22M16 2l4 20M12 4v3M12 10v4M12 17v3" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
park:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
walk:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4" r="2" fill="currentColor"/><path d="M11 8l-3 5 3 2-2 7M11 8l4 3 3 1M13 15l3 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
speak:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
list:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h2M3 12h2M3 18h2" stroke="currentColor" stroke-width="2.5"/></svg>'
};
// 配達先（仮）。home=在宅の見込みの時間帯（時）。win=時間指定。user=帰宅あわせの利用者か
// road=道の注意、park=停める場所、walk=歩く距離（新人向けに出す。どれも試作用の仮の内容）
const STOPS0=[
 {id:'s2',name:'鈴木 様',addr:'平成2丁目 4-8（一戸建て）',win:[14,16],home:[[15,24]],user:true,road:'この先は道が細く、トラックは入れません',park:'手前の平成公園の前に停める',walk:'歩いて約60m',alley:true},
 {id:'s1',name:'田中 様',addr:'グリーンハイツ 102',win:null,home:[[9,22]],user:true,road:'',park:'建物の前の荷さばきスペース',walk:''},
 {id:'s3',name:'佐藤 様',addr:'サンハイム 205',win:null,home:[],user:true,chg:'置き配',road:'',park:'建物の前（短い時間なら停められる）',walk:''},
 {id:'s7',name:'渡辺 様',addr:'ハイツ平成 203',win:null,home:[[13,17]],user:true,road:'一方通行。北側（郵便局のほう）から入る',park:'建物の左の空き地',walk:''},
 {id:'s4',name:'高橋 様',addr:'コーポ平成 301',win:null,home:[[0,14.5],[19,24]],user:true,road:'15時ごろ、小学校の前が下校で混む',park:'コーポの裏の駐車場（来客用）',walk:''},
 {id:'s5',name:'伊藤 様',addr:'平成1丁目 2-15（一戸建て）',win:null,home:null,user:false,road:'行き止まりの路地。奥で向きを変えられません',park:'路地の入口に停める',walk:'歩いて約40m',alley:true},
 {id:'s8',name:'山本 様',addr:'平成3丁目 7-1（一戸建て）',win:[14,16],home:[[14,24]],user:true,road:'',park:'家の前の道の左側',walk:''}];
const MOVED={name:'メゾン平成 301',from:'14〜16時',to:'19〜21時'};
const SUGGEST=['s4','s1','s3','s7','s2','s5','s8'];
const START=14,STEP=20/60; // 14:00 に出発、1件 20分（仮）
const WHO={vet:'ベテラン向け',new:'新人向け'};
const fresh=()=>({stack:['rule'],who:null,stops:STOPS0.map(s=>({...s,home:s.home&&s.home.map(x=>x.slice()),done:null})),cur:null,fs:16,toast:null,sheet:null,evented:false,sug:false,sort:false,arrived:false,clock:START});
let A=fresh();
const ph=document.getElementById('ph');
const hm=h=>{const m=Math.round(h*60);return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
const left=()=>A.stops.filter(s=>!s.done);
const eta=s=>{const L=left();const i=L.indexOf(s);return i<0?null:A.clock+i*STEP};
function status(s,t){
  if(s.chg==='置き配')return 'oki';
  if(!s.user||!s.home)return 'none';
  return s.home.some(([a,b])=>t>=a&&t<b)?'in':'out';
}
const STAMP={in:['g',I.ok,'在宅の見込み','在宅'],out:['w',I.warn,'留守の見込み','留守'],none:['s',I.wait,'予想なし','予想なし'],oki:['p',I.box,'置き配（受取人が指定）','置き配']};
const stamp=(k,short)=>`<span class="chip ${STAMP[k][0]}">${STAMP[k][1]}${STAMP[k][short?3:2]}</span>`;
const winTxt=s=>s.win?`指定 ${s.win[0]}〜${s.win[1]}時`:'指定なし';
const lateWin=(s,t)=>s.win&&(t<s.win[0]||t>s.win[1]);
function stats(order){let t=A.clock,out=0,late=0;order.forEach(s=>{if(status(s,t)==='out')out++;if(lateWin(s,t))late++;t+=STEP});return {out,late,end:t}}
const sugOrder=()=>SUGGEST.map(id=>A.stops.find(s=>s.id===id)).filter(s=>!s.done);
const band=()=>`<div class="dband">${I.lock}<span>12月2日(水)の分だけ・保存不可</span><span style="margin-left:auto">K-0123</span></div>`;
const top=(title)=>`<div class="top"><button class="btn txt" data-a="back" style="width:auto">${I.back}戻る</button><span class="ttl" style="flex:1">${title}</span></div>`;
const menuBtn=`<button class="btn line" data-a="go" data-v="set" style="width:auto;font-size:.94em;white-space:nowrap">${I.gear}設定</button>`;
function dayBar(s){
  const a=8,b=22,x=h=>((Math.max(a,Math.min(b,h))-a)/(b-a)*100).toFixed(2)+'%';
  const segs=(s.home||[]).map(([p,q])=>q<=a||p>=b?'':`<i class="seg-in" style="left:${x(p)};width:calc(${x(q)} - ${x(p)})"></i>`).join('');
  const t=eta(s);
  const win=s.win?`<i class="seg-win" style="left:${x(s.win[0])};width:calc(${x(s.win[1])} - ${x(s.win[0])})"></i>`:'';
  const ticks=[8,10,12,14,16,18,20,22].map(h=>`<span style="left:${x(h)}">${h}</span>`).join('');
  const desc=(s.home||[]).map(([p,q])=>`${hm(Math.max(p,a))}〜${hm(Math.min(q,b))}`).join('と');
  return `<div class="dbar" role="img" aria-label="在宅の見込みは${desc||'なし'}。着く見込みは${t?hm(t):'未定'}。">${segs}${win}${t?`<i class="seg-now" style="left:${x(t)}"></i>`:''}</div><div class="dticks" aria-hidden="true">${ticks}</div>
  <div class="dleg"><span><i style="background:var(--ok)"></i>在宅の見込み</span>${s.win?'<span><i style="border:3px solid var(--pri);background:transparent"></i>時間指定</span>':''}<span><i style="background:#1c1a17;width:4px"></i>着く見込み</span></div>`;
}
// 読み上げ（ブラウザの読み上げ機能。使えない端末では何もしない）
function say(txt){try{if(!('speechSynthesis' in window))return false;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='ja-JP';u.rate=.95;speechSynthesis.speak(u);return true}catch(_){return false}}
function speakText(s){const t=eta(s);const k=status(s,t);
  return `次は、${s.addr}、${s.name.replace(' 様','さま')}。${k==='out'?'留守の見込みです。':k==='oki'?'置き配です。':k==='none'?'在宅の予想はありません。':'在宅の見込みです。'}${s.road?s.road+'。':''}${s.park}。${s.walk?s.walk+'。':''}`}
const notes=s=>`<div class="notes">${s.road?`<div class="nt ${s.alley?'nt-w':''}">${s.alley?I.warn:I.road}<span>${s.road}</span></div>`:''}<div class="nt">${I.park}<span><b>停める場所：</b>${s.park}</span></div>${s.walk?`<div class="nt">${I.walk}<span>${s.walk}</span></div>`:''}</div>`;
const S={
rule(){
  const pick=(k,ttl,sub,ic)=>`<button class="opt" role="radio" aria-checked="${A.who===k}" data-a="who" data-v="${k}"><span class="rad"></span><span style="flex:1"><b>${ttl}</b><br><span class="s">${sub}</span></span>${ic}</button>`;
  return `<div class="scr consent">${band()}<div style="margin-top:12px;color:var(--pri)">${I.truck.replace('<svg','<svg style="width:48px;height:48px"')}</div>
  <h2 style="font-size:1.4em;line-height:1.35;margin:4px 0 0">帰宅あわせ<br>配送業者用</h2>
  <p class="s" style="margin:6px 0 0">かもめ運輸 平成営業所（見本）</p>
  <ul>
   <li>${I.ok}<span>見られるのは、<b>きょうの配達先の「在宅の見込み」だけ</b>です</span></li>
   <li>${I.eyeoff}<span>受取人の<b>行き先・理由・ふだんの記録は見られません</b></span></li>
   <li>${I.lock}<span>画面の<b>保存・コピー・共有はできません</b>。配達が終わると見られなくなります</span></li>
  </ul>
  <div style="font-weight:700;margin:4px 0 8px">表示を選んでください（あとで変えられます）</div>
  <div class="stack" role="radiogroup" aria-label="表示">${pick('vet','ベテラン向け','一覧で手早く。順番は自分で決める',I.list)}${pick('new','新人向け','1件ずつ案内。道の注意と停める場所も出す',I.speak)}</div></div>
  <div class="bar"><button class="btn fill big" data-a="start" ${A.who?'':'aria-disabled="true" style="opacity:.45"'}>${A.who?'わかりました。きょうの配達へ':'表示を選んでください'}</button></div>`;
},
// ===== ベテラン向け：一覧。右に「渡せた」。下に次の1件の大きなボタン =====
home(){
  const L=left();if(!L.length)return S.end();
  const st=stats(L),sg=stats(sugOrder());
  const head=`<div class="top"><span class="ttl">午後の便</span>${menuBtn}</div>
  <div class="vsum"><span>のこり <b>${L.length}件</b></span><span>留守見込み <b class="${st.out?'w':'g'}">${st.out}件</b></span><span>終わり <b>${hm(st.end)}</b></span></div>`;
  const sugBar=!A.sug&&!A.sort&&sg.out<st.out?`<div class="sugb">${I.swap}<span style="flex:1">提案：留守の見込み ${st.out}→${sg.out}件</span><button class="btn line" data-a="go" data-v="sug" style="width:auto;min-height:48px">見る</button></div>`:'';
  const moved=`<div class="mv sm">${I.moon}<span>夜の便へ：${MOVED.name}（受取人が ${MOVED.to} に変更）</span></div>`;
  let t=A.clock;
  const rows=L.map((s,i)=>{const k=status(s,t);const lt=lateWin(s,t);
    const right=A.sort?`<span class="mvbtn"><button class="btn line" data-a="up" data-v="${s.id}" aria-label="${s.name}を上へ" ${i?'':'disabled style="opacity:.35"'}>${I.up}</button><button class="btn line" data-a="dn" data-v="${s.id}" aria-label="${s.name}を下へ" ${i<L.length-1?'':'disabled style="opacity:.35"'}>${I.down}</button></span>`
      :`<button class="btn fill qk" data-a="qok" data-v="${s.id}" aria-label="${s.name}に渡せた">${I.okw}</button>`;
    const r=`<div class="vrow ${k==='out'?'is-out':''}"><button class="vinfo" data-a="open" data-v="${s.id}"><span class="no">${i+1}</span><span style="flex:1;min-width:0"><span class="row" style="gap:6px;flex-wrap:wrap"><b>${hm(t)} ${s.name}</b>${stamp(k,true)}</span><span class="s" style="display:block">${s.addr}・${winTxt(s)}${lt?' <b class="w">指定外</b>':''}</span></span></button>${right}</div>`;t+=STEP;return r}).join('');
  const f=L[0];
  const bar=A.sort?`<div class="bar"><button class="btn fill big" data-a="sortend">並べ替えを終える</button></div>`
   :`<div class="bar"><div class="s" style="margin-bottom:6px">いま：<b style="color:var(--ink)">1. ${f.name}</b> ${stamp(status(f,A.clock),true)}</div><div class="row"><button class="btn fill" data-a="vdone" data-v="ok" style="min-height:64px;flex:2">${I.okw}渡せた</button><button class="btn line" data-a="vdone" data-v="ng" style="min-height:64px;flex:1">不在</button></div></div>`;
  return `<div class="scr">${band()}${head}${sugBar}${moved}
  <div class="row" style="justify-content:space-between;margin:8px 0 4px"><span class="s">回る順番</span><button class="btn txt" data-a="${A.sort?'sortend':'sort'}" style="min-height:48px;width:auto">${I.swap}${A.sort?'並べ替えを終える':'自分で並べ替え'}</button></div>
  <div class="stack vlist">${rows}</div>
  <p class="s" style="margin-top:10px">道の混み具合は、あなたの判断を優先してください。提案は留守の見込みだけを見ています。</p></div>${bar}`;
},
// ===== 新人向け：1件ずつ =====
next(){
  const L=left();if(!L.length)return S.end();
  const s=L[0],t=A.clock,k=status(s,t),total=A.stops.length,n=total-L.length+1;
  const head=`<div class="top"><span class="ttl">${n}件め／全${total}件</span>${menuBtn}</div>${n===1?'<p class="s" style="margin:0 0 6px">留守の見込みが少ない順番に並べてあります。</p>':''}`;
  const prog=`<div class="prog" aria-hidden="true">${A.stops.map((x,i)=>`<i class="${i<n-1?'d':i===n-1?'c':''}"></i>`).join('')}</div>`;
  const st=k==='out'?`<div class="box" style="background:var(--warnbg);margin-top:10px"><b class="w">留守の見込み</b>です。渡せなければ「不在だった」を押してください。</div>`:'';
  if(!A.arrived)return `<div class="scr">${band()}${head}${prog}
  <div class="ncard"><div class="s">次の配達先（${hm(t)}ごろ着く見込み）</div><div class="nname">${s.name}</div><div style="font-size:1.12em">${s.addr}</div>
  <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${stamp(k)}<span class="chip s">${winTxt(s)}</span></div>${st}</div>
  <div style="font-weight:700;margin:14px 0 6px">着く前に</div>${notes(s)}
  <button class="btn line" data-a="speak" style="margin-top:12px">${I.speak}読み上げる</button>
  <p class="s" style="margin-top:10px">運転中は画面を操作しないでください。車を停めてから下のボタンを押します。</p></div>
  <div class="bar stack"><button class="btn fill big" data-a="arrive">車を停めた</button><button class="btn txt" data-a="go" data-v="nlist" style="margin:0 auto">${I.list}ほかの配達先を見る</button></div>`;
  return `<div class="scr">${band()}${head}${prog}
  <div class="ncard"><div class="nname">${s.name}</div><div style="font-size:1.12em">${s.addr}</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${stamp(k)}</div>
  ${s.walk?`<div class="nt" style="margin-top:10px">${I.walk}<span>${s.walk}</span></div>`:''}
  ${k==='oki'?'<div class="box" style="background:var(--pribg);margin-top:10px">受取人が「置き配」を選んでいます。玄関の前に置いてください。</div>':''}</div>
  <p style="margin:16px 0 0;text-align:center;font-weight:700">${k==='oki'?'置けましたか？':'渡せましたか？'}</p></div>
  <div class="bar stack"><button class="btn fill big" data-a="ndone" data-v="ok">${I.okw}${k==='oki'?'置いた':'渡せた'}</button><button class="btn line big" data-a="ndone" data-v="ng">不在だった</button><button class="btn txt" data-a="unarrive" style="margin:0 auto">もどる</button></div>`;
},
nlist(){const L=left();let t=A.clock;
  return `<div class="scr">${top('このあとの配達先')}<p class="s" style="margin:0 0 8px">順番は、留守の見込みが少なくなるように並べてあります。</p>
  <ol class="olist">${L.map((s,i)=>{const r=`<li><span class="no">${i+1}</span><span style="flex:1">${hm(t)}ごろ ${s.name}<br><span class="s">${s.addr}${s.alley?'　<b class="w" style="white-space:nowrap">細い道</b>':''}</span></span>${stamp(status(s,t),true)}</li>`;t+=STEP;return r}).join('')}</ol>
  <div class="mv sm" style="margin-top:12px">${I.moon}<span>夜の便へ：${MOVED.name}（受取人が ${MOVED.to} に変更）</span></div></div>
  <div class="bar"><button class="btn fill big" data-a="back">次の1件にもどる</button></div>`;
},
sug(){
  const cur=left(),now=stats(cur),sorder=sugOrder(),sg=stats(sorder);
  const col=(t,s,o)=>`<div class="cmp ${o?'on':''}"><div style="font-weight:700">${t}</div><div class="s">留守の見込み</div><div class="num ${s.out?'w':'g'}">${s.out}<small>件</small></div><div class="s">終わる見込み</div><div class="num" style="font-size:1.3em">${hm(s.end)}</div></div>`;
  let t=A.clock;
  const lst=sorder.map((s,i)=>{const k=status(s,t);const was=cur.indexOf(s);const r=`<li><span class="no">${i+1}</span><span style="flex:1">${hm(t)}ごろ ${s.name}${was!==i?` <span class="s">（いまは${was+1}番め）</span>`:''}</span>${stamp(k,true)}</li>`;t+=STEP;return r}).join('');
  return `<div class="scr">${top('順番の提案')}
  <div class="row" style="gap:10px;align-items:stretch">${col('いまの順番',now,false)}${col('提案の順番',sg,true)}</div>
  <p style="margin:12px 0 6px"><b>高橋 様を先に、鈴木 様をあとに</b>回すと、どちらも在宅の見込みの時間に着きます。</p>
  <ol class="olist">${lst}</ol>
  <p class="s" style="margin-top:10px">提案は留守の見込みだけを見ています。道の混み具合・走る道のりは考えていません（1件20分の仮の計算）。</p></div>
  <div class="bar stack"><button class="btn fill big" data-a="takesug">提案の順番にする</button><button class="btn line" data-a="back">いまの順番のまま</button></div>`;
},
stop(){
  const s=A.stops.find(x=>x.id===A.cur);const t=eta(s);const k=status(s,t);const i=left().indexOf(s);
  const note=k==='oki'?'受取人が帰宅あわせで「置き配」を選びました。':k==='none'?'この家は帰宅あわせを使っていないので、在宅の見込みはありません。':k==='out'?`着く見込みの ${hm(t)} は<b>留守の見込み</b>です。`:`着く見込みの ${hm(t)} は在宅の見込みです。`;
  return `<div class="scr">${top(`${i+1}番め　${s.name}`)}
  <div class="s">${s.addr}　${winTxt(s)}</div>
  <div style="margin:10px 0">${stamp(k)}</div>
  <div class="box" style="background:${k==='out'?'var(--warnbg)':k==='in'?'var(--okbg)':'#f1ede6'}">${note}</div>
  ${s.home&&k!=='oki'?`<div style="font-weight:700;margin:16px 0 6px">きょうの在宅の見込み</div>${dayBar(s)}`:''}
  <p class="s" style="margin-top:12px">出しているのは時間帯だけです。理由やふだんの記録は、ドライバーには送られません。</p></div>
  <div class="bar stack"><div class="row"><button class="btn fill" data-a="done" data-v="ok" style="min-height:56px">${I.okw}渡せた</button><button class="btn line" data-a="done" data-v="ng" style="min-height:56px">不在だった</button></div>
  ${i<left().length-1?`<button class="btn line" data-a="last">最後に回す</button>`:''}</div>`;
},
set(){const seg=(lab,items)=>`<div style="font-weight:700;margin:16px 0 8px">${lab}</div><div class="row" role="radiogroup" aria-label="${lab}">${items}</div>`;
  const rb=(on,txt,attr)=>`<button class="btn ${on?'fill':'line'}" role="radio" aria-checked="${on}" ${attr} style="flex:1 1 0;white-space:nowrap;padding:0 4px">${on?'✓ ':''}${txt}</button>`;
  return `<div class="scr">${top('設定')}
  ${seg('画面の切り替え',rb(false,'利用者用','data-a="touser"')+rb(true,'配送業者用',''))}
  <p class="s" style="margin:6px 0 0">試作の見本として、2つの画面を行き来できます。</p>
  ${seg('表示',Object.entries(WHO).map(([k,l])=>rb(A.who===k,l,`data-a="who2" data-v="${k}"`)).join(''))}
  <p class="s" style="margin:6px 0 0">${A.who==='new'?'新人向け：1件ずつ案内し、道の注意と停める場所を出します。':'ベテラン向け：一覧で手早く。順番は自分で決めます。'}</p>
  ${seg('文字の大きさ',[['標準',16],['大きい',18],['特大',21]].map(([l,v])=>rb(A.fs===v,l,`data-a="fs" data-v="${v}"`)).join(''))}
  <button class="btn line" data-a="reset" style="margin-top:20px">試作を最初の状態に戻す</button></div>
  <div class="bar"><button class="btn fill big" data-a="back">配達の画面にもどる</button></div>`;
},
end(){
  const ok=A.stops.filter(s=>s.done==='ok').length,ng=A.stops.filter(s=>s.done==='ng').length;
  return `<div class="scr">${band()}<div class="ocard" style="margin-top:16px"><div class="hd g">${I.ok}午後の便が終わりました</div>
  <div class="row" style="justify-content:space-around;margin-top:12px"><div><div class="s">渡せた</div><div class="num g">${ok}<small>件</small></div></div><div><div class="s">不在</div><div class="num ${ng?'w':''}">${ng}<small>件</small></div></div></div></div>
  <div class="card" style="margin-top:14px"><b>帰宅あわせで、前もって動かせた荷物</b>
  <ul class="elist"><li>受取人が時間を変えた：1件（${MOVED.name} → 夜の便）</li><li>受取人が置き配にした：1件（佐藤 様）</li><li>順番を変えて留守の見込みを避けた：${A.sug?'あり':'なし'}</li>${A.evented?'<li>受取人の知らせで順番を変えた：1件（渡辺 様）</li>':''}</ul>
  <p class="s" style="margin:8px 0 0">件数は試作の中だけの数です。本当に再配達が減るかは、まだ確かめていません。</p></div>
  <div class="box" style="background:#f1ede6;margin-top:14px;display:flex;gap:8px">${I.eyeoff}<span>配達が終わったので、きょうの在宅の見込みは見られなくなりました。</span></div></div>
  <div class="bar stack"><button class="btn line" data-a="go" data-v="set">${I.gear}設定</button><button class="btn line" data-a="reset">試作を最初の状態に戻す</button></div>`;
}};
const sheets={
// ベテラン：自分で選ぶ
event(){const s=A.stops.find(x=>x.id==='s7');const i=left().indexOf(s);
  return `<div class="hd" style="justify-content:flex-start;color:var(--pri)">${I.bell}受取人からの知らせ</div>
  <p style="margin:8px 0 0"><b>${s.name}（${s.addr}）</b>は、きょうは<b>16時まで家にいない</b>そうです。</p>
  <p class="s" style="margin:4px 0 0">受取人が帰宅あわせの「いつもと違う日」で知らせました。いまの順番だと ${i+1}番めです。</p>
  <div class="stack" style="margin-top:14px"><button class="btn fill big" data-a="evlast">${s.name}を最後に回す</button><button class="btn line" data-a="close">このまま行く</button></div>`},
// 新人：もう変えてあることを知らせる（選ばせない）
eventn(){const s=A.stops.find(x=>x.id==='s7');
  return `<div class="hd" style="justify-content:flex-start;color:var(--pri)">${I.bell}順番を変えました</div>
  <p style="margin:8px 0 0"><b>${s.name}</b>は16時まで家にいない、と受取人から知らせがありました。<b>最後に回しました。</b></p>
  <p class="s" style="margin:4px 0 0">次の配達先は変わりません。そのまま進んでください。</p>
  <div class="stack" style="margin-top:14px"><button class="btn fill big" data-a="close">わかった</button><button class="btn txt" data-a="evundo" style="margin:0 auto">元の順番にもどす</button></div>`}
};
function render(){
  const k=A.stack[A.stack.length-1];
  ph.style.setProperty('--fs',A.fs+'px');
  ph.innerHTML='<div class="sb">'+hm(A.clock)+'</div>'+S[k]()+
   (A.toast?`<div class="toast" role="status"><span style="flex:1">${A.toast[0]}</span>${A.toast[1]?'<button data-a="undo">元にもどす</button>':''}</div>`:'')+
   (A.sheet?`<div class="sheetbg" data-a="close"></div><div class="sheet" role="dialog" aria-label="${A.sheet==='menu'?'メニュー':'受取人からの知らせ'}">${sheets[A.sheet]()}</div>`:'');
  const bar=ph.querySelector('.bar'),tt=ph.querySelector('.toast');if(bar&&tt)tt.style.bottom=(bar.offsetHeight+8)+'px';else if(tt)tt.style.bottom='12px';
  const sc=ph.querySelector('.scr');if(sc&&A.top){sc.scrollTop=0;A.top=false}
}
let undoFn=null,tmr;
const toast=(m,u)=>{A.toast=[m,!!u];undoFn=u||null;clearTimeout(tmr);tmr=setTimeout(()=>{A.toast=null;undoFn=null;render()},6000)};
const snap=()=>JSON.stringify({stops:A.stops,clock:A.clock,sug:A.sug,evented:A.evented,arrived:A.arrived});
const restore=j=>{Object.assign(A,JSON.parse(j))};
const homeOf=()=>A.who==='new'?'next':'home';
const moveLast=id=>{const s=A.stops.find(x=>x.id===id);A.stops=A.stops.filter(x=>x!==s).concat([s]);return s};
function finish(s,v){
  const s0=snap();s.done=v;A.stops=A.stops.filter(x=>x.done).concat(A.stops.filter(x=>!x.done));A.clock+=STEP;A.arrived=false;A.stack=[homeOf()];A.top=true;
  toast(v==='ok'?`${s.name}：${s.chg==='置き配'?'置いた':'渡せた'}、と記録しました`:`${s.name}：不在だった、と記録しました`,()=>restore(s0));
  const w=A.stops.find(x=>x.id==='s7'&&!x.done);
  if(!A.evented&&w){A.evented=true;w.home=[[16,24]];
    if(A.who==='new'){moveLast('s7');A.sheet='eventn';A.toast=null;say('順番を変えました。渡辺さまは十六時まで留守なので、最後に回しました。')}
    else A.sheet='event'}
}
ph.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v;
  if(a==='who'){A.who=v}
  else if(a==='touser'){location.href='./';return}
  else if(a==='who2'){const ch=A.who!==v;A.who=v;A.sheet=null;A.sort=false;if(ch)A.arrived=false;A.stack=[homeOf(),'set'];if(v==='new'&&!A.sug){A.stops=A.stops.filter(s=>s.done).concat(sugOrder());A.sug=true}}
  else if(a==='start'){if(!A.who)return;A.stack=[homeOf()];
    if(A.who==='new'){A.stops=sugOrder();A.sug=true}}
  else if(a==='go'){A.stack.push(v);A.top=true}
  else if(a==='back'){A.stack.pop();if(!A.stack.length)A.stack=[homeOf()]}
  else if(a==='open'){A.cur=v;A.stack.push('stop');A.top=true}
  else if(a==='takesug'){const s0=snap();A.stops=A.stops.filter(s=>s.done).concat(sugOrder());A.sug=true;A.stack=[homeOf()];toast('提案の順番にしました',()=>restore(s0))}
  else if(a==='last'){const s0=snap();const s=moveLast(A.cur);A.stack.pop();toast(`${s.name}を最後に回しました`,()=>restore(s0))}
  else if(a==='done'){finish(A.stops.find(x=>x.id===A.cur),v)}
  else if(a==='vdone'||a==='ndone'){finish(left()[0],v)}
  else if(a==='qok'){finish(A.stops.find(x=>x.id===v),'ok')}
  else if(a==='arrive'){A.arrived=true;A.top=true}
  else if(a==='unarrive'){A.arrived=false}
  else if(a==='speak'){if(!say(speakText(left()[0])))toast('この端末では読み上げを使えません')}
  else if(a==='sort'){A.sort=true}
  else if(a==='sortend'){A.sort=false}
  else if(a==='up'||a==='dn'){const L=left(),i=L.findIndex(x=>x.id===v),j=a==='up'?i-1:i+1;if(j>=0&&j<L.length){[L[i],L[j]]=[L[j],L[i]];A.stops=A.stops.filter(s=>s.done).concat(L)}}
  else if(a==='evlast'){const s=moveLast('s7');A.sheet=null;toast(`${s.name}を最後に回しました`)}
  else if(a==='evundo'){const s=A.stops.find(x=>x.id==='s7');const L=left().filter(x=>x!==s);const ord=SUGGEST.filter(id=>id==='s7'||L.some(x=>x.id===id));L.splice(Math.min(ord.indexOf('s7'),L.length),0,s);A.stops=A.stops.filter(x=>x.done).concat(L);A.sheet=null;toast('元の順番にもどしました')}
  else if(a==='menu'){A.sheet='menu'}
  else if(a==='close'){A.sheet=null}
  else if(a==='fs'){A.fs=+v}
  else if(a==='reset'){try{speechSynthesis.cancel()}catch(_){}A=fresh()}
  else if(a==='undo'){if(undoFn)undoFn();A.toast=null;undoFn=null;clearTimeout(tmr)}
  render();
});
render();
}
