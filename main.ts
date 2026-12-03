import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const iE=v=>typeof v?.e==='string',iN=v=>typeof v==='number',iS=v=>typeof v==='string';
const fn=x=>Number.isFinite(x)?x:NU;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let R;
function tk(s){const o=[];TR.lastIndex=0;let m;
while((m=TR.exec(s))!==null){
if(m[1]!==undefined)o.push(['n',+m[1]]);
else if(m[2]!==undefined)o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[4]!==undefined){const a=[m[4].charCodeAt(0)-64,+m[5]],b=m[6]===undefined?null:[m[6].charCodeAt(0)-64,+m[7]];
const nd=b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];R.push(nd);o.push(['r',nd]);}
else if(m[8]!==undefined)o.push(['w',m[8].toUpperCase()]);else o.push(['o',m[9]]);}
return o;}
function ps(s){const ts=tk(s);let i=0;const io=v=>ts[i]&&ts[i][0]==='o'&&ts[i][1]===v;
const B=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ts[i][0]==='o'&&ops.includes(ts[i][1]))a=['b',ts[i++][1],a,nx()];return a;};
const P=()=>{const t=ts[i++],k=t[0];
if(k!=='w'&&k!=='o')return k==='r'?t[1]:['l',t[1]];
if(k==='w'){if(io('(')){i++;const g=[];while(!io(')')){g.push(C());if(io(','))i++;}i++;return['f',t[1],g];}
return{'TRUE':['l',true],'FALSE':['l',false]}[t[1]]??['w',t[1]];}
const e=C();i++;return e;};
const U=()=>{if(io('-')||io('+'))return['n',ts[i++][1],U()];let a=P();while(io('%')){i++;a=['n','%',a];}return a;};
const C=B(B(B(B(B(U,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);return C();}
function run(T){const M=new Map(),od=[];
for(const L of T.split('\n')){if(!L)continue;const t=L.indexOf('\t'),c=L.charCodeAt(0)-64,r=+L.slice(1,t),s=L.slice(t+1),k=r*32+c;
if(s[0]==='='){R=[];M.set(k,{f:1,ast:ps(s.slice(1)),rf:R});od.push(k);}
else M.set(k,{f:0,v:s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s});}
for(const k of od){const x=M.get(k),out=[];
for(const n of x.rf){if(n[0]==='r'){const key=n[2]*32+n[1];if(M.get(key)?.f)out.push(key);}
else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const key=r*32+c;if(M.get(key)?.f)out.push(key);}}
x.d=out;}
for(const k of od){const seen=new Set();const go=d=>d===k||(!seen.has(d)&&(seen.add(d),M.get(d).d.some(go)));if(M.get(k).d.some(go))M.get(k).cyc=1;}
const cv=(c,r)=>{const k=r*32+c,x=M.get(k);if(!x)return null;if(!x.f)return x.v;if(x.cyc)return CI;
if(x.v===undefined)x.v=ev(x.ast)??0;return x.v;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(iN(v))return v;if(v===null)return 0;if(iE(v))return v;if(typeof v==='boolean')return+v;const m=NR.exec(v);return m?+m[1]/(m[2]==='%'?100:1):VA;};
const tt=v=>iS(v)?v:v===null?'':iE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const tb=v=>typeof v==='boolean'?v:iE(v)?v:v===null?false:iN(v)?v!==0:{'TRUE':true,'FALSE':false}[v.toUpperCase()]??VA;
const rk=v=>iN(v)?0:iS(v)?1:2;
const oo=(a,b)=>{if(a===null&&b===null)return 0;const D=z=>iN(z)?0:iS(z)?'':false;if(a===null)a=D(b);if(b===null)b=D(a);
const x=rk(a),y=rk(b);return x!==y?(x<y?-1:1):x===1?(a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0):+a<+b?-1:+a>+b?1:0;};
const ro=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const ag=(a,f)=>{const o=[];for(const x of a){const q=ro(x);
if(q)for(const v of co(q)){if(iE(v))return v;if(iN(v))o.push(v);}
else{const v=tn(ev(x));if(iE(v))return v;o.push(v);}}return f(o);};
const lk=(v,list,t)=>{if(v===null||iE(v))return -1;let f=-1;for(let k=0;k<list.length;k++){const x=list[k];
if(x===null||iE(x)||rk(x)!==rk(v))continue;const o=oo(x,v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>iE(v)?v:Math.trunc(v),W=x=>wh(tn(ev(x)));
const sd=(a,left)=>{const t=tt(ev(a[0]));if(iE(t))return t;const n=a.length===2?W(a[1]):1;if(iE(n))return n;if(n<0)return VA;return left?t.slice(0,n):t.slice(t.length-n);};
const pt=(a,k)=>{let n=tn(ev(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const D=new Date((n-25569)*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k];};
const vq=a=>{const v=ev(a[0]);if(iE(v))return[v];if(v===null)return[NA];const q=ro(a[1]);return q?[null,v,q]:[VA];};
const F={
SUM:[0,,a=>ag(a,xs=>fn(xs.reduce((s,x)=>s+x,0)))],
AVERAGE:[0,,a=>ag(a,xs=>xs.length?fn(xs.reduce((s,x)=>s+x,0)/xs.length):DV)],
MIN:[0,,a=>ag(a,xs=>xs.length?Math.min(...xs):0)],
MAX:[0,,a=>ag(a,xs=>xs.length?Math.max(...xs):0)],
COUNT:[0,,a=>{let n=0;for(const x of a){const q=ro(x);if(q){for(const v of co(q))if(iN(v))n++;continue;}const v=ev(x);if(iN(v)||typeof v==='boolean'||(iS(v)&&!iE(tn(v))))n++;}return n;}],
IF:[2,3,a=>{const c=tb(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;}],
VLOOKUP:[3,4,a=>{const[e,v,q]=vq(a);if(e)return e;const col=W(a[2]);if(iE(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(iE(ap))return ap;if(col<1||col>q[2]-q[0]+1)return col<1?VA:RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:cv(q[0]+col-1,q[1]+k);}],
INDEX:[2,3,a=>{const q=ro(a[0]);if(!q)return VA;let row=W(a[1]);if(iE(row))return row;let col=1;if(a.length===3){col=W(a[2]);if(iE(col))return col;}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}return row<1||col<1?VA:row>q[3]-q[1]+1||col>q[2]-q[0]+1?RF:cv(q[0]+col-1,q[1]+row-1);}],
MATCH:[2,3,a=>{const[e,v,q]=vq(a);if(e)return e;const t=a.length===3?W(a[2]):1;if(iE(t))return t;if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,co(q),Math.sign(t));return k<0?NA:k+1;}],
CONCAT:[0,,a=>{let s='';for(const x of a){const q=ro(x);for(const v of q?co(q):[ev(x)]){const t=tt(v);if(iE(t))return t;s+=t;}}return s;}],
LEFT:[1,2,a=>sd(a,1)],
RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>{const t=tt(ev(a[0]));return iE(t)?t:t.length;}],
DATE:[3,3,a=>{const p=[];for(const x of a){const v=W(x);if(iE(v))return v;p.push(v);}const yy=p[0]+Math.floor((p[1]-1)/12);if(p[0]<1900||p[0]>9999||(yy>=0&&yy<100))return NU;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return Number.isNaN(s)||s<61||s>2958465?NU:s;}],
YEAR:[1,1,a=>pt(a,0)],
MONTH:[1,1,a=>pt(a,1)],
DAY:[1,1,a=>pt(a,2)]};
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return cv(n[1],n[2]);
case'g':return VA;
case'w':return NM;
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);if(iE(x))return x;return n[1]==='%'?x/100:x===0?0:-x;}
case'f':{const d=F[n[1]];return d?(n[2].length>=d[0]&&n[2].length<=(d[1]||1e9)?d[2](n[2]):VA):NM;}
case'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=tt(a);if(iE(s))return s;const t=tt(b);return iE(t)?t:s+t;}
if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(iE(a))return a;if(iE(b))return b;const o=oo(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tn(a);if(iE(x))return x;const y=tn(b);if(iE(y))return y;
if(op==='+')return fn(x+y);
if(op==='-')return fn(x-y);
if(op==='*')return fn(x*y);
if(op==='/')return y===0?DV:fn(x/y);
if(x===0)return y===0?NU:y<0?DV:0;
const p=Math.pow(x,y);return Number.isNaN(p)?NU:fn(p);}}}
return od.map(k=>{const c=k%32,r=(k-c)/32,v=cv(c,r);
return String.fromCharCode(64+c)+r+'\t'+(iE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):iS(v)?JSON.stringify(v):String(v))+'\n';}).join('');}
for(const id of rd(I).sort()){mk(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',run(rf(I+'/'+id+'/workbook.txt','utf8')));}
