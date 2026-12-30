/* Dữ liệu của một bé: tạo mới, đóng gói để lưu, gộp hai bản từ hai máy.
   Quy tắc gộp: số lần đúng đếm riêng theo từng máy rồi cộng lại, mỗi từ lấy bản mới nhất,
   nên hai máy cùng học không ghi đè mất của nhau. */
const LUU=(()=>{
const OKW=/^[a-z]+( [a-z]+)*$/, num=(x,d=0)=>Number.isFinite(+x)&&x!==null&&x!==''?+x:d, obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const one=(x,a,d)=>a.includes(+x)?+x:d, text=(x,n)=>String(x??'').slice(0,n);
function fresh(may='may'){const p={v:1,may,name:'',mail:'',d:{},ng:{},col:{},n:4,b:0,lvl:1,snd:true,st:0,ev:0,wiped:0,cu:[],xcu:{},w:{}};
 Object.defineProperty(p,'pts',{enumerable:false,configurable:true,get(){return Object.values(this.d).reduce((a,b)=>a+b,0)},set(v){this.d[this.may]=(this.d[this.may]||0)+Math.max(0,v-this.pts)}});return p}
const word=x=>{x=obj(x);return{lv:Math.min(6,Math.max(0,num(x.lv))),iv:Math.min(4,Math.max(0,num(x.iv))),due:num(x.due),ok:num(x.ok),bad:num(x.bad),t:num(x.t),miss:(Array.isArray(x.miss)?x.miss:[]).map(m=>String(m).replace(/[^a-z ]/g,'').slice(0,16)).filter(Boolean).slice(-3)}};
const packW=x=>[x.lv,x.iv,x.due,x.ok,x.bad,x.t,x.miss.join(',')].join('|');
const openW=s=>{const[lv,iv,due,ok,bad,t,miss]=String(s).split('|');return word({lv,iv,due,ok,bad,t,miss:(miss||'').split(',')})};
const words=a=>(Array.isArray(a)?a:[]).map(obj).filter(x=>OKW.test(x.w)&&x.w.length<=16).slice(0,60).map(x=>({w:x.w,vi:text(x.vi,40).replace(/[|\n]/g,' '),ic:/^[a-z0-9-]*$/.test(x.ic||'')?x.ic||'':''}));
const packC=t=>({t:t.t||0,level:t.level,name:t.name,words:t.words.map(x=>`${x.w}|${x.vi}|${x.ic}`).join('\n')});
function openC(id,x){x=obj(x);return{id,t:num(x.t),level:one(x.level,[1,2,3,4,5],2),name:text(x.name||'Từ của mẹ',24),words:words(typeof x.words==='string'?x.words.split('\n').map(l=>{const[w,vi,ic]=l.split('|');return{w,vi,ic}}):x.words)}}
/* Đóng gói gọn để gửi lên Firestore */
function pack(p){const cu={};p.cu.forEach(t=>cu[t.id]=packC(t));for(const k in p.xcu)cu[k]={t:p.xcu[k],xoa:true};
 const w={};for(const k in p.w)if(p.w[k].t)w[k]=packW(p.w[k]);
 return{v:1,name:p.name,mail:p.mail,d:{...p.d},ng:{...p.ng},col:{...p.col},n:p.n,b:p.b,lvl:p.lvl,snd:p.snd,st:p.st,ev:p.ev,wiped:p.wiped,cu,w}}
/* Mở gói. Đọc được cả bản sao lưu của Vườn từ vui trên Claude (có pts, cu là danh sách) */
function open(o,may){o=obj(o);const p=fresh(may),old=!o.d&&o.pts!=null;
 p.name=text(o.name,20);p.mail=text(o.mail,120);
 for(const[k,v]of Object.entries(obj(o.ng)))if(/^\d{8}-[a-z0-9]{1,12}$/.test(k)&&/^\d+\|\d+$/.test(v))p.ng[k]=v;
 p.n=one(o.n,[3,4,5,6],4);p.b=one(o.b,[0,1,2],0);p.lvl=one(o.lvl,[1,2,3,4,5],1);p.snd=o.snd!==false;p.st=num(o.st);p.wiped=num(o.wiped);
 for(const[k,v]of Object.entries(old?{goc:o.pts}:obj(o.d)))if(/^[a-z0-9]{1,12}$/.test(k))p.d[k]=Math.max(0,Math.floor(num(v)));
 for(const[k,v]of Object.entries(obj(o.col)))if(/^\d{1,4}$/.test(k))p.col[k]=Math.abs(num(v))%99;
 p.ev=Number.isFinite(o.ev)?o.ev:evoKey(p.pts);
 const cu=Array.isArray(o.cu)?Object.fromEntries(o.cu.map((t,i)=>[obj(t).id||'cu'+i,{...obj(t),t:num(obj(t).t,1)}])):obj(o.cu);
 for(const[k,x]of Object.entries(cu))if(/^cu\d{1,16}$/.test(k)){if(obj(x).xoa)p.xcu[k]=num(x.t);else{const t=openC(k,x);if(t.words.length)p.cu.push(t)}}
 p.cu.sort((a,b)=>a.id<b.id?-1:1);
 for(const[k,x]of Object.entries(obj(o.w)))if(OKW.test(k)&&k.length<=16){const s=typeof x==='string'?openW(x):word(x);if(s.t)p.w[k]=s}
 return p}
/* Gộp bản b vào bản a (sửa ngay trên a) */
function merge(a,b){
 if(b.wiped>a.wiped){const may=a.may;for(const k of Object.keys(a))delete a[k];Object.assign(a,open(pack(b),may));a.may=may;return a}
 if(b.wiped<a.wiped)return a;
 for(const k in b.d)a.d[k]=Math.max(a.d[k]||0,b.d[k]);
 for(const k in b.ng)if(!a.ng[k]||parseInt(b.ng[k])>parseInt(a.ng[k]))a.ng[k]=b.ng[k];
 if(b.st>a.st)for(const k of['name','n','b','lvl','snd','col','st'])a[k]=typeof b[k]==='object'?{...b[k]}:b[k];
 a.ev=Math.max(a.ev,b.ev);
 for(const k in b.w){const o=a.w[k],n=b.w[k];if(!o||n.t>o.t)a.w[k]={...n,miss:[...n.miss]};if(o&&!a.w[k].due)a.w[k].due=Math.max(o.due,n.due)}/* due > 0 nghĩa là từng tự viết được: không để mất khi gộp */
 for(const k in b.xcu)a.xcu[k]=Math.max(a.xcu[k]||0,b.xcu[k]);
 for(const t of b.cu){const i=a.cu.findIndex(x=>x.id===t.id);if(i<0)a.cu.push(t);else if(t.t>a.cu[i].t)a.cu[i]=t}
 a.cu=a.cu.filter(t=>!(a.xcu[t.id]>=t.t)).sort((x,y)=>x.id<y.id?-1:1);return a}
/* Nhật ký dùng app: mỗi ngày, mỗi máy một dòng "số câu|số giây" */
const day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function mark(p,sec){const k=day()+'-'+p.may,[q,s]=(p.ng[k]||'0|0').split('|').map(Number);p.ng[k]=(q+1)+'|'+(s+Math.round(sec))}
/* Gom theo ngày: {20261226:{q,s}} */
function days(p){const r={};for(const k in p.ng){const[q,s]=p.ng[k].split('|').map(Number),d=k.slice(0,8);r[d]??={q:0,s:0};r[d].q+=q;r[d].s+=s}return r}
/* Chỉ lấy phần khác so với bản trên mạng, để gửi ít nhất có thể */
function diff(o,n){const r={};for(const k in n){const x=n[k],y=o?.[k];if(x&&typeof x==='object'){const s={};for(const j in x)if(JSON.stringify(x[j])!==JSON.stringify(y?.[j]))s[j]=x[j];if(Object.keys(s).length)r[k]=s}else if(x!==y)r[k]=x}return Object.keys(r).length?r:null}
return{fresh,pack,open,merge,diff,mark,days,day}})();
if(typeof module!=='undefined')module.exports=LUU;
