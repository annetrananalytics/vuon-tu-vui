{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`), own=(o,k)=>o&&Object.hasOwn(o,k)?o[k]:null;
const pickOne=a=>a[Math.random()*a.length|0], shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const fl=b=>`<svg viewBox="0 0 32 32" aria-hidden="true">${b}</svg>`, em=k=>fl(PICS[k]);
const line=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={ok:line('<path d="M4 12.5l5.5 5.5L20 6.5"/>'),color:line('<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>'),play:line('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),home:line('<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5"/>'),next:line('<path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"/>'),ear:line('<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
 star:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5.2 10.9 12 1.6-8.8 8.2 2.2 11.8L20 29.7 9.4 35.5l2.2-11.8L2.8 15.5l12-1.6z" fill="#ffc928" stroke="#2b1c52" stroke-width="2.500" stroke-linejoin="round"/></svg>'};

/* ---------- Từ vựng ---------- */
const NUM='one two three four five six seven eight nine ten'.split(' '), OKW=/^[a-z]+( [a-z]+)*$/;
const BASE=TOPICS.map(t=>({id:t.id,level:t.level,name:t.name,words:t.words.trim().split('\n').map(l=>{const[w,vi,ic]=l.split('|').map(x=>x.trim());return{w:w.toLowerCase(),vi:vi||'',ic:ic||''}}).filter(x=>OKW.test(x.w))}));
let TP=[],W={},ICONS=null;
function build(){TP=[...BASE,...P.cu.map(t=>({...t,cu:1}))].map(t=>({...t,ws:t.words.map(x=>x.w)}));W={};TP.forEach(t=>t.words.forEach(x=>W[x.w]??={...x,t:t.id}))}
const I=w=>own(W,w)||{w,vi:own(FARMWORDS,w)||'',ic:''}, LV=l=>LEVELS[l]||'Cấp '+l;
const topic=id=>TP.find(t=>t.id===id), levelWords=()=>[...new Set(TP.filter(t=>t.level===P.lvl).flatMap(t=>t.ws))];
const loadIcons=()=>ICONS?Promise.resolve():fetch('icons.json?v=1').then(r=>r.json()).then(j=>{ICONS=j}).catch(()=>{});
const draw=(ic,vi)=>{const b=own(PICS,ic)||own(ICONS,ic);return b?fl(b):`<span class="txt">${esc(vi)}</span>`};
function pic(w,c){if(own(ART,w))return svg(ART[w][1],c||ART[w][0]);if(own(HEX,w)&&W[w]?.t==='colors')return splat(HEX[w]);
 const n=NUM.indexOf(w)+1;if(n)return`<svg viewBox="0 0 120 120" aria-hidden="true"><text x="60" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="84" fill="#d92f1f">${n}</text>${Array.from({length:n},(_,i)=>{const r=n>5?5:n,row=i/5|0,inrow=row?n-5:r;return`<circle cx="${60+((i%5)-(inrow-1)/2)*20}" cy="${90+row*18}" r="7" fill="#1b5fd9"/>`}).join('')}</svg>`;
 const f=FARM.find(f=>f[1]===w);if(!own(W,w)&&f)return FARMART[f[6]]||em(f[6]);return draw(W[w]?.ic,W[w]?.vi||w)}
/* Hai từ trùng hình hoặc trùng nghĩa thì không được nằm chung một câu hỏi */
const same=(a,b)=>a===b||I(a).vi===I(b).vi||!!I(a).ic&&I(a).ic===I(b).ic, apart=(ws,has=[])=>{const o=[...has];ws.forEach(w=>o.some(x=>same(x,w))||o.push(w));return o};
const capt=w=>I(w).vi&&(own(PICS,I(w).ic)||own(ICONS,I(w).ic)||own(ART,w)||own(HEX,w))?`<small class="cap">${esc(I(w).vi)}</small>`:'';
const marked=w=>w.replace(/igh|tch|ch|sh|th|ph|wh|ck|ng|nk|ee|ea|oo|ou|ow|ai|ay|oa|ar|er|ir|or|ur|ll|ss|ff|ue/g,'<u>$&</u>');

/* ---------- Tiến độ: ghi ngay trên máy, gom lại rồi mới gửi lên mạng ---------- */
const VER=3, CHO=45e3;
const ls={get(k){try{return JSON.parse(localStorage.getItem('vtv:'+k))}catch{return null}},set(k,v){try{localStorage.setItem('vtv:'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('vtv:'+k)}catch{}}};
let MAY=ls.get('may');if(!/^[a-z0-9]{6}$/.test(MAY||'')){MAY=Math.random().toString(36).slice(2,8).padEnd(6,'0');ls.set('may',MAY)}
let P=LUU.fresh(MAY),who=null,cloud=null,net='',rev=0,sent=0,last=0,timer=0,syncing=null;
build();
const S=w=>P.w[w]??={lv:0,iv:0,due:0,ok:0,bad:0,t:0,miss:[]};
function save(set){if(!who)return;if(set)P.st=Date.now();P.mail=P.name&&who.email||'';rev++;ls.set(who.key,LUU.pack(P));if(who.uid&&!timer)timer=setTimeout(sync,CHO)}
const status=x=>{net=x;const n=$('net');if(!n)return;n.hidden=!x||x==='ok';n.textContent={off:'Đang mất mạng, tiến độ giữ trên máy này',deny:'Email này chưa được phép lưu lên mạng',err:'Chưa gửi được tiến độ, app sẽ thử lại'}[x]||''};
/* Đọc bản trên mạng, gộp vào bản trên máy, gửi phần còn khác */
function sync(){clearTimeout(timer);timer=0;if(!who?.uid||!cloud)return Promise.resolve(false);if(syncing)return syncing;const me=who,at=rev;
 return syncing=(async()=>{try{const raw=await cloud.pull(me.uid);if(who!==me)return false;const before=JSON.stringify(LUU.pack(P));let rep=false,base=raw;
   if(raw){const R=LUU.open(raw,MAY);rep=R.wiped<P.wiped;LUU.merge(P,R);if(rep)base=null}
   const now=LUU.pack(P),out=LUU.diff(base,now);if(raw||P.name||P.wiped){if(out)await cloud.push(me.uid,rep||!raw?now:out,rep||!raw)}
   if(who!==me)return false;ls.set(me.key,LUU.pack(P));if(rev===at)sent=rev;last=Date.now();status('ok');
   if(JSON.stringify(now)!==before){build();if(P.cu.length)await loadIcons();if(!$('home').hidden)home();else if(!$('mum').hidden)mum(1)}
   return true}catch(e){console.warn(e);if(who===me)status(e?.code==='permission-denied'?'deny':navigator.onLine===false||/unavailable|network|fetch/i.test(e?.code+' '+e?.message)?'off':'err');if(who===me&&net!=='deny'&&!timer)timer=setTimeout(sync,CHO);return false}
  finally{syncing=null;if(who===me&&rev!==sent&&net==='ok'&&!timer)timer=setTimeout(sync,CHO)}})()}
const flush=()=>{if(rev!==sent&&net!=='deny')sync()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else if(who?.uid&&Date.now()-last>6e4)sync()});
addEventListener('pagehide',flush);addEventListener('online',()=>who?.uid&&sync());addEventListener('offline',()=>who?.uid&&status('off'));
const DAYS=[1,3,7,14,30], inDays=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return +d};
/* res: 2 đúng ngay, 1 đúng lần hai, 0 cần học lại */
let lastQ=0;const used=()=>{const t=Date.now(),g=(t-lastQ)/1e3;lastQ=t;LUU.mark(P,g<90?g:10)};
function grade(w,res){used();const s=S(w),due=s.due<=Date.now();s.t=Date.now();
 if(res){P.pts++;s.ok++}else s.bad++;
 if(s.lv===6){if(res===2){if(due){s.iv=Math.min(4,s.iv+1);s.due=inDays(DAYS[s.iv])}}else if(res===1)s.due=inDays(1);else s.lv=4}
 else if(res===2){s.lv++;if(s.lv===6){s.iv=0;s.due=inDays(1)}}
 else if(!res)s.lv=Math.max(1,s.lv-1);
 save()}
const FULL=STEP.at(-1), IDX=(p=P.pts)=>Math.floor(p/FULL), IN=(p=P.pts)=>p%FULL, STAGE=(p=P.pts)=>STEP.filter(s=>IN(p)>=s).length-1;
const petName=(i=IDX())=>PETS[i%PETS.length], pet=(i=IDX(),s=i<IDX()?5:STAGE())=>petArt(s,PETC[(P.col[i]??i)%PETC.length],i);
const levelDone=l=>{const w=TP.filter(t=>t.level===l).flatMap(t=>t.ws);return w.length>0&&w.every(x=>P.w[x]?.lv===6)}, levels=()=>[...new Set(TP.map(t=>t.level))].sort((a,b)=>a-b);

/* ---------- Âm thanh: mọi tiếng được tải và giải mã sẵn, bấm là phát ngay ---------- */
let ac=null;try{ac=new AudioContext({latencyHint:'interactive'})}catch{}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
const wake=()=>{if(ac&&ac.state!=='running')ac.resume().catch(()=>{})};
const B={};
async function load(k){try{const a=await(await fetch(k+'.mp3?v=1')).arrayBuffer();B[k]=await new OfflineAudioContext(1,1,24000).decodeAudioData(a)}catch{return false}return true}
load('clap');load('cheer');
/* Giọng đọc nằm trong 4 gói: 0 lời khen và câu, 1 đến 3 theo chặng. Mỗi từ chỉ giải mã khi cần nên máy yếu vẫn chạy được */
const G={},D=new Map;
const pack=k=>G[k]??=fetch(`giong-${k}.bin?v=3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{delete G[k];return null});
function voice(t){const c=own(VOICE,t);if(!c)return null;const h=D.get(t);if(h){D.delete(t);D.set(t,h);return h}
 const p=pack(c[0]).then(b=>b&&new OfflineAudioContext(1,1,24000).decodeAudioData(b.slice(c[1],c[1]+c[2]))).catch(()=>null);p.then(x=>{x?p.buf=x:D.delete(t)});D.set(t,p);if(D.size>90)D.delete(D.keys().next().value);return p}
