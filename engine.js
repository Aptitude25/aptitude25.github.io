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

  // ---------------- PAPER BUILDER ----------------
  const ALL=A.map(g=>Object.assign({sec:'Arithmetic'},g)).concat(R.map(g=>Object.assign({sec:'Reasoning'},g)));
  function gen(g,r){for(let i=0;i<20;i++){try{const x=g.fn(r);if(x&&x.o.length===4&&x.a>=0&&!x.o.some(s=>/NaN|undefined|Infinity/.test(s)))return Object.assign(x,{t:g.t,sec:g.sec,ex:g.ex,id:g.id})}catch(e){}}return null}
  function buildPaper(date){
    const r=RNG('AD25|'+date);const ar=r.shuf(ALL.filter(g=>g.sec==='Arithmetic')),re=r.shuf(ALL.filter(g=>g.sec==='Reasoning'));
    const out=[];for(const g of ar){if(out.length>=17)break;const x=gen(g,r);if(x)out.push(x)}
    for(const g of re){if(out.length>=25)break;const x=gen(g,r);if(x)out.push(x)}
    return out;
  }
  function buildPractice(filter,n,seed){
    const r=RNG(seed);const pool=ALL.filter(filter);const out=[];let i=0;
    while(out.length<n&&i<n*5&&pool.length){const g=pool[i%pool.length];if(i%pool.length===0)pool.splice(0,pool.length,...r.shuf(pool));const x=gen(pool[i%pool.length],r);if(x)out.push(x);i++}
    return out;
  }
  const TOPICS=[...new Set(ALL.map(g=>g.t))];
  G.AD25={buildPaper,buildPractice,ALL,TOPICS,RNG};
})(typeof window!=='undefined'?window:globalThis);
