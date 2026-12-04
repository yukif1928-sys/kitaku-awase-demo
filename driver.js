// 帰宅あわせ 試作B（配送業者用）— ドライバーが、きょうの配達先の「在宅の見込み」を見て回る順番を決める画面
// 名前・住所・時刻・在宅の見込み・件数はすべて仮のデータ。配送会社のシステム・地図・利用者のアプリにはつながっていない
{
const I={
warn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3z" fill="currentColor"/><path d="M11 10h2v5h-2zm0 6.5h2v2h-2z" fill="#fff"/></svg>',
ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7 12 3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
wait:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/></svg>',
box:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>',
truck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h12v10H2zM14 9h4l3 4v3h-7z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="18" r="2" fill="currentColor"/><circle cx="17" cy="18" r="2" fill="currentColor"/></svg>',
lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
swap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v14M3 14l4 4 4-4M17 20V6M13 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 21h4" stroke="currentColor" stroke-width="2"/></svg>',
moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z" fill="currentColor"/></svg>',
eyeoff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="2"/></svg>',
menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.5"/></svg>'
};
// 配達先（仮）。home=在宅の見込みの時間帯（時）。win=時間指定。user=帰宅あわせの利用者か
const STOPS0=[
 {id:'s2',name:'鈴木 様',addr:'平成2丁目 4-8（一戸建て）',win:[14,16],home:[[15,24]],user:true},
 {id:'s1',name:'田中 様',addr:'グリーンハイツ 102',win:null,home:[[9,22]],user:true},
 {id:'s3',name:'佐藤 様',addr:'サンハイム 205',win:null,home:[],user:true,chg:'置き配'},
 {id:'s7',name:'渡辺 様',addr:'ハイツ平成 203',win:null,home:[[13,17]],user:true},
 {id:'s4',name:'高橋 様',addr:'コーポ平成 301',win:null,home:[[0,14.5],[19,24]],user:true},
 {id:'s5',name:'伊藤 様',addr:'平成1丁目 2-15（一戸建て）',win:null,home:null,user:false},
 {id:'s8',name:'山本 様',addr:'平成3丁目 7-1（一戸建て）',win:[14,16],home:[[14,24]],user:true}];
// 受取人が帰宅あわせ（試作A）で時間を変えたため、夜の便へ移った荷物
const MOVED={name:'メゾン平成 301',from:'14〜16時',to:'19〜21時',trk:'4012-3456-7890'};
const SUGGEST=['s4','s1','s3','s7','s2','s5','s8'];
const START=14,STEP=20/60; // 14:00 に出発、1件 20分（仮）
const fresh=()=>({stack:['rule'],stops:STOPS0.map(s=>({...s,home:s.home&&s.home.map(x=>x.slice()),done:null})),cur:null,fs:16,toast:null,sheet:null,evented:false,sug:false});
let A=fresh();
const ph=document.getElementById('ph');
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const hm=h=>{const m=Math.round(h*60);return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
const left=()=>A.stops.filter(s=>!s.done);
const eta=s=>{const L=left();const i=L.indexOf(s);return i<0?null:A.clock+i*STEP};
A.clock=START;
function status(s,t){
  if(s.chg==='置き配')return 'oki';
  if(!s.user||!s.home)return 'none';
  return s.home.some(([a,b])=>t>=a&&t<b)?'in':'out';
}
const STAMP={in:['g',I.ok,'在宅の見込み'],out:['w',I.warn,'留守の見込み'],none:['s',I.wait,'予想なし'],oki:['p',I.box,'置き配（受取人が指定）']};
const stamp=k=>`<span class="chip ${STAMP[k][0]}">${STAMP[k][1]}${STAMP[k][2]}</span>`;
const winTxt=s=>s.win?`時間指定 ${s.win[0]}〜${s.win[1]}時`:'時間指定なし';
const lateWin=(s,t)=>s.win&&(t<s.win[0]||t>s.win[1]);
function stats(order){
  let t=A.clock,out=0,late=0;
  order.forEach(s=>{if(status(s,t)==='out')out++;if(lateWin(s,t))late++;t+=STEP});
  return {out,late,end:t};
}
const band=()=>`<div class="dband">${I.lock}<span>12月2日(水)の分だけ・保存不可</span><span style="margin-left:auto">K-0123</span></div>`;
const top=(title)=>`<div class="top"><button class="btn txt" data-a="back" style="width:auto">${I.back}戻る</button><span class="ttl" style="flex:1">${title}</span></div>`;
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
const S={
rule(){
  return `<div class="scr consent">${band()}<div style="margin-top:16px;color:var(--pri)">${I.truck.replace('<svg','<svg style="width:56px;height:56px"')}</div>
  <h2 style="font-size:1.4em;line-height:1.35;margin:8px 0 0">帰宅あわせ<br>配送業者用（試作B）</h2>
  <p class="s" style="margin:6px 0 0">かもめ運輸 平成営業所（見本）</p>
  <ul>
   <li>${I.ok}<span>見られるのは、<b>きょうの配達先の「在宅の見込み」だけ</b>です</span></li>
   <li>${I.eyeoff}<span>受取人の<b>行き先・理由・ふだんの記録は見られません</b></span></li>
   <li>${I.lock}<span>画面の<b>保存・コピー・共有はできません</b>。配達が終わると見られなくなります</span></li>
   <li>${I.wait}<span>帰宅あわせを使っていない家は「予想なし」と出ます</span></li>
  </ul></div>
  <div class="bar"><button class="btn fill big" data-a="start">わかりました。きょうの配達へ</button></div>`;
},
home(){
  const L=left(),st=stats(L),done=A.stops.filter(s=>s.done);
  if(!L.length){return S.end()}
  const head=`<div class="top"><span class="ttl">午後の便</span><button class="btn line" data-a="menu" style="width:auto;font-size:.94em;white-space:nowrap">${I.menu}メニュー</button></div>`;
  const sum=`<div class="card"><div class="row" style="justify-content:space-around;text-align:center">
   <div><div class="lbl">のこり</div><div class="num">${L.length}<small>件</small></div></div>
   <div><div class="lbl">留守見込み</div><div class="num ${st.out?'w':'g'}">${st.out}<small>件</small></div></div>
   <div><div class="lbl">終わる時刻</div><div class="num">${hm(st.end)}</div></div></div>
   ${st.out&&!A.sug?`<button class="btn fill" data-a="go" data-v="sug" style="margin-top:12px">${I.swap}順番の提案を見る</button>`:''}</div>`;
  const moved=`<div class="mv">${I.moon}<span><b>夜の便に移った荷物 1件</b><br><span class="s">${MOVED.name}：受取人が帰宅あわせで ${MOVED.from} → ${MOVED.to} に変更</span></span></div>`;
  let t=A.clock;
  const rows=L.map((s,i)=>{const k=status(s,t);const lt=lateWin(s,t);const r=`<button class="stop ${k==='out'?'is-out':''}" data-a="open" data-v="${s.id}">
   <span class="no">${i+1}</span><span style="flex:1;min-width:0"><span class="row" style="justify-content:space-between;flex-wrap:wrap;gap:4px"><b>${hm(t)}ごろ　${s.name}</b>${stamp(k)}</span>
   <span class="s" style="display:block">${s.addr}　${winTxt(s)}${lt?'　<b class="w">指定の時間外</b>':''}</span></span></button>`;t+=STEP;return r}).join('');
  return `<div class="scr">${band()}${head}${sum}${moved}<div class="s" style="margin:14px 0 6px">回る順番（押すとくわしく見られます）</div><div class="stack">${rows}</div>
  ${done.length?`<p class="s" style="margin-top:12px">配達ずみ ${done.length}件（在宅の見込みはもう見られません）</p>`:''}</div>`;
},
sug(){
  const cur=left(),now=stats(cur);
  const sorder=SUGGEST.map(id=>A.stops.find(s=>s.id===id)).filter(s=>!s.done);const sg=stats(sorder);
  const col=(t,s,o)=>`<div class="cmp ${o?'on':''}"><div style="font-weight:700">${t}</div><div class="s">留守の見込み</div><div class="num ${s.out?'w':'g'}">${s.out}<small>件</small></div><div class="s">終わる見込み</div><div class="num" style="font-size:1.3em">${hm(s.end)}</div></div>`;
  let t=A.clock;
  const lst=sorder.map((s,i)=>{const k=status(s,t);const was=cur.indexOf(s);const r=`<li><span class="no">${i+1}</span><span style="flex:1">${hm(t)}ごろ ${s.name}${was!==i?` <span class="s">（いまは${was+1}番め）</span>`:''}</span>${stamp(k)}</li>`;t+=STEP;return r}).join('');
  return `<div class="scr">${top('順番の提案')}
  <div class="row" style="gap:10px;align-items:stretch">${col('いまの順番',now,false)}${col('提案の順番',sg,true)}</div>
  <p style="margin:12px 0 6px"><b>高橋 様を先に、鈴木 様をあとに</b>回すと、どちらも在宅の見込みの時間に着きます。時間指定は守れます。</p>
  <ol class="olist">${lst}</ol>
  <p class="s" style="margin-top:10px">試作では、走る道のりと時間は考えていません（1件20分で計算した仮の値です）。</p></div>
  <div class="bar stack"><button class="btn fill big" data-a="takesug">提案の順番にする</button><button class="btn line" data-a="back">いまの順番のまま行く</button></div>`;
},
stop(){
  const s=A.stops.find(x=>x.id===A.cur);const t=eta(s);const k=status(s,t);const i=left().indexOf(s);
  const note=k==='oki'?'受取人が帰宅あわせで「置き配」を選びました。玄関の前に置いてください（試作の見本）。'
   :k==='none'?'この家は帰宅あわせを使っていないので、在宅の見込みはありません。'
   :k==='out'?`着く見込みの ${hm(t)} は<b>留守の見込み</b>です。`:`着く見込みの ${hm(t)} は在宅の見込みです。`;
  return `<div class="scr">${top(`${i+1}番め　${s.name}`)}
  <div class="s">${s.addr}　${winTxt(s)}</div>
  <div style="margin:10px 0">${stamp(k)}</div>
  <div class="box" style="background:${k==='out'?'var(--warnbg)':k==='in'?'var(--okbg)':'#f1ede6'}">${note}</div>
  ${s.home&&k!=='oki'?`<div style="font-weight:700;margin:16px 0 6px">きょうの在宅の見込み</div>${dayBar(s)}`:''}
  <p class="s" style="margin-top:12px">出しているのは時間帯だけです。理由やふだんの記録は、ドライバーには送られません。</p></div>
  <div class="bar stack"><div class="row"><button class="btn fill" data-a="done" data-v="ok" style="min-height:56px"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="m7 12 3.5 3.5L17 9" stroke="#1d4e89" stroke-width="2.5" fill="none"/></svg>渡せた</button><button class="btn line" data-a="done" data-v="ng" style="min-height:56px">不在だった</button></div>
  ${i<left().length-1?`<button class="btn line" data-a="last">最後に回す</button>`:''}</div>`;
},
end(){
  const ok=A.stops.filter(s=>s.done==='ok').length,ng=A.stops.filter(s=>s.done==='ng').length;
  return `<div class="scr">${band()}<div class="ocard" style="margin-top:16px"><div class="hd g">${I.ok}午後の便が終わりました</div>
  <div class="row" style="justify-content:space-around;margin-top:12px"><div><div class="s">渡せた</div><div class="num g">${ok}<small>件</small></div></div><div><div class="s">不在</div><div class="num ${ng?'w':''}">${ng}<small>件</small></div></div></div></div>
  <div class="card" style="margin-top:14px"><b>帰宅あわせで、前もって動かせた荷物</b>
  <ul class="elist"><li>受取人が時間を変えた：1件（${MOVED.name} → 夜の便）</li><li>受取人が置き配にした：1件（佐藤 様）</li><li>順番を変えて留守の見込みを避けた：${A.sug?'あり':'なし'}</li>${A.evented?'<li>受取人の知らせで順番を変えた：1件（渡辺 様）</li>':''}</ul>
  <p class="s" style="margin:8px 0 0">件数は試作の中だけの数です。本当に再配達が減るかは、まだ確かめていません。</p></div>
  <div class="box" style="background:#f1ede6;margin-top:14px;display:flex;gap:8px">${I.eyeoff}<span>配達が終わったので、きょうの在宅の見込みは見られなくなりました。</span></div></div>
  <div class="bar"><button class="btn line" data-a="reset">試作を最初の状態に戻す</button></div>`;
}};
const sheets={
menu(){return `<div class="row" style="justify-content:space-between"><b style="font-size:1.12em">メニュー</b><button class="btn txt" data-a="close">閉じる</button></div>
  <div style="font-weight:700;margin:8px 0">文字の大きさ</div>
  <div class="row" role="radiogroup" aria-label="文字の大きさ">${[['標準',16],['大きい',18],['特大',21]].map(([l,v])=>`<button class="btn ${A.fs===v?'fill':'line'}" role="radio" aria-checked="${A.fs===v}" data-a="fs" data-v="${v}" style="flex:1 1 0;white-space:nowrap;padding:0 4px">${A.fs===v?'✓ ':''}${l}</button>`).join('')}</div>
  <div class="stack" style="margin-top:14px"><a class="btn line" href="./" style="text-decoration:none">利用者用（試作A）を開く</a><button class="btn line" data-a="reset">試作を最初の状態に戻す</button></div>`},
event(){const s=A.stops.find(x=>x.id==='s7');const L=left();const i=L.indexOf(s);
  return `<div class="hd" style="justify-content:flex-start;color:var(--pri)">${I.bell}受取人からの知らせ</div>
  <p style="margin:8px 0 0"><b>${s.name}（${s.addr}）</b>は、きょうは<b>16時まで家にいない</b>そうです。</p>
  <p class="s" style="margin:4px 0 0">受取人が帰宅あわせの「いつもと違う日」で知らせました。いまの順番だと ${i+1}番めで、留守の見込みです。</p>
  <div class="stack" style="margin-top:14px"><button class="btn fill big" data-a="evlast">${s.name}を最後に回す</button><button class="btn line" data-a="close">このまま行く</button></div>`}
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
const snap=()=>JSON.stringify({stops:A.stops,clock:A.clock,sug:A.sug,evented:A.evented});
const restore=j=>{const o=JSON.parse(j);Object.assign(A,o)};
ph.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
  if(a==='start'){A.stack=['home']}
  else if(a==='go'){A.stack.push(v);A.top=true}
  else if(a==='back'){A.stack.pop();if(!A.stack.length)A.stack=['home']}
  else if(a==='open'){A.cur=v;A.stack.push('stop');A.top=true}
  else if(a==='takesug'){const s0=snap();const keep=A.stops.filter(s=>s.done);const ord=SUGGEST.map(id=>A.stops.find(s=>s.id===id)).filter(s=>!s.done);A.stops=keep.concat(ord);A.sug=true;A.stack=['home'];toast('提案の順番にしました',()=>restore(s0))}
  else if(a==='last'){const s0=snap();const s=A.stops.find(x=>x.id===A.cur);A.stops=A.stops.filter(x=>x!==s).concat([s]);A.stack.pop();toast(`${s.name}を最後に回しました`,()=>restore(s0))}
  else if(a==='done'){const s0=snap();const s=A.stops.find(x=>x.id===A.cur);s.done=v;A.stops=A.stops.filter(x=>x.done).concat(A.stops.filter(x=>!x.done));A.clock+=STEP;A.stack=['home'];
    toast(v==='ok'?`${s.name}：渡せた、と記録しました`:`${s.name}：不在だった、と記録しました`,()=>restore(s0));
    if(!A.evented&&A.stops.find(x=>x.id==='s7'&&!x.done)){A.evented=true;A.stops.find(x=>x.id==='s7').home=[[16,24]];A.sheet='event'}}
  else if(a==='evlast'){const s=A.stops.find(x=>x.id==='s7');A.stops=A.stops.filter(x=>x!==s).concat([s]);A.sheet=null;toast(`${s.name}を最後に回しました`)}
  else if(a==='menu'){A.sheet='menu'}
  else if(a==='close'){A.sheet=null}
  else if(a==='fs'){A.fs=+v}
  else if(a==='reset'){A=fresh();A.clock=START}
  else if(a==='undo'){if(undoFn)undoFn();A.toast=null;undoFn=null;clearTimeout(tmr)}
  render();
});
render();
}
