/* Aptitude Daily 25 — question engine.
   New questions are generated in the patterns of previous papers (SSC, APPSC/TSPSC Groups, UPSC CSAT, IBPS/SBI Clerk & PO).
   Each date gets a fixed seed, so every user gets the same paper for that date. */
(function (G) {
  function xmur(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return ()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return (h^=h>>>16)>>>0}}
  function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function RNG(seed){const f=mulberry(xmur(String(seed))());return {f,
    int:(a,b)=>a+Math.floor(f()*(b-a+1)),
    pick:a=>a[Math.floor(f()*a.length)],
    shuf:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}}

  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const f2=x=>{const v=Math.round(x*100)/100;return Number.isInteger(v)?String(v):v.toFixed(2).replace(/0$/,'')};
  const rs=x=>'₹'+(Math.round(x*100)/100).toLocaleString('en-IN');
  const LT=i=>String.fromCharCode(64+i);
  const PS=c=>c.charCodeAt(0)-64;
  const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');

  function opts(r,correct,dists,fmt){
    fmt=fmt||String;const out=[fmt(correct)];
    for(const d of dists){if(out.length>=4)break;if(d===undefined||d===null)continue;const s=fmt(d);if(!out.includes(s)&&!/NaN|Infinity|undefined/.test(s))out.push(s)}
    let k=1;while(out.length<4&&typeof correct==='number'&&k<50){const st=Math.max(1,Math.round(Math.abs(correct)*0.1));
      for(const c of [correct+k*st,correct-k*st]){const s=fmt(c);if(out.length<4&&!out.includes(s)&&c>0)out.push(s)}k++}
    const sh=r.shuf(out);return {o:sh,a:sh.indexOf(out[0])};
  }
  const Q=(q,O,e,k,extra)=>Object.assign({q,o:O.o,a:O.a,e,k},extra||{});

  // ---------------- ARITHMETIC ----------------
  const A=[];
  const add=(arr,id,t,ex,fn)=>arr.push({id,t,ex,fn});

  add(A,'pct_less','Percentage',['SSC','Groups','Bank'],r=>{
    const p=r.pick([10,20,25,40,50,60,75,100]);const ans=p/(100+p)*100;
    return Q(`If A's salary is ${p}% more than B's salary, then B's salary is how much percent less than A's salary?`,
      opts(r,ans,[p,p<100?p/(100-p)*100:p/2,ans+5],x=>f2(x)+'%'),
      `Let B = 100. Then A = ${100+p}.\nB is less than A by ${p}.\nPercent less (on A) = ${p}/${100+p} × 100 = ${f2(ans)}%.`,
      `Less % = r/(100 + r) × 100`)});

  add(A,'succ_pct','Successive Percentage',['SSC','Groups','Bank','CSAT'],r=>{
    const a=r.pick([10,20,25,30,40,50]),b=r.pick([10,20,25,30]);const net=a-b-a*b/100;
    const fc=x=>Math.abs(x)<1e-9?'No change':f2(Math.abs(x))+'% '+(x>0?'increase':'decrease');
    return Q(`The price of an article is first increased by ${a}% and then decreased by ${b}%. What is the net change in price?`,
      opts(r,net,[a-b,a-b+a*b/100,-net,net-5],fc),
      `Let price = 100.\nAfter +${a}% → ${100+a}.\nAfter −${b}% → ${100+a} × ${(100-b)}/100 = ${f2((100+a)*(100-b)/100)}.\nNet change = ${f2(net)} → ${fc(net)}.`,
      `Net % = a + b + ab/100 (use −b for a decrease) = ${a} − ${b} − ${a*b/100}`)});

  add(A,'markup','Profit & Discount',['SSC','Groups','Bank'],r=>{
    const m=r.pick([20,25,30,40,50]),d=r.pick([10,15,20,25]);const net=(100+m)*(100-d)/100-100;
    const fc=x=>Math.abs(x)<1e-9?'No profit no loss':f2(Math.abs(x))+'% '+(x>0?'profit':'loss');
    return Q(`A shopkeeper marks his goods ${m}% above the cost price and allows a discount of ${d}%. Find his gain or loss percent.`,
      opts(r,net,[m-d,-net,m-d+m*d/100,net+2.5],fc),
      `Let CP = 100 → MP = ${100+m}.\nSP = ${100+m} × ${100-d}/100 = ${f2((100+m)*(100-d)/100)}.\nResult = ${f2(net)} on 100 → ${fc(net)}.`,
      `Net % = m − d − (m × d)/100`)});

  add(A,'pl_sp','Profit & Loss',['SSC','Groups','Bank'],r=>{
    const cp=r.int(4,30)*100,l=r.pick([5,10,20,25]),g=r.pick([5,10,15,20,25]);const sp=cp*(100-l)/100,ans=cp*(100+g)/100;
    return Q(`By selling an article for ${rs(sp)}, a man loses ${l}%. At what price should he sell it to gain ${g}%?`,
      opts(r,ans,[sp*(100+g)/100,cp*(100+g+l)/100,cp+g*10],rs),
      `CP = SP × 100/(100 − loss) = ${sp} × 100/${100-l} = ${rs(cp)}.\nRequired SP = ${cp} × ${100+g}/100 = ${rs(ans)}.`,
      `New SP = Old SP × (100 + g)/(100 − l)`)});

  add(A,'si_times','Simple Interest',['SSC','Groups','Bank'],r=>{
    const n=r.pick([4,5,6,8,10,12]),k=r.pick([3,4,5,6]);const ans=(k-1)*n;
    return Q(`A sum of money becomes double itself in ${n} years at simple interest. In how many years will it become ${k} times itself?`,
      opts(r,ans,[k*n,(k-1)*n+n/2,n*k/2,ans-n],x=>f2(x)+' years'),
      `Doubling means interest = P in ${n} years.\n${k} times means interest = ${k-1}P.\nTime = ${k-1} × ${n} = ${ans} years.`,
      `Time for k times = (k − 1) × time to double`)});

  add(A,'ci2','Compound Interest',['SSC','Groups','Bank'],r=>{
    const P=r.pick([5000,8000,10000,12000,15000,20000,25000]),R=r.pick([5,10,15,20]);const ci=P*R*(200+R)/10000,si=2*P*R/100;
    return Q(`Find the compound interest on ${rs(P)} for 2 years at ${R}% per annum, compounded annually.`,
      opts(r,ci,[si,ci+P*R*R/10000,ci-P*R*R/20000,P+ci],rs),
      `Amount = ${P} × (1 + ${R}/100)² = ${f2(P*(1+R/100)**2)}.\nCI = Amount − P = ${rs(ci)}.`,
      `2-year CI rate = 2R + R²/100 = ${f2(2*R+R*R/100)}% of P`)});

  add(A,'cisi','Compound Interest',['SSC','Groups','Bank','CSAT'],r=>{
    const R=r.pick([4,5,8,10,20]),P=r.pick([2500,4000,5000,8000,10000,12500,16000]);const D=P*R*R/10000;
    return Q(`The difference between compound interest and simple interest on a sum for 2 years at ${R}% per annum is ${rs(D)}. Find the sum.`,
      opts(r,P,[P*2,P/2,D*100/R,P+D*100],rs),
      `For 2 years, CI − SI = P × (R/100)².\n${D} = P × (${R}/100)² → P = ${D} × ${10000/(R*R)} = ${rs(P)}.`,
      `P = D × (100/R)²`)});

  add(A,'ratio3','Ratio & Proportion',['SSC','Groups','Bank'],r=>{
    let a,b,c,d;do{a=r.int(2,9);b=r.int(2,9);c=r.int(2,9);d=r.int(2,9)}while(a===b||c===d);
    let x=a*c,y=b*c,z=b*d;const g=gcd(gcd(x,y),z);x/=g;y/=g;z/=g;
    const f=v=>v.join(' : ');
    return Q(`If A : B = ${a} : ${b} and B : C = ${c} : ${d}, find A : B : C.`,
      opts(r,[x,y,z],[[a,b,d],[a*d,b*c,b*d],[a*c,b*d,c*d],[z,y,x]],f),
      `Make B common: B is ${b} in the first ratio and ${c} in the second.\nMultiply first by ${c} and second by ${b}:\nA : B : C = ${a*c} : ${b*c} : ${b*d} = ${f([x,y,z])}.`,
      `A : B : C = (a×c) : (b×c) : (b×d)`)});

  add(A,'avg_new','Average',['SSC','Groups','Bank','CSAT'],r=>{
    const n=r.int(5,14),x=r.int(20,60),inc=r.int(1,4),y=x+inc;const ans=(n+1)*y-n*x;
    return Q(`The average of ${n} numbers is ${x}. When one more number is included, the average becomes ${y}. Find the new number.`,
      opts(r,ans,[y+inc,ans+n,ans-inc,y*2],String),
      `Total of ${n} numbers = ${n} × ${x} = ${n*x}.\nTotal of ${n+1} numbers = ${n+1} × ${y} = ${(n+1)*y}.\nNew number = ${(n+1)*y} − ${n*x} = ${ans}.`,
      `New number = new average + n × increase = ${y} + ${n} × ${inc} = ${ans}`)});

  add(A,'work2','Time & Work',['SSC','Groups','Bank','CSAT'],r=>{
    const [a,b,ans]=r.pick([[10,15,6],[12,24,8],[20,30,12],[6,12,4],[18,9,6],[15,30,10],[12,36,9],[24,40,15],[30,20,12],[45,30,18],[28,21,12],[40,60,24]]);
    return Q(`A can complete a work in ${a} days and B can complete it in ${b} days. In how many days can they complete it working together?`,
      opts(r,ans,[(a+b)/2,ans+2,ans-1,Math.abs(a-b)],x=>f2(x)+' days'),
      `A's 1-day work = 1/${a}, B's = 1/${b}.\nTogether = 1/${a} + 1/${b} = ${a+b}/${a*b}.\nDays = ${a*b}/${a+b} = ${ans} days.`,
      `Together = (a × b)/(a + b)`)});

  add(A,'work3','Time & Work',['SSC','Groups','Bank'],r=>{
    const [a,b,ab]=r.pick([[10,15,6],[12,24,8],[20,30,12],[15,30,10],[30,20,12],[40,60,24]]);const k=r.int(2,Math.max(2,ab-2));
    const left=1-k/ab;const ans=left*b;
    return Q(`A and B can do a work in ${a} days and ${b} days respectively. They work together for ${k} days, and then A leaves. In how many days will B finish the remaining work?`,
      opts(r,ans,[ans+k,b-k,left*a,ans/2],x=>f2(x)+' days'),
      `Together they do 1/${ab} per day (since ${a}×${b}/(${a}+${b}) = ${ab}).\nIn ${k} days: ${k}/${ab} done → remaining ${f2(left*ab)}/${ab}.\nB alone: remaining × ${b} = ${f2(ans)} days.`,
      `LCM method: total work = LCM(${a},${b}) units; find per-day units and subtract`)});

  add(A,'pipes','Pipes & Cisterns',['SSC','Groups','Bank'],r=>{
    const [a,b,ans]=r.pick([[4,6,12],[3,4,12],[6,9,18],[5,10,10],[8,12,24],[10,15,30],[12,20,30],[6,10,15],[12,18,36]]);
    return Q(`A pipe can fill a tank in ${a} hours and another pipe can empty it in ${b} hours. If both are opened together, in how many hours will the empty tank be filled?`,
      opts(r,ans,[a*b/(a+b),b-a,ans/2,ans+a],x=>f2(x)+' hours'),
      `Net filling per hour = 1/${a} − 1/${b} = ${b-a}/${a*b}.\nTime = ${a*b}/${b-a} = ${ans} hours.`,
      `Fill & empty together = (a × b)/(b − a)`)});

  add(A,'train_pole','Trains',['SSC','Groups','Bank'],r=>{
    const v=r.pick([36,54,72,90,108,126,144]),t=r.int(6,20);const ms=v*5/18,L=ms*t;
    return Q(`A train ${L} m long is running at ${v} km/hr. In how much time will it cross an electric pole?`,
      opts(r,t,[t+3,Math.round(L/v),t*2,t-2],x=>f2(x)+' seconds'),
      `Speed = ${v} × 5/18 = ${ms} m/s.\nTo cross a pole the train covers its own length.\nTime = ${L}/${ms} = ${t} seconds.`,
      `km/hr → m/s: multiply by 5/18 (${v} km/hr = ${ms} m/s)`)});

  add(A,'train_plat','Trains',['SSC','Groups','Bank'],r=>{
    const v=r.pick([36,54,72,90,108]);const ms=v*5/18;const L=r.int(10,30)*10;let t,P;do{t=r.int(15,45);P=ms*t-L}while(P<60);
    return Q(`A train ${L} m long running at ${v} km/hr crosses a platform in ${t} seconds. What is the length of the platform?`,
      opts(r,P,[ms*t,P+L,P-20,P+50],x=>f2(x)+' m'),
      `Speed = ${v} × 5/18 = ${ms} m/s.\nDistance in ${t} s = ${ms} × ${t} = ${ms*t} m = train + platform.\nPlatform = ${ms*t} − ${L} = ${P} m.`,
      `Platform = (speed in m/s × time) − train length`)});

  add(A,'avg_speed','Speed & Distance',['SSC','Groups','Bank','CSAT'],r=>{
    const [x,y,ans]=r.pick([[40,60,48],[30,60,40],[20,30,24],[60,90,72],[36,45,40],[30,45,36],[40,10,16],[12,6,8]]);
    return Q(`A person travels from P to Q at ${x} km/hr and returns from Q to P at ${y} km/hr. Find his average speed for the whole journey.`,
      opts(r,ans,[(x+y)/2,ans+2,ans-2,Math.abs(x-y)],x=>f2(x)+' km/hr'),
      `For equal distances, average speed = 2xy/(x + y)\n= 2 × ${x} × ${y}/(${x} + ${y}) = ${ans} km/hr.\n(Not the simple average ${f2((x+y)/2)}.)`,
      `Equal distances → harmonic mean 2xy/(x+y)`)});

  add(A,'boat','Boats & Streams',['SSC','Groups','Bank'],r=>{
    const b=r.int(6,15),s=r.int(1,5),t1=r.int(2,5),t2=r.int(2,6);const d1=(b+s)*t1,d2=(b-s)*t2;
    return Q(`A boat goes ${d1} km downstream in ${t1} hours and ${d2} km upstream in ${t2} hours. Find the speed of the stream.`,
      opts(r,s,[b,b+s,s+1,s*2],x=>f2(x)+' km/hr'),
      `Downstream speed = ${d1}/${t1} = ${b+s} km/hr.\nUpstream speed = ${d2}/${t2} = ${b-s} km/hr.\nStream = (${b+s} − ${b-s})/2 = ${s} km/hr.`,
      `Stream = (D − U)/2, Boat = (D + U)/2`)});

  add(A,'ages','Problems on Ages',['SSC','Groups','Bank'],r=>{
    const [a,b]=r.pick([[3,4],[4,5],[5,7],[2,3],[3,5],[5,6],[4,7],[2,5]]);const x=r.int(3,9),n=r.int(3,10);
    let c=a*x+n,d=b*x+n;const g=gcd(c,d);c/=g;d/=g;
    return Q(`The present ages of A and B are in the ratio ${a} : ${b}. After ${n} years, their ages will be in the ratio ${c} : ${d}. What is B's present age?`,
      opts(r,b*x,[a*x,b*x+n,b*(x+1),b*x-n],x=>x+' years'),
      `Let ages be ${a}k and ${b}k.\n(${a}k + ${n})/(${b}k + ${n}) = ${c}/${d}\n${d}(${a}k + ${n}) = ${c}(${b}k + ${n}) → k = ${x}.\nB = ${b} × ${x} = ${b*x} years.`,
      `Check options: B's age must be a multiple of ${b}, and (A+${n}):(B+${n}) must reduce to ${c}:${d}`)});

  add(A,'allig','Mixture & Alligation',['SSC','Groups','Bank'],r=>{
    const a=r.int(20,60),b=a+r.int(10,40),m=a+r.int(1,b-a-1);let p=b-m,q=m-a;const g=gcd(p,q);p/=g;q/=g;
    let dd=[[q,p],[m-a,b-a],[p+1,q]];dd=dd.map(v=>{const h=gcd(v[0],v[1]);return [v[0]/h,v[1]/h]});
    return Q(`In what ratio must rice costing ₹${a}/kg be mixed with rice costing ₹${b}/kg so that the mixture costs ₹${m}/kg?`,
      opts(r,[p,q],dd,v=>v.join(' : ')),
      `By alligation:\nCheaper : Dearer = (${b} − ${m}) : (${m} − ${a}) = ${b-m} : ${m-a} = ${p} : ${q}.`,
      `Ratio = (Dearer − Mean) : (Mean − Cheaper)`)});

  add(A,'partner','Partnership',['SSC','Groups','Bank'],r=>{
    const X=r.int(2,9)*1000,Y=r.int(2,9)*1000,tb=r.pick([4,6,8,9,3]);let r1=X*12,r2=Y*tb;const g=gcd(r1,r2);r1/=g;r2/=g;
    const u=r.pick([100,200,250,500,1000]);const P=(r1+r2)*u,ans=r1*u;
    return Q(`A starts a business with ${rs(X)}. After ${12-tb} months, B joins with ${rs(Y)}. At the end of the year, the profit is ${rs(P)}. Find A's share.`,
      opts(r,ans,[r2*u,P*X/(X+Y),ans+u,P/2],rs),
      `A's capital × time = ${X} × 12, B's = ${Y} × ${tb}.\nRatio = ${r1} : ${r2}.\nA's share = ${P} × ${r1}/${r1+r2} = ${rs(ans)}.`,
      `Profit ratio = capital × months`)});

  add(A,'unit','Number System',['SSC','Groups','Bank','CSAT'],r=>{
    const base=r.pick([12,13,17,18,22,23,27,28,32,33,37,38,42,43,47,48,52,53,57,58,62,63,67,68,72,73,77,78,82,83,87,88,92,93,97,98]);const e=r.int(21,199);
    const u=base%10;let ans=1;for(let i=0;i<((e-1)%4)+1;i++)ans=ans*u%10;const rem=e%4||4;
    return Q(`What is the unit digit of ${base}^${e}?`,
      opts(r,ans,[u,(ans+2)%10,(ans+4)%10,(ans+6)%10,10-ans],String),
      `Unit digit depends only on ${u}.\nPowers of ${u} repeat in a cycle of 4.\n${e} ÷ 4 leaves remainder ${e%4} → use power ${rem}.\n${u}^${rem} ends in ${ans}.`,
      `Cyclicity: divide the power by 4; remainder 0 means use power 4`)});

  add(A,'hcf','HCF & LCM',['SSC','Groups','Bank'],r=>{
    const h=r.int(4,16);let a,b;do{a=r.int(2,9);b=r.int(2,11)}while(a===b||gcd(a,b)!==1);const l=h*a*b;
    return Q(`The HCF of two numbers is ${h} and their LCM is ${l}. If one of the numbers is ${h*a}, find the other number.`,
      opts(r,h*b,[l/h,h*a*b/b+h,h*(b+1),a*b],String),
      `Product of two numbers = HCF × LCM.\n${h*a} × N = ${h} × ${l} → N = ${h*l}/${h*a} = ${h*b}.`,
      `Other number = (HCF × LCM)/given number`)});

  add(A,'div_add','Number System',['SSC','Groups','Bank'],r=>{
    const k=r.pick([7,9,11,13,17,19,23,29]);let N,rem;do{N=r.int(1000,9999);rem=N%k}while(rem===0);const ans=k-rem;
    return Q(`What is the least number that must be added to ${N} so that the sum is exactly divisible by ${k}?`,
      opts(r,ans,[rem,ans+1,ans-1,k],String),
      `${N} ÷ ${k} leaves remainder ${rem}.\nNumber to add = ${k} − ${rem} = ${ans}.`,
      `Add = divisor − remainder (to subtract, use the remainder itself)`)});

  add(A,'simpl','Simplification',['SSC','Groups','Bank'],r=>{
    const a=r.pick([10,20,25,40,50,75,12.5,15]),b=r.pick([160,240,320,480,640,800,400,720]),c=r.pick([10,20,25,30,50,60]),d=r.pick([150,250,350,450,600,900]);
    const ans=a*b/100+c*d/100;
    return Q(`Simplify: ${a}% of ${b} + ${c}% of ${d} = ?`,
      opts(r,ans,[ans+10,ans-5,a*b/100*c,(a+c)*(b+d)/200],f2),
      `${a}% of ${b} = ${f2(a*b/100)}\n${c}% of ${d} = ${f2(c*d/100)}\nSum = ${f2(ans)}.`,
      `Use fractions: 12.5% = 1/8, 25% = 1/4, 75% = 3/4, 20% = 1/5`)});

  add(A,'perfsq','Square & Square Roots',['SSC','Groups','Bank'],r=>{
    const n=r.int(30,99),N=n*n+r.int(1,2*n);const ans=N-n*n;
    return Q(`What is the least number that must be subtracted from ${N} to make it a perfect square?`,
      opts(r,ans,[(n+1)*(n+1)-N,ans+1,ans-1,n],String),
      `${n}² = ${n*n} and ${n+1}² = ${(n+1)*(n+1)}.\n${N} lies between them.\nSubtract ${N} − ${n*n} = ${ans}.`,
      `Find the nearest square below the number; subtract the difference`)});

  add(A,'disc2','Profit & Discount',['SSC','Groups','Bank'],r=>{
    const d1=r.pick([10,15,20,25,30]),d2=r.pick([10,15,20,25]);const ans=d1+d2-d1*d2/100;
    return Q(`Two successive discounts of ${d1}% and ${d2}% are equal to a single discount of:`,
      opts(r,ans,[d1+d2,ans+2,d1+d2+d1*d2/100,ans-3],x=>f2(x)+'%'),
      `Let MP = 100. After ${d1}% → ${100-d1}. After ${d2}% → ${f2((100-d1)*(100-d2)/100)}.\nSingle discount = ${f2(ans)}%.`,
      `Single = d1 + d2 − d1 × d2/100`)});

  add(A,'circle','Mensuration',['SSC','Groups','CSAT'],r=>{
    const p=r.pick([5,10,20,25,30,50]);const ans=2*p+p*p/100;
    return Q(`If the radius of a circle is increased by ${p}%, by what percent does its area increase?`,
      opts(r,ans,[2*p,p,p*p/100+p,ans+10],x=>f2(x)+'%'),
      `Area ∝ r². New r = ${(100+p)/100}r → New area = ${f2(((100+p)/100)**2)} × old.\nIncrease = ${f2(ans)}%.`,
      `Area change = 2p + p²/100 (same for square side)`)});

  add(A,'sumsq','Problems on Numbers',['SSC','Groups','Bank','CSAT'],r=>{
    const x=r.int(3,19),y=r.int(3,19);const S=x+y,P=x*y,ans=x*x+y*y;
    return Q(`The sum of two numbers is ${S} and their product is ${P}. What is the sum of their squares?`,
      opts(r,ans,[S*S,S*S-P,ans+2*P,S*S+2*P],String),
      `a² + b² = (a + b)² − 2ab\n= ${S}² − 2 × ${P} = ${S*S} − ${2*P} = ${ans}.`,
      `a² + b² = (a + b)² − 2ab`)});

  // ---------------- REASONING ----------------
  const R=[];

  add(R,'nseries','Number Series',['SSC','Groups','Bank','CSAT'],r=>{
    const type=r.int(0,5);let s=[],rule='';
    if(type===0){const a=r.int(2,20),d=r.int(1,5),k=r.int(1,4);s=[a];for(let i=0;i<6;i++)s.push(s[i]+d+k*i);rule=`Differences increase by ${k}: +${d}, +${d+k}, +${d+2*k}, …`}
    if(type===1){const a=r.int(1,6),m=r.pick([2,3]),c=r.int(-2,3);s=[a];for(let i=0;i<6;i++)s.push(s[i]*m+c);rule=`Each term × ${m} ${c>=0?'+ '+c:'− '+(-c)}`}
    if(type===2){const n=r.int(2,8),c=r.pick([-1,1,2,0,3]);for(let i=0;i<7;i++)s.push((n+i)**2+c);rule=`Squares ${c?(c>0?'+ '+c:'− '+(-c)):''}: ${n}²${c?(c>0?'+'+c:c):''}, ${n+1}²${c?(c>0?'+'+c:c):''}, …`}
    if(type===3){const n=r.int(1,5),c=r.pick([-1,1,0,2]);for(let i=0;i<7;i++)s.push((n+i)**3+c);rule=`Cubes ${c?(c>0?'+ '+c:'− '+(-c)):''}: ${n}³, ${n+1}³, … ${c?(c>0?'plus '+c:'minus '+(-c)):''}`}
    if(type===4){const a=r.int(2,9),d=r.int(2,7);s=[a];for(let i=0;i<6;i++)s.push(i%2===0?s[i]*2:s[i]+d);rule=`Alternately × 2 and + ${d}`}
    if(type===5){const a=r.int(2,15),b=r.int(40,80),d1=r.int(2,6),d2=r.int(2,6);for(let i=0;i<7;i++)s.push(i%2===0?a+d1*(i/2):b-d2*((i-1)/2));rule=`Two series alternate: ${a}, ${a+d1}, … (+${d1}) and ${b}, ${b-d2}, … (−${d2})`}
    const ans=s[6];
    return Q(`Find the next number in the series:\n${s.slice(0,6).join(', ')}, ?`,
      opts(r,ans,[ans+1,ans-2,ans+(s[5]-s[4]),ans+3],String),
      `Pattern: ${rule}.\nSo the next term = ${ans}.`,
      `First check differences; if they grow fast, check × and squares/cubes`)});

  add(R,'lseries','Letter Series',['SSC','Groups','Bank'],r=>{
    const type=r.int(0,2);let shown,ans,rule;
    if(type===0){const s=r.int(1,10);const p=[s];for(let i=1;i<=5;i++)p.push(p[i-1]+i);shown=p.slice(0,5).map(LT);ans=LT(p[5]);rule='gaps +1, +2, +3, +4, +5'}
    if(type===1){const st=r.int(1,3),i0=r.int(1,4);const t=k=>LT(i0+k*st)+LT(27-i0-k*st);shown=[0,1,2,3].map(t);ans=t(4);rule=`first letter +${st}, second letter −${st} (opposite pairs)`}
    if(type===2){const g=r.int(1,2),st=r.int(1,26-11*g);const t=k=>{const b=st+3*g*k;return LT(b)+LT(b+g)+LT(b+2*g)};shown=[0,1,2].map(t);ans=t(3);rule=`letters in each group differ by ${g}; each group starts where the previous one would continue`}
    const mut=x=>x.split('').map((c,i)=>i===x.length-1?LT(Math.min(26,PS(c)+1)):c).join('');
    const mut2=x=>x.split('').map((c,i)=>i===0?LT(Math.max(1,PS(c)-1)):c).join('');
    return Q(`Find the next term in the series:\n${shown.join(', ')}, ?`,
      opts(r,ans,[mut(ans),mut2(ans),mut(mut(ans)),ans.split('').reverse().join('')]),
      `Pattern: ${rule}.\nNext term = ${ans}.`,
      `Write letter positions (A=1 … Z=26) and look at the gaps. EJOTY = 5,10,15,20,25`)});

  const WORDS=['MONEY','TABLE','CHAIR','PAPER','SMART','WATER','LIGHT','HOUSE','PLANT','RIVER','BRAIN','STONE','CLOUD','GREEN','TIGER','SUGAR','MANGO','TRAIN','DREAM','QUICK','BLADE','FROST','NIGHT','POWER'];
  const shift=(w,k)=>w.split('').map(c=>LT(((PS(c)-1+k)%26+26)%26+1)).join('');
  add(R,'code','Coding-Decoding',['SSC','Groups','Bank'],r=>{
    const [w1,w2]=r.shuf(WORDS);const k=r.pick([1,2,3,-1,-2,4]);const rev=r.f()<.35;
    const enc=w=>{let x=shift(w,k);return rev?x.split('').reverse().join(''):x};
    const ans=enc(w2);
    return Q(`In a certain code language, ${w1} is written as ${enc(w1)}. How is ${w2} written in that code?`,
      opts(r,ans,[rev?shift(w2,k):enc(w2).split('').reverse().join(''),shift(w2,k+1),shift(w2,-k),rev?shift(w2,k+1).split('').reverse().join(''):shift(w2,k-1)]),
      `Each letter is moved ${k>0?k+' place(s) forward':(-k)+' place(s) backward'}${rev?' and the word is then written in reverse':''}.\n${w2} → ${shift(w2,k)}${rev?' → reversed → '+ans:''}.`,
      `Compare only the first letters of the word and the code to find the shift`)});

  add(R,'poscode','Coding-Decoding',['SSC','Groups','Bank'],r=>{
    const words=['CAT','DOG','BAT','PEN','CUP','SUN','BOX','HAT','MAP','JAR','KEY','FAN','BUS','CAR','EGG','INK'];
    const [w1,w2]=r.shuf(words);const t=r.int(0,1);
    const val=w=>w.split('').reduce((s,c)=>s+(t?27-PS(c):PS(c)),0);
    const ans=val(w2);
    return Q(`If ${w1} = ${val(w1)}, then ${w2} = ?`,
      opts(r,ans,[w2.split('').reduce((s,c)=>s+(t?PS(c):27-PS(c)),0),ans+1,ans-2,ans+3],String),
      `${t?'Reverse letter positions (A=26, B=25 … Z=1)':'Letter positions (A=1, B=2 … Z=26)'} are added.\n${w1}: ${w1.split('').map(c=>t?27-PS(c):PS(c)).join(' + ')} = ${val(w1)}\n${w2}: ${w2.split('').map(c=>t?27-PS(c):PS(c)).join(' + ')} = ${ans}.`,
      `Remember EJOTY (5,10,15,20,25); reverse position = 27 − position`)});

  const MEN=['Ravi','Suresh','Anil','Kiran','Mahesh','Ramesh','Gopal','Venu','Arjun','Naresh'],WOM=['Lakshmi','Sita','Radha','Priya','Anitha','Kavya','Swathi','Divya'];
  add(R,'blood','Blood Relations',['SSC','Groups','Bank','CSAT'],r=>{
    const [m1,m2,m3]=r.shuf(MEN),[w1,w2]=r.shuf(WOM);
    const T=[
      [`Pointing to a man, ${m1} said, "He is the son of my grandfather's only son." How is the man related to ${m1}?`,'Brother',['Cousin','Uncle','Son'],`My grandfather's only son = my father.\nSon of my father (other than me) = my brother.`],
      [`Pointing to a girl in a photograph, ${m1} said, "Her mother is the only daughter of my mother." How is ${m1} related to the girl?`,'Maternal uncle',['Father','Brother','Cousin'],`Only daughter of my mother = my sister.\nThe girl is my sister's daughter, so ${m1} is her maternal uncle.`],
      [`${w1} is the sister of ${m1}. ${m1} is the son of ${m2}. How is ${w1} related to ${m2}?`,'Daughter',['Sister','Wife','Niece'],`${m1} is ${m2}'s son and ${w1} is ${m1}'s sister → ${w1} is ${m2}'s daughter.`],
      [`Introducing a woman, ${m1} said, "She is the wife of the only son of my father." How is the woman related to ${m1}?`,'Wife',['Sister-in-law','Mother','Sister'],`Only son of my father = ${m1} himself.\nSo the woman is his wife.`],
      [`${m1} is the brother of ${w1}. ${m2} is the father of ${m1}. ${m3} is the brother of ${w2}, and ${w2} is the daughter of ${w1}. Who is the maternal uncle of ${m3}?`,m1,[m2,w1,w2],`${m3} and ${w2} are children of ${w1}.\n${w1}'s brother ${m1} is their maternal uncle.`],
      [`${w1} is the mother of ${m1}'s father. How is ${w1} related to ${m1}?`,'Grandmother',['Mother','Aunt','Sister'],`Mother of one's father = grandmother.`],
      [`${m2} is the father of ${m1}. ${w1} is the mother of ${m2}. How is ${m1} related to ${w1}?`,'Grandson',['Son','Nephew','Brother'],`${w1} → ${m2} (son) → ${m1} (grandson).`],
      [`${m1}'s mother is the only daughter of ${w1}'s father. How is ${w1}'s husband related to ${m1}?`,'Father',['Uncle','Grandfather','Brother'],`The only daughter of ${w1}'s father is ${w1} herself.\nSo ${w1} is ${m1}'s mother and her husband is ${m1}'s father.`]
    ];
    const [q,ans,d,e]=r.pick(T);
    return Q(q,opts(r,ans,d),e,`Draw a small family tree: + male, − female, = couple, vertical line for generation`)});

  add(R,'direction','Direction Sense',['SSC','Groups','Bank','CSAT'],r=>{
    const [p,q,h]=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]);
    const x1=r.int(1,p-1),x2=p-x1,y2=r.int(2,8),y1=q+y2;const k=r.int(0,3);
    const D=['North','East','South','West'];let dx=p,dy=q;for(let i=0;i<k;i++)[dx,dy]=[dy,-dx];
    const nm=(x,y)=>(y>0?'North':'South')+'-'+(x>0?'East':'West');
    const ans=`${h} km, ${nm(dx,dy)}`;
    const name=r.pick(MEN);
    return Q(`${name} walks ${y1} km towards ${D[k]}. He turns right and walks ${x1} km, then turns right again and walks ${y2} km. Finally he turns left and walks ${x2} km. How far and in which direction is he from the starting point?`,
      opts(r,ans,[`${h} km, ${nm(-dx,dy)}`,`${p+q} km, ${nm(dx,dy)}`,`${h} km, ${nm(dx,-dy)}`,`${h+1} km, ${nm(dx,dy)}`]),
      `Net movement: ${y1} − ${y2} = ${q} km in the first direction, ${x1} + ${x2} = ${p} km to the side.\nDistance = √(${q}² + ${p}²) = ${h} km.\nDirection = ${nm(dx,dy)}.`,
      `Cancel opposite moves first; then use Pythagoras triples 3-4-5, 5-12-13, 8-15-17`)});

  add(R,'clock','Clocks',['SSC','Groups','CSAT','Bank'],r=>{
    const h=r.int(1,12),m=r.int(1,29)*2;let ang=Math.abs(30*h-5.5*m);if(ang>180)ang=360-ang;
    return Q(`What is the angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2,'0')}?`,
      opts(r,ang,[Math.abs(30*h-6*m)%360,360-ang,ang+5,Math.abs(ang-15)],x=>f2(x)+'°'),
      `Angle = |30H − 5.5M| = |30 × ${h} − 5.5 × ${m}| = ${f2(Math.abs(30*h-5.5*m))}°.\n${Math.abs(30*h-5.5*m)>180?'More than 180°, so take 360° − that = '+f2(ang)+'°.':'Answer = '+f2(ang)+'°.'}`,
      `θ = |30H − 11M/2|`)});

  add(R,'calendar','Calendar',['SSC','Groups','CSAT'],r=>{
    const y=r.int(2001,2029),mo=r.int(0,11),d=r.int(1,28);const b=new Date(Date.UTC(y,mo,d));const N=r.int(40,500);const t=new Date(b.getTime()+N*864e5);
    const fd=x=>`${x.getUTCDate()} ${MON[x.getUTCMonth()]} ${x.getUTCFullYear()}`;const w=b.getUTCDay(),ans=DAYS[t.getUTCDay()];
    return Q(`If ${fd(b)} was a ${DAYS[w]}, what day of the week was ${fd(t)}?`,
      opts(r,ans,[DAYS[(t.getUTCDay()+1)%7],DAYS[(t.getUTCDay()+6)%7],DAYS[(t.getUTCDay()+2)%7]]),
      `Days from ${fd(b)} to ${fd(t)} = ${N}.\n${N} ÷ 7 leaves ${N%7} odd day(s).\n${DAYS[w]} + ${N%7} = ${ans}.`,
      `Only odd days matter: ordinary year = 1, leap year = 2, 31-day month = 3, 30-day month = 2`)});

  add(R,'rank','Ranking & Order',['SSC','Groups','Bank'],r=>{
    const p=r.int(5,30),q=r.int(5,30),nm=r.pick(MEN.concat(WOM));const ans=p+q-1;
    return Q(`In a row of students, ${nm} is ${ord(p)} from the left end and ${ord(q)} from the right end. How many students are there in the row?`,
      opts(r,ans,[p+q,p+q+1,p+q-2],String),
      `Total = left position + right position − 1 = ${p} + ${q} − 1 = ${ans}.`,
      `Total = L + R − 1 (the person is counted twice)`)});

  add(R,'nanalogy','Number Analogy',['SSC','Groups'],r=>{
    const F=[[n=>n*n+1,'n² + 1'],[n=>n*n*n,'n³'],[n=>n*n-n,'n² − n'],[n=>n*n*n+1,'n³ + 1'],[n=>n*(n+1),'n × (n + 1)'],[n=>n*n*n-n,'n³ − n']];
    const i=r.int(0,F.length-1);const [f,rl]=F[i];let a,b;do{a=r.int(2,9);b=r.int(2,12)}while(a===b);const ans=f(b);const g=F[(i+1)%F.length][0];
    return Q(`Find the missing number:\n${a} : ${f(a)} :: ${b} : ?`,
      opts(r,ans,[g(b),ans+1,ans-2,f(b+1)],String),
      `Rule: n → ${rl}.\n${a} → ${f(a)}, so ${b} → ${ans}.`,
      `Test squares and cubes near the second number first`)});

  add(R,'oddone','Odd One Out',['SSC','Groups','Bank'],r=>{
    const t=r.int(0,2);let good,bad,why;
    if(t===0){const pr=[23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];good=r.shuf(pr).slice(0,3);bad=r.pick([51,57,87,91,77,49,69,39,93,81,63,33]);why=`${good.join(', ')} are prime numbers; ${bad} is not prime (${(()=>{for(let i=3;i<bad;i++)if(bad%i===0)return i+' × '+bad/i})()}).`}
    if(t===1){good=r.shuf([16,25,36,49,64,81,100,121,144,169,196,225]).slice(0,3);do{bad=r.int(15,230)}while(Number.isInteger(Math.sqrt(bad)));why=`${good.join(', ')} are perfect squares; ${bad} is not.`}
    if(t===2){const k=r.pick([7,11,13]);good=r.shuf([2,3,4,5,6,7,8,9]).slice(0,3).map(x=>x*k+0);do{bad=r.int(20,110)}while(bad%k===0);why=`${good.join(', ')} are multiples of ${k}; ${bad} is not.`}
    return Q(`Find the odd one out:`,opts(r,bad,good,String),why,`Check: prime? square/cube? multiple of 7, 11, 13? sum of digits?`)});

  add(R,'lanalogy','Letter Analogy',['SSC','Groups','Bank'],r=>{
    const g=r.int(1,4),s=r.int(2,6);const a=r.int(1,6),c=r.int(1,26-g-s-a)+a;
    const pr=x=>LT(x)+LT(x+g);
    if(c+s+g>26)return null;
    const ans=pr(c+s);
    return Q(`Find the missing term:\n${pr(a)} : ${pr(a+s)} :: ${pr(c)} : ?`,
      opts(r,ans,[pr(c+s+1),LT(c+s)+LT(c+s+g+1),pr(Math.max(1,c+s-1)),LT(c+g)+LT(c+s)]),
      `${pr(a)} → ${pr(a+s)}: each letter moves +${s}.\n${pr(c)} +${s} → ${ans}.`,
      `Convert to numbers: ${pr(a)} = ${a},${a+g}`)});

  add(R,'alpha','Alphabet Test',['SSC','Groups','Bank'],r=>{
    const fromLeft=r.f()<.5;let q,p,dir,pos;
    do{q=r.int(3,20);p=r.int(2,12);dir=r.f()<.5?'right':'left';const base=fromLeft?q:27-q;pos=dir==='right'?base+p:base-p}while(pos<1||pos>26);
    const ans=LT(pos);
    return Q(`In the English alphabet, which letter is ${ord(p)} to the ${dir} of the ${ord(q)} letter from the ${fromLeft?'left':'right'}?`,
      opts(r,ans,[LT(Math.min(26,pos+1)),LT(Math.max(1,pos-1)),LT(27-pos),LT(Math.min(26,pos+2))]),
      `${ord(q)} from the ${fromLeft?'left':'right'} = position ${fromLeft?q:27-q} (${LT(fromLeft?q:27-q)}).\n${p} to the ${dir} → position ${pos} = ${ans}.`,
      `Position from right = 27 − position from left`)});

  const NOUNS=['pens','books','chairs','tables','cats','dogs','birds','trees','rivers','stars','cups','phones','doctors','teachers','boxes','flowers','kings','rings'];
  add(R,'syllo','Syllogism',['SSC','Groups','Bank'],r=>{
    const [a,b,c]=r.shuf(NOUNS);
    const T=[
      [`All ${a} are ${b}.`,`All ${b} are ${c}.`,`All ${a} are ${c}.`,`Some ${c} are ${a}.`,'Both I and II follow',0],
      [`Some ${a} are ${b}.`,`Some ${b} are ${c}.`,`Some ${a} are ${c}.`,`No ${a} are ${c}.`,'Either I or II follows',1],
      [`All ${a} are ${b}.`,`No ${b} are ${c}.`,`No ${a} are ${c}.`,`Some ${c} are ${a}.`,'Only I follows',0],
      [`Some ${a} are ${b}.`,`All ${b} are ${c}.`,`Some ${a} are ${c}.`,`All ${c} are ${a}.`,'Only I follows',0],
      [`No ${a} are ${b}.`,`All ${b} are ${c}.`,`Some ${c} are not ${a}.`,`No ${a} are ${c}.`,'Only I follows',0],
      [`All ${a} are ${b}.`,`Some ${b} are ${c}.`,`Some ${a} are ${c}.`,`Some ${c} are ${b}.`,'Only II follows',0],
      [`Some ${a} are ${b}.`,`No ${b} are ${c}.`,`All ${a} are ${c}.`,`Some ${a} are not ${c}.`,'Only II follows',0],
      [`All ${a} are ${b}.`,`All ${a} are ${c}.`,`Some ${b} are ${c}.`,`All ${c} are ${b}.`,'Only I follows',0],
      [`No ${a} are ${b}.`,`No ${b} are ${c}.`,`No ${a} are ${c}.`,`Some ${a} are ${c}.`,'Either I or II follows',1],
      [`All ${a} are ${b}.`,`Some ${c} are ${a}.`,`Some ${c} are ${b}.`,`Some ${b} are ${c}.`,'Both I and II follow',0],
      [`Some ${a} are ${b}.`,`Some ${b} are ${c}.`,`All ${a} are ${c}.`,`Some ${c} are ${a}.`,'Neither I nor II follows',0]
    ];
    const [s1,s2,c1,c2,ans,ei]=r.pick(T);
    const pool=ei?['Only I follows','Only II follows','Either I or II follows','Neither I nor II follows']:['Only I follows','Only II follows','Both I and II follow','Neither I nor II follows'];
    const E={ 'Both I and II follow':'Conclusion I follows directly from the statements, and II is a valid conversion of a true statement.',
      'Either I or II follows':'Neither is definite, but I and II form a complementary pair (one of them must be true), so "either I or II" follows.',
      'Only I follows':'Draw Venn diagrams: I is true in every possible diagram; II fails in at least one diagram.',
      'Only II follows':'Draw Venn diagrams: II is true in every possible diagram; I fails in at least one diagram.',
      'Neither I nor II follows':'Draw Venn diagrams: both conclusions fail in at least one possible diagram, and they are not a complementary pair.'};
    return Q(`Statements:\n1. ${s1}\n2. ${s2}\nConclusions:\nI. ${c1}\nII. ${c2}`,
      opts(r,ans,pool.filter(x=>x!==ans)),E[ans],`All + All = All; All + No = No; Some + All = Some; Some + Some / Some + No (2nd) = no definite conclusion`)});

  add(R,'matrix','Missing Number',['SSC','Groups','Bank'],r=>{
    const RU=[['third = (first)² + second',(a,b)=>a*a+b],['third = (first + second) × 2',(a,b)=>(a+b)*2],['third = first × second + first',(a,b)=>a*b+a],['third = first² − second²',(a,b)=>a*a-b*b],['third = first × second − (first + second)',(a,b)=>a*b-a-b]];
    const [nm,f]=r.pick(RU);const rows=[];for(let i=0;i<3;i++){let a=r.int(3,9),b=r.int(1,a-1);rows.push([a,b,f(a,b)])}
    const ans=rows[2][2];
    return Q(`Find the missing number:\n${rows[0].join('   ')}\n${rows[1].join('   ')}\n${rows[2][0]}   ${rows[2][1]}   ?`,
      opts(r,ans,[ans+2,ans-3,rows[2][0]*rows[2][1],ans+rows[2][1]],String),
      `Rule: ${nm}.\nRow 1: ${rows[0][2]}, Row 2: ${rows[1][2]} ✓\nRow 3 → ${ans}.`,
      `Try +, ×, squares on the first two numbers of a complete row`)});

  add(R,'compare','Ordering & Comparison',['SSC','Groups','Bank','CSAT'],r=>{
    const ord5=r.shuf(['P','Q','R','S','T']);const [cmp,rev,top,bot]=r.pick([['taller','shorter','tallest','shortest'],['heavier','lighter','heaviest','lightest'],['older','younger','oldest','youngest'],['richer','poorer','richest','poorest']]);
    const st=[];for(let i=0;i<4;i++)st.push(r.f()<.5?`${ord5[i]} is ${cmp} than ${ord5[i+1]}`:`${ord5[i+1]} is ${rev} than ${ord5[i]}`);
    const k=r.int(1,4);let ask,ans;
    if(k===1){ask=`Who is the ${top}?`;ans=ord5[0]}else if(k===2){ask=`Who is the second ${top}?`;ans=ord5[1]}else if(k===3){ask=`Who is the ${bot}?`;ans=ord5[4]}else{ask=`Who is in the middle?`;ans=ord5[2]}
    return Q(`${r.shuf(st).join('. ')}. ${ask}`,opts(r,ans,ord5.filter(x=>x!==ans)),
      `Arrange from ${top} to ${bot}: ${ord5.join(' > ')}.\nAnswer: ${ans}.`,`Convert every statement into ">" form and join them in one chain`)});

  function evalE(n,o){n=n.slice();o=o.slice();for(let i=0;i<o.length;){if(o[i]==='×'||o[i]==='÷'){const v=o[i]==='×'?n[i]*n[i+1]:n[i]/n[i+1];n.splice(i,2,v);o.splice(i,1)}else i++}
    let v=n[0];for(let i=0;i<o.length;i++)v=o[i]==='+'?v+n[i+1]:v-n[i+1];return v}
  add(R,'mathops','Mathematical Operations',['SSC','Groups','Bank'],r=>{
    const S=['+','−','×','÷'];let sh;do{sh=r.shuf(S)}while(sh.some((x,i)=>x===S[i]));const mean={};S.forEach((s,i)=>mean[s]=sh[i]);const code={};S.forEach(s=>code[mean[s]]=s);
    const C=r.pick([2,3,4,5]),Aa=r.int(2,9),B=C*r.int(2,6),D=r.int(2,15),E=r.int(5,30);
    const nums=[Aa,B,C,D,E],real=['×','÷','−','+'];const ans=evalE(nums,real);const cod=real.map(o=>code[o]);
    let lit;try{lit=evalE(nums,cod)}catch(e){lit=ans+4}
    return Q(`If '+' means '${mean['+']}', '−' means '${mean['−']}', '×' means '${mean['×']}' and '÷' means '${mean['÷']}', then\n${Aa} ${cod[0]} ${B} ${cod[1]} ${C} ${cod[2]} ${D} ${cod[3]} ${E} = ?`,
      opts(r,ans,[lit,ans+C,ans-2,ans+D],f2),
      `Replace the signs: ${Aa} × ${B} ÷ ${C} − ${D} + ${E}\n= ${Aa} × ${B/C} − ${D} + ${E} (BODMAS)\n= ${Aa*B/C} − ${D} + ${E} = ${f2(ans)}.`,
      `Rewrite the whole expression with real signs first, then apply BODMAS`)});

  add(R,'count','Number Arrangement',['SSC','Bank','Groups'],r=>{
    const pool=[3,7,5,3,7,8,2,7,5,3,9,7];const s=[];for(let i=0;i<26;i++)s.push(r.pick(pool));
    let c=0;for(let i=1;i<s.length;i++)if(s[i]===7&&s[i-1]===3&&s[i+1]!==5)c++;
    return Q(`How many 7s are immediately preceded by 3 but NOT immediately followed by 5?\n${s.join(' ')}`,
      opts(r,c,[c+1,c+2,Math.max(0,c-1),c+3],String),
      `Look for every "3 7" pair and check the next digit.\nPairs counted where the next digit is not 5: ${c}.`,
      `Underline every "3 7" first, then strike out those followed by 5`)});

  add(R,'di','Data Interpretation',['Bank','CSAT','Groups'],r=>{
    const yrs=[2019,2020,2021,2022,2023];const base=r.int(20,60)*10;const v=yrs.map(()=>base+r.int(-8,12)*10);
    const t=r.int(0,2);let q,ans,e,fmt=String,d;
    const tbl=[['Year',...yrs.map(String)],['Production (thousand tonnes)',...v.map(String)]];
    if(t===0){let i=r.int(1,4);while(v[i]===v[i-1])i=i===4?1:i+1;ans=(v[i]-v[i-1])/v[i-1]*100;fmt=x=>f2(x)+'%';q=`What is the percentage ${v[i]>=v[i-1]?'increase':'decrease'} in production from ${yrs[i-1]} to ${yrs[i]}?`;ans=Math.abs(ans);e=`Change = ${v[i]} − ${v[i-1]} = ${v[i]-v[i-1]}.\n% = ${Math.abs(v[i]-v[i-1])}/${v[i-1]} × 100 = ${f2(ans)}%.`;d=[Math.abs(v[i]-v[i-1])/v[i]*100,ans+5,ans/2]}
    if(t===1){ans=v.reduce((a,b)=>a+b,0)/5;q='What is the average production over the five years?';e=`Total = ${v.join(' + ')} = ${v.reduce((a,b)=>a+b,0)}.\nAverage = total ÷ 5 = ${f2(ans)}.`;fmt=f2;d=[ans+10,ans-12,(Math.max(...v)+Math.min(...v))/2]}
    if(t===2){let i=r.int(0,4),j;do{j=r.int(0,4)}while(j===i);const g=gcd(v[i],v[j]);ans=[v[i]/g,v[j]/g];fmt=x=>x.join(' : ');q=`What is the ratio of production in ${yrs[i]} to that in ${yrs[j]}?`;e=`${v[i]} : ${v[j]} = ${ans.join(' : ')} (divide by ${g}).`;d=[[ans[1],ans[0]],[ans[0]+1,ans[1]],[ans[0],ans[1]+1]]}
    return Q(`The table shows the production of a company.\n${q}`,opts(r,ans,d,fmt),e,`Percentage change always uses the OLD value as base`,{tbl})});

  // ---------------- STATEMENT-BASED (original questions in CSAT / Groups / SSC styles) ----------------
  const ST=[];const addS=(arr,id,t,ex,fn)=>{arr.push({id,t,ex,fn,st:1})};

  // "Which of the statements given above is/are correct?" — numeric facts, some true and some false
  const unitD=(b,e)=>{let u=b%10,a=1;for(let i=0;i<((e-1)%4)+1;i++)a=a*u%10;return a};
  const lcm=(a,b)=>a*b/gcd(a,b);
  const nfac=n=>{let c=0;for(let i=1;i<=n;i++)if(n%i===0)c++;return c};
  const FACTS=[
    r=>{const b=r.pick([2,3,7,8,13,17,22,27]),e=r.int(21,99),u=unitD(b,e),v=r.f()<.5,s=v?u:(u+r.pick([2,4,6]))%10;return {t:`The unit digit of ${b}^${e} is ${s}.`,v,w:`Unit digit of ${b}^${e} is ${u}`}},
    r=>{let a=r.int(4,24),b=r.int(4,24);if(a===b)b++;const L=lcm(a,b),v=r.f()<.5,s=v?L:L+r.pick([a,b,2]);return {t:`The LCM of ${a} and ${b} is ${s}.`,v,w:`LCM(${a}, ${b}) = ${L}`}},
    r=>{const x=r.pick([8,12,15,20,25,40]),y=r.pick([30,45,60,75,80,90]);return {t:`${x}% of ${y} is equal to ${y}% of ${x}.`,v:true,w:`Always true: x% of y = xy/100 = y% of x`}},
    r=>{const n=r.int(10,40),S=n*(n+1)/2,v=r.f()<.5,s=v?S:S+r.pick([n,1,10]);return {t:`The sum of the first ${n} natural numbers is ${s}.`,v,w:`1 + 2 + … + ${n} = ${n}×${n+1}/2 = ${S}`}},
    r=>{const n=r.pick([12,18,24,30,36,48,60,72,100]),F=nfac(n),v=r.f()<.5,s=v?F:F+r.pick([1,2,-2]);return {t:`The number ${n} has exactly ${s} factors.`,v,w:`${n} has ${F} factors`}},
    r=>{const P=r.pick([1000,2000,5000,8000]),R=r.pick([5,8,10,12]),T=r.int(2,5),SI=P*R*T/100,v=r.f()<.5,s=v?SI:SI+P*R/100;return {t:`Simple interest on ₹${P} at ${R}% per annum for ${T} years is ₹${s}.`,v,w:`SI = ${P}×${R}×${T}/100 = ₹${SI}`}},
    r=>{const k=r.pick([3,9,11]);let n=r.int(1000,9999);const v=r.f()<.5;if(v)n-=n%k;else if(n%k===0)n++;return {t:`${n} is divisible by ${k}.`,v,w:`${n} ÷ ${k} leaves remainder ${n%k}`}},
    r=>{const p=r.pick([10,20,25,50]);const net=-p*p/100;const v=r.f()<.5;return {t:v?`A ${p}% increase followed by a ${p}% decrease results in a net loss of ${f2(p*p/100)}%.`:`A ${p}% increase followed by a ${p}% decrease leaves the value unchanged.`,v,w:`Net = ${p} − ${p} − ${p}×${p}/100 = ${f2(net)}%`}},
    r=>{const n=r.pick([5,6,7,8]);const v=r.f()<.5;return {t:v?`2^${n} is greater than ${n}².`:`${n}² is greater than 2^${n}.`,v,w:`2^${n} = ${2**n}, ${n}² = ${n*n}`}},
    r=>{const p=r.pick([97,89,83,79,73,91,87,93,77,51]);const pr=[97,89,83,79,73].includes(p);return {t:`${p} is a prime number.`,v:pr,w:pr?`${p} is prime`:`${p} = ${(()=>{for(let i=3;i<p;i++)if(p%i===0)return i+' × '+p/i})()}`}}
  ];
  const CODES3=s=>{const t=[1,2,3].filter((_,i)=>s[i]);if(!t.length)return 'None of the above';if(t.length===3)return '1, 2 and 3';return t.join(' and ')+' only'};
  addS(A,'st_correct','Statements – Which are Correct',['CSAT','Groups'],r=>{
    const fs=r.shuf(FACTS).slice(0,3).map(f=>f(r));const truth=fs.map(f=>f.v);const ans=CODES3(truth);
    const others=['1 only','2 only','3 only','1 and 2 only','2 and 3 only','1 and 3 only','1, 2 and 3','None of the above'].filter(x=>x!==ans);
    return Q(`Consider the following statements:\n1. ${fs[0].t}\n2. ${fs[1].t}\n3. ${fs[2].t}\nWhich of the statements given above is/are correct?`,
      opts(r,ans,r.shuf(others)),fs.map((f,i)=>`${i+1}. ${f.v?'Correct':'Wrong'} — ${f.w}.`).join('\n'),
      `Check each statement separately, then eliminate options — one wrong statement removes every option that contains it`)});

  // Assertion & Reason
  const AR=[
    ['The unit digit of 7^100 is 1.','The unit digits of powers of 7 repeat in a cycle of 4 (7, 9, 3, 1).',0,'100 is a multiple of 4, so 7^100 ends like 7^4, i.e. in 1. R gives exactly this reason.'],
    ['A 20% increase followed by a 20% decrease leaves a price unchanged.','Two successive changes of a% and b% give a net change of a + b + ab/100 %.',3,'A is false: net = 20 − 20 − 4 = −4%. R is the correct formula.'],
    ['Every prime number greater than 3 is of the form 6k ± 1.','Every prime number is odd.',2,'A is true. R is false because 2 is an even prime.'],
    ['When the radius of a circle is doubled, its area becomes 4 times.','The area of a circle is directly proportional to its radius.',2,'A is true (area ∝ r²). R is false: area is proportional to the square of the radius.'],
    ['If the cost price equals the selling price, there is neither profit nor loss.','Profit = Selling price − Cost price.',0,'Both true; with SP = CP, R gives profit = 0, which explains A.'],
    ['A sum doubles itself in 10 years at 10% per annum simple interest.','At 10% per annum compound interest, a sum also doubles in exactly 10 years.',2,'A is true (SI = P×10×10/100 = P). R is false: at 10% CI it doubles in about 7.3 years.'],
    ['The average of 1, 2, 3, …, 99 is 50.','In an arithmetic progression, average = (first term + last term)/2.',0,'(1 + 99)/2 = 50. R is the rule that gives A.'],
    ['When two trains move in the same direction, their relative speed is the sum of their speeds.','When two trains move in opposite directions, their relative speed is the sum of their speeds.',3,'A is false: in the same direction relative speed is the difference. R is true.'],
    ['The square of every whole number leaves remainder 0 or 1 when divided by 4.','(2k)² = 4k² and (2k + 1)² = 4k(k + 1) + 1.',0,'Even squares give 0, odd squares give 1; R proves A.'],
    ['At 3:00, the angle between the hands of a clock is 90°.','The hour hand moves 0.5° every minute.',1,'A is true (3 × 30° = 90°). R is true, but it does not explain A (at 3:00 no minutes have passed).'],
    ['Every year divisible by 4 is a leap year.','A leap year has 366 days.',3,'A is false: century years must be divisible by 400 (1900 was not a leap year). R is true.'],
    ['Two successive discounts of 10% each are equal to a single discount of 19%.','Single equivalent discount = d1 + d2 − d1 × d2/100.',0,'10 + 10 − 1 = 19. R explains A.'],
    ['1 is a prime number.','A prime number has exactly two distinct factors.',3,'A is false: 1 has only one factor. R is the correct definition.'],
    ['The sum of any two odd numbers is even.','The product of any two odd numbers is odd.',1,'Both are true, but R (about products) does not explain A (about sums).'],
    ['If A can do a work in 10 days and B in 15 days, together they finish it in 6 days.','Combined time = (a × b)/(a + b).',0,'10×15/25 = 6. R gives A.'],
    ['The HCF of two consecutive natural numbers is always 1.','Two consecutive numbers are always prime.',2,'A is true. R is false (e.g. 8 and 9 are not prime).']
  ];
  const ARO=['Both A and R are true, and R is the correct explanation of A','Both A and R are true, but R is not the correct explanation of A','A is true, but R is false','A is false, but R is true'];
  addS(A,'st_ar','Assertion & Reason',['CSAT','Groups','SSC'],r=>{
    const [a,re,k,e]=r.pick(AR);const O={o:ARO.slice(),a:k};
    return Q(`Assertion (A): ${a}\nReason (R): ${re}`,O,e,`First test A alone, then R alone; only if both are true, ask "does R answer WHY A is true?"`)});

  // Data sufficiency (arithmetic)
  const DSO=['Statement I alone is sufficient','Statement II alone is sufficient','Both statements together are needed','Either statement alone is sufficient','Neither statement is sufficient'];
  addS(A,'st_ds','Data Sufficiency',['CSAT','Groups','SSC'],r=>{
    const T=[
      ()=>{const x=r.int(2,9),y=r.int(2,9),a=r.int(2,5),b=r.int(2,5);return [`What is the value of x?\nI. ${a}x + ${b}y = ${a*x+b*y}\nII. x + y = ${x+y}`,2,`Each equation alone has two unknowns. Together: solve to get x = ${x}, y = ${y}.`]},
      ()=>{const v=r.pick([36,54,72]),t=r.int(8,20),L=v*5/18*t;return [`What is the speed of a train?\nI. It crosses a pole in ${t} seconds.\nII. Its length is ${L} m.`,2,`Speed = length/time needs both: ${L}/${t} = ${v*5/18} m/s = ${v} km/h.`]},
      ()=>{const b=r.int(10,25),s=r.pick([20,25]);return [`What is the cost price of an article?\nI. It was sold for ₹${b*(100+s)} at a profit of ${s}%.\nII. Its marked price is ₹${b*(100+s)+b*20}.`,0,`I alone: CP = ${b*(100+s)} × 100/${100+s} = ₹${b*100}. II gives no link to CP.`]},
      ()=>[`Is the integer n even?\nI. n² is even.\nII. n + 1 is odd.`,3,`I: if n² is even, n is even. II: if n + 1 is odd, n is even. Each alone answers it.`],
      ()=>{const l=r.int(11,20),w=r.int(4,10);return [`What is the area of a rectangle?\nI. Its perimeter is ${2*(l+w)} cm.\nII. Its length is ${l} cm.`,2,`Together: breadth = ${l+w} − ${l} = ${w}, area = ${l*w} cm². Alone, neither fixes both sides.`]},
      ()=>{const n=r.pick([49,64,81,121]),s=Math.sqrt(n);return [`What is the value of x?\nI. x² = ${n}\nII. x > 0`,2,`I gives x = ±${s}; II removes −${s}. Both are needed.`]},
      ()=>{const S=r.int(20,60)*5;return [`What is the average of five numbers?\nI. Their sum is ${S}.\nII. The largest of them is ${r.int(70,99)}.`,0,`I alone: average = ${S}/5 = ${S/5}. II does not help.`]},
      ()=>{const t=r.int(8,20),b=r.int(8,25);return [`How many students are there in the class?\nI. Ravi is ${ord(t)} from the top.\nII. Ravi is ${ord(b)} from the bottom.`,2,`Total = ${t} + ${b} − 1 = ${t+b-1}; needs both positions.`]},
      ()=>[`What is the two-digit number?\nI. The sum of its digits is 9.\nII. The difference between its digits is 3.`,4,`Both 36 and 63 satisfy I and II together, so the number cannot be fixed.`],
      ()=>{const a=r.int(10,25);return [`What is A's present age?\nI. A is twice as old as B.\nII. Five years ago, B was ${a-5} years old.`,2,`II gives B = ${a}; then I gives A = ${2*a}. Both needed.`]}
    ];
    const [q,k,e]=r.pick(T)();const ans=DSO[k];
    return Q(q,opts(r,ans,r.shuf(DSO.filter(x=>x!==ans))),e,`Don't solve fully — just check whether a single unique answer is possible`)});

  // Statement & Conclusion
  const C4=['Only conclusion I follows','Only conclusion II follows','Both I and II follow','Neither I nor II follows'];
  const SC=[
    ['The municipality has announced that water supply will be stopped for two days next week for pipeline repair work.','Residents should store water in advance.','The pipeline needs repair.',1,'II is stated directly. I is a piece of advice, not something that can be concluded from the statement.'],
    ['Of the 500 candidates who attended the interview, only 50 were selected.','Most of the candidates were not selected.','The interview was very easy.',0,'450 of 500 were not selected, so I follows. Selecting only 10% does not show the interview was easy.'],
    ['Every cigarette packet carries the warning "Smoking is injurious to health".','Everyone who smokes will surely fall ill.','The authorities want people to know that smoking is harmful.',1,'"Injurious" does not mean every smoker will fall ill. The warning clearly aims to make people aware.'],
    ['The ward secretariat will remain open this Sunday to receive pension applications.','Pension applications can be submitted this Sunday.','The secretariat normally remains closed on Sundays.',2,'I is stated. Announcing that it will "remain open on Sunday" implies Sunday is normally a holiday, so II also follows.'],
    ['Every train that stops at station P also stops at station Q. The Express X stops at P.','Express X stops at Q.','Every train that stops at Q also stops at P.',0,'I follows directly. II reverses the rule, which is not given.'],
    ['Despite heavy rain, the attendance in the examination hall was 98%.','The rain did not stop most candidates from attending.','The candidates who were absent stayed away because of the rain.',0,'98% attended, so I follows. The reason for the 2% absence is not stated.'],
    ['The price of onions has doubled in the last one month.','People will stop eating onions.','Onions were cheaper a month ago.',1,'II follows directly. I is an extreme guess.'],
    ['No one except Class 10 students is allowed into the computer lab after 4 pm.','A Class 9 student cannot enter the lab at 5 pm.','All Class 10 students use the lab after 4 pm.',0,'I follows from the rule. Being allowed does not mean all of them use it.'],
    ['This medicine should be taken only after meals.','Taking it on an empty stomach may be harmful or less effective.','The medicine is very costly.',0,'The instruction implies a reason related to food (I). Nothing is said about cost.'],
    ['The bank has extended the last date for loan applications by one week.','The bank received fewer applications than it expected.','Applications can still be submitted for one more week.',1,'II follows directly. The reason for extension (I) is not given.'],
    ['A survey found that 60% of the people in the town prefer buses to auto-rickshaws.','40% of the people in the town prefer auto-rickshaws.','Buses are more popular than auto-rickshaws in the town.',1,'The other 40% may have no preference, so I does not follow. II follows.'],
    ['Ravi is older than Sita, and Sita is older than Mohan.','Ravi is older than Mohan.','Mohan is the youngest child in the family.',0,'I follows from the chain. We do not know about other children in the family.'],
    ['Children who read newspapers daily score better in general knowledge tests.','Reading newspapers daily helps improve general knowledge.','Children who do not read newspapers fail in general knowledge tests.',0,'I is a reasonable conclusion. "Fail" in II is too extreme.'],
    ['Road accidents in the city fell by 30% after the helmet rule was strictly enforced.','The helmet rule may have helped improve road safety.','There are no road accidents in the city now.',0,'I is reasonable. II contradicts the statement (accidents fell, not stopped).'],
    ['The examination will be held either on 10 May or on 17 May.','The examination will be held on 10 May.','The examination will be held on 17 May.',4,'Exactly one of the two dates is correct, so either I or II follows.'],
    ['All government schools in the district will now serve breakfast along with mid-day meals.','Students of government schools in the district will get breakfast.','Private schools in the district do not serve breakfast.',0,'I follows. Nothing is said about private schools.']
  ];
  addS(R,'st_conc','Statement & Conclusion',['CSAT','Groups','SSC'],r=>{
    const [s,c1,c2,k,e]=r.pick(SC);let pool=C4.slice();if(k===4)pool=['Only conclusion I follows','Only conclusion II follows','Either I or II follows','Neither I nor II follows'];
    const ans=k===4?'Either I or II follows':C4[k];
    return Q(`Statement: ${s}\nConclusions:\nI. ${c1}\nII. ${c2}`,opts(r,ans,r.shuf(pool.filter(x=>x!==ans))),e,
      `A conclusion must follow from the statement alone — reject advice, guesses about causes, and extreme words like "all", "never", "surely"`)});

  // Statement & Assumption
  const A4=['Only assumption I is implicit','Only assumption II is implicit','Both I and II are implicit','Neither I nor II is implicit'];
  const SA=[
    ['Please send your application by registered post to avoid loss in transit.','Registered post is more reliable than ordinary post.','Applications sent by ordinary post may get lost.',2,'The advice only makes sense if registered post is safer (I) and ordinary post carries some risk (II).'],
    ['Advertisement: Use "Sparkle" toothpaste for whiter teeth.','People want whiter teeth.','No other toothpaste whitens teeth.',0,'An advertisement assumes people want the benefit (I). It need not assume all others fail (II).'],
    ['The government has decided to open 100 new primary schools in rural areas.','There is a need for more primary schools in rural areas.','Teachers will be available for the new schools.',2,'A decision to open schools assumes need (I) and that it can be run (II).'],
    ['"If you want to clear the Group 1 exam, practise aptitude daily," the teacher told the students.','Daily practice helps in clearing the exam.','Aptitude is a part of the Group 1 exam.',2,'The advice assumes both that practice helps and that aptitude is tested.'],
    ['Ravi told his friend, "Take the 8 am bus to reach the office on time."','The 8 am bus usually runs on time.','There is no other way to reach the office.',0,'Ravi assumes the bus is punctual. He does not assume it is the only way.'],
    ['The library will be closed tomorrow for stock verification.','Stock verification is difficult while the library is open to readers.','People do not read books on holidays.',0,'Closing for verification assumes it cannot be done properly while open. II is unrelated.'],
    ['The doctor advised the patient to walk for 30 minutes every day.','Walking will improve the patient\'s health.','The patient is able to walk.',2,'Advice assumes it will help (I) and can be followed (II).'],
    ['Notice in a zoo: Visitors are requested not to feed the animals.','Some visitors may try to feed the animals.','Food given by visitors may harm the animals.',2,'The notice exists because visitors may feed animals (I), and feeding is considered harmful (II).'],
    ['The company has increased the salaries of all its employees by 10%.','The employees had gone on strike.','The company will now make losses.',3,'Neither a strike nor future losses is needed for the decision to make sense.'],
    ['Railway tickets can now be booked 120 days in advance.','Some passengers plan their journeys well in advance.','Trains are always fully booked.',0,'Advance booking assumes some people plan early. "Always fully booked" is extreme.'],
    ['The ward office has put up a board: "Bring a photocopy of your Aadhaar card with every application."','The office needs a copy of the Aadhaar card for processing applications.','Every citizen has a photocopy machine at home.',0,'The board assumes the copy is required. People can get copies anywhere, so II is not assumed.']
  ];
  addS(R,'st_assume','Statement & Assumption',['CSAT','Groups','SSC'],r=>{
    const [s,a1,a2,k,e]=r.pick(SA);const ans=A4[k];
    return Q(`Statement: ${s}\nAssumptions:\nI. ${a1}\nII. ${a2}`,opts(r,ans,r.shuf(A4.filter(x=>x!==ans))),e,
      `An assumption is something the speaker takes for granted — ask "would the statement make sense if this were false?"`)});

  // Course of Action
  const CA4=['Only course I follows','Only course II follows','Both I and II follow','Neither I nor II follows'];
  const CA=[
    ['Many children in the ward are not getting vaccinated on time.','Health workers should visit homes to remind parents about vaccination dates.','Parents who miss a vaccination date should be sent to jail.',0,'I is practical and solves the problem. II is extreme.'],
    ['The pass percentage in mathematics in the district has fallen sharply this year.','The reasons should be studied and remedial classes started.','Mathematics should be removed from the syllabus.',0,'I addresses the problem. II avoids it and is impractical.'],
    ['There is a heavy traffic jam near the bus stand every evening.','Traffic police should be posted there during evening hours.','Parking of vehicles near the bus stand should be regulated.',2,'Both are practical steps that reduce the jam.'],
    ['Several people fell ill after eating at a wedding feast.','Food samples should be tested and the caterer questioned.','All wedding feasts should be banned.',0,'I is a sensible follow-up. II is an extreme over-reaction.'],
    ['Rainwater stagnates in many streets after every shower, leading to mosquito breeding.','Drains in those streets should be cleaned and repaired.','Anti-larval spraying should be done in those streets.',2,'I removes the cause; II controls the immediate effect. Both are practical.'],
    ['A false rumour about an exam paper leak is spreading on social media.','The exam board should issue an official clarification.','All social media should be shut down permanently.',0,'I counters the rumour. II is impractical and extreme.'],
    ['Citizens complain that they are asked for bribes in some government offices.','The complaints should be inquired into and guilty staff punished.','All government offices should be closed.',0,'I deals with the problem. Closing offices is absurd.'],
    ['The price of tomatoes has risen this week because of heavy rain.','Tomato imports from all countries should be banned.','People should stop buying all vegetables.',3,'Neither step solves a short, weather-related price rise; both are illogical.'],
    ['Many elderly people in the ward find it hard to travel to the office to submit pension documents.','Staff should collect the documents through door-to-door visits.','The pension scheme should be stopped.',0,'I solves the difficulty. II harms the very people affected.'],
    ['A school building has developed cracks after an earthquake.','Classes should be shifted to a safe place until the building is inspected.','Engineers should inspect the building and suggest repairs.',2,'I protects students now; II solves the problem. Both follow.']
  ];
  addS(R,'st_course','Course of Action',['CSAT','Groups','SSC'],r=>{
    const [s,a1,a2,k,e]=r.pick(CA);const ans=CA4[k];
    return Q(`Statement: ${s}\nCourses of action:\nI. ${a1}\nII. ${a2}`,opts(r,ans,r.shuf(CA4.filter(x=>x!==ans))),e,
      `A course of action must be practical, reduce the problem, and not be extreme ("ban all", "close all")`)});

  // Cause & Effect
  const CE4=['Statement I is the cause and Statement II is its effect','Statement II is the cause and Statement I is its effect','Both statements are effects of a common cause','Both statements are effects of independent causes'];
  const CE=[
    ['Heavy rain lashed the district continuously for three days.','All schools in the district remained closed for three days.',0,'The rain (I) led to the closure of schools (II).'],
    ['The price of diesel has gone up sharply.','Bus fares have been increased.',0,'Costlier diesel (I) made buses raise fares (II).'],
    ['A large number of students failed in the examination this year.','The question paper this year was very lengthy and difficult.',1,'The tough paper (II) caused more failures (I).'],
    ['Prices of vegetables have gone up in the town.','Lorry owners have been on strike for a week.',1,'The strike (II) cut supply and raised prices (I).'],
    ['Many trains were running late this morning.','Many flights were delayed this morning.',2,'Both are likely effects of a common cause such as dense fog.'],
    ['All schools and colleges in the town were closed today.','All shops and markets in the town were closed today.',2,'Both point to a common cause, such as a bandh or a holiday.'],
    ['The government has raised the minimum support price of paddy.','The government has opened new skill-training centres for youth.',3,'The two decisions are unrelated; each has its own reason.'],
    ['The city recorded its highest temperature of the summer this week.','Sales of air coolers in the city have risen sharply this week.',0,'The heat (I) increased the demand for coolers (II).'],
    ['The local hospital reported many cases of dengue.','Water was found stagnating in many parts of the town.',1,'Stagnant water (II) breeds mosquitoes that spread dengue (I).'],
    ['Students of the school won the district science fair.','The school has started a new library.',3,'The two events are not caused by each other or by one common event.']
  ];
  addS(R,'st_cause','Cause & Effect',['CSAT','Groups','SSC'],r=>{
    const [s1,s2,k,e]=r.pick(CE);const O={o:CE4.slice(),a:k};
    return Q(`Read the two statements and choose the correct relation.\nI. ${s1}\nII. ${s2}`,O,e,
      `Ask "which happened first and made the other happen?" If neither, look for one event that could cause both`)});

  // Data sufficiency (reasoning)
  const DR=[
    ['Who is the tallest among P, Q, R and S?','P is taller than Q and R.','S is shorter than R.',2,'I: P > Q and P > R. II: S < R, so P > R > S. Together P is the tallest; alone, either leaves someone unchecked.'],
    ['In which direction is village X from village Y?','X is 5 km to the east of village Z.','Y is 5 km to the west of village Z.',2,'Together: Y — Z — X along a line, so X is to the east of Y.'],
    ['On which day of the week is Ravi\'s birthday?','His mother says it is after Tuesday but before Friday.','His father says it is on Thursday.',1,'II alone gives Thursday. I leaves Wednesday or Thursday.'],
    ['What is Ravi\'s rank from the top in a class of 40 students?','Ravi is 15th from the bottom.','Sita is 5 ranks above Ravi.',0,'I alone: 40 − 15 + 1 = 26th from the top. II gives no fixed position.'],
    ['Is A the grandfather of B?','A is the father of C.','C is the father of B.',2,'Together: A → C → B, so A is B\'s grandfather.'],
    ['What is the code for "sky" in a code language?','"blue sky above" is written as "ka pa ta".','"sky is clear" is written as "ma ta ra".',2,'"sky" is common to both and "ta" is common to both codes. Both are needed.'],
    ['How many brothers does Kavya have?','Kavya\'s mother has exactly three children.','Kavya has only one sister.',2,'Together: the three children are Kavya, her one sister and one more child, who must be a boy (she has only one sister). So Kavya has 1 brother. Neither statement alone is enough.']
  ];
  addS(R,'st_dsr','Data Sufficiency (Reasoning)',['CSAT','Groups','SSC'],r=>{
    const [q,s1,s2,k,e]=r.pick(DR);const ans=DSO[k];
    return Q(`${q}\nI. ${s1}\nII. ${s2}`,opts(r,ans,r.shuf(DSO.filter(x=>x!==ans))),e,`Test I alone, then II alone, then both together — stop as soon as one unique answer appears`)});

  // ---------------- PAPER BUILDER ----------------
  const ALL=A.map(g=>Object.assign({sec:'Arithmetic'},g)).concat(R.map(g=>Object.assign({sec:'Reasoning'},g)));
  function gen(g,r){for(let i=0;i<20;i++){try{const x=g.fn(r);if(x&&x.o.length===4&&x.a>=0&&!x.o.some(s=>/NaN|undefined|Infinity/.test(s)))return Object.assign(x,{t:g.t,sec:g.sec,ex:g.ex,id:g.id})}catch(e){}}return null}
  function buildPaper(date){
    const r=RNG('AD25s|'+date);
    const take=(list,n)=>{const out=[];for(const g of r.shuf(list)){if(out.length>=n)break;const x=gen(g,r);if(x)out.push(x)}return out};
    const AR_=ALL.filter(g=>g.sec==='Arithmetic'),RE_=ALL.filter(g=>g.sec==='Reasoning');
    const a=r.shuf(take(AR_.filter(g=>!g.st),14).concat(take(AR_.filter(g=>g.st),3)));
    const b=r.shuf(take(RE_.filter(g=>!g.st),5).concat(take(RE_.filter(g=>g.st),3)));
    return a.concat(b);
  }
  function buildPractice(filter,n,seed){
    const r=RNG(seed);const pool=ALL.filter(filter);const out=[];let i=0;
    while(out.length<n&&i<n*5&&pool.length){const g=pool[i%pool.length];if(i%pool.length===0)pool.splice(0,pool.length,...r.shuf(pool));const x=gen(pool[i%pool.length],r);if(x)out.push(x);i++}
    return out;
  }
  const TOPICS=[...new Set(ALL.map(g=>g.t))];
  G.AD25={buildPaper,buildPractice,ALL,TOPICS,RNG};
})(typeof window!=='undefined'?window:globalThis);
