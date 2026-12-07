'use strict';
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const P=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a};
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const D=(n,k=4)=>Number(n).toFixed(k).replace(/0+$/,'').replace(/\.$/,'');
const C=(n,k)=>{if(k<0||k>n)return 0;k=Math.min(k,n-k);let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v)};
const perm=(n,k)=>{let v=1;for(let i=0;i<k;i++)v*=n-i;return v};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sampleVar=a=>{let m=mean(a);return a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1)};
const amort=(p,annual,months)=>{let i=annual/12;return p*i/(1-(1+i)**(-months))};
const annuity=(d,annual,nper,years)=>{let i=annual/nper,N=nper*years;return d*((1+i)**N-1)/i};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tex=(el,retries=20)=>{
  if(window.MathJax?.typesetPromise){
    window.MathJax.typesetPromise([el]).catch(()=>{});
  }else if(retries>0){
    setTimeout(()=>tex(el,retries-1),100);
  }
};
const q=(topic,title,prompt,parts,solution,extra={})=>({topic,title,prompt,parts,solution,...extra});
const num=(label,answer,tol=.011)=>({type:'number',label,answer,tol});
const txt=(label,answer)=>({type:'text',label,answer});
const choice=(label,options,answer)=>({type:'choice',label,options,answer});
const multi=(label,options,answers)=>({type:'multi',label,options,answers});

const scenario={
  sets:[['study','work'],['cat','dog'],['streaming service A','streaming service B'],['gym','pool'],['coffee','tea'],['bus','train']],
  fcp:[
    ()=>{let a=R(3,6),b=R(2,5),c=R(4,8);return [`A student orders lunch by choosing one of ${a} entrées, one of ${b} sides, and one of ${c} drinks. How many different lunches are possible?`,a*b*c,`${a}\\times${b}\\times${c}=${a*b*c}`]},
    ()=>{let a=R(3,5),b=R(3,6),c=R(4,7);return [`A traveler chooses one of ${a} airlines, one of ${b} departure days, and one of ${c} destinations. How many travel plans are possible?`,a*b*c,`${a}\\times${b}\\times${c}=${a*b*c}`]},
    ()=>{let a=R(3,7),b=R(2,5),c=R(3,6);return [`A pizza order uses one of ${a} restaurants, one of ${b} sizes, and one of ${c} one-topping choices. How many orders are possible?`,a*b*c,`${a}\\times${b}\\times${c}=${a*b*c}`]},
    ()=>{let a=R(4,8),b=R(3,6),c=R(2,5);return [`An outfit consists of one of ${a} shirts, one of ${b} pairs of pants, and one of ${c} pairs of shoes. How many outfits are possible?`,a*b*c,`${a}\\times${b}\\times${c}=${a*b*c}`]}
  ],
  tables:[
    ['Use tutoring','Do not use tutoring','Math','History'],
    ['Commute by car','Use other transportation','First-year','Upper-year'],
    ['Own a pet','Do not own a pet','On campus','Off campus'],
    ['Use a meal plan','Do not use a meal plan','Morning class','Afternoon class']
  ],
  screening:[
    ['diabetes','diabetes screening test'],['flu','flu screening test'],['a food allergy','allergy screening test'],['a defective component','quality-control sensor'],['a fraudulent transaction','fraud detection system']
  ]
};

function p1Roster(){let k=P([3,4,5,6,7]),cap=k*R(4,7),arr=[];for(let x=k;x<cap;x+=k)arr.push(x);return q('Sets','Roster notation',`Let \\(A\\) be the set of positive multiples of ${k} strictly less than ${cap}. Write \\(A\\) in roster notation.`,[txt('Roster (example: {2,4,6})','{'+arr.join(',')+'}')],`The positive multiples of ${k} below ${cap} are ${arr.join(', ')}. Therefore \\(A=\\{${arr.join(',')}\\}\\).`)}
function p2Membership(){let k=P([3,4,5,6]),cap=k*R(5,7),arr=[];for(let x=k;x<cap;x+=k)arr.push(x);let val=P(arr),asked=P(['singleton','element']);let yes=asked==='element';let notation=asked==='element'?`${val} \\in A`:`\\{${val}\\} \\in A`;return q('Sets','Element versus singleton',`Let \\(A\\) be the positive multiples of ${k} strictly less than ${cap}. Is \\(${notation}\\)?`,[choice('Answer',['True','False'],yes?'True':'False')],yes?`${val} is one of the elements of A, so the statement is true.`:`The number ${val} is an element of A, but the singleton set \\(\\{${val}\\}\\) is not itself an element of A. The statement is false.`)}
function p3SetOperation(){let A=[1,2,3,4,5,6,7,8,9,10],B=shuffle([2,4,6,8,10,12,14,16]).slice(0,R(6,8)).sort((a,b)=>a-b),C=shuffle([2,3,5,7,9,10,12,15]).slice(0,R(5,7)).sort((a,b)=>a-b);let mode=P(['(A ∪ C) − B','(A ∩ B) − C','(B ∪ C) − A','(A ∪ B) ∩ C']);let union=(x,y)=>[...new Set([...x,...y])].sort((a,b)=>a-b),inter=(x,y)=>x.filter(v=>y.includes(v)),diff=(x,y)=>x.filter(v=>!y.includes(v));let ans=mode==='(A ∪ C) − B'?diff(union(A,C),B):mode==='(A ∩ B) − C'?diff(inter(A,B),C):mode==='(B ∪ C) − A'?diff(union(B,C),A):inter(union(A,B),C);return q('Sets','Set operations',`Let \\(A=\\{${A}\\}\\), \\(B=\\{${B}\\}\\), and \\(C=\\{${C}\\}\\). Determine \\(${mode}\\).`,[txt('Set','{'+ans.join(',')+'}')],`Carry out the operation inside parentheses first. The resulting set is \\(\\{${ans.join(',')}\\}\\).`)}
function p4Venn(){let exprs=[['(A∪C)∩B′',[1,4,5]],['(A∪B)∩C′',[1,2,3]],['(A∩B)∪C′',[1,2,3,7,8]],['(A∪B)−C',[1,2,3]],['A−(B∪C)',[1]],['(A∩C)∪B',[2,3,5,6,7]]];let [expr,regions]=P(exprs);return q('Sets','Venn diagram shading',`Shade all and only the regions represented by \\(${expr}\\). Use the region buttons below.`,[],`The correct region numbers are ${regions.join(', ')}. Translate the expression into membership conditions before shading.`,{venn:{correct:regions}})}
function p5Inclusion(){let family=P(['studywork','pets','services','facilities']),both=R(7,16),onlyA=R(12,28),onlyB=R(12,28),neither=R(5,18),N=both+onlyA+onlyB+neither,a=onlyA+both,b=onlyB+both,prompt;if(family==='studywork')prompt=`Among ${N} people, ${a} study, ${b} work, and ${both} both study and work. How many people neither study nor work?`;else if(family==='pets')prompt=`Among ${N} people, ${a} have a cat, ${b} have a dog, and ${both} have both a cat and a dog. How many people have neither a dog nor a cat?`;else if(family==='services')prompt=`Among ${N} students, ${a} use the library, ${b} use the tutoring center, and ${both} use both services. How many use neither service?`;else prompt=`Among ${N} recreation-center members, ${a} use the gym, ${b} use the pool, and ${both} use both. How many use neither facility?`;return q('Sets','Two-set survey',prompt,[num('Neither',neither)],`Use inclusion-exclusion: at least one = ${a}+${b}-${both}=${a+b-both}. Therefore neither = ${N}-${a+b-both}=\\(\\boxed{${neither}}\\).`)}

