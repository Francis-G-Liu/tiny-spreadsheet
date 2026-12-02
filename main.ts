import*as fs from'node:fs';
let Q=Math,e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',C,A,F,M,VS,T,P,S=0,
X=v=>{throw v},th=v=>v?.[0]=='#'?X(v):v,[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),
ty=v=>typeof v,
tn=v=>{v=uv(v);if(ty(v)!='string')return+v;return/^\s*\d+%?\s*$/.test(v)?parseFloat(v)*(v.endsWith('%')?.01:1):X(VL)},
tt=v=>{v=uv(v);return v==null?'':ty(v)=='string'?v:v===!0?'TRUE':v===!1?'FALSE':+v.toPrecision(15)+''},
tb=v=>{v=uv(v);return v===!0||v===!1?v:v==null?!1:ty(v)=='number'?!!v:v[0]=='F'?!1:X(VL)},
ky=v=>ty(v)=='number'?[0,v]:[1,v.toLowerCase()],
cp=(a,b,x,y)=>{a=uv(a)??0;b=uv(b)??0;x=ky(a);y=ky(b);return x[0]-y[0]||(x[1]>y[1])-(x[1]<y[1])},
lk=(v,q,t,fc,f=-1,i=0,r,c,o)=>{for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[fc?0:2];c++){o=cp(cv(r*32+c),v);if(t){if(t*o>0)return f;f=i}else if(!o)return i;i++}return f},
fin=v=>v*0==0?v:X(NU),
uv=v=>v?.push?v[0]==v[2]&&v[1]==v[3]?th(cv(v[1]*32+v[0])):X(VL):th(v),
cv=(k,t,p,v)=>{if(A[k]==null)return C[k]??null;if(k in M)return M[k];if(VS[k])return CI;VS[k]=1;t=T;p=P;T=A[k].slice(1).match(/"[^"]*"|[\d.]+|[A-Za-z$][\w$]*|<[=>]|>=|./g)||[];P=0;try{v=uv(pE(1))}catch(x){v=x?.[0]=='#'?x:VL}T=t;P=p;VS[k]=0;return M[k]=v??0},
pk=()=>T[P]||'',nx=()=>T[P++]||'',
rf=(s,m,c,r)=>{m=/^\$?([A-Z])\$?(\d+)$/.exec(s);return m&&(c=m[1].charCodeAt(0)-64,r=+m[2],[c,r,c,r])},
pE=(m,l,o,p,r,x,t,aS,i,g)=>{
if(pk()=='-'){nx();r=pE(6);S||(l=-tn(r))}else{t=nx();if(t[0]=='"')l=t.slice(1,-1);else if(+t==+t)l=+t;else if(t=='('){l=pE(1);nx()}else if(pk()=='('){nx();i=FN.indexOf(t[0]+t[1]+t.length)/4;aS=[];for(;pk()!=')';){aS.push(P);S++;pE(1);S--;pk()==','&&nx()}nx();l=S?0:i<0?X(NM):call(i,aS)}else{g=rf(t);if(g&&pk()==':'){nx();aS=rf(nx());l=[g[0],g[1],aS[0],aS[1]]}else l=g||(t=='TRUE'?!0:t=='FALSE'?!1:S?0:X(NM))}}
pk()=='%'&&(nx(),S||(l=tn(l)/100));
for(;;){o=pk();p=+'111233445'['=<>&+-*/^'.indexOf(o[0])]||0;if(p<m)return l;nx();r=pE(p+1);S?l=0:p>2?(x=tn(l),r=tn(r),l=o=='/'?r?fin(x/r):X(DV):o=='^'?!x&&!r?X(NU):!x&&r<0?X(DV):fin(Q.pow(x,r)):fin(eval('x'+o+'r'))):p==2?l=tt(l)+tt(r):l=!!({'=':2,'<>':5,'<':1,'>':4,'<=':3,'>=':6}[o]>>(cp(l,r)+1)&1)}},
FN='SU3 AV7 MI3 MA3 CO5 CO6 IF2 VL7 IN5 MA5 LE4 RI5 LE3 DA4 YE4 MO5 DA3',
call=(i,S,n=S.length,evs=(j,p,v)=>(p=P,P=S[j],v=pE(1),P=p,v),ei=j=>tn(evs(j)),lp=(f,q,r,c)=>{for(j=0;j<n;j++){v=evs(j);q=v?.push?v:0;if(q){for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[2];c++)VS[r*32+c]&&X(CI);for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[2];c++)f(cv(r*32+c),1)}else f(v,0)}},q,w,h,v,c,r,s,ns,j)=>{
if(i==6)return tb(evs(0))?uv(evs(1)):n>2?uv(evs(2)):!1;
if(i<6){if(i==4){c=0;lp((v,q)=>q?ty(v)=='number'&&c++:v!=null&&(ty(v)!='string'||/^\s*\d+%?\s*$/.test(v))&&c++);return c}
if(i==5){s='';lp(v=>s+=tt(v));return s}
ns=[];lp((v,q)=>q?ty(v)=='number'?ns.push(v):th(v):ns.push(tn(v)));
s=ns.reduce((x,y)=>x+y);return i==0?s:i==1?s/ns.length:i==2?Q.min(...ns):Q.max(...ns)}
if(i>6&&i<10){v=i==8?0:uv(evs(0));q=evs(i==8?0:1);w=q[2]-q[0]+1;h=q[3]-q[1]+1;
if(i==7){c=ei(2);return c>w?X(RF):(r=lk(v,q,n>3&&!tb(evs(3))?0:1,1))<0?X(NA):cv((q[1]+r)*32+q[0]+c-1)}
if(i==9)return(r=lk(v,q,n>2?ei(2):1))<0?X(NA):r+1;
r=ei(1);c=n>2?ei(2):1;return r<1?X(VL):r>h||c>w?X(RF):cv((q[1]+r-1)*32+q[0]+c-1)}
if(i<13){s=tt(evs(0));return i==12?s.length:(r=n>1?ei(1):1,i==10?s.slice(0,r):s.slice(-r))}
if(i==13)return(r=ei(0))<1900||r>9999?X(NU):Date.UTC(r,ei(1)-1,ei(2))/864e5+25569;
r=new Date((ei(0)-25569)*864e5);return[r.getUTCFullYear(),r.getUTCMonth()+1,r.getUTCDate()][i-14]},
run=(t,ln,ref,ct,k,o='',v)=>{
C=[];A=[];F=[];M=[];VS=[];
for(ln of t.split('\n'))ln&&(([ref,ct]=ln.split('\t')),k=(ref=rf(ref))[1]*32+ref[0],ct[0]=='='?(A[k]=ct,F.push(k)):C[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:isNaN(ct)?ct:+ct);
for(k of F)o+=String.fromCharCode(64+k%32)+(k/32|0)+'\t'+((v=cv(k))?.[0]=='#'?v:ty(v)=='string'?'"'+v+'"':tt(v))+'\n';return o};
for(let id of fs.readdirSync(I))try{let d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch{}