const warm=ws=>ws.forEach(voice);
pack(0).then(ok=>{if(!ok)$('note').hidden=false;warm(['Great job!','Awesome!','Well done!','You did it!','Super!'])});
const packs=()=>{const a=[1,2,3];a.sort((x,y)=>(y===P.lvl)-(x===P.lvl)||x-y);return a.reduce((p,k)=>p.then(()=>pack(k)),pack(0))};
function play(k,at=0,off=0,dur,g=1){const b=typeof k==='string'?B[k]:k;if(!ac||!b)return null;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;v.gain.value=g;s.connect(v).connect(ac.destination);s.start(ac.currentTime+at,off,dur??b.duration);return s}
let talking=[],ven=null,turn=0;
const loadV=()=>{const v=(self.speechSynthesis?.getVoices()||[]).filter(x=>/^en/i.test(x.lang)),us=v.filter(x=>/US/i.test(x.lang));ven=us.find(x=>x.localService)||us[0]||v[0]||null};
loadV();self.speechSynthesis?.addEventListener?.('voiceschanged',loadV);
function hush(){turn++;talking.forEach(s=>{try{s.stop()}catch{}});talking=[];if(self.speechSynthesis?.speaking)speechSynthesis.cancel()}
function say(list,slow){list=[].concat(list);hush();wake();const me=turn,ps=list.map(t=>slow&&voice('~'+t)||voice(t));
 const go=bufs=>{if(me!==turn)return;let at=0;for(let i=0;i<list.length;i++){const b=bufs[i];
  if(b){const s=play(b,at);if(s)talking.push(s);at+=b.duration+.12}
  else if(ven){const u=new SpeechSynthesisUtterance(list[i]);u.voice=ven;u.lang=ven.lang;u.rate=slow?.5:.85;const rest=list.slice(i+1);u.onend=()=>{if(rest.length&&now===u&&me===turn)say(rest)};now=u;speechSynthesis.speak(u);return}}};
 ps.every(p=>!p||p.buf)?go(ps.map(p=>p?.buf)):Promise.all(ps).then(go)}
let now=null;
function tone(f,t=0,d=.16,g=.12,type='triangle'){if(!ac||!P.snd)return;const o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v).connect(ac.destination);o.start(n);o.stop(n+d)}
document.addEventListener('pointerdown',e=>{wake();const b=e.target.closest('button,[data-say]');if(!b||b.disabled)return;const d=b.dataset;if(d.say)say(d.say);else if(d.slow)say(d.slow,true);else if(!b.closest('#stage'))tone(520,0,.07,.07)},true);
document.addEventListener('click',e=>{if(e.detail)return;const d=e.target.closest('[data-say],[data-slow]')?.dataset;if(d)say(d.say||d.slow,!d.say)});
for(const k of['keydown','pointerup','touchend','click'])document.addEventListener(k,wake,true);
function confetti(n=30){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=Object.values(HEX);for(let i=0;i<n;i++){const d=document.createElement('i');d.className='conf';d.style.cssText=`left:${Math.random()*100}vw;background:${c[i%8]};--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.4}s`;document.body.append(d);setTimeout(()=>d.remove(),3000)}}
const PRAISE=[['Great job!','Con giỏi quá!'],['Awesome!','Tuyệt vời!'],['Well done!','Làm tốt lắm!'],['You did it!','Con làm được rồi!'],['Super!','Siêu quá!']];
let streak=0;
function cheer(text,big){streak++;const p=pickOne(PRAISE);big||=streak%4===0;[523,659,784].forEach((f,i)=>tone(f,i*.07));if(P.snd)play(big?'cheer':'clap',0,0,undefined,big?.6:.5);if(big)confetti();say([text,p[0]]);return p[1]}
const oops=()=>{streak=0;tone(330,0,.16,.1,'sine');tone(262,.1,.22,.1,'sine')};

/* ---------- Khung chơi ---------- */
let onkey=null,after=null,run=0;
const show=id=>{['gate','home','play','mum','party'].forEach(x=>$(x).hidden=x!==id);scrollTo(0,0)};
const st=$('stage'), prog=x=>$('prog').style.width=x*100+'%';
$('quit').innerHTML=$('back').innerHTML=IC.home+'Về vườn';$('next').innerHTML='Tiếp tục'+IC.next;
function sheet(ok,title,sub,next){onkey=null;after=next;$('res').className='sheet '+(ok?'y':'n');$('rt').innerHTML=`<i>${em(ok?'party-popper':'puzzle-piece')}</i><div><b>${title}</b><span>${esc(sub)}</span></div>`;$('next').hidden=false}
function clear(){after=null;$('res').className='sheet';$('rt').innerHTML='';$('next').hidden=true}
const goNext=()=>{const f=after;if(!f)return;clear();f()};
$('next').onclick=goNext;
/* Bộ gõ tiếng Việt (Unikey) biến ow thành ơ, ee thành ê... nên đổi ngược lại */
const TM={'\u0301':'s','\u0300':'f','\u0309':'r','\u0303':'x','\u0323':'j'};
function letters(k){if(k==='đ'||k==='Đ')return'dd';const d=k.toLowerCase().normalize('NFD'),b=d[0];if(!/[a-z]/.test(b))return'';let r=b,t='';for(const c of d.slice(1)){if(c==='\u0302')r+=b;else if(c==='\u031b')r=b==='u'?'w':b+'w';else if(c==='\u0306')r+='w';else t+=TM[c]||''}return r+t}
document.addEventListener('keydown',e=>{if($('play').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
 if(after&&e.key==='Enter'){e.preventDefault();if(!e.repeat)goNext();return}
 if(!onkey)return;if(e.key==='Backspace'){e.preventDefault();onkey('<')}else if([...e.key].length===1){if(/\d/.test(e.key))onkey(e.key);else for(const c of letters(e.key))onkey?.(c)}});
const hear=(w,slow=true)=>`<div class="row"><button class="hear" data-say="${w}">${IC.ear}Nghe</button>${slow?`<button class="hear" data-slow="${w}">${em('turtle')}<span class="lg">Nghe chậm</span><span class="sm">Chậm</span></button>`:''}</div>`;
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s, mean=w=>I(w).vi?`${w} là ${I(w).vi}`:w;

/* Gõ chữ: 0 theo mẫu, 3 điền chữ thiếu, 4 xếp chữ, 5 tự gõ */
function spell(w,mode,done,title){
 const L=[...w],vow='aeiou',cur=L.map(c=>c===' '?' ':null),fix=L.map(c=>c===' '),good=L.map(()=>false);let tries=0,over=false,pool=null;
 const at=L.map((c,i)=>i).filter(i=>L[i]!==' ');
 if(mode===3){const vs=at.filter(i=>vow.includes(L[i])),first=pickOne(vs.length&&Math.random()<.65?vs:at),h=[first];if(at.length>4)h.push(pickOne(at.filter(i=>i!==first)));
  L.forEach((c,i)=>{if(!h.includes(i)){cur[i]=c;fix[i]=true}});const need=h.map(i=>L[i]),src=(vow.includes(L[first])?'aeiouy':'bcdfghklmnprstw').split('').filter(c=>!need.includes(c));
  pool=shuf([...need,...shuf(src).slice(0,2)]).map(c=>({c}))}
 if(mode===4){const a=at.map(i=>L[i]);let b=shuf(a),k=0;while(b.join()===a.join()&&k++<9)b=shuf(a);pool=b.map(c=>({c}))}
 warm([w,'~'+w]);const ask=title||{0:'Từ mới! Con gõ theo từng chữ nhé',3:'Chữ nào bị trốn mất?',4:'Xếp lại các chữ cho đúng',5:'Nghe rồi tự viết cả từ nhé'}[mode];
 st.innerHTML=`<h2>${ask}</h2><div class="row"><div class="pic">${pic(w)}${mode===0?'':capt(w)}</div><div class="side">${mode===0?`<div class="word en" style="--l:${w.length}">${marked(w)}</div><p>${esc(I(w).vi)}</p>`:''}${hear(w)}</div></div><div class="slots en" id="sl"></div><div id="pd"></div>`;
 const next=()=>cur.indexOf(null);
 const slots=()=>$('sl').innerHTML=L.map((c,i)=>`<b data-i="${i}" class="${c===' '?'gap':fix[i]?'fix':''} ${good[i]?'good':''} ${!cur[i]&&mode===0?'ghost':''} ${!over&&i===next()?'now':''} ${pool&&!cur[i]?'hole':''}">${cur[i]||(mode===0?c:'')}</b>`).join('');
 const pad=()=>$('pd').innerHTML=over?'':pool?`<div class="tray"><p><i>${em('backhand-index-pointing-down')}</i>${mode===3?'Bấm chọn chữ còn thiếu':'Bấm lần lượt từng chữ'}</p><div class="row">${pool.map((p,i)=>`<button class="tile en" data-p="${i}" ${p.used?'disabled':''}>${p.c}</button>`).join('')}</div></div>`:`<div class="pad en">${['qwertyuiop','asdfghjkl','zxcvbnm-'].map(r=>`<div>${[...r].map(c=>c==='-'?'<button data-c="-" aria-label="Xóa">←</button>':`<button data-c="${c}" ${vow.includes(c)?'class="v"':''}>${c}</button>`).join('')}</div>`).join('')}</div>`;
 const paint=()=>{slots();if(pool||over)pad()};
 const free=i=>{if(pool&&cur[i]){const p=pool.find(p=>p.used&&p.at===i);if(p)p.used=false}cur[i]=null};
 const put=(c,pi)=>{if(over)return;const i=next();if(i<0)return;
  if(mode===0&&c!==L[i]){tone(220,0,.08,.06);return shake($('sl'))}
  if(pool){const p=pi!=null?pool[pi]:pool.find(p=>!p.used&&p.c===c);if(!p||p.used)return;p.used=true;p.at=i}
  cur[i]=c;tone(440+i*50,0,.08,.1);paint();if(next()<0)check()};
 const check=()=>{const got=cur.join('');
  if(got===w){over=true;good.fill(true);paint();return done(tries?1:2)}
  tries++;if(mode>=4){const s=S(w);s.miss=[...s.miss.filter(m=>m!==got),got].slice(-3)}oops();
  if(tries>=2){over=true;L.forEach((c,i)=>{cur[i]=c;good[i]=true});paint();return done(0)}
  L.forEach((c,i)=>{if(cur[i]===c){if(!fix[i])good[i]=true}else free(i)});paint();shake($('sl'));say(w,true)};
 const key=c=>{if(over)return;if(c==='<'){for(let i=L.length-1;i>=0;i--)if(cur[i]&&!fix[i]&&!good[i]&&mode!==0){free(i);paint();break}}else if(/[a-z]/.test(c))put(c)};
 $('sl').onclick=e=>{const i=e.target.dataset.i;if(over||i==null||fix[i]||good[i]||mode===0)return;free(+i);paint()};
 $('pd').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.p!=null?put(pool[b.dataset.p].c,+b.dataset.p):key(b.dataset.c==='-'?'<':b.dataset.c)};
 onkey=key;slots();pad();say(w)}