function p6FCP(){let family=P(['familyVacation','friendsTrip','pizzaOrder','meal','outfit']),a,b,c,prompt;if(family==='familyVacation'){a=2;b=4;c=R(3,6);prompt=`A family is planning a yearly vacation. They can travel by either air or car, choose one of four seasons, and choose one of ${c} desired locations. In how many ways can they plan the vacation?`;}else if(family==='friendsTrip'){a=3;b=4;c=R(4,7);prompt=`Two friends are planning a trip. They can travel by air, train, or car, choose one of four seasons, and choose one of ${c} desired locations. In how many ways can they plan the trip?`;}else if(family==='pizzaOrder'){a=R(3,6);b=R(2,5);c=R(4,8);prompt=`You plan to order a one-topping pizza. There are ${a} pizza chains, ${b} sizes, and ${c} possible toppings. In how many ways can you order one pizza by choosing one shop, one size, and one topping?`;}else if(family==='meal'){a=R(3,6);b=R(2,5);c=R(4,8);prompt=`A campus café meal consists of one of ${a} entrées, one of ${b} sides, and one of ${c} drinks. How many different meals are possible?`;}else{a=R(4,8);b=R(3,6);c=R(2,5);prompt=`An outfit is made by choosing one of ${a} shirts, one of ${b} pairs of pants, and one of ${c} pairs of shoes. How many outfits are possible?`;}let ans=a*b*c;return q('Counting','Fundamental counting principle',prompt,[num('Number of possibilities',ans)],`Multiply the independent choices: \\(${a}\\times${b}\\times${c}=${ans}\\).`)}

function p7License(){let family=P(['pattern1','pattern2','pattern3','extra']),letters,digits,distinct;if(family==='pattern1'){letters=3;digits=3;distinct='letters';}else if(family==='pattern2'){letters=3;digits=3;distinct='numbers';}else if(family==='pattern3'){letters=4;digits=3;distinct='letters';}else{letters=P([3,4]);digits=P([2,3,4]);distinct=P(['letters','numbers']);}let ans=distinct==='letters'?perm(26,letters)*10**digits:26**letters*perm(10,digits);return q('Counting','License plates',`A license plate is composed of ${letters} letters followed by ${digits} numbers. All ${distinct} must be different; the other symbols may repeat. How many plates are possible?`,[num('Number of plates',ans)],distinct==='letters'?`Letters: \\(26P${letters}=${perm(26,letters)}\\). Numbers: \\(10^{${digits}}=${10**digits}\\). Multiply to get ${ans.toLocaleString()}.`:`Letters: \\(26^{${letters}}=${26**letters}\\). Numbers: \\(10P${digits}=${perm(10,digits)}\\). Multiply to get ${ans.toLocaleString()}.`)}

function p8Committee(){let family=P(['pattern1','pattern2','pattern3','extra']),m,w,x,y;if(family==='pattern1'){m=R(4,6);w=R(5,7);x=2;y=2;}else if(family==='pattern2'){m=R(5,7);w=R(6,8);x=3;y=3;}else if(family==='pattern3'){m=R(5,7);w=R(7,9);x=2;y=3;}else{m=R(5,9);w=R(6,10);x=P([2,3]);y=P([2,3]);}let ans=C(m,x)*C(w,y);return q('Counting','Sports committee',`A sports committee is formed from ${x} male representatives and ${y} female representatives. If there are ${m} male candidates and ${w} female candidates, in how many ways can the committee be formed?`,[num('Committees',ans)],`Order does not matter. Choose the two groups independently: \\(\\binom{${m}}{${x}}\\binom{${w}}{${y}}=${C(m,x)}(${C(w,y)})=${ans}\\).`)}

function p9Medals(){let context=P(['100 m dash','100 m dash','swimming competition','robotics competition','spelling contest']),n=context==='swimming competition'?R(12,16):R(11,16),ans=perm(n,3);return q('Counting','Gold, silver, and bronze',`A ${context} has ${n} competitors. In how many ways can the gold, silver, and bronze medals be awarded?`,[num('Ways',ans)],`The awards are distinct positions, so order matters: \\(${n}P3=${n}(${n-1})(${n-2})=${ans}\\).`)}

function p10Complement(){let family=P(['avoidChocolate','avoidCaramel','avoidGummy','tokens']),labels,counts,avoid;if(family==='avoidChocolate'){labels=['chocolates','gummies','caramels'];counts=[R(6,9),R(5,8),R(3,6)];avoid=0;}else if(family==='avoidCaramel'){labels=['chocolates','gummies','caramels'];counts=[R(5,8),R(4,7),R(6,9)];avoid=2;}else if(family==='avoidGummy'){labels=['chocolates','gummies','caramels'];counts=[R(7,10),R(5,8),R(4,7)];avoid=1;}else{labels=['red tokens','blue tokens','green tokens'];counts=[R(5,10),R(4,9),R(3,8)];avoid=R(0,2);}let N=counts.reduce((a,b)=>a+b),ans=(N-counts[avoid])/N;return q('Probability','Complement probability',`A container has ${counts[0]} ${labels[0]}, ${counts[1]} ${labels[1]}, and ${counts[2]} ${labels[2]}. One item is selected at random. What is the probability it is <strong>not ${labels[avoid]}</strong>?`,[num('Probability',ans,.001)],`There are ${N} items total and ${N-counts[avoid]} are not ${labels[avoid]}. Thus \\(P=\\frac{${N-counts[avoid]}}{${N}}\\approx ${D(ans,4)}\\).`)}

function p11Cards(){let mode=P(['aces','face','spades','hearts']),count=mode==='aces'?4:mode==='face'?12:13,ans=count/52*(count-1)/51;return q('Probability','Two cards without replacement',`Two cards are drawn from a standard 52-card deck without replacement. Find the probability that both cards are ${mode==='face'?'face cards (J, Q, or K)':mode}.`,[num('Probability',ans,.001)],`Without replacement, the favorable count and total both decrease after the first draw: \\(\\frac{${count}}{52}\\cdot\\frac{${count-1}}{51}\\approx ${D(ans,5)}\\).`)}
function makeTable(){let family=P(['pattern1','pattern2','pattern3','extra']),yes,no,row1,row2,a,b,c,d;if(family==='pattern1'){yes='Use AI';no='Do not use AI';row1='Math';row2='History';a=R(40,50);b=R(24,34);c=R(55,65);d=R(20,30);}else if(family==='pattern2'){yes='Use AI';no='Do not use AI';row1='Math';row2='History';a=R(35,45);b=R(15,25);c=R(60,70);d=R(10,20);}else if(family==='pattern3'){yes='Use tutoring';no='Do not use tutoring';row1='Math';row2='History';a=R(32,42);b=R(20,30);c=R(50,60);d=R(22,32);}else{yes='Use the campus shuttle';no='Do not use the campus shuttle';row1='On campus';row2='Off campus';a=R(25,45);b=R(15,30);c=R(30,55);d=R(20,35);}return {family,yes,no,row1,row2,a,b,c,d,total:a+b+c+d}}

