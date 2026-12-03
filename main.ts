import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:Q='/output'}=process.env;
const E=c=>({e:'#'+'VALUE! N/A DIV/0! NUM! REF! CIRC! NAME?'.split(' ')[c]}),e=v=>v&&typeof v=='object';
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){src=src.replace(/\$/g,'');
const TK=/ *(?:(\d+\.?\d*)|("[^"]*")|([A-Z][1-9]\d?\d?(?::[A-Z][1-9]\d?\d?)?)(?![A-Za-z0-9(])|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const ts=[];let m,i=0;
while(m=TK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1)];
if(t[3]){const[p,q=p]=t[3].split(':').map(at);return t[3].includes(':')?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return{TRUE:['l',true],FALSE:['l',false]}[w]||['m',w];for(i++;!op(')');op(',')&&i++)a.push(c());i++;return['f',w,a]}
const z=c();i++;return z};
const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
let c=pc;for(const o of['^','*/','+-','&','=<> < ><= >='])c=bin(c,o);return c()}
const EP=Date.UTC(1899,11,30);
function wb(text){const C=new Map(),F=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]=='='){x.a=P(s.slice(1));F.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;C.set(r*32+c,x)}
const nm=(n,o)=>{const k=n[0];if(k=='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.a)o.push(x)}else if(k=='g'){for(const x of F)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.push(x)}else if(k=='f')for(const a of n[2])nm(a,o);else{if(n[2]&&n[2][0])nm(n[2],o);if(n[3]&&n[3][0])nm(n[3],o)}};
const dep=new Map(F.map(f=>{const o=[];nm(f.a,o);return[f,o]}));
const circ=new Set(),cyc=(f,t=f,s=new Set([f]))=>dep.get(f).some(w=>w===t||!s.has(w)&&s.add(w)&&cyc(w,t,s));
for(const f of F)if(cyc(f))circ.add(f);
const val=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E(5);if(x.v==null&&(x.v=ev(x.a))==null)x.v=0;return x.v};
const fin=x=>isFinite(x)?x:E(3);
const toN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;const m=/^ *([+-]?(?:\d+\.?\d*|\.\d+)) *(%?) *$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(0)};
const toT=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const toB=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;return/^(TRUE|FALSE)$/i.test(v)?/^T/i.test(v):E(0)};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const O=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(e(v))return v;if(v===+v)o.push(v)}}else{const v=toN(ev(n));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||e(x)||e(v)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const Z=a=>{const v=toN(ev(a));return e(v)?v:Math.trunc(v)};
const W=(a,l,h)=>a.length<l||a.length>h;
const Ag=(a,f)=>{const x=ns(a);return x.e?x:f(x)};
const ex=(a,h)=>Ag(a,x=>{let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m});
const FN={SUM:a=>Ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>Ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E(2)),MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))n+=v===+v}else{const v=ev(x);n+=v===+v||typeof v=='boolean'||(typeof v=='string'&&!e(toN(v)))}}return n},IF:a=>{if(W(a,2,3))return E(0);const c=toB(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(W(a,3,4))return E(0);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(1);const q=rc(a[1]);if(!q)return E(0);const c=Z(a[2]);if(e(c))return c;const p=a.length==4?toB(ev(a[3])):true;if(e(p))return p;if(c<1)return E(0);if(c>q[3]-q[1]+1)return E(4);const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E(1);return val(q[1]+c-1,q[2]+k)},INDEX:a=>{if(W(a,2,3))return E(0);const q=rc(a[0]);if(!q)return E(0);let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(0);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(4);return val(q[1]+c-1,q[2]+r-1)},MATCH:a=>{if(W(a,2,3))return E(0);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(1);const q=rc(a[1]);if(!q)return E(0);let t=1;if(a.length==3){t=Z(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(1);const k=lk(v,cs(q),t);return k<0?E(1):k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=toT(v);if(e(t))return t;s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(W(a,1,1))return E(0);const t=toT(ev(a[0]));return e(t)?t:t.length},DATE:a=>{if(W(a,3,3))return E(0);const p=[];for(const x of a){const v=Z(x);if(e(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E(3);const mo=y*12+m-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)-EP)/864e5+d-1;if(!(s>=61&&s<=2958465))return E(3);return s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(W(a,1,2))return E(0);const t=toT(ev(a[0]));if(e(t))return t;const n=a.length==2?Z(a[1]):1;if(e(n))return n;if(n<0)return E(0);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){if(W(a,1,1))return E(0);let n=toN(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(3);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return val(n[1],n[2]);if(k=='g'||k=='m')return E(k=='g'?0:6);if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=toN(ev(n[2]));return e(x)?x:-x||0}if(k=='p'){const x=toN(ev(n[1]));return e(x)?x:x/100}if(k=='f'){const f=FN[n[1]];return f?f(n[2]):E(6)}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=='&'){const s=toT(a);if(e(s))return s;const t=toT(b);return e(t)?t:s+t}if(o[0]>='<'&&o[0]<='>'){if(e(a))return a;if(e(b))return b;const r=O(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=toN(a);if(e(x))return x;const y=toN(b);if(e(y))return y;if(o=='+'||o=='-'||o=='*')return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?E(2):fin(x/y);if(x==0&&y==0)return E(3);if(x==0&&y<0)return E(2);const p=Math.pow(x,y);return isNaN(p)?E(3):fin(p)}
return F.map(x=>{const v=val(x.c,x.r);return x.ref+'\t'+(e(v)?v.e:v==null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0))+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){const o=Q+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