/* Nhìn, che, viết: nhìn kỹ từ, tô đậm chỗ lần trước viết nhầm, che lại rồi viết từ trí nhớ */
function look(w,done){warm([w,'~'+w]);const m=(P.w[w]?.miss||[]).filter(x=>x!==w).at(-1)||'';
 st.innerHTML=`<h2>Nhìn kỹ, đọc từng chữ rồi che lại</h2><div class="row"><div class="pic">${pic(w)}${capt(w)}</div><div class="side"><div class="word en" style="--l:${w.length}">${m?[...w].map((c,i)=>c!==m[i]&&c!==' '?`<u>${c}</u>`:c).join(''):marked(w)}</div>${hear(w)}</div></div>${m?`<p>Lần trước con viết <b class="en">${m}</b>. Con để ý chữ màu đỏ nhé.</p>`:''}<button class="cta" id="cv">Con nhớ rồi, che lại</button>`;
 const go=()=>{after=onkey=null;spell(w,5,done,'Giờ con viết lại từ trí nhớ')};$('cv').onclick=go;after=go;say(w)}

/* Chọn đáp án: 1 nghe chọn chữ, 2 đọc chữ chọn hình */
function choose(w,mode,done,unsure){
 const n=mode===1?2:3,mates=TP.find(t=>t.ws.includes(w)).ws.filter(x=>x!==w),more=shuf(Object.keys(W).filter(x=>x!==w&&!mates.includes(x))),opts=shuf(apart([...shuf(mates),...more],[w]).slice(0,n+1));warm([w,'~'+w]);let tries=0,over=false;
 st.innerHTML=(mode===1?`<h2>Chữ nào là từ con nghe?</h2><div class="pic">${pic(w)}${capt(w)}</div>${hear(w)}`:`<h2>${unsure?'Con đã biết từ này chưa?':'Con đọc chữ rồi chọn hình'}</h2><div class="word en">${w}</div><div id="hint" style="visibility:hidden">${hear(w)}</div>`)
 +`<div class="row" id="op">${opts.map((o,i)=>`<button class="opt en ${mode===2?'img':''}" data-o="${o}" aria-label="${mode===2?'Hình '+(i+1):o}">${mode===2?pic(o)+capt(o):o}</button>`).join('')}</div>${unsure?'<button id="un">Con chưa biết từ này</button>':''}`;
 if(unsure)$('un').onclick=()=>{if(!over){over=true;unsure()}};
 const ans=b=>{if(!b||over||b.classList.contains('no'))return;
  if(b.dataset.o===w){over=true;b.classList.add('yes');return done(tries?1:2)}
  b.classList.add('no');shake(b);oops();tries++;
  if(tries>=2){over=true;$('op').querySelector(`[data-o="${w}"]`).classList.add('yes');return done(0)}
  if($('hint'))$('hint').style.visibility='';say(w,true)};
 $('op').onclick=e=>ans(e.target.closest('.opt'));
 onkey=c=>/[1-4]/.test(c)&&ans($('op').children[c-1]);
 if(mode===1)say(w);else hush()}

/* Từ mới: hỏi nhanh xem bé đã đọc hiểu chưa. Đọc được rồi thì vào thẳng phần viết, chưa biết thì học từ đầu */
function ask(w,cb){const s=S(w);if(!s.lv&&!s.t&&P.b)s.lv=[0,3,5][P.b];let probe=!s.lv&&!s.t;const lv=Math.min(5,s.lv),before=s.lv;
 const done=r=>{const was=P.pts;if(probe&&r===2)s.lv=2;grade(w,r);if(probe&&r<2){s.lv=0;save()}
  if(r){const p=cheer(w,S(w).lv===6&&before<6);sheet(1,S(w).lv===6&&before<6?'Con viết được từ này rồi!':p,mean(w)+(IDX()>IDX(was)?`. ${petName(IDX(was))} đội vương miện rồi!`:STAGE()>STAGE(was)?`. ${petName()} ${reward(STAGE(),IDX())} rồi!`:''),()=>cb(r))}
  else{say(w,true);sheet(0,'Gần được rồi!',mean(w)+'. Mình nhìn kỹ rồi lát nữa thử lại.',()=>cb(r))}};
 if(probe)return choose(w,2,done,()=>{probe=false;s.t=Date.now();save();spell(w,0,done)});
 lv===1||lv===2?choose(w,lv,done):lv===4?look(w,done):spell(w,lv===3&&s.bad%2?4:lv,done)}
let farm0=0;
function begin(){run++;farm0=wrote();streak=0;onkey=null;clear();show('play');prog(0);wake()}

const topicDone=t=>t.ws.length>0&&t.ws.every(w=>P.w[w]?.lv===6);
/* Bài nên học tiếp: trong cấp đang chọn trước, hết thì qua cấp sau */
function nextTopic(){for(const l of[P.lvl,...levels().filter(l=>l>P.lvl),...levels().filter(l=>l<P.lvl)]){const left=TP.filter(t=>t.level===l&&!topicDone(t)),t=left.find(t=>t.ws.some(w=>P.w[w]?.lv>0))||left[0];if(t)return t}return null}
function lesson(tid){begin();const me=topic(tid).ws,t0=Date.now();
 const rev=shuf(Object.keys(W).filter(w=>P.w[w]?.lv===6&&S(w).due<=t0)).slice(0,3);
 const act=me.filter(w=>S(w).lv<6).sort((a,b)=>(S(b).lv>0)-(S(a).lv>0)).slice(0,P.n);
 let q=[...rev];for(let r=0;r<(P.b?3:4);r++){let a=shuf(act);if(a.length>1&&a[0]===q.at(-1))a.push(a.shift());q.push(...a)}
 if(!act.length)q.push(...shuf(me.filter(w=>!rev.includes(w))).slice(0,6));
 const start=P.pts,again=new Set,T=topic(tid),lvl=T.level,had=levelDone(lvl),hadT=topicDone(T);let i=0,fails=0;
 const step=()=>{prog(i/q.length);if(i>=q.length){const up=!had&&levelDone(lvl)?lvl:0,td=!hadT&&topicDone(T)?T.name:'',nx=levels().find(l=>l>lvl&&!levelDone(l));
  if(up&&nx){P.lvl=nx;save(1)}
  const nt=topicDone(T)?nextTopic():T,go=nt&&!topicDone(nt);
  return finish(P.pts-start,fails,[...new Set(q)],go?()=>lesson(nt.id):()=>lesson(tid),up&&nx?`Lên ${LV(nx)}`:!go?'Ôn lại':nt===T?'Học tiếp':`Qua bài ${nt.name}`,up,td)}const w=q[i++];
  if(S(w).lv===6&&S(w).due>Date.now()&&act.includes(w))return step();
  ask(w,r=>{if(!r){fails++;if(!again.has(w)){again.add(w);q.push(w)}}step()})};step()}