function p12TableMarginal(){let t=makeTable(),ans=(t.b+t.d)/t.total;return q('Probability','Two-way table: marginal probability',`The table summarizes ${t.total} people.<table class="data-table"><tr><th></th><th>${t.yes}</th><th>${t.no}</th></tr><tr><th>${t.row1}</th><td>${t.a}</td><td>${t.b}</td></tr><tr><th>${t.row2}</th><td>${t.c}</td><td>${t.d}</td></tr></table>Find the probability that a randomly selected person is in the <strong>${t.no}</strong> column.`,[num('Probability',ans,.001)],`Column total = ${t.b}+${t.d}=${t.b+t.d}; grand total = ${t.total}. So \\(P=\\frac{${t.b+t.d}}{${t.total}}\\approx ${D(ans,4)}\\).`)}
function p13Conditional(){let t=makeTable(),mode,ans,prompt,den,numr;if(t.family==='pattern1'){ans=t.a/(t.a+t.c);prompt=`Find \\(P(${t.row1}\\mid ${t.yes})\\).`;den=t.a+t.c;numr=t.a;}else if(t.family==='pattern2'){ans=t.a/(t.a+t.b);prompt=`Find \\(P(${t.yes}\\mid ${t.row1})\\).`;den=t.a+t.b;numr=t.a;}else if(t.family==='pattern3'){ans=t.c/(t.c+t.d);prompt=`Find \\(P(${t.yes}\\mid ${t.row2})\\).`;den=t.c+t.d;numr=t.c;}else{mode=P([0,1]);ans=mode===0?t.a/(t.a+t.b):t.c/(t.a+t.c);prompt=mode===0?`Find \\(P(${t.yes}\\mid ${t.row1})\\).`:`Find \\(P(${t.row2}\\mid ${t.yes})\\).`;den=mode===0?t.a+t.b:t.a+t.c;numr=mode===0?t.a:t.c;}return q('Probability','Two-way table: conditional probability',`<table class="data-table"><tr><th></th><th>${t.yes}</th><th>${t.no}</th></tr><tr><th>${t.row1}</th><td>${t.a}</td><td>${t.b}</td></tr><tr><th>${t.row2}</th><td>${t.c}</td><td>${t.d}</td></tr></table>${prompt}`,[num('Conditional probability',ans,.001)],`The word “given” restricts the denominator. \\(P=\\frac{${numr}}{${den}}\\approx ${D(ans,4)}\\).`)}

function p14TotalProb(){let family=P(['diabetesCommon','diabetesAlternate','fluScreening','allergy','quality']),condition,test,prev,sens,fp;if(family==='diabetesCommon'){condition='diabetes';test='diabetes screening test';prev=P([.28,.30,.32]);sens=P([.83,.85,.87]);fp=P([.04,.05,.06]);}else if(family==='diabetesAlternate'){condition='diabetes';test='diabetes screening test';prev=P([.23,.25,.27]);sens=P([.88,.90,.92]);fp=P([.04,.05,.06]);}else if(family==='fluScreening'){condition='the flu';test='flu screening test';prev=P([.35,.40,.45]);sens=P([.88,.90,.92]);fp=P([.12,.15,.18]);}else if(family==='allergy'){condition='a food allergy';test='allergy screening test';prev=P([.15,.20,.25]);sens=P([.82,.88,.92]);fp=P([.04,.07,.10]);}else{condition='a defective component';test='quality-control sensor';prev=P([.08,.10,.12]);sens=P([.90,.94,.96]);fp=P([.02,.04,.06]);}let ans=prev*sens+(1-prev)*fp;return q('Probability','Law of total probability',`${Math.round(prev*100)}% of the population has ${condition}. A ${test} is positive for ${Math.round(sens*100)}% of those who have ${condition} and for ${Math.round(fp*100)}% of those who do not. What is the probability a randomly selected person/item tests positive?`,[num('Probability of positive result',ans,.001)],`There are two disjoint ways to test positive: \\(P(+)=P(+|D)P(D)+P(+|D^c)P(D^c)\\). Thus \\(${sens}(${prev})+${fp}(${1-prev})=${D(ans,4)}\\).`)}

function p15MeanSD(){let context=P(['commuting time from home to the university (minutes)','pizza delivery waiting time (minutes)','cardio workout length (minutes)','customer service waiting time (minutes)','daily study time (minutes)']),base=R(24,44),offsets=P([[0,8,3,-5,6],[0,3,-3,-9,5],[2,-2,5,-5,0],[0,4,-3,7,-5]]),vals=offsets.map(x=>base+x),m=mean(vals),s=Math.sqrt(sampleVar(vals));return q('Statistics','Mean and sample standard deviation',`A student records five ${context}: <strong>${vals.join(', ')}</strong>. Find the mean and the <strong>sample</strong> standard deviation.`,[num('Mean',m,.011),num('Sample standard deviation',s,.011)],`Mean: \\(\\bar x=\\frac{${vals.join('+')}}5=${D(m,2)}\\). Sample standard deviation uses \\(n-1=4\\): \\(s=\\sqrt{\\frac{\\sum(x_i-\\bar x)^2}{4}}\\approx ${D(s,2)}\\).`)}

function p16Pie(){let contexts=[['Phone brand',['Apple','Samsung','Google','Other']],['Favorite drink',['Coffee','Tea','Water','Juice']],['Commute method',['Car','Bus','Walk','Bike']],['Study location',['Home','Library','Campus lab','Coffee shop']]], [name,cats]=P(contexts),freq=cats.map(()=>R(2,8)),N=freq.reduce((a,b)=>a+b),pct=freq.map(x=>100*x/N);return q('Statistics','Construct a pie chart',`A survey records ${name.toLowerCase()} choices:<table class="data-table"><tr><th>Category</th>${cats.map(x=>`<th>${x}</th>`).join('')}</tr><tr><th>Frequency</th>${freq.map(x=>`<td>${x}</td>`).join('')}</tr></table>Complete the percentages. The pie preview updates from your entries.`,pct.map((x,i)=>num(cats[i]+' (%)',x,.06)),`Total responses = ${N}. Each percentage is \\(100\\times\\frac{f}{${N}}\\). The percentages are ${cats.map((x,i)=>`${x}: ${D(pct[i],2)}%`).join('; ')}.`,{chart:{type:'pie',labels:cats}})}
function p17CorrReg(){let cases=[{x:'hours slept before an exam',y:'exam score',xb:6,yb:74,vx:4,vy:100,r:.6},{x:'class absences',y:'final exam score',xb:5,yb:78,vx:16,vy:49,r:-4/7},{x:'hours worked per week',y:'weekly sales (hundreds of dollars)',xb:20,yb:50,vx:25,vy:64,r:.8},{x:'weekly study hours',y:'course score',xb:8,yb:76,vx:9,vy:64,r:.75}],c=P(cases),cov=c.r*Math.sqrt(c.vx*c.vy),slope=cov/c.vx,b=c.yb-slope*c.xb,strength=Math.abs(c.r)>=.7?'Strong':Math.abs(c.r)>=.4?'Moderate':'Weak',direction=c.r>0?'Positive':'Negative';return q('Statistics','Correlation and regression',`A study of <strong>${c.x}</strong> (X) and <strong>${c.y}</strong> (Y) reports \\(\\bar x=${c.xb}\\), \\(Var(X)=${c.vx}\\), \\(\\bar y=${c.yb}\\), \\(Var(Y)=${c.vy}\\), and \\(Cov(X,Y)=${D(cov,3)}\\).`,[num('Correlation r',c.r,.012),choice('Direction and strength',['Strong Positive','Moderate Positive','Weak Positive','Strong Negative','Moderate Negative','Weak Negative'],`${strength} ${direction}`),num('Regression slope m',slope,.012),num('Regression intercept b',b,.05)],`\\(r=\\frac{Cov(X,Y)}{s_Xs_Y}=\\frac{${D(cov,3)}}{\\sqrt{${c.vx}}\\sqrt{${c.vy}}}=${D(c.r,3)}\\), so the relationship is ${strength.toLowerCase()} and ${direction.toLowerCase()}. For \\(y=mx+b\\), \\(m=Cov/Var(X)=${D(slope,3)}\\), and \\(b=\\bar y-m\\bar x=${D(b,3)}\\).`)}
function p18Speed(){let family=P(['pattern1','pattern2','pattern3','extra']),mph,speed;if(family==='pattern1'){mph=false;speed=P([100,105,110,115,120]);}else if(family==='pattern2'){mph=true;speed=P([70,75,80,85]);}else if(family==='pattern3'){mph=true;speed=P([65,70,75,80]);}else{mph=P([true,false]);speed=mph?R(55,85):R(90,130);}let ans=mph?speed*1.609344:speed/1.609344;return q('Units','Speed conversion',mph?`The speed limit on an American highway is ${speed} miles per hour. What speed would a European car display in kilometers per hour?`:`You drive into Canada and a highway sign shows ${speed} km/h. What speed would your car display in miles per hour?`,[num(mph?'km/h':'mph',ans,.06)],`Use \\(1\\text{ mile}=1.609344\\text{ km}\\). ${speed}${mph?'\\times':'\\div'}1.609344\\approx ${D(ans,2)}.`)}

