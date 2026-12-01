import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>typeof v==='object'&&v!==null,BL=null,th=v=>{if(isE(v))throw v;return v};
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E);
const tn=v=>{th(v);if(typeof v!=='string')return+v;let m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v);if(!m)throw VL;return m[2]?+m[1]/100:+m[1]};
const tt=v=>{th(v);return typeof v==='string'?v:v===BL?'':typeof v==='boolean'?String(v).toUpperCase():+v.toPrecision(15)+''};
const tb=v=>{th(v);if(typeof v!=='string')return!!v;let u=v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u[0]==='T';throw VL};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,ky=v=>typeof v==='string'?v.toLowerCase():+v;
const cp=(a,b)=>{if(a===BL)a=b===BL?0:[0,'',false][rk(b)];if(b===BL)b=[0,'',false][rk(a)];let r=rk(a)-rk(b);if(r)return r<0?-1:1;let x=ky(a),y=ky(b);return x<y?-1:x>y?1:0};
const lk=(v,vs,t,st=1)=>{let b=-1;for(let i=0,j=0;j<vs.length;i++,j+=st){let c=vs[j];if(typeof c!==typeof v)continue;let k=cp(c,v);if(!t){if(!k)return i}else if(t*k<=0)b=i;else break}return b};
const lx=s=>{let t=[],m,R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z_][A-Za-z0-9_$.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;while(m=R.exec(s))t.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['w',m[3]]:['o',m[4]]);t.push(['o','']);return t};
let T,P;
const pk=()=>T[P],nx=()=>T[P++],isO=o=>pk()[0]==='o'&&pk()[1]===o;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const rf=s=>{let m=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s);return m&&[m[1].charCodeAt(0)-64,+m[2]]};
const pE=mp=>{let l=pPct();for(;;){let pr=BP[pk()[1]];if(!(pr>=mp))return l;l=['b',nx()[1],l,pE(pr+1)]}};
const pPct=()=>{let x=pSgn();while(isO('%'))x=['%',x],nx();return x};
const pSgn=()=>{if(isO('-')||isO('+')){let o=nx()[1];return['u',o,pSgn()]}return pPri()};
const pPri=()=>{let t=nx();if('ns'.includes(t[0]))return['v',t[1]];if(t[1]==='('){let x=pE(1);nx();return x}if(t[0]==='w'){if(isO('(')){nx();let a=[];while(!isO(')')){a.push(pE(1));isO(',')&&nx()}nx();return['c',t[1].toUpperCase(),a]}let u=t[1].toUpperCase();if(u==='TRUE'||u==='FALSE')return['v',u[0]==='T'];let m=rf(t[1]);if(m){if(isO(':')){nx();let m2=rf(nx()[1]);return['g',Math.min(m[0],m2[0]),Math.min(m[1],m2[1]),Math.max(m[0],m2[0]),Math.max(m[1],m2[1])]}return['r',m[0],m[1]]}}return['e']};
const run=txt=>{
let M=new Map(),F=[];
for(let ln of txt.split('\n')){let[ref,ct]=ln.split('\t'),m=ct===undefined?0:rf(ref);if(!m)continue;let k=m[1]*32+m[0];
if(ct[0]==='='){let a=['e'];try{T=lx(ct.slice(1));P=0;a=pE(1)}catch(e){}M.set(k,a);F.push([ref,k])}
else M.set(k,ct[0]==="'"?ct.slice(1):ct==='TRUE'||ct==='FALSE'?ct[0]==='T':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}
let ED=new Map();
const wk=(n,o)=>{if(!Array.isArray(n))return;if(typeof n[0]!=='string')return n.forEach(x=>wk(x,o));const add=k=>Array.isArray(M.get(k))&&o.push(k);if(n[0]==='r')add(n[2]*32+n[1]);else if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)add(r*32+c)}else n.slice(1).forEach(x=>wk(x,o))};
for(let[,k]of F){let o=[];wk(M.get(k),o);ED.set(k,o)}
let CC=new Set();
for(let[,k]of F){let sn=new Set(),st=[...ED.get(k)];while(st.length){let x=st.pop();if(x===k){CC.add(k);break}sn.has(x)||(sn.add(x),st.push(...ED.get(x)))}}
let memo=new Map();
const cv=k=>{if(CC.has(k))return CI;let e=M.get(k);if(!Array.isArray(e))return e===undefined?BL:e;if(memo.has(k))return memo.get(k);let v;try{v=ev(e)}catch(x){v=isE(x)?x:VL}memo.set(k,v=v===BL?0:v);return v};
const grid=n=>{let vs=[],w=n[3]-n[1]+1||1,h=n[4]-n[2]+1||1;for(let i=0;i<w*h;i++)vs.push(cv((n[2]+(i/w|0))*32+n[1]+i%w));return[w,h,vs]};
const isR=n=>'rg'.includes(n[0]);
const scan=(a,f)=>isR(a)?grid(a)[2].forEach(v=>f(v,0)):f(ev(a),1);
const ev=n=>{switch(n[0]){case'v':return n[1];case'e':throw NM;case'r':return th(cv(n[2]*32+n[1]));case'g':throw VL;case'%':{let r=tn(ev(n[1]))/100;return isFinite(r)?r:th(NU)}case'u':{let v=ev(n[2]);return n[1]==='+'?v:-tn(v)||0}case'c':return th(call(n[1],n[2]))}
let o=n[1];
if(o==='&')return tt(ev(n[2]))+tt(ev(n[3]));
if(BP[o]===1){let k=cp(ev(n[2]),ev(n[3]));return{'=':!k,'<>':!!k,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0}[o]}
let x=tn(ev(n[2])),y=tn(ev(n[3]));
let r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(y?x/y:th(DV)):!x&&!y?th(NU):!x&&y<0?th(DV):Math.pow(x,y);
return isFinite(r)?r||0:th(NU)};
const call=(nm,ar)=>{
let f={SUM:9,AVERAGE:9,MIN:9,MAX:9,COUNT:9,CONCAT:9,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11}[nm];
if(f===undefined)throw NM;if(ar.length<(f/10|0)||ar.length>(f%10===9?99:f%10))throw VL;
const ei=i=>Math.trunc(tn(ev(ar[i])));
if(f===9){
if(nm==='COUNT'){let c=0;for(let a of ar){try{scan(a,(v,q)=>{if(typeof v==='number')c++;else if(q&&v!==BL){if(typeof v!=='string')c++;else try{tn(v);c++}catch(e){}}})}catch(e){}}return c}
if(nm==='CONCAT'){let s='';for(let a of ar)scan(a,v=>{s+=tt(v)});return s}
let ns=[];for(let a of ar)scan(a,(v,q)=>{if(q||typeof v==='number')ns.push(tn(v));else th(v)});
if(nm==='MIN'||nm==='MAX')return ns.length?nm==='MIN'?Math.min(...ns):Math.max(...ns):0;
let s=ns.reduce((a,b)=>a+b,0),r=nm==='SUM'?s:s/ns.length;if(nm!=='SUM'&&!ns.length)throw DV;return isFinite(r)?r||0:th(NU)}
switch(nm){
case'IF':return tb(ev(ar[0]))?ev(ar[1]):ar[2]?ev(ar[2]):false;
case'VLOOKUP':{let v=ev(ar[0]);if(v===BL)throw NA;if(!isR(ar[1]))throw VL;let[w,,vs]=grid(ar[1]),c=ei(2),ap=ar[3]?tb(ev(ar[3])):true;if(c<1)throw VL;if(c>w)throw RF;let ix=lk(v,vs,ap?1:0,w);return ix<0?th(NA):vs[ix*w+c-1]}
case'INDEX':{if(!isR(ar[0]))throw VL;let[w,h,vs]=grid(ar[0]),r=ei(1),c;if(ar[2])c=ei(2);else if(h<2&&w>1){c=r;r=1}else c=1;if(r<1||c<1)throw VL;if(r>h||c>w)throw RF;return vs[(r-1)*w+c-1]}
case'MATCH':{let v=ev(ar[0]);if(v===BL)throw NA;if(!isR(ar[1]))throw VL;let t=Math.sign(ar[2]?ei(2):1);let[w,h,vs]=grid(ar[1]);if(h>1&&w>1)throw NA;let ix=lk(v,vs,t);return ix<0?th(NA):ix+1}
case'LEFT':case'RIGHT':{let s=tt(ev(ar[0])),n=ar[1]?ei(1):1;if(n<0)throw VL;return nm==='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n))}
case'LEN':return tt(ev(ar[0])).length;
case'DATE':{let y=ei(0),m=ei(1),d=ei(2);if(y<1900||y>9999||!isFinite(m+d))throw NU;let s=Date.UTC(y,m-1,d)/864e5+25569;return isFinite(s)&&s>=61&&s<=2958465?s:th(NU)}
default:{let s=Math.floor(tn(ev(ar[0])));if(s<61||s>2958465)throw NU;let p=new Date((s-25569)*864e5);return nm[0]==='Y'?p.getUTCFullYear():nm[0]==='M'?p.getUTCMonth()+1:p.getUTCDate()}}};
let out='';
for(let[ref,k]of F){let v=cv(k);out+=ref+'\t'+(isE(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?String(v).toUpperCase():v||0)+'\n'}
return out};
for(let id of fs.readdirSync(I).sort()){let d=O+'/'+id,f=d+'/values.txt',txt;try{txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch(e){continue}fs.mkdirSync(d,{recursive:true});fs.chmodSync(d,0o755);fs.writeFileSync(f,run(txt));fs.chmodSync(f,0o644)}