function finish(...a){flush();const me=run;evolve(()=>{if(run===me){show('play');finishView(...a)}})}
function finishView(n,fails,ws,more,label,up,td){prog(1);onkey=null;clear();if(P.snd)play('cheer',0,0,undefined,.7);confetti(70);say('Hooray! You did a great job today!');
 const s=STAGE(),a=STEP[s],b=STEP[s+1],i0=IDX(P.pts-n),crown=IDX()>i0,gift=FARM.filter(f=>f[0]>farm0&&f[0]<=wrote());
 st.innerHTML=`<div class="stars">${IC.star.repeat(fails>3?2:3).replace(/<svg/g,'<i><svg').replace(/<\/svg>/g,'</svg></i>')}</div><h2>${up?`Con đã viết được hết ${esc(LV(up))}!`:td?`Con viết được hết bài ${esc(td)} rồi!`:`Hoan hô! Con làm đúng ${n} lần`}</h2><div class="row"><div class="pic" style="background:none;padding:0">${crown?pet(i0):pet()}</div>${ws?`<div class="row" style="max-width:420px">${ws.slice(0,9).map(w=>`<button class="en hear" data-say="${w}">${w}</button>`).join('')}</div>`:''}</div>${gift.length?`<div class="gifts">${gift.slice(0,5).map(f=>`<i>${farmPic(f)}</i>`).join('')}<b>Trang trại có thêm ${esc(gift.slice(0,3).map(f=>farmName(f)).join(', '))}!</b></div>`:''}${crown?`<p><b>${petName(i0)} đội vương miện và ra vườn chơi rồi! Có một quả trứng mới đang chờ con.</b></p>`:gift.length?'':`<div class="grow"><i style="width:${(IN()-a)/(b-a)*100}%"></i></div><p>Còn ${b-IN()} lần đúng nữa là ${petName()} ${reward(s+1,IDX())}</p>`}<div class="row end"><button class="cta" id="fm">${IC.play}${esc(label)}</button><button class="home" id="fh">${gift.length?em('tractor')+'Ra trang trại':IC.home+'Về vườn'}</button></div>`;
 st.scrollTop=0;$('fh').onclick=()=>gift.length?visit():home();$('fm').onclick=more}

/* ---------- Trò chơi: dùng từ của cấp độ đang chọn, ưu tiên từ đã gặp ---------- */
const known=(n,ws)=>{const a=ws||levelWords(),m=shuf(a.filter(w=>P.w[w]?.lv>0)),nt=ws?null:nextTopic();return apart([...m,...shuf((nt?nt.ws:a).filter(w=>!m.includes(w))),...shuf(a),...shuf(Object.keys(W))]).slice(0,n)};
const win=(w,text)=>{used();P.pts++;save();return cheer(text||w)};
function balloon(){begin();const set=known(8),q=shuf(set);let i=0,f=0;const s=P.pts;
 const step=()=>{prog(i/q.length);if(i>=q.length)return finish(P.pts-s,f,null,balloon,'Chơi lại');const w=q[i++],o=shuf([w,...shuf(set.filter(x=>x!==w)).slice(0,4)]),cs=['#ff9aa8','#ffe27a','#9be3c0','#a9d4ff','#d9bcff'];let bad=0,over=false;
  st.innerHTML=`<h2>Nghe rồi bấm vỡ bong bóng có từ đó</h2>${hear(w)}<div class="row" id="bl" style="gap:16px 20px;padding-top:12px">${o.map((x,j)=>`<button class="ball en" data-o="${x}" style="background:${cs[j]};animation-delay:${-j*.6}s">${x}</button>`).join('')}</div>`;
  $('bl').onclick=e=>{const b=e.target.closest('.ball');if(!b||over)return;if(b.dataset.o===w){over=true;b.classList.add('pop');tone(180,0,.1,.3,'square');sheet(1,win(w),mean(w),step)}else{oops();shake(b);if(++bad>1){if(bad===2)f++;[...$('bl').children].forEach(x=>{if(x.dataset.o===w)x.style.outline='6px solid var(--ok)'})}say(w,true)}};
  say(w)};step()}
function memory(){begin();const me=run,ws=known(6),cards=shuf(ws.flatMap(w=>[{w,p:1},{w}]));let open=[],got=0,lock=false;const s=P.pts;
 st.innerHTML=`<h2>Tìm hình và chữ giống nhau</h2><div class="mem">${cards.map((c,i)=>`<button class="down en" data-i="${i}" aria-label="Thẻ ${i+1}"></button>`).join('')}</div>`;const bs=[...st.querySelectorAll('.mem button')];
 st.querySelector('.mem').onclick=e=>{const b=e.target.closest('button');if(!b||lock||!b.classList.contains('down'))return;const i=+b.dataset.i,c=cards[i];b.classList.remove('down');b.innerHTML=c.p?pic(c.w):c.w;b.setAttribute('aria-label',c.p?'Hình '+W[c.w].vi:c.w);say(c.w);open.push(i);if(open.length<2)return;
  const[x,y]=open;open=[];if(cards[x].w===c.w){bs[x].classList.add('got');b.classList.add('got');got++;prog(got/6);win(c.w);if(got===6){lock=true;setTimeout(()=>run===me&&finish(P.pts-s,0,null,memory,'Chơi lại'),2200)}}
  else{lock=true;setTimeout(()=>{if(run!==me)return;[x,y].forEach(k=>{bs[k].className='down en';bs[k].innerHTML='';bs[k].setAttribute('aria-label','Thẻ '+(k+1))});lock=false},1300)}}}
function painting(){begin();const an=known(6,topic('animals').ws),co=known(6,topic('colors').ws.filter(c=>c!=='white'));let i=0,f=0;const s=P.pts,N=5;
 const step=()=>{prog(i/N);if(i>=N)return finish(P.pts-s,f,null,painting,'Chơi lại');const a=an[i%an.length],c=co[i%co.length];i++;const t=`The ${a} is ${c}.`,as=shuf([a,...shuf(an.filter(x=>x!==a)).slice(0,2)]),cs=shuf([c,...shuf(co.filter(x=>x!==c)).slice(0,3)]);let sel=null,over=false,bad=0;
  st.innerHTML=`<h2>Đọc câu, chọn màu rồi tô đúng con vật</h2><p class="sent en">${t.slice(0,-1).split(' ').map(x=>`<span data-say="${x}">${x}</span>`).join(' ')}.</p><button class="hear" data-say="${t}">${IC.ear}Nghe cả câu</button><div class="row" id="cs">${cs.map((x,j)=>`<button class="paint" data-c="${x}" style="background:${HEX[x]}" aria-label="Màu ${j+1}"></button>`).join('')}</div><div class="row" id="as">${as.map((x,j)=>`<button class="opt img" data-a="${x}" aria-label="Con vật ${j+1}">${pic(x,'#fff')}</button>`).join('')}</div>`;hush();
  $('cs').onclick=e=>{const b=e.target.closest('.paint');if(!b||over)return;sel=b.dataset.c;[...$('cs').children].forEach(x=>x.classList.toggle('on',x===b));tone(600,0,.08,.1)};
  $('as').onclick=e=>{const b=e.target.closest('.opt');if(!b||over)return;if(!sel)return shake($('cs'));const x=b.dataset.a;
   if(x===a&&sel===c){over=true;b.innerHTML=pic(a,HEX[c]);b.classList.add('yes');sheet(1,win(a,t),`${cap(W[a].vi)} ${W[c].vi}`,step)}
   else{if(++bad===2)f++;oops();shake(b);say(x!==a?a:c,true)}}};step()}
function paper(){begin();const met=shuf(levelWords().filter(w=>P.w[w]?.lv>2)),q=[...new Set([...met.filter(w=>P.w[w].miss.length),...met,...(nextTopic()?.ws||levelWords())])].slice(0,5);let i=0,f=0;const s=P.pts;
 const step=()=>{prog(i/q.length);if(i>=q.length)return finish(P.pts-s,f,q,paper,'Chơi lại');const w=q[i++];
  st.innerHTML=`<h2>Nghe rồi viết từ này ra giấy</h2><div class="pic">${pic(w)}${capt(w)}</div>${hear(w)}<button class="cta" id="flip">Viết xong, lật đáp án</button><div id="an" hidden><div class="word en">${marked(w)}</div><p style="margin-bottom:12px">So từng chữ với tờ giấy của con</p><div class="row"><button class="cta" id="y">Giống rồi</button><button id="n">Viết lại một lần</button></div></div>`;
  $('flip').onclick=()=>{$('flip').hidden=true;$('an').hidden=false};
  $('y').onclick=()=>{$('an').lastChild.hidden=true;sheet(1,win(w),mean(w),step)};$('n').onclick=()=>{$('an').lastChild.hidden=true;f++;say(w,true);sheet(0,'Cố lên nào!','Con nhìn mẫu, viết lại một lần rồi đi tiếp nhé.',step)};
  say(w)};step()}

/* Từ hay nhầm: gom những từ bé từng viết sai, nhìn lại rồi viết đúng */
const slips=()=>Object.keys(P.w).filter(w=>own(W,w)&&P.w[w].miss.length&&P.w[w].lv<6).sort((a,b)=>P.w[b].bad-P.w[a].bad||P.w[b].t-P.w[a].t);
function repair(){const q=[...shuf(slips().slice(0,5))];if(q.length<5)q.push(...known(5).filter(w=>!q.includes(w)).slice(0,5-q.length));begin();let i=0,f=0;const s=P.pts;
 const step=()=>{prog(i/q.length);if(i>=q.length)return finish(P.pts-s,f,q,repair,'Chơi lại');const w=q[i++];
  look(w,r=>{const x=P.w[w];if(r===2&&x){x.miss=[];x.t=Date.now()}if(r)sheet(1,win(w),mean(w),step);else{used();save();f++;say(w,true);sheet(0,'Gần được rồi!',mean(w)+'. Mai mình viết lại nhé.',step)}})};step()}