function p19Shipping(){let family=P(['pattern1','pattern2','pattern3','extra']),pounds,weight,rate;if(family==='pattern1'){pounds=false;weight=R(70,105)/10;rate=R(375,500)/100;}else if(family==='pattern2'){pounds=true;weight=R(95,135)/10;rate=R(575,700)/100;}else if(family==='pattern3'){pounds=true;weight=R(120,165)/10;rate=R(525,625)/100;}else{pounds=P([true,false]);weight=pounds?R(8,20)+.5:R(4,10)+.5;rate=R(400,750)/100;}let kg=pounds?weight/2.20462:weight,lb=pounds?weight:weight*2.20462,chargePerKg=pounds,ans=chargePerKg?kg*rate:lb*rate;let prompt=chargePerKg?`An item weighs ${weight} pounds. A shipping company charges ${money(rate)} per kilogram. Determine the shipping price.`:`An item weighs ${weight} kilograms. A shipping company charges ${money(rate)} per pound. Determine the shipping price.`;return q('Units','Weight conversion and unit rate',prompt,[num('Shipping price ($)',ans,.011)],chargePerKg?`Convert first: ${weight} lb \\(\\div2.20462=${D(kg,3)}\\) kg. Cost = ${D(kg,3)}(${money(rate)}) \\(\\approx ${money(ans)}\\).`:`Convert first: ${weight} kg \\(\\times2.20462=${D(lb,3)}\\) lb. Cost = ${D(lb,3)}(${money(rate)}) \\(\\approx ${money(ans)}\\).`)}

function p20ReversePercent(){let original=R(900,2200),discount=P([.25,.3,.35,.36,.4]),sale=original*(1-discount),item=P(['computer','television','laptop','bicycle']);return q('Percentages','Reverse a sale percentage',`A ${item} has a sale price of ${money(sale)} after a ${discount*100}% reduction from the original price. Find the original listing price.`,[num('Original price ($)',original,.011)],`Sale price = original\\((1-${discount})\\). Thus original = \\(${money(sale)}\\div${1-discount}=${money(original)}\\).`)}
function p21Savings(){let wage=R(1200,1900)/100,hours=R(18,28),expenses=R(650,1050),income=wage*hours*4,saved=income-expenses,rate=100*saved/income;return q('Percentages','Monthly savings rate',`A student earns ${money(wage)} per hour and works ${hours} hours per week, four weeks each month. Monthly expenses are ${money(expenses)}. Find the percentage of monthly income saved.`,[num('Percentage saved',rate,.06)],`Monthly income = ${money(wage)}(${hours})(4)=${money(income)}. Savings = ${money(income)}-${money(expenses)}=${money(saved)}. Percentage saved = \\(100\\frac{${D(saved,2)}}{${D(income,2)}}=${D(rate,2)}\%\\).`)}
function p22SimpleInterest(){let P0=R(120,220)*100,rate=R(30,55)/1000,months=R(20,36),t=months/12,A=P0*(1+rate*t);return q('Finance','Simple interest',`An investment of ${money(P0)} earns ${(rate*100).toFixed(1)}% annual <strong>simple interest</strong> for ${months} months. Find the total amount after that period.`,[num('Total amount ($)',A,.011)],`Use \\(A=P(1+rt)\\), with \\(t=${months}/12\\) years: \\(A=${P0}(1+${rate}(${D(t,4)}))=${money(A)}\\).`)}
function p23Mortgage(){let house=R(32,55)*10000,down=P([.1,.12,.15,.2]),annual=P([.0525,.055,.06,.0625,.065]),years=P([20,25,30]),loan=house*(1-down),pay=amort(loan,annual,years*12);return q('Finance','Mortgage payment',`A house costs ${money(house)}. The buyer puts ${down*100}% down and finances the remainder at ${(annual*100).toFixed(2).replace(/0$/,'')}% annual interest over ${years} years. Find the monthly mortgage payment.`,[num('Monthly payment ($)',pay,.011)],`Loan principal = ${money(house)}\\((1-${down})\\)=${money(loan)}. Monthly rate \\(i=${annual}/12\\), number of payments \\(N=${years*12}\\). Use \\(M=\\frac{Pi}{1-(1+i)^{-N}}\\), giving \\(${money(pay)}\\).`)}
function p24Annuity(){let dep=P([50,55,60,65,70,75]),annual=P([.055,.06,.065,.07,.075,.08]),years=R(8,16),fv=annuity(dep,annual,52,years);return q('Finance','Retirement annuity',`An employee deposits ${money(dep)} at the end of each week into a retirement account earning ${(annual*100).toFixed(1)}% annually, compounded weekly. Find the future value after ${years} years.`,[num('Future value ($)',fv,.02)],`For an ordinary annuity, \\(FV=d\\frac{(1+i)^N-1}{i}\\), where \\(i=${annual}/52\\) and \\(N=52(${years})\\). Thus \\(FV\\approx ${money(fv)}\\).`)}
function p25Histogram(){let context=P(['smartA','smartB','wait','exercise']),name,data,bins;if(context==='smartA'){name='SMART Center attendance during the last twelve class days';data=Array.from({length:12},()=>R(7,52));bins=[[0,19],[20,39],[40,59]];}else if(context==='smartB'){name='SMART Center attendance during the last fourteen class days';data=Array.from({length:14},()=>R(7,55));bins=[[0,19],[20,39],[40,59]];}else if(context==='wait'){name='customer wait times (minutes)';data=Array.from({length:14},()=>R(1,39));bins=[[0,9],[10,19],[20,29],[30,39]];}else{name='daily exercise minutes';data=Array.from({length:14},()=>R(1,59));bins=[[0,14],[15,29],[30,44],[45,59]];}let freq=bins.map(([a,b])=>data.filter(x=>x>=a&&x<=b).length),labels=bins.map(([a,b])=>`[${a},${b}]`);return q('Statistics','Construct a histogram',`The following ${name} were recorded:<p><strong>${data.join(', ')}</strong></p>Using the intervals ${labels.join(', ')}, enter each frequency. The histogram preview updates from your entries.`,freq.map((x,i)=>num(labels[i],x,.001)),`Count observations in each interval. The frequencies are ${labels.map((x,i)=>`${x}: ${freq[i]}`).join('; ')}. Adjacent numerical intervals are represented by adjacent histogram bars.`,{chart:{type:'hist',labels}})}

// Five additional same-topic problems.
function p26ThreeSet(){
 let names=P([
  ['Swimming','Yoga','Cycling'],['Coffee','Tea','Pastries'],['Dogs','Cats','Volunteering'],
  ['Reading','Gaming','Hiking'],['Bus','Bike','Carpool'],['Biology','Chemistry','Physics']
 ]);
 let onlyA=R(12,28),onlyB=R(10,25),onlyC=R(10,25),abOnly=R(5,14),acOnly=R(5,14),bcOnly=R(5,14),abc=R(3,10),none=R(5,18);
 let A=onlyA+abOnly+acOnly+abc,B=onlyB+abOnly+bcOnly+abc,Cc=onlyC+acOnly+bcOnly+abc;
 let AB=abOnly+abc,AC=acOnly+abc,BC=bcOnly+abc,N=onlyA+onlyB+onlyC+abOnly+acOnly+bcOnly+abc+none;
 let prompt=`A survey of <strong>${N}</strong> people asks about three categories: <strong>${names[0]} (A)</strong>, <strong>${names[1]} (B)</strong>, and <strong>${names[2]} (C)</strong>.<br><br>
 ${A} selected A; ${B} selected B; ${Cc} selected C; ${AB} selected both A and B; ${AC} selected both A and C; ${BC} selected both B and C; and ${abc} selected all three. Pairwise intersection counts include people in all three categories.<br><br>
 Use the numbered Venn diagram to determine the number of people in each region.`;
 let answers=[onlyA,onlyB,abOnly,onlyC,acOnly,bcOnly,abc,none];
 let parts=answers.map((v,i)=>num(`Region ${i+1}`,v,0.001));
 let solution=`Start with Region 7 (all three) = ${abc}. Then subtract Region 7 from each pairwise intersection: Region 3 = ${AB}-${abc}=${abOnly}, Region 5 = ${AC}-${abc}=${acOnly}, Region 6 = ${BC}-${abc}=${bcOnly}. Next subtract the appropriate overlaps from each set total: Region 1 = ${A}-${abOnly}-${acOnly}-${abc}=${onlyA}; Region 2 = ${B}-${abOnly}-${bcOnly}-${abc}=${onlyB}; Region 4 = ${Cc}-${acOnly}-${bcOnly}-${abc}=${onlyC}. Finally, Region 8 = ${N}-(${answers.slice(0,7).join('+')})=${none}.`;
 return q('Sets','Three-set survey',prompt,parts,solution,{vennDisplay:true});
}
function p27AtLeastOne(){let n=R(8,12),k=R(3,5),special=R(2,3),ans=C(n,k)-C(n-special,k);return q('Counting','At least one special member',`A ${k}-person committee is selected from ${n} people. ${special} of them are trained peer mentors. How many committees contain <strong>at least one</strong> peer mentor?`,[num('Committees',ans)],`Use the complement: all committees minus committees with no peer mentors. \\(\\binom{${n}}{${k}}-\\binom{${n-special}}{${k}}=${C(n,k)}-${C(n-special,k)}=${ans}\\).`)}
function p28Bayes(){let [condition,test]=P(scenario.screening),prev=P([.15,.2,.25,.3]),sens=P([.8,.85,.9,.95]),fp=P([.03,.05,.08,.1]),positive=prev*sens+(1-prev)*fp,ans=prev*sens/positive;return q('Probability','Bayes theorem',`${Math.round(prev*100)}% of a population has ${condition}. A ${test} is positive for ${Math.round(sens*100)}% of those with ${condition} and ${Math.round(fp*100)}% of those without it. Given that the test is positive, what is the probability the person/item actually has ${condition}?`,[num('Conditional probability',ans,.001)],`First \\(P(+)=${sens}(${prev})+${fp}(${1-prev})=${D(positive,4)}\\). Then Bayes gives \\(P(D|+)=\\frac{${sens}(${prev})}{${D(positive,4)}}\\approx ${D(ans,4)}\\).`)}
function p29GraphChoice(){let cases=[['monthly apartment rent over five years','Time-series graph'],['number of students in each academic major','Bar chart'],['distribution of 120 numerical test scores','Histogram'],['proportion of a monthly budget spent on four categories','Pie chart'],['relationship between weekly study hours and exam score','Scatterplot']], [context,answer]=P(cases),opts=shuffle(['Time-series graph','Bar chart','Histogram','Pie chart','Scatterplot']);return q('Statistics','Choose an appropriate display',`Which display is most appropriate for <strong>${context}</strong>?`,[choice('Display',opts,answer)],`The correct choice is <strong>${answer}</strong>. Choose the display based on whether the data are categorical, quantitative over intervals, paired quantitative, proportions of a whole, or measurements over time.`)}
function p30Compound(){let principal=R(50,180)*100,annual=P([.035,.04,.045,.05,.055,.06]),n=P([4,12]),years=R(3,8),A=principal*(1+annual/n)**(n*years);return q('Finance','Compound interest',`${money(principal)} is invested at ${(annual*100).toFixed(1)}% annual interest compounded ${n===4?'quarterly':'monthly'} for ${years} years. Find the final balance.`,[num('Final balance ($)',A,.011)],`Use \\(A=P(1+\\frac rn)^{nt}\\): \\(A=${principal}(1+\\frac{${annual}}{${n}})^{${n}(${years})}\\approx ${money(A)}\\).`)}

const generators=[p1Roster,p2Membership,p3SetOperation,p4Venn,p5Inclusion,p6FCP,p7License,p8Committee,p9Medals,p10Complement,p11Cards,p12TableMarginal,p13Conditional,p14TotalProb,p15MeanSD,p16Pie,p17CorrReg,p18Speed,p19Shipping,p20ReversePercent,p21Savings,p22SimpleInterest,p23Mortgage,p24Annuity,p25Histogram,p26ThreeSet,p27AtLeastOne,p28Bayes,p29GraphChoice,p30Compound];