/* ---------- Trang trại: tính từ số từ bé đã từng tự viết được, nên không bao giờ mất bớt ---------- */
const wrote=()=>Object.values(P.w).filter(x=>x.due>0).length, farmPic=f=>FARMART[f[6]]||em(f[6]), farmName=f=>I(f[1]).vi.split(',')[0];
const seenKey=()=>'trai-'+(who?.key||'');
let hopW='';
function visit(w=''){hopW=w;$('world').dataset.n='';$('home').dataset.tab='trai';home()}
function farm(hop){const n=wrote(),on=FARM.filter(f=>f[0]<=n),nx=FARM.find(f=>f[0]>n),old=ls.get(seenKey())??0;ls.set(seenKey(),n);$('world').dataset.n=who?.key+n;
 const L=(x,y,w,extra='')=>`left:${x}%;bottom:${100-y}%;width:${w}cqh;z-index:${Math.round(y)};${extra}`;
 const one=(f,i)=>{const[k,w,t,x,y,z]=f,p=farmPic(f),nw=k>old&&k>0,b=(inner,css,c='')=>`<button class="fi ${t} ${c} ${hop===w?'mung':''}" data-f="${w}" aria-label="${esc(farmName(f))}" style="${css}">${nw?'<em>Mới</em>':''}${inner}</button>`;
  if(t==='ruong')return b(`<span class="luong">${Array.from({length:5},(_,j)=>`<i style="--j:${j}">${p}</i>`).join('')}</span>`,L(x,y,z*2.7));
  if(t==='dung')return b(`<i>${p}</i>`,L(x,y,z)+(w==='rainbow'?'z-index:0':''));
  const go=t==='xe'?(x<50?70:-52):t==='boi'?6:(i%2?1:-1)*(7+i*5%9),x0=Math.max(1,Math.min(94,x));
  return b(`<i>${p}</i>`,L(x0,y,z,`--go:${Math.max(1-x0,Math.min(92-x0,go))}cqw;--d:${t==='xe'?26:t==='bay'?11+i%5:14+i*3%11}s;--s:${-(i*3.7%14)}s;`),go>0?'phai':'')};
 const pets=dancers().filter(d=>d[1]===5).slice(-3);
 $('world').innerHTML=`<svg class="nen" viewBox="0 0 1500 640" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1500v300H0z" fill="var(--troi)"/><path d="M0 250C190 150 330 190 520 235S900 150 1130 200 1400 160 1500 210V330H0Z" fill="var(--doi)"/><path d="M0 268C240 238 520 282 800 256S1300 246 1500 266V640H0Z" fill="var(--co)"/><path d="M0 424C400 404 1000 440 1500 416V470C1000 494 400 458 0 478Z" fill="var(--duong)"/><path d="M0 540C420 505 980 565 1500 520V640H0Z" fill="var(--co2)"/><ellipse cx="1275" cy="398" rx="150" ry="42" fill="#5bb8f0"/><path d="M1190 392q30-12 60 0t60 0" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/></svg><div class="mattroi"></div><div class="may" style="top:7%;left:12%"></div><div class="may" style="top:13%;left:58%;--d:46s"></div>${Array.from({length:26},(_,i)=>`<b class="rao" style="left:${i*4}%"></b>`).join('')}${on.map(one).join('')}${pets.map((d,j)=>`<button class="fi di" data-pet="${d[0]}" aria-label="${petName(d[0])}" style="${L(12+j*27,99,17,`--go:9cqw;--d:${15+j*3}s;--s:-${j*4}s;`)}"><i>${pet(d[0],5)}</i></button>`).join('')}`;
 const need=nx?nx[0]-n:0;base=()=>{$('fcard').innerHTML=nx?`<i class="bong">${farmPic(nx)}</i><div><b>Viết thêm ${need} từ nữa là có ${esc(farmName(nx))}!</b><small>${n?`Con đã tự viết được ${n} từ. `:''}${$('world').offsetWidth>innerWidth+9?'Vuốt ngang để xem hết, b':'B'}ấm vào các bạn để nghe tên.</small></div><button class="cta" id="fgo">${IC.play}Học viết</button>`:`<div><b>Trang trại của con đủ hết rồi!</b><small>Con đã tự viết được ${n} từ.</small></div>`;if($('fgo'))$('fgo').onclick=()=>lesson(goTo)};base();
 const wrap=$('trai').querySelector('.khung'),hot=on.filter(f=>f[0]>old).at(-1)||on.find(f=>f[1]===hop);requestAnimationFrame(()=>{wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)*Math.min(1,Math.max(0,((hot?hot[3]:34)-12)/76))});
 if(hop){confetti(24);[523,659,784].forEach((f,i)=>tone(f,i*.08))}}
let base=()=>{};
$('world').onclick=e=>{const b=e.target.closest('.fi');if(!b)return;if(b.dataset.pet)return party(+b.dataset.pet);const w=b.dataset.f;b.classList.remove('nhun');void b.offsetWidth;b.classList.add('nhun');say(w);
 $('fcard').innerHTML=`<i>${farmPic(FARM.find(f=>f[1]===w))}</i><div><b class="en">${w}</b><small>${esc(I(w).vi)}</small></div><button id="fx" aria-label="Đóng">Đóng</button><button class="cta" id="fw">Viết tên</button>`;$('fx').onclick=()=>{hush();base()};
 $('fw').onclick=()=>{begin();const was=P.pts;spell(w,5,r=>{if(own(W,w)){const s=S(w);if(r===2)s.lv=Math.max(s.lv,5);grade(w,r)}else if(r){used();P.pts++;save()}else{used();save()}
  if(r)sheet(1,cheer(w),mean(w)+(STAGE()>STAGE(was)?`. ${petName()} ${reward(STAGE(),IDX())} rồi!`:''),()=>evolve(()=>visit(w)));else{say(w,true);sheet(0,'Gần được rồi!',mean(w)+'. Con nhìn lại rồi thử lần nữa nhé.',()=>evolve(()=>visit()))}},'Con viết tên bạn này nhé')}};

/* ---------- Tiến hóa và sân khấu nhảy ---------- */
const dancers=()=>{const n=IDX(),a=[];for(let i=Math.max(0,n-5);i<n;i++)a.push([i,5]);if(STAGE()>=2)a.push([n,STAGE()]);return a};
/* Nhạc tự sáng tác: ch là bậc hợp âm, mel là nốt tính từ gốc hợp âm (- là nghỉ), mỗi ký tự nửa phách */
const SONGS=[
 {bpm:132,root:57,minor:1,wave:'sawtooth',ch:[0,5,2,6],mel:['0-024-2-','4-42024-','0-024-7-','7-54-2--']},
 {bpm:144,root:60,wave:'triangle',ch:[0,3,4,0],mel:['0242-4-2','0-4-7---','42024-2-','0-0-0---']},
 {bpm:116,root:55,wave:'square',ch:[0,5,3,4],mel:['0--2-4--','4-2-0-2-','0--4-7--','64-2-0--']},
 {bpm:126,root:62,wave:'triangle',ch:[0,4,5,3],mel:['7-4-2-4-','7-6-4---','7-4-2-0-','2-4-7---']},
 {bpm:138,root:64,wave:'sine',ch:[0,5,1,4],mel:['02427-4-','4-2-4-2-','02427-9-','7-4-2-0-']},
 {bpm:108,root:52,wave:'square',ch:[0,0,3,4],mel:['0-0-4---','0-0-2-4-','0-0-7-4-','4-2-0---']}];
let band=null,timers=[];
function stopMusic(){timers.forEach(clearTimeout);timers=[];if(band){const b=band;band=null;try{b.gain.cancelScheduledValues(0);b.gain.value=0;b.disconnect()}catch{}}}
let hiss=null;
function song(S,out,t0,a){const h=30/S.bpm,sc=S.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],hz=d=>440*2**((S.root+12*Math.floor(d/7)+sc[((d%7)+7)%7]-69)/12);
 if(!hiss){hiss=a.createBuffer(1,12000,24000);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const note=(f,t,d,g,w)=>{const o=a.createOscillator(),v=a.createGain(),l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=2600;o.type=w;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(l).connect(v).connect(out);o.start(t);o.stop(t+d+.02)};
 const kick=t=>{const o=a.createOscillator(),v=a.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);v.gain.setValueAtTime(.55,t);v.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(v).connect(out);o.start(t);o.stop(t+.22)};
 const hit=(t,f,d,g)=>{const s=a.createBufferSource(),b=a.createBiquadFilter(),v=a.createGain();s.buffer=hiss;b.type='highpass';b.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(v).connect(out);s.start(t,0,d+.02)};
 for(let bar=0;bar<8;bar++){const c=S.ch[bar%4],T=t0+bar*8*h,m=S.mel[(bar+(bar>=4&&bar%4<2?2:0))%4];
  for(let i=0;i<8;i++){const t=T+i*h,k=m[i];if(i%4===0)kick(t);if(i%4===2)hit(t,1500,.13,.2);hit(t,7000,.04,i%2?.09:.05);
   if(i%2===0)note(hz(c-14+(i%4?4:0)),t,h*1.6,.2,'triangle');if(i%4===2)[0,2,4].forEach(x=>note(hz(c+x-7),t,h*1.2,.045,'triangle'));
   if(k!=='-')note(hz(c+ +k),t,h*1.7,S.wave==='sine'||S.wave==='triangle'?.2:.085,S.wave)}}
 const end=t0+64*h;kick(end);[0,2,4,7].forEach(x=>note(hz(x),end,1.2,.1,'triangle'));return 64*h+1.2}
const MOVES=['hop','sway','spin','wave'];
function party(lead,then){run++;const me=run,all=dancers();stopMusic();hush();onkey=null;clear();if(!all.length)return home();
 const L=all.find(d=>d[0]===lead)||all.at(-1),rest=all.filter(d=>d!==L),mid=Math.ceil(rest.length/2),line=[...rest.slice(0,mid),L,...rest.slice(mid)],S=SONGS[L[0]%SONGS.length];
 show('party');const box=$('party');box.className='';
 box.innerHTML=`<h1>${petName(L[0])} nhảy nè!</h1><div class="floor" style="--b:${60/S.bpm}s">${line.map((d,j)=>`<i class="${d===L?'lead':''}" style="--j:${j}">${pet(d[0],d[1])}</i>`).join('')}</div><div class="notes" aria-hidden="true">${[12,30,52,71,88].map((x,j)=>`<i style="left:${x}%;animation-delay:${-j*.9}s">${em('musical-notes')}</i>`).join('')}</div><div class="row end"><button class="cta" id="p1">${then?'Tiếp tục'+IC.next:IC.play+'Nhảy lại'}</button>${then?'':`<button class="home" id="p2">${IC.home}Về vườn</button>`}</div>`;
 $('p1').onclick=then?()=>{stopMusic();then()}:()=>party(lead);if(!then)$('p2').onclick=home;
 wake();let len=64*30/S.bpm+1.2;if(ac&&P.snd){band=ac.createGain();band.gain.value=1.5;const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);band.connect(cp);song(S,band,ac.currentTime+.08,ac)}
 const fl_=box.querySelector('.floor');for(let b=0;b<4;b++)timers.push(setTimeout(()=>{if(run===me)fl_.dataset.m=MOVES[b]},b*16*30/S.bpm*1000));
 timers.push(setTimeout(()=>{if(run!==me)return;fl_.dataset.m='';if(P.snd)play('clap',0,0,undefined,.5);if(L[1]===5)confetti(50)},len*1000-900))}