const subtopicGroups={
  'Sets':[
    ['Roster notation',p1Roster],
    ['Elements and singleton sets',p2Membership],
    ['Set operations',p3SetOperation],
    ['Venn diagram shading',p4Venn],
    ['Two-set surveys',p5Inclusion],
    ['Three-set surveys',p26ThreeSet]
  ],
  'Counting':[
    ['Fundamental counting principle',p6FCP],
    ['License plates and repeated symbols',p7License],
    ['Combinations: committees',p8Committee],
    ['Permutations: rankings and awards',p9Medals],
    ['Counting with “at least one”',p27AtLeastOne]
  ],
  'Probability':[
    ['Complements',p10Complement],
    ['Without replacement',p11Cards],
    ['Two-way tables: marginal probability',p12TableMarginal],
    ['Conditional probability',p13Conditional],
    ['Total probability',p14TotalProb],
    ['Bayes theorem',p28Bayes]
  ],
  'Statistics':[
    ['Mean and sample standard deviation',p15MeanSD],
    ['Pie charts',p16Pie],
    ['Correlation and regression',p17CorrReg],
    ['Histograms',p25Histogram],
    ['Choosing an appropriate display',p29GraphChoice]
  ],
  'Units & Percentages':[
    ['Speed conversions',p18Speed],
    ['Weight, rate, and shipping conversions',p19Shipping],
    ['Reverse percentages and discounts',p20ReversePercent],
    ['Income, expenses, and percent saved',p21Savings]
  ],
  'Finance':[
    ['Simple interest',p22SimpleInterest],
    ['Amortized loans and mortgages',p23Mortgage],
    ['Annuities and recurring deposits',p24Annuity],
    ['Compound interest',p30Compound]
  ]
};
const topicBanks=Object.fromEntries(Object.entries(subtopicGroups).map(([topic,items])=>[topic,items.map(([,gen])=>gen)]));
const topicHints={
  'Sets':'Translate the wording or notation first. For survey problems, use inclusion–exclusion and keep track of overlaps before finding neither or exactly-two regions.',
  'Counting':'Decide whether you are multiplying independent choices, arranging objects where order matters, or selecting a group where order does not matter.',
  'Probability':'Identify the sample space and the event first. For conditional probability, restrict the denominator to the given condition; for screening problems, split into the relevant cases.',
  'Statistics':'Identify what the requested statistic or display measures. For standard deviation use the sample formula with n−1; for regression use the supplied means, variances, and covariance consistently.',
  'Units & Percentages':'Write the units beside each quantity and use conversion factors so unwanted units cancel. For reverse percentages, divide by the remaining decimal multiplier rather than subtracting the percent from the sale price.',
  'Finance':'Identify the model before substituting: simple interest, compound interest, amortized loan, or ordinary annuity. Convert the annual rate and time to the same compounding/payment period.'
};
let exam=[];
let activeTopic='Sets';
let activeSubtopic=0;
let topicQuestion=null;