/* Hiện từng lần tiến hóa bé chưa xem, xong mới đi tiếp */
function evolve(then){const now=evoKey(P.pts);if(P.ev>=now)return then();const me=run,i=Math.floor(P.ev/6),old=P.ev%6,crown=IDX()>i,s=crown?5:STAGE();P.ev=crown?(i+1)*6:now;save();
 const next=()=>evolve(then);
 onkey=null;clear();hush();show('party');const box=$('party');box.className='evo';
 box.innerHTML=`<h1>${petName(i)} ${s===1?'ra đời':'tiến hóa'}!</h1><div class="floor"><i class="was">${pet(i,old)}</i><i class="lead">${pet(i,s)}</i></div><h2>Giờ bạn ấy ${reward(s,i)} rồi${crown?' và ra vườn chơi. Có trứng mới đang chờ con':''}!</h2><div class="path">${[1,2,3,4,5].map(k=>`<span class="${k<=s?'on':''}">${k<=s?IC.ok:''}${cap(reward(k,i))}</span>`).join('')}</div><div class="row end">${s>=2?`<button class="cta" id="e1">${em('musical-notes')}Xem nhảy</button><button id="e2">Để sau</button>`:`<button class="cta" id="e2">Tiếp tục${IC.next}</button>`}</div>`;
 if(P.snd)play('cheer',.5,0,undefined,.6);[392,494,587,784,988].forEach((f,k)=>tone(f,k*.1,.25,.14));setTimeout(()=>run===me&&confetti(50),500);
 $('e2').onclick=next;if($('e1'))$('e1').onclick=()=>{party(i,()=>{run=me;next()})}}

/* ---------- Vườn ---------- */
const GAMES=[['balloon','Bong bóng chữ',balloon],['puzzle-piece','Lật thẻ',memory],['artist-palette','Tô màu theo câu',painting],['pencil','Viết ra giấy',paper],['magnifying-glass-tilted-left','Từ hay nhầm',repair]];
$('games').innerHTML=GAMES.map(([k,n],i)=>`<button data-g="${i}"><i>${em(k)}</i>${n}</button>`).join('');
$('games').onclick=e=>{const g=e.target.closest('button')?.dataset.g;if(g)GAMES[g][2]()};
let goTo=null;
function home(){run++;stopMusic();status(net);hush();const me=run;if(P.ev<evoKey(P.pts))return evolve(()=>{if(run===me)home()});onkey=null;clear();show('home');nav();if($('home').dataset.tab==='trai'&&$('world').dataset.n!==who?.key+wrote()){farm(hopW);hopW=''}$('ten').textContent=P.name?`Vườn của ${P.name}`:'Vườn từ vui';$('pet').innerHTML=pet();
 const lv=levels();if(!lv.includes(P.lvl))P.lvl=lv[0];const ts=TP.filter(t=>t.level===P.lvl),nt=nextTopic(),t=nt&&(nt.level===P.lvl||levelDone(P.lvl))?nt:ts[0];goTo=t.id;
 const fresh=!t.ws.some(w=>P.w[w]?.t);$('go').innerHTML=IC.play+(fresh?'Bắt đầu':'Học tiếp');
 const g=STAGE(),need=STEP[g+1]-IN();$('petmsg').textContent=g===0?`Còn ${need} lần đúng nữa là trứng nở!`:`Còn ${need} lần đúng nữa là ${petName()} ${reward(g+1,IDX())}!`;$('dance').hidden=!dancers().length;
 $('today').textContent=`Bài hôm nay: ${t.name}`;
 const n=IDX();$('pals').innerHTML=Array.from({length:Math.min(2,n)},(_,j)=>`<i>${pet(n-1-j)}</i>`).join('');
 $('cur').innerHTML=`<i>${pet()}</i><h3>${g===0?'Trứng bí mật':petName()}</h3><div class="grow"><i style="width:${(IN()-STEP[g])/(STEP[g+1]-STEP[g])*100}%"></i></div><p>${$('petmsg').textContent}</p><div class="path">${[1,2,3,4,5].map(k=>`<span class="${k<=g?'on':''}">${k<=g?IC.ok:''}${cap(reward(k,IDX()))}</span>`).join('')}</div>`;
 $('zoo').innerHTML=PETS.map((x,k)=>{const own=Math.floor((n-k+PETS.length-1)/PETS.length),cur=n%PETS.length===k,i=cur?n:k+(Math.max(own,1)-1)*PETS.length;return`<button data-k="${own>0||cur?i:''}" ${own>0||cur?'':'disabled class="lock"'}><i>${own>0&&!cur?pet(i,5):cur?pet():petArt(0,'#cfc8e0')}</i><b>${own>0||cur?x:'Bí mật'}</b><small>${cur?'Đang nuôi':own>1?`Vương miện x${own}`:own>0?'Đã đội vương miện':'Chưa gặp'}</small></button>`}).join('');
 const wl=ts.flatMap(t=>t.ws),kn=wl.filter(w=>P.w[w]?.lv===6).length;$('lvtx').textContent=levelDone(P.lvl)?`Con đã viết được hết ${LV(P.lvl)}!`:`${LV(P.lvl)}: con đã viết được ${kn} trên ${wl.length} từ`;
 $('tabs').innerHTML=lv.map(l=>`<button data-l="${l}" aria-pressed="${l===P.lvl}">${levelDone(l)?em('trophy'):''}${esc(LV(l))}</button>`).join('');
 $('topics').innerHTML=ts.map(t=>`<button data-t="${t.id}" aria-label="${esc(t.name)}, đã viết được ${t.ws.filter(w=>P.w[w]?.lv===6).length} trên ${t.ws.length} từ"><i>${pic(t.ws[0])}</i>${esc(t.name)}${topicDone(t)?`<em>${IC.ok}Xong rồi</em>`:''}<span class="dots">${t.ws.slice(0,15).map(w=>{const l=P.w[w]?.lv||0;return`<b class="${l===6?'z':l?'a':''}"></b>`}).join('')}</span></button>`).join('')}
$('go').onclick=()=>lesson(goTo);
$('tabs').onclick=e=>{const l=+e.target.closest('button')?.dataset.l;if(l){P.lvl=l;save(1);const y=scrollY;home();scrollTo(0,y)}};
$('topics').onclick=e=>{const b=e.target.closest('button');if(b)lesson(b.dataset.t)};
$('zoo').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k)party(+k)};$('dance').onclick=()=>party();$('pet').onclick=()=>{const l=IDX();if(STAGE()>=2)party(l);else{tone(500,0,.1);tone(700,.1,.1);$('pet').firstElementChild.animate([{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'none'}],{duration:220,iterations:3})}};
$('paint').onclick=()=>{P.col[IDX()]=((P.col[IDX()]??IDX())+1)%PETC.length;save(1);tone(750,.08);home()};
const TABS=[['vuon','Vườn','house-with-garden'],['hoc','Bài học','open-book'],['trai','Trang trại','tractor'],['thu','Kho thú','hatching-chick']];
function nav(){const t=$('home').dataset.tab,wide=innerWidth>899;$('nav').innerHTML=TABS.map(([k,n,i])=>`<button data-tab="${k}" aria-pressed="${k===t||wide&&k==='hoc'&&t==='vuon'}">${em(i)}${n}</button>`).join('')}
$('nav').onclick=e=>{const k=e.target.closest('button')?.dataset.tab;if(k){$('home').dataset.tab=k;nav();k==='trai'?farm():hush();scrollTo(0,0)}};addEventListener('resize',()=>{if(!$('home').hidden)nav()});
$('quit').onclick=()=>{home();flush()};$('back').onclick=()=>{home();flush()};
/* Cửa nhỏ để bé không tự vào */
$('mom').onclick=()=>{const a=12+Math.random()*7|0,b=6+Math.random()*4|0;show('gate');$('gate').innerHTML=`<form class="card" id="gf"><h1>Góc của mẹ</h1><label class="c" for="ga">Mẹ tính giúp: ${a} × ${b} bằng mấy?</label><input id="ga" inputmode="numeric" autocomplete="off"><p id="ge" class="c" role="status"></p><button class="cta">Vào</button><button type="button" class="home" id="gb">${IC.home}Về vườn</button></form>`;$('ga').focus();$('gb').onclick=home;$('gf').onsubmit=e=>{e.preventDefault();if(+$('ga').value===a*b){mum();loadIcons().then(preview)}else{$('ge').textContent='Chưa đúng, mẹ thử lại nhé.';$('ga').value=''}}};

/* ---------- Góc của mẹ ---------- */
const AL={mother:'woman',mom:'woman',mum:'woman',father:'man',dad:'man',grandma:'old-woman',grandmother:'old-woman',grandpa:'old-man',grandfather:'old-man',brother:'boy',sister:'girl',car:'automobile',tree:'deciduous-tree',rain:'cloud-with-rain',rainy:'cloud-with-rain',cloudy:'cloud',sunny:'sun',windy:'leaf-fluttering-in-wind',snow:'snowflake',moon:'crescent-moon',computer:'desktop-computer',phone:'mobile-phone',boat:'sailboat',ball:'soccer-ball',football:'soccer-ball',hat:'top-hat',cap:'billed-cap',coffee:'hot-beverage',juice:'beverage-box',water:'droplet',meat:'cut-of-meat',pants:'jeans',trousers:'jeans',happy:'grinning-face',sad:'crying-face',sleep:'sleeping-face',tired:'tired-face',angry:'angry-face',doctor:'health-worker',nurse:'health-worker',police:'police-officer',bee:'honeybee',home:'house',plane:'airplane',toy:'teddy-bear',doll:'teddy-bear',orange:'tangerine',sofa:'couch-and-lamp',lamp:'light-bulb',bag:'backpack',bike:'bicycle',clock:'stopwatch',flower:'tulip',beach:'beach-with-umbrella',sea:'water-wave',juicebox:'beverage-box',kitchen:'cooking',cook:'cook',chips:'french-fries',noodles:'steaming-bowl',soup:'pot-of-food',hot:'hot-face',cold:'cold-face',swim:'person-swimming',run:'person-running',dance:'woman-dancing',read:'open-book',sing:'microphone',draw:'artist-palette',park:'national-park',shop:'convenience-store',sock:'socks',shoe:'running-shoe',grape:'grapes',cherry:'cherries',strawberry:'strawberry',potato:'potato',corn:'ear-of-corn',shirt:'t-shirt',skirt:'dress',jacket:'coat',boots:'hiking-boot',zoo:'elephant',bread:'bread',juices:'beverage-box',chicken:'chicken',hamster:'hamster',notebook:'notebook',eraser:'soap',game:'joystick',music:'musical-notes',birthday:'birthday-cake',present:'wrapped-gift',gift:'wrapped-gift'};
function cands(w){if(!ICONS)return[''];const d=w.replace(/ /g,'-'),sg=d.replace(/ies$/,'y').replace(/s$/,''),o=[own(AL,w),d,d+'-face',sg,'red-'+d];for(const k in ICONS)if(k.split('-').includes(d)||k.split('-').includes(sg))o.push(k);return[...new Set(o.filter(k=>own(ICONS,k)))].slice(0,8).concat('')}
let draft=[],choice={};
function parse(){const bad=[],seen=new Set;draft=[];for(const l of $('tx').value.split('\n')){if(!l.trim())continue;const t=l.replace(/^\s*\d+[.)]\s*/,'').trim(),m=t.match(/^(.+?)(?:\t+|\s*[|=:,–—]+\s*|\s+[-\/]+\s*)(.*)$/)||t.match(/^([^-]+)-(.*)$/)||[0,t,''],w=m[1].trim().toLowerCase().replace(/[-\s]+/g,' ');
  if(!OKW.test(w)||w.length>16){bad.push(l.trim());continue}if(seen.has(w))continue;seen.add(w);draft.push({w,vi:(m[2]||'').trim().slice(0,40)})}return bad}
function preview(){const bad=parse();$('terr').hidden=!bad.length;$('terr').textContent=bad.length?`Chưa đọc được: ${bad.slice(0,4).join('; ')}. Từ tiếng Anh chỉ gồm chữ cái, tối đa 16 chữ.`:'';$('thint').hidden=!draft.length;
 $('prev').innerHTML=draft.map((x,i)=>{const c=cands(x.w);x.ic=c[(choice[x.w]||0)%c.length];const known=own(W,x.w);return`<button data-i="${i}"><i>${known?pic(x.w):own(ICONS,x.ic)?fl(ICONS[x.ic]):'Chưa có hình'}</i><span><b class="en">${x.w}</b><small>${esc(known?known.vi+' (đã có sẵn)':x.vi||'Thiếu nghĩa')}</small></span></button>`}).join('')}
$('prev').onclick=e=>{const b=e.target.closest('button');if(!b)return;const w=draft[b.dataset.i].w;choice[w]=(choice[w]||0)+1;preview()};
$('tx').oninput=()=>{$('tok').textContent='';try{localStorage.setItem('vtv:nhap',$('tx').value)}catch{}preview()};try{$('tx').value=localStorage.getItem('vtv:nhap')||''}catch{}
$('add').onclick=()=>{preview();if(!draft.length){$('tok').textContent='Mẹ nhập ít nhất một từ nhé.';return $('tx').focus()}const lv=+$('tl').value,name=$('tn').value.trim()||'Từ của mẹ';
 P.cu.push({id:'cu'+Date.now(),t:Date.now(),level:lv,name,words:draft.slice(0,60).map(x=>({w:x.w,vi:x.vi,ic:x.ic||''}))});P.lvl=lv;build();save(1);const n=draft.length;$('tx').value=$('tn').value='';try{localStorage.removeItem('vtv:nhap')}catch{}mum(1);preview();$('tok').textContent=`Đã thêm ${n} từ vào chủ đề "${name}", nhóm ${LV(lv)}.`};