function normalizeText(s){return String(s).toLowerCase().replace(/\s+/g,'').replace(/[{}]/g,'').replace(/−/g,'-')}
function close(a,b,tol){return Number.isFinite(+a)&&Math.abs(+a-b)<=Math.max(tol,Math.abs(b)*1e-6)}
function partUI(part,qid,pid){let id=`q${qid}-p${pid}`;if(part.type==='choice')return `<label class="answer">${esc(part.label)}<select id="${id}"><option value="">Select</option>${part.options.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></label>`;if(part.type==='multi')return `<div class="answer"><span>${esc(part.label)}</span><div class="choice-list">${part.options.map((x,i)=>`<label><input type="checkbox" id="${id}-${i}" value="${esc(x)}"> ${esc(x)}</label>`).join('')}</div></div>`;return `<label class="answer">${esc(part.label)}<input id="${id}" ${part.type==='number'?'type="number" step="any"':'type="text"'} placeholder="Your answer"></label>`}
function vennSvg(id){
 const u='venn-'+id;
 const regions=[
  [1,155,130,'A only'],[2,365,130,'B only'],[3,260,112,'A and B only'],
  [4,260,292,'C only'],[5,202,215,'A and C only'],[6,318,215,'B and C only'],
  [7,260,178,'all three'],[8,474,310,'outside all three']
 ];
 return `<div class="venn-wrap">
 <svg xmlns="http://www.w3.org/2000/svg" class="venn-svg" id="${u}" width="620" height="420" viewBox="0 0 520 350" role="img" aria-label="Interactive three-set Venn diagram with eight numbered regions" style="display:block;width:100%;max-width:620px;height:auto;background:#ffffff">
  <rect x="8" y="8" width="504" height="334" rx="8" fill="#fbfcfd" stroke="#667788" stroke-width="2"/>
  <circle cx="205" cy="145" r="105" fill="#eaf2f8" fill-opacity="0.34" stroke="#173f67" stroke-width="3"/>
  <circle cx="315" cy="145" r="105" fill="#fff7e3" fill-opacity="0.34" stroke="#173f67" stroke-width="3"/>
  <circle cx="260" cy="235" r="105" fill="#eef8f2" fill-opacity="0.34" stroke="#173f67" stroke-width="3"/>
  <text x="142" y="55" font-size="22" font-weight="700" fill="#173f67" text-anchor="middle">A</text>
  <text x="378" y="55" font-size="22" font-weight="700" fill="#173f67" text-anchor="middle">B</text>
  <text x="260" y="338" font-size="22" font-weight="700" fill="#173f67" text-anchor="middle">C</text>
  <text x="25" y="33" font-size="18" font-weight="700" fill="#173f67">U</text>
  ${regions.map(([n,x,y,label])=>`<g class="venn-region-marker" data-region="${n}" role="button" tabindex="0" aria-label="Region ${n}: ${label}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="19" fill="#ffffff" stroke="#173f67" stroke-width="2"/><text x="${x}" y="${y+1}" font-size="17" font-weight="800" fill="#142b40" text-anchor="middle" dominant-baseline="middle" pointer-events="none">${n}</text></g>`).join('')}
 </svg></div><p class="muted">Click a numbered region to select or deselect it.</p>`;
}
function setVennSelection(svg,q){
 /* Shade the actual selected Venn regions.  This uses an off-screen canvas
    instead of SVG masks/clip paths so it works reliably when the SVG is
    inserted dynamically into the page. */
 let image=svg.querySelector('.venn-selection-layer');
 if(!image){
  image=document.createElementNS('http://www.w3.org/2000/svg','image');
  image.setAttribute('class','venn-selection-layer');
  image.setAttribute('x','8');
  image.setAttribute('y','8');
  image.setAttribute('width','504');
  image.setAttribute('height','334');
  image.setAttribute('preserveAspectRatio','none');
  image.style.pointerEvents='none';
  const firstCircle=svg.querySelector('circle');
  svg.insertBefore(image,firstCircle);
 }
 const canvas=document.createElement('canvas');
 canvas.width=504; canvas.height=334;
 const ctx=canvas.getContext('2d');
 const data=ctx.createImageData(canvas.width,canvas.height);
 const selected=new Set(q._regions||[]);
 const regionForMask={1:1,2:2,3:3,4:4,5:5,6:6,7:7,0:8};
 for(let y=0;y<canvas.height;y++){
  for(let x=0;x<canvas.width;x++){
   const sx=x+8, sy=y+8;
   let mask=0;
   if((sx-205)**2+(sy-145)**2<=105**2)mask|=1;
   if((sx-315)**2+(sy-145)**2<=105**2)mask|=2;
   if((sx-260)**2+(sy-235)**2<=105**2)mask|=4;
   const region=regionForMask[mask];
   if(selected.has(region)){
    const k=4*(y*canvas.width+x);
    data.data[k]=228; data.data[k+1]=167; data.data[k+2]=44; data.data[k+3]=118;
   }
  }
 }
 ctx.putImageData(data,0,0);
 image.setAttribute('href',canvas.toDataURL('image/png'));
 svg.querySelectorAll('.venn-region-marker').forEach(g=>{
  const n=Number(g.dataset.region), isSelected=selected.has(n), c=g.querySelector('circle'), t=g.querySelector('text');
  c.setAttribute('fill',isSelected?'#e4a72c':'#ffffff');
  c.setAttribute('stroke',isSelected?'#8a5d00':'#173f67');
  c.setAttribute('stroke-width',isSelected?'3':'2');
  t.setAttribute('fill',isSelected?'#172536':'#142b40');
  g.setAttribute('aria-pressed',isSelected?'true':'false');
 });
}
function bindVenn(svg,q){
 if(!svg)return;
 q._regions=[];
 const toggle=n=>{q._regions=q._regions.includes(n)?q._regions.filter(v=>v!==n):[...q._regions,n];setVennSelection(svg,q)};
 svg.querySelectorAll('.venn-region-marker').forEach(g=>{
  g.addEventListener('click',e=>{e.stopPropagation();toggle(Number(g.dataset.region))});
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(Number(g.dataset.region))}});
 });
 svg.addEventListener('click',e=>{
  const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
  const p=pt.matrixTransform(svg.getScreenCTM().inverse());
  if(p.x<8||p.x>512||p.y<8||p.y>342)return;
  let mask=0;
  if((p.x-205)**2+(p.y-145)**2<=105**2)mask|=1;
  if((p.x-315)**2+(p.y-145)**2<=105**2)mask|=2;
  if((p.x-260)**2+(p.y-235)**2<=105**2)mask|=4;
  toggle(({1:1,2:2,3:3,4:4,5:5,6:6,7:7,0:8})[mask]);
 });
 setVennSelection(svg,q);
}
function vennUI(q,i){return vennSvg(i)}
function vennDisplayUI(i){return vennSvg('display-'+i).replace('Click a numbered region to select or deselect it.','Use the numbered regions when entering your answers below.')}
function chartUI(q,i){if(!q.chart)return '';return q.chart.type==='pie'?`<div class="pie-preview" id="pie-${i}"></div><p class="muted">The sectors update from the percentages you enter.</p>`:`<div class="hist-preview" id="hist-${i}">${q.chart.labels.map((x,j)=>`<div class="hist-bar-wrap"><div class="hist-bar" id="bar-${i}-${j}"></div><div class="hist-label">${esc(x)}</div></div>`).join('')}</div>`}
function render(){document.getElementById('exam').innerHTML=exam.map((x,i)=>`<article class="problem" id="q-${i}"><div class="topic">Question ${i+1} · ${esc(x.topic)}</div><h2>${esc(x.title)}</h2><div class="prompt">${x.prompt}</div>${x.vennDisplay?vennDisplayUI(i):''}${x.venn?vennUI(x,i):''}${chartUI(x,i)}<div class="answers">${x.parts.map((p,j)=>partUI(p,i,j)).join('')}</div><div class="feedback" id="fb-${i}"></div><div class="solution hidden" id="sol-${i}"><h3>Worked solution</h3>${x.solution}</div></article>`).join('');
 exam.forEach((x,i)=>{if(x.venn){bindVenn(document.getElementById(`venn-${i}`),x)}if(x.chart){x.parts.forEach((p,j)=>{let el=document.getElementById(`q${i}-p${j}`);if(el)el.addEventListener('input',()=>updateChart(x,i))});updateChart(x,i)}});tex(document.getElementById('exam'));
}
function updateChart(q,i){let vals=q.parts.map((_,j)=>Number(document.getElementById(`q${i}-p${j}`)?.value)||0);if(q.chart.type==='pie'){let total=vals.reduce((a,b)=>a+b,0),colors=['#2c659a','#e3a346','#38a27c','#8b69ae'],start=0,stops=vals.map((v,j)=>{let a=start;start+=v;return `${colors[j%colors.length]} ${a}% ${start}%`});document.getElementById(`pie-${i}`).style.background=`conic-gradient(${stops.join(',')}${total<100?`,#e5e7eb ${total}% 100%`:''})`}else{let max=Math.max(1,...vals,...q.parts.map(p=>+p.answer));vals.forEach((v,j)=>{document.getElementById(`bar-${i}-${j}`).style.height=`${Math.min(100,100*v/max)}%`})}}
function gradePart(part,i,j){if(part.type==='multi'){let got=part.options.filter((_,k)=>document.getElementById(`q${i}-p${j}-${k}`).checked).sort(),want=[...part.answers].sort();return {ok:JSON.stringify(got)===JSON.stringify(want),blank:got.length===0,els:part.options.map((_,k)=>document.getElementById(`q${i}-p${j}-${k}`))}}let el=document.getElementById(`q${i}-p${j}`),v=el.value.trim();let ok=part.type==='number'?v!==''&&close(v,part.answer,part.tol):part.type==='choice'?v===part.answer:normalizeText(v)===normalizeText(part.answer);return {ok,blank:v==='',els:[el]}}
function submit(){let earned=0,total=0,blank=0;exam.forEach((x,i)=>{let qEarn=0,qTotal=0;if(x.venn){qTotal++;let got=[...(x._regions||[])].sort((a,b)=>a-b),want=[...x.venn.correct].sort((a,b)=>a-b),ok=JSON.stringify(got)===JSON.stringify(want);if(ok)qEarn++;if(!got.length)blank++;document.getElementById(`venn-${i}`).classList.add(ok?'venn-correct':'venn-incorrect')}x.parts.forEach((p,j)=>{qTotal++;let r=gradePart(p,i,j);if(r.ok)qEarn++;if(r.blank)blank++;r.els.forEach(el=>el.classList.add(r.ok?'correct':'incorrect'))});earned+=qEarn;total+=qTotal;let fb=document.getElementById(`fb-${i}`);fb.textContent=`${qEarn} / ${qTotal} assessed part${qTotal===1?'':'s'} correct.`;fb.className='feedback '+(qEarn===qTotal?'good':'bad');document.getElementById(`sol-${i}`).classList.remove('hidden')});let pct=Math.round(100*earned/total);let res=document.getElementById('results');res.classList.remove('hidden');res.innerHTML=`<h2>Practice results</h2><p class="summary"><strong>${earned} / ${total} assessed parts correct (${pct}%)</strong></p><p>${blank?`${blank} assessed part${blank===1?' was':'s were'} left blank. `:''}Worked solutions are now shown below each question.</p>`;document.getElementById('status').textContent=`Submitted · ${pct}%`;tex(res);res.scrollIntoView({behavior:'smooth',block:'start'})}
function newExam(){exam=generators.map(g=>g());document.getElementById('results').classList.add('hidden');document.getElementById('results').innerHTML='';document.getElementById('status').textContent='Fresh randomized practice set';render();window.scrollTo({top:0,behavior:'smooth'})}
function topicPartUI(part,pid){let id=`tp-${pid}`;if(part.type==='choice')return `<label class="answer">${esc(part.label)}<select id="${id}"><option value="">Select</option>${part.options.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></label>`;if(part.type==='multi')return `<div class="answer"><span>${esc(part.label)}</span><div class="choice-list">${part.options.map((x,i)=>`<label><input type="checkbox" id="${id}-${i}" value="${esc(x)}"> ${esc(x)}</label>`).join('')}</div></div>`;return `<label class="answer">${esc(part.label)}<input id="${id}" ${part.type==='number'?'type="number" step="any"':'type="text"'} placeholder="Your answer"></label>`}
function topicVennUI(q){return vennSvg('topic')}
function topicChartUI(q){if(!q.chart)return '';return q.chart.type==='pie'?`<div class="pie-preview" id="topic-pie"></div><p class="muted">The sectors update from the percentages you enter.</p>`:`<div class="hist-preview" id="topic-hist">${q.chart.labels.map((x,j)=>`<div class="hist-bar-wrap"><div class="hist-bar" id="topic-bar-${j}"></div><div class="hist-label">${esc(x)}</div></div>`).join('')}</div>`}
function updateTopicChart(){let q=topicQuestion;if(!q?.chart)return;let vals=q.parts.map((_,j)=>Number(document.getElementById(`tp-${j}`)?.value)||0);if(q.chart.type==='pie'){let total=vals.reduce((a,b)=>a+b,0),colors=['#2c659a','#e3a346','#38a27c','#8b69ae'],start=0,stops=vals.map((v,j)=>{let a=start;start+=v;return `${colors[j%colors.length]} ${a}% ${start}%`});document.getElementById('topic-pie').style.background=`conic-gradient(${stops.join(',')}${total<100?`,#e5e7eb ${total}% 100%`:''})`}else{let max=Math.max(1,...vals,...q.parts.map(p=>+p.answer));vals.forEach((v,j)=>{document.getElementById(`topic-bar-${j}`).style.height=`${Math.min(100,100*v/max)}%`})}}
function renderTopicProblem(){let q=topicQuestion,host=document.getElementById('topicPractice');host.innerHTML=`<article class="problem topic-practice-card"><div class="topic">${esc(activeTopic)} · ${esc(subtopicGroups[activeTopic][activeSubtopic][0])}</div><h2>${esc(q.title)}</h2><div class="prompt">${q.prompt}</div>${q.vennDisplay?vennDisplayUI('topic'):''}${q.venn?topicVennUI(q):''}${topicChartUI(q)}<div class="answers">${q.parts.map((p,j)=>topicPartUI(p,j)).join('')}</div><div class="practice-actions"><button id="checkTopic" type="button" class="primary">Check answer</button><button id="newTopicProblem" type="button">↻ New problem</button><button id="hintTopic" type="button">Hint</button><button id="solutionTopic" type="button">Worked explanation</button></div><div id="topicFeedback" class="topic-result"></div><div id="topicHint" class="hint-box hidden"></div><div id="topicSolution" class="solution hidden"><h3>Worked solution</h3>${q.solution}</div></article>`;
 if(q.venn){bindVenn(document.getElementById('venn-topic'),q)}
 if(q.chart){q.parts.forEach((_,j)=>{let el=document.getElementById(`tp-${j}`);if(el)el.addEventListener('input',updateTopicChart)});updateTopicChart()}
 document.getElementById('checkTopic').onclick=checkTopicAnswer;
 document.getElementById('newTopicProblem').onclick=newTopicProblem;
 document.getElementById('hintTopic').onclick=()=>{let box=document.getElementById('topicHint');box.innerHTML=`<strong>Hint:</strong> ${topicHints[activeTopic]}`;box.classList.toggle('hidden')};
 document.getElementById('solutionTopic').onclick=()=>document.getElementById('topicSolution').classList.toggle('hidden');
 tex(host);
}
function topicGradePart(part,j){if(part.type==='multi'){let got=part.options.filter((_,k)=>document.getElementById(`tp-${j}-${k}`).checked).sort(),want=[...part.answers].sort();return {ok:JSON.stringify(got)===JSON.stringify(want),blank:got.length===0,els:part.options.map((_,k)=>document.getElementById(`tp-${j}-${k}`))}}let el=document.getElementById(`tp-${j}`),v=el.value.trim();let ok=part.type==='number'?v!==''&&close(v,part.answer,part.tol):part.type==='choice'?v===part.answer:normalizeText(v)===normalizeText(part.answer);return {ok,blank:v==='',els:[el]}}
function checkTopicAnswer(){let q=topicQuestion,earned=0,total=0;if(q.venn){total++;let got=[...(q._regions||[])].sort((a,b)=>a-b),want=[...q.venn.correct].sort((a,b)=>a-b),ok=JSON.stringify(got)===JSON.stringify(want);if(ok)earned++;let vs=document.getElementById('venn-topic');vs.classList.remove('venn-correct','venn-incorrect');vs.classList.add(ok?'venn-correct':'venn-incorrect')}q.parts.forEach((p,j)=>{total++;let r=topicGradePart(p,j);if(r.ok)earned++;r.els.forEach(el=>{el.classList.remove('correct','incorrect');el.classList.add(r.ok?'correct':'incorrect')})});let fb=document.getElementById('topicFeedback');fb.textContent=earned===total?`Correct — ${earned} / ${total} assessed part${total===1?'':'s'}.`:`${earned} / ${total} assessed part${total===1?'':'s'} correct. Try again or view the hint/worked explanation.`;fb.className='topic-result '+(earned===total?'good':'bad')}
function newTopicProblem(){
 const item=subtopicGroups[activeTopic][activeSubtopic] || subtopicGroups[activeTopic][0];
 topicQuestion=item[1]();
 document.getElementById('topicStatus').textContent=item[0];
 renderTopicProblem();
}
function renderSubtopicButtons(){
 const items=subtopicGroups[activeTopic];
 if(activeSubtopic>=items.length)activeSubtopic=0;
 document.getElementById('subtopicHeading').textContent=activeTopic;
 const nav=document.getElementById('subtopicChoices');
 nav.innerHTML=items.map(([label],i)=>`<button type="button" class="subtopic-choice${i===activeSubtopic?' active':''}" data-subtopic="${i}">${esc(label)}</button>`).join('');
 nav.querySelectorAll('[data-subtopic]').forEach(b=>b.onclick=()=>{activeSubtopic=Number(b.dataset.subtopic);renderSubtopicButtons();newTopicProblem()});
}
function renderTopicButtons(){
 let nav=document.getElementById('topicChoices');
 nav.innerHTML=Object.keys(subtopicGroups).map(t=>`<button type="button" class="topic-choice${t===activeTopic?' active':''}" data-topic="${esc(t)}">${esc(t)}</button>`).join('');
 nav.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{activeTopic=b.dataset.topic;activeSubtopic=0;renderTopicButtons();renderSubtopicButtons();newTopicProblem()});
 renderSubtopicButtons();
}
function showMode(mode){let topic=mode==='topic';document.getElementById('topicPanel').classList.toggle('hidden',!topic);document.getElementById('examPanel').classList.toggle('hidden',topic);document.getElementById('topicTab').classList.toggle('active',topic);document.getElementById('examTab').classList.toggle('active',!topic);window.scrollTo({top:0,behavior:'smooth'})}
document.addEventListener('DOMContentLoaded',()=>{document.getElementById('newExam').onclick=newExam;document.getElementById('submitExam').onclick=submit;document.getElementById('topicTab').onclick=()=>showMode('topic');document.getElementById('examTab').onclick=()=>showMode('exam');renderTopicButtons();newTopicProblem();newExam();showMode('topic')});