const opts=(id,a,v)=>$(id).innerHTML=a.map(([k,n])=>`<button data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('');
function mum(stay){if(!stay)show('mum');const A=Object.keys(W),k=A.filter(w=>P.w[w]?.lv===6).length,h=A.filter(w=>P.w[w]?.lv>0&&P.w[w].lv<6).length;
 $('sum').textContent=`Bé tự viết được ${k} từ, đang tập ${h} từ, chưa học ${A.length-k-h} từ.`;
 opts('base',[[0,'Tự động: từ nào đọc được thì vào thẳng phần viết'],[1,'Điền chữ thiếu'],[2,'Tự gõ cả từ']],P.b);opts('num',[3,4,5,6].map(n=>[n,n]),P.n);
 account();$('snd').textContent=P.snd?'Tiếng cổ vũ: bật':'Tiếng cổ vũ: tắt';$('sure').hidden=true;
 const sl=Object.keys(P.w).filter(w=>own(W,w)&&P.w[w].miss.length).sort((a,b)=>P.w[b].bad-P.w[a].bad).slice(0,15);$('slip').innerHTML=sl.length?sl.map(w=>`<div><b class="en">${w}</b><small>Con viết: <span class="en">${P.w[w].miss.join(', ')}</span></small></div>`).join(''):'<p style="grid-column:1/-1">Chưa có từ nào viết nhầm.</p>';
 $('words').innerHTML=TP.map(t=>`<details><summary>${esc(LV(t.level))}: ${esc(t.name)} (viết được ${t.ws.filter(w=>P.w[w]?.lv===6).length}/${t.ws.length})</summary><div class="words">${t.ws.map(w=>{const s=P.w[w]||{lv:0,ok:0,bad:0,miss:[]};return`<div><b class="en">${w}</b> ${esc(W[w].vi)}<u style="--p:${s.lv/6*100}%"></u><small>${s.lv===6?'Đã viết được':s.lv?`Bậc ${s.lv}/6`:'Chưa học'}${s.ok+s.bad?`, đúng ${s.ok}, sai ${s.bad}`:''}</small>${s.miss.length?`<small>Từng viết nhầm: <span class="en">${s.miss.join(', ')}</span></small>`:''}</div>`}).join('')}</div>${t.cu?`<p style="margin-top:10px"><button data-del="${t.id}">Xóa chủ đề này</button></p>`:''}</details>`).join('')}
$('words').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='Bấm lần nữa để xóa';return}P.xcu[b.dataset.del]=Date.now();P.cu=P.cu.filter(t=>t.id!==b.dataset.del);build();save(1);mum(1)};
$('base').onclick=e=>{const v=e.target.dataset.v;if(v){P.b=+v;save(1);mum(1)}};$('num').onclick=e=>{const v=e.target.dataset.v;if(v){P.n=+v;save(1);mum(1)}};
$('snd').onclick=()=>{P.snd=!P.snd;save(1);mum(1)};
$('wipe').onclick=()=>$('sure').hidden=false;$('no').onclick=()=>$('sure').hidden=true;
$('yes').onclick=async()=>{const guest=!who.uid,w=Date.now();const n=LUU.fresh(MAY);n.wiped=w;P=n;build();save();$('sure').hidden=true;
 if(!guest&&!await sync()){$('wipe').textContent='Đã xóa trên máy này. Khi có mạng app sẽ xóa nốt trên mạng.';}welcome()};
function account(){const g=!who?.uid;$('acc').innerHTML=`<h2>Tài khoản</h2>${g?'<p>Đang chơi thử, tiến độ chỉ lưu trên máy này.</p>':`<p>Đang đăng nhập: <b>${esc(who.email)}</b></p><p>${net==='ok'&&rev===sent?'Tiến độ đã lưu lên mạng.':net==='deny'?'Email này chưa được phép lưu, nên tiến độ chỉ nằm trên máy này. Mẹ xem lại luật Firestore rồi bấm Lưu ngay.':'Còn tiến độ chưa gửi lên mạng.'}</p>`}
 <label style="width:min(100%,320px)">Tên gọi ở nhà của bé<input id="nm" maxlength="20" value="${esc(P.name)}"></label><div class="row">${g?'':'<button id="sy">Lưu ngay</button>'}<button id="lo">${g?'Về trang đăng nhập':'Đăng xuất'}</button></div><p id="am" aria-live="polite"></p>`;
 $('nm').onchange=()=>{const v=$('nm').value.trim();if(v){P.name=v;save(1);$('am').textContent='Đã đổi tên.'}};
 if($('sy'))$('sy').onclick=async()=>{$('am').textContent='Đang gửi…';const ok=await sync();account();$('am').textContent=ok?'Đã lưu lên mạng.':net==='deny'?'':'Chưa gửi được. Mẹ kiểm tra mạng nhé.'};
 $('lo').onclick=async()=>{if(g){who=null;return login()}$('am').textContent='Đang gửi nốt tiến độ…';const ok=rev===sent&&net==='ok'||await sync();
  if(!ok&&!$('lo').dataset.x){$('lo').dataset.x=1;$('lo').textContent='Vẫn đăng xuất';$('am').textContent='Còn tiến độ chưa gửi được. Vườn vẫn giữ trên máy này và sẽ gửi khi bé đăng nhập lại.';return}
  const k=who.key;who=null;clearTimeout(timer);timer=0;if(ok)ls.del(k);await cloud.logout()}}
const code=()=>JSON.stringify(LUU.pack(P));
$('bk1').onclick=async()=>{const t=code();try{await navigator.clipboard.writeText(t);$('bk4').textContent='Đã chép. Mẹ dán vào ghi chú để cất.'}catch{$('bk2').value=t;$('bk2').select();$('bk4').textContent='Mẹ bấm giữ ô trên rồi chọn Chép.'}};
/* Nhận bản sao lưu của app này hoặc của bản cũ trên Claude */
function restore(t){let o;try{o=JSON.parse(t.trim().replace(/^[^{]*/,'').replace(/[^}]*$/,''))}catch{return''}if(!o||typeof o.w!=='object'||(!o.d&&o.pts==null))return'';
 const b=LUU.open(o,MAY);b.wiped=P.wiped;const n=P.name,s=P.st;LUU.merge(P,b);if(n)P.name=n;P.st=Date.now();build();save();flush();if(P.cu.length)loadIcons();return`${P.pts} lần đúng, ${Object.values(P.w).filter(x=>x.lv===6).length} từ viết được`}
$('bk3').onclick=()=>{const r=restore($('bk2').value);if(r){$('bk2').value='';mum(1)}$('bk4').textContent=r?`Đã khôi phục: ${r}.`:'Đoạn này không phải bản sao lưu. Mẹ chép lại toàn bộ rồi dán nhé.'};

/* ---------- Cổng vườn: đăng nhập, đặt tên ---------- */
const PRIV=`<details><summary>App lưu gì về bé?</summary><p>Email đăng nhập, tên gọi ở nhà, tiến độ học, số phút học mỗi ngày, từ bé viết nhầm và từ mẹ thêm. Dữ liệu nằm trên Firebase của Google, dưới tài khoản quản trị của người làm trang. Các gia đình khác không xem được, nhưng người quản trị trang xem được để hỗ trợ các bé. Không quảng cáo, không theo dõi.</p><p>Mẹ xóa được tất cả bất cứ lúc nào trong Góc của mẹ.</p></details>`, foot=`<p class="ver">Phiên bản ${VER}</p>`;
const inApp=/FBAN|FBAV|Instagram|Zalo|Line\/|MicroMessenger|TikTok/i.test(navigator.userAgent), hasCfg=()=>typeof firebaseConfig!=='undefined'&&!!firebaseConfig.projectId;
function login(note=''){run++;stopMusic();hush();show('gate');const g=ls.get('khach');
 $('gate').innerHTML=`<div class="card"><i class="pet">${petArt(5,PETC[0],0)}</i><h1>Vườn từ vui</h1><p class="c">Học từ tiếng Anh, nuôi thú lớn lên.</p>
 ${inApp?'<p class="bug">Google không cho đăng nhập bên trong Zalo hay Facebook. Mẹ bấm dấu ba chấm rồi chọn mở bằng Chrome hoặc Safari.</p>':''}
 ${cloud?`<label class="ck"><input type="checkbox" id="ok">Tôi là phụ huynh và đồng ý cho bé lưu tiến độ học ở đây.</label><button class="cta" id="gg" disabled>Đăng nhập bằng Google</button>`:`<p class="bug">${typeof firebaseConfig==='undefined'?'File config.js đang bị lỗi. Mẹ dán lại khối firebaseConfig nhé.':hasCfg()?'Chưa mở được phần đăng nhập. Mẹ kiểm tra mạng rồi tải lại trang.':'Trang chưa nối với Firebase, nên mới chơi thử được trên máy này.'}</p>`}
 <button id="gs">${g?.name?`Chơi tiếp vườn thử của ${esc(g.name)}`:'Chơi thử, không đăng nhập'}</button><p id="lm" role="status" class="${note?'bug':''}">${esc(note)}</p>${PRIV}${foot}</div>`;
 $('gs').onclick=()=>enter({key:'khach'});
 if(cloud){$('ok').onchange=()=>$('gg').disabled=!$('ok').checked;$('gg').onclick=()=>{$('lm').className='';$('lm').textContent='Đang mở cửa sổ Google…';
  cloud.login().catch(e=>{const c=e?.code||'';if(!$('lm'))return;$('lm').className='bug';$('lm').textContent={'auth/popup-closed-by-user':'Cửa sổ Google đã đóng. Mẹ bấm lại nhé.','auth/cancelled-popup-request':'Mẹ bấm lại một lần nữa nhé.','auth/popup-blocked':'Trình duyệt chặn cửa sổ Google. Mẹ cho phép cửa sổ bật lên rồi bấm lại.','auth/unauthorized-domain':'Địa chỉ trang này chưa được thêm vào Authorized domains của Firebase.','auth/operation-not-allowed':'Firebase chưa bật đăng nhập bằng Google.','auth/configuration-not-found':'Firebase chưa bật đăng nhập bằng Google.','auth/network-request-failed':'Mạng đang chập chờn. Mẹ thử lại nhé.'}[c]||'Chưa đăng nhập được. Mẹ chụp dòng này gửi Claude: '+[c,String(e?.message||e)].filter(Boolean).join(' | ').slice(0,300)})}}}
async function enter(u){run++;who=u;net='';rev=sent=0;clearTimeout(timer);timer=0;const has=ls.get(u.key);P=has?LUU.open(has,MAY):LUU.fresh(MAY);if(!u.uid)P.may='k'+MAY;build();if(P.cu.length)loadIcons().then(()=>{if(who===u&&!$('home').hidden)home()});
 packs();if(P.name){if(u.uid)rev=1;home();if(u.uid)sync();return}
 if(!u.uid)return welcome();
 show('gate');$('gate').innerHTML='<p>Đang mở vườn của con…</p>';const ok=await sync();if(who!==u)return;
 if(ok)return P.name?home():welcome();
 $('gate').innerHTML=`<div class="card"><h1>Chưa mở được vườn</h1><p class="bug">${net==='deny'?`Email <b>${esc(u.email)}</b> chưa được phép lưu ở đây. Người quản trị xem lại luật Firestore, bấm Publish rồi thử lại.`:'Đã đăng nhập, nhưng chưa nối được với nơi lưu tiến độ. Mẹ kiểm tra mạng, và xem Firestore đã bấm Create database chưa.'}</p><button class="cta" id="re">Thử lại</button><button id="ou">Đăng xuất</button>${foot}</div>`;
 $('re').onclick=()=>enter(u);$('ou').onclick=()=>{who=null;cloud.logout()}}
/* Lần đầu: đặt tên, hoặc chuyển vườn cũ sang */
function welcome(){run++;show('gate');const g=who.uid&&ls.get('khach');$('gate').innerHTML=`<div class="card"><i class="pet">${petArt(0,PETC[0],0)}</i><h1>Mở khu vườn của con</h1><label>Tên gọi ở nhà của bé<input id="nn" maxlength="20" autocomplete="off"></label><p id="nm2" role="status"></p><button class="cta" id="st">Bắt đầu nuôi thú</button>
 ${g?.name?`<button id="tk">Mang vườn chơi thử của ${esc(g.name)} vào</button>`:''}<details id="dt"><summary>Con đã có vườn từ trước?</summary><p>Ở bản cũ trên Claude, mẹ vào Góc của mẹ, bấm "Chép bản sao lưu", rồi dán vào đây.</p><textarea id="ob" rows="3" aria-label="Bản sao lưu" style="margin:10px 0"></textarea><button id="mv">Chuyển vườn cũ sang</button></details></div>`;
 const name=()=>{const v=$('nn').value.trim();if(!v){$('nm2').className='bug';$('nm2').textContent='Mẹ điền tên gọi của bé trước nhé.';$('nn').focus();return false}P.name=v;P.st=Date.now();return true}, open=()=>{P.ev=Math.max(P.ev,evoKey(P.pts));save();flush();home()};
 $('st').onclick=()=>name()&&open();$('nn').onkeydown=e=>{if(e.key==='Enter')$('st').click()};
 $('mv').onclick=()=>{const v=$('nn').value.trim(),r=restore($('ob').value);if(!r){$('nm2').className='bug';$('nm2').textContent='Đoạn vừa dán không phải bản sao lưu. Mẹ chép lại toàn bộ rồi dán nhé.';return}if(!P.name&&!v){$('nn').value='';name();$('nm2').textContent=`Đã nhận ${r}. Mẹ điền tên bé rồi bấm Bắt đầu.`;return}if(v)P.name=v;open()};
 if($('tk'))$('tk').onclick=()=>{const b=LUU.open(g,MAY);b.wiped=P.wiped;LUU.merge(P,b);P.name=$('nn').value.trim()||g.name;P.st=Date.now();ls.del('khach');build();open()}}
(async()=>{if(hasCfg())try{const m=await import('./cloud.js?v=3');cloud=m.connect(firebaseConfig);
  cloud.onUser(u=>{if(u){if(who?.uid!==u.uid)enter({uid:u.uid,email:u.email||'',key:'be-'+u.uid})}else if(!who||who.uid){who=null;login()}});}catch(e){console.warn(e);cloud=null}
 if(!cloud)login()})();
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
