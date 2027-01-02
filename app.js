document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById(b.dataset.tab).classList.add('active')});
// CIQ + DS 1/10-10/10/2026. SP employee headers D:AX; PAID only exact red rgb(1,0,0).
(()=>{const N=["XX","GUCCI","DI","WESLEY","RICKY","666","FAIRY","KUAT","JE","KIKI","UL76 (T)","SOON 1880","ROTI","MCD","SHAWN","VNK","JBPARADISE","MICHAEL","SEXPARADISE","VELLFIRE","AMY","MASELI","KELLY","LUCKY","4U","JB LOVER","JUN","XM","ANGEL V","KOPITIAM","BB天空","JI","VIB","REX","NANCY","AH LI","QTX","YAOYING","GEMOK","HH","PARTY GIRLS","ROLEX","XIAO AI","BAO","YJY","SIANG","THOMAS"],C=[[90,0,180,0,0,0,0,0,0,0,0,0,0,0,0,380,0,280,0,60,0,0,0,0,40,0,0,0,0,0,0,0,60,40,0,0,210,0,0,0,280,370,0,0,0,0,0],[0,50,60,0,0,0,0,50,0,0,0,0,0,530,0,50,340,380,0,40,0,0,0,0,100,0,0,150,0,0,0,0,170,0,0,0,0,150,0,0,240,0,0,0,0,0,0],[0,220,50,0,0,0,0,70,0,0,150,0,50,0,230,350,0,340,0,230,0,0,0,0,140,0,0,270,0,0,0,0,170,40,0,0,0,100,0,0,500,0,0,0,0,40,0],[50,0,0,0,0,0,0,270,0,50,40,0,40,0,40,620,0,410,0,0,0,0,0,0,110,0,0,60,0,50,0,60,60,0,0,0,40,160,300,0,120,0,0,0,0,50,0],[0,460,50,0,0,0,0,70,0,50,0,0,120,0,0,60,0,80,0,160,0,60,0,0,0,0,0,0,0,0,0,0,0,80,0,0,40,0,0,0,240,40,0,0,0,50,0],[140,0,120,0,0,0,0,310,0,0,30,0,0,0,0,100,0,210,0,200,0,0,0,0,30,0,0,130,140,160,0,0,180,20,0,0,120,370,0,0,90,0,0,0,0,40,0],[40,0,270,0,0,0,0,50,0,0,0,0,0,0,0,260,0,280,0,50,0,0,0,0,40,0,0,0,0,0,80,50,0,0,0,0,200,220,70,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,50,40,0,0,60,180,0,0,0,50,980,0,110,0,0,0,0,30,0,0,0,0,0,0,0,0,0,0,0,40,70,0,0,290,160,0,0,0,70,0],[0,100,170,0,0,0,0,0,0,0,30,280,0,0,40,210,90,280,0,100,0,0,0,0,170,0,0,0,0,0,0,0,170,20,0,0,170,0,0,0,220,0,0,0,50,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,70,0,450,0,210,0,0,0,0,0,0,70,0,0,0,230,0,0,0,0,100,0,0,80,70,0,0,180,0,0,60,0,0,0]],D=[[0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,80,0,0,0,0,0,0,0,0,0,0,0,50,50,0,60,0,0,0,0,0,0,0,190,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,240,0,0,0,0,0,0,0,0,0,0,0,0,360,50,0,0,0,0,0,0,40,80,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,30,0,60,0,0,0,0,50,0,0,190,0,0,0,50,0,0,0,0,0,0,0,0,180,300,0,1300,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,30,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,400,0,0,0,0,0,0,830,0,60,580,0,0,0,0,0],[0,0,0,0,0,300,0,0,0,0,0,0,0,0,0,80,0,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,200,0,0,0,0,0],[0,0,0,0,0,30,0,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,30,200,0,0,0,0,0],[0,0,60,0,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,0,0,0,0,0],[0,0,0,0,0,330,0,0,0,0,0,0,0,0,0,250,0,40,0,0,0,0,0,0,0,0,0,0,0,220,0,0,0,0,0,0,0,0,0,0,150,100,0,0,0,0,0],[200,0,0,0,0,200,0,0,0,0,0,0,0,0,0,0,200,0,0,0,0,0,0,0,0,0,0,0,0,0,0,380,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0]],CP=[["VNK","PARTY GIRLS"],["VNK","XM","PARTY GIRLS"],["VNK","XM","PARTY GIRLS"],["KIKI","VNK","XM","JI","GEMOK","PARTY GIRLS"],["KIKI","VNK","PARTY GIRLS"],[],[],[],[],[]],DP=[["PARTY GIRLS"],["VNK"],["VNK","JI"],["JI","GEMOK","PARTY GIRLS"],["VNK"],[],[],[],[],[]],J={"KUAT":[0,1,1,4,1,6,1,1,0,0],"ROTI":[0,0,1,1,1,0,0,3,0,0],"MICHAEL":[7,8,8,9,2,5,7,8,6,5],"QTX":[5,0,0,1,1,3,5,1,4,2],"PARTY GIRLS":[5,7,9,4,5,3,0,5,5,4]};const n=(document.querySelector('.head h1')?.textContent||'').trim().toUpperCase(),k=N.indexOf(n);if(k<0)return;const stage=Object.hasOwn(J,n),head=document.querySelector('.head');if(head){let m=[...head.children].find(x=>x!==head.querySelector('h1'));if(stage){if(!m){m=document.createElement('div');head.appendChild(m)}m.textContent='150 Stages'}else if(m&&m.textContent.trim()==='150 Stages')m.remove()}const cp=document.querySelector('#ciq .period-oct1-ciq'),dp=document.querySelector('#ds .period-oct1'),cs=cp?.querySelector('.period-current-sum'),ds=dp?.querySelector('.period-current-sum');if(cp&&cs)for(let i=0;i<10;i++){let q=cp.querySelector('.ciq10'+String(i+1).padStart(2,'0'));if(!q){q=document.createElement('div');q.className='row ciq10'+String(i+1).padStart(2,'0');cp.insertBefore(q,cs)}q.innerHTML=`<span>${i+1}/10</span><span>${J[n]?.[i]||0}</span><span>RM${C[i][k]}</span><span>${CP[i].includes(n)?'✅':'—'}</span>`}if(dp&&ds){for(let i=0;i<10;i++){let q=dp.querySelector('.ds10'+String(i+1).padStart(2,'0'));if(!q){q=document.createElement('div');q.className='row dsrow ds10'+String(i+1).padStart(2,'0');dp.insertBefore(q,ds)}q.innerHTML=`<span>${i+1}/10</span><span>RM${D[i][k]}</span><span>${DP[i].includes(n)?'✅':'—'}</span>`}[...dp.children].filter(x=>x.classList?.contains('sum')&&!x.classList.contains('period-current-sum')).forEach(x=>x.style.display='none')}const cr=[...document.querySelectorAll('#ciq .period-oct1-ciq .row:not(.h)')],dr=[...document.querySelectorAll('#ds .period-oct1 .dsrow:not(.h)')],num=t=>Number((t||'').replace(/[^0-9.-]/g,''))||0,ca=cr.reduce((s,r)=>s+num(r.children[2]?.textContent),0),da=dr.reduce((s,r)=>s+num(r.children[1]?.textContent),0),paid=cr.reduce((s,r)=>s+((r.children[3]?.textContent||'').includes('✅')?num(r.children[2]?.textContent):0),0)+dr.reduce((s,r)=>s+((r.children[2]?.textContent||'').includes('✅')?num(r.children[1]?.textContent):0),0),jobs=cr.reduce((s,r)=>s+num(r.children[1]?.textContent),0),tot=ca+da;document.querySelectorAll('.period-current-sum').forEach(b=>[...b.querySelectorAll('p')].forEach(p=>{const l=p.querySelector('span')?.textContent||'',t=p.querySelector('b')||p.querySelectorAll('span')[1];if(!t)return;if(l==='CIQ 金额')t.textContent=`RM${ca}`;else if(l==='DS 金额')t.textContent=`RM${da}`;else if(l==='CIQ + DS 总金额')t.textContent=`RM${tot}`;else if(l==='CIQ 工数')t.textContent=`${jobs} JOB`;else if(l==='已 PAID')t.textContent=`RM${paid}`;else if(l==='还剩金额')t.textContent=`RM${tot-paid}`}))
;const p2DS11=[0,0,0,0,0,200,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,0,0,40,0,0,0,120,150,0,0,0,0,0],p2DS11Paid=[];
const p2DS12=[0,0,60,0,0,0,0,0,0,0,0,0,0,0,160,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,150,0,0,0,0,0],p2DS12Paid=[];
const p2CIQ12=[40,40,0,0,0,0,0,40,0,0,0,0,0,0,50,80,0,330,0,200,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,130,0,0,0,80,0,0],p2CIQ12Paid=[],p2CIQ12Jobs={"KUAT":1,"ROTI":0,"MICHAEL":8,"QTX":3,"PARTY GIRLS":2};
const p2DS13=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0,0,0,0,0,0,60,150,0,0,0,0,0],p2DS13Paid=[];
const p2CIQ13=[40,0,230,0,0,0,0,240,40,0,0,0,0,0,0,0,0,170,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,140,0,40,290,0,0,0,0,0,0],p2CIQ13Paid=[],p2CIQ13Jobs={"KUAT":3,"ROTI":0,"MICHAEL":4,"QTX":3,"PARTY GIRLS":5};
const p2DS14=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,90,0,0,0,0,0,0],p2DS14Paid=[];
const p2CIQ14=[0,220,0,0,0,0,0,50,100,0,30,0,50,0,0,60,0,80,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,0,80,0,0,0,100,0,0,0,0,40,0],p2CIQ14Paid=[],p2CIQ14Jobs={"KUAT":1,"ROTI":1,"MICHAEL":2,"QTX":2,"PARTY GIRLS":1};
const p2DS15=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,150,0,0,0,0,0],p2DS15Paid=[];
const p2CIQ15=[0,300,60,0,0,0,0,60,0,0,0,0,50,0,0,230,0,0,0,150,0,0,0,0,40,0,0,0,150,0,0,50,0,0,0,0,40,70,0,0,70,0,0,0,0,0,0],p2CIQ15Paid=[],p2CIQ15Jobs={"KUAT":1,"ROTI":1,"MICHAEL":0,"QTX":1,"PARTY GIRLS":2};
const p2DS16=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,150,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,30,100,0,0,0,0,0],p2DS16Paid=[];
const p2CIQ16=[0,160,0,0,0,0,0,0,0,0,0,0,150,90,0,50,0,250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,170,200,0,0,160,40,0,0,0,130,0],p2CIQ16Paid=[],p2CIQ16Jobs={"KUAT":0,"ROTI":2,"MICHAEL":2,"QTX":4,"PARTY GIRLS":3};
const p2DS17=[0,0,250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,0,0,0,0,0],p2DS17Paid=[];
const p2CIQ17=[0,260,280,0,0,0,0,110,50,240,0,0,0,0,0,150,0,200,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,40,200,0,0,40,0,0,0,0,50,0],p2CIQ17Paid=["KIKI"],p2CIQ17Jobs={"KUAT":2,"ROTI":0,"MICHAEL":3,"QTX":1,"PARTY GIRLS":1};
const p2DS18=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,80,0,180,0,0,0,0,0,0,0,0,0,0,0,180,0,0,0,0,0,0,0,0,0,0,0,150,60,0,0,0,0,0],p2DS18Paid=[];
const p2CIQ18=[0,0,0,0,0,0,0,0,0,0,0,220,100,0,0,50,120,370,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,40,0,0,0,0,0,0,280,0,0,0,0,50,0],p2CIQ18Paid=[],p2CIQ18Jobs={"KUAT":0,"ROTI":1,"MICHAEL":8,"QTX":0,"PARTY GIRLS":7};
const p2DS19=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],p2DS19Paid=[];
const p2CIQ19=[40,160,0,0,0,0,0,100,40,0,30,0,0,0,0,40,0,90,0,150,0,0,0,0,0,40,0,0,0,50,710,0,0,0,0,0,50,0,0,0,0,0,0,0,0,120,0],p2CIQ19Paid=[],p2CIQ19Jobs={"KUAT":2,"ROTI":0,"MICHAEL":2,"QTX":1,"PARTY GIRLS":0};
const p2DS20=[0,0,80,0,0,80,0,0,0,0,0,0,0,0,0,0,50,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],p2DS20Paid=[];
const p2CIQ20=[0,0,0,0,0,0,0,70,40,0,0,0,0,0,0,40,50,120,0,120,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,40,0,0,190,0,0,0,0,50,0],p2CIQ20Paid=[],p2CIQ20Jobs={"KUAT":1,"ROTI":0,"MICHAEL":3,"QTX":0,"PARTY GIRLS":1};
const p2CIQ11=[0,220,0,0,0,0,0,60,0,160,0,0,0,0,0,0,0,180,0,0,0,0,0,0,80,0,0,0,0,0,0,0,0,0,0,0,40,40,160,0,1190,0,0,0,0,50,0],p2CIQ11Paid=["KIKI"],p2CIQ11Jobs={"KUAT":1,"ROTI":0,"MICHAEL":4,"QTX":1,"PARTY GIRLS":20};
const p3CIQ22=[120,0,0,0,0,0,0,70,40,0,210,0,0,0,0,40,40,240,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,150,0,0,80,40,0,0,0,0,0,0,0,50,0],p3CIQ22Paid=[],p3CIQ22Jobs={"KUAT":1,"ROTI":0,"MICHAEL":6,"QTX":2,"PARTY GIRLS":0};
const p3CIQ23=[0,0,0,0,0,0,0,0,0,0,200,0,0,0,0,30,0,170,0,0,0,0,0,0,0,0,0,0,0,160,0,0,170,20,0,0,290,0,0,40,360,0,0,0,0,50,0],p3CIQ23Paid=[],p3CIQ23Jobs={"KUAT":0,"ROTI":0,"MICHAEL":4,"QTX":7,"PARTY GIRLS":9};
const p3DS23=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0,0,50,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],p3DS23Paid=[];
const p3CIQ24=[0,0,140,0,0,0,0,0,50,80,0,0,100,0,80,110,0,620,0,340,0,0,0,0,30,0,0,0,0,0,0,0,0,0,0,0,90,240,220,40,90,80,0,0,0,0,0],p3CIQ24Paid=["KIKI"],p3CIQ24Jobs={"KUAT":0,"ROTI":2,"MICHAEL":15,"QTX":2,"PARTY GIRLS":3};
const p3DS24=[0,0,260,0,0,130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,150,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0],p3DS24Paid=[];
const p3CIQ25=[50,50,100,0,0,0,0,50,0,0,60,0,40,0,0,0,0,40,0,210,0,0,0,0,0,0,0,0,0,0,0,0,150,0,0,0,90,0,0,0,30,0,0,0,0,0,0],p3CIQ25Paid=[],p3CIQ25Jobs={"KUAT":1,"ROTI":1,"MICHAEL":1,"QTX":2,"PARTY GIRLS":1};
const p3DS25=[0,0,0,0,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],p3DS25Paid=[];
const p3CIQ26=[0,0,0,0,0,0,40,0,0,0,150,0,0,0,0,100,0,130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,130,50,0,30,0,0,0,0,0,0],p3CIQ26Paid=[],p3CIQ26Jobs={"KUAT":0,"ROTI":0,"MICHAEL":3,"QTX":0,"PARTY GIRLS":1};
const p3CIQ27=[0,220,150,0,0,0,0,110,0,0,420,0,0,0,0,0,0,180,0,200,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0,0,30,0,0,0,0,0,0],p3CIQ27Paid=[],p3CIQ27Jobs={"KUAT":2,"ROTI":0,"MICHAEL":4,"QTX":0,"PARTY GIRLS":1};
const p3CIQ28=[0,0,100,0,0,0,0,0,0,0,30,0,0,0,0,50,0,320,0,220,0,0,0,0,0,0,0,120,0,50,0,130,0,370,0,0,40,0,0,0,0,0,0,0,0,50,0],p3CIQ28Paid=[],p3CIQ28Jobs={"KUAT":0,"ROTI":0,"MICHAEL":7,"QTX":1,"PARTY GIRLS":0};
const p3CIQ29=[0,0,0,0,80,0,0,0,40,0,0,0,0,0,0,60,0,300,0,0,0,0,0,0,80,0,0,0,0,80,0,0,100,60,0,0,140,0,0,0,100,0,0,0,0,120,0],p3CIQ29Paid=[],p3CIQ29Jobs={"KUAT":0,"ROTI":0,"MICHAEL":6,"QTX":2,"PARTY GIRLS":3};
const p3CIQ30=[0,0,0,0,0,0,0,0,0,120,60,0,50,0,40,80,0,250,0,90,0,0,0,0,0,0,0,0,0,160,0,0,50,120,0,0,0,80,70,0,60,0,0,0,0,0,0],p3CIQ30Paid=["KIKI"],p3CIQ30Jobs={"KUAT":0,"ROTI":1,"MICHAEL":6,"QTX":0,"PARTY GIRLS":2};
const p3CIQ31=[0,80,310,70,0,0,0,0,0,0,80,40,50,0,150,0,0,160,0,90,0,0,0,0,30,120,0,0,0,0,0,50,60,0,0,0,0,140,0,0,70,0,0,0,170,50,0],p3CIQ31Paid=[],p3CIQ31Jobs={"KUAT":0,"ROTI":1,"MICHAEL":4,"QTX":0,"PARTY GIRLS":2};
const p3CIQ21=[30,0,0,0,0,0,0,0,0,0,0,0,0,90,190,50,50,340,0,40,0,0,0,0,0,0,0,60,0,0,0,0,0,0,0,0,40,70,0,0,150,0,0,0,0,70,0],p3CIQ21Paid=[],p3CIQ21Jobs={"KUAT":0,"ROTI":0,"MICHAEL":8,"QTX":1,"PARTY GIRLS":4};
const p3DS22=[50,0,0,0,0,200,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,260,0,0,0,0,0,0,0,0,0,0,0,0,250,0,0,0,0,0],p3DS22Paid=[];
const p3DS21=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,150,0,0,0,0,0],p3DS21Paid=[];
const p4CIQ2=[0,30,470,0,0,0,0,0,0,0,190,0,0,0,0,0,0,250,0,80,0,0,0,0,60,110,0,0,0,0,0,0,0,0,0,0,0,210,80,0,30,0,0,40,0,80,0],p4CIQ2Paid=[],p4CIQ2Jobs={"KUAT":0,"ROTI":0,"MICHAEL":3,"QTX":0,"PARTY GIRLS":1};
const p4CIQ3=[30,80,0,0,0,0,0,0,0,0,180,50,0,0,0,0,0,250,0,120,0,0,0,0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,450,0,0,0,0,0],p4CIQ3Paid=[],p4CIQ3Jobs={"KUAT":0,"ROTI":0,"MICHAEL":3,"QTX":0,"PARTY GIRLS":0};
const p4CIQ4=[50,0,430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,80,0,80,0,0,0,0,0,0,0,50,0,50,0,0,60,0,0,0,0,0,0,0,30,530,0,0,0,40,0],p4CIQ4Paid=[],p4CIQ4Jobs={"KUAT":0,"ROTI":0,"MICHAEL":2,"QTX":0,"PARTY GIRLS":1};
const p4CIQ1=[0,40,0,0,0,0,0,70,0,0,0,0,150,0,0,110,170,120,0,0,0,0,0,0,200,110,0,60,0,60,0,0,0,60,0,0,120,0,0,0,100,0,0,0,0,50,0],p4CIQ1Paid=[],p4CIQ1Jobs={"KUAT":1,"ROTI":3,"MICHAEL":3,"QTX":3,"PARTY GIRLS":3};
const p2PanelCIQ=document.querySelector('#ciq'),p2PanelDS=document.querySelector('#ds');
if(p2PanelCIQ&&p2PanelDS){
  const p2Ensure=(panel,klass,header)=>{
    let period=panel.querySelector('.'+klass);
    if(!period){
      period=document.createElement('div');
      period.className='period '+klass;
      period.innerHTML='<h2>11/10 - 20/10</h2>'+header;
      panel.insertBefore(period,panel.firstChild);
    }else if(panel.firstElementChild!==period){
      panel.insertBefore(period,panel.firstChild);
    }
    return period;
  };
  const p2CIQ=p2Ensure(p2PanelCIQ,'period-oct2-ciq','<div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>');
  const p2DS=p2Ensure(p2PanelDS,'period-oct2','<div class="row h dsrow"><span>日期</span><span>金额</span><span>PAID</span></div>');
  let p2CRow=p2CIQ.querySelector('.ciq1011');
  if(!p2CRow){
    p2CRow=document.createElement('div');
    p2CRow.className='row ciq1011';
    p2CIQ.insertBefore(p2CRow,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow.innerHTML='<span>11/10</span><span>'+(p2CIQ11Jobs[n]||0)+'</span><span>RM'+p2CIQ11[k]+'</span><span>'+(p2CIQ11Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow12=p2CIQ.querySelector('.ciq1012');
  if(!p2CRow12){
    p2CRow12=document.createElement('div');
    p2CRow12.className='row ciq1012';
    p2CIQ.insertBefore(p2CRow12,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow12.innerHTML='<span>12/10</span><span>'+(p2CIQ12Jobs[n]||0)+'</span><span>RM'+p2CIQ12[k]+'</span><span>'+(p2CIQ12Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow13=p2CIQ.querySelector('.ciq1013');
  if(!p2CRow13){
    p2CRow13=document.createElement('div');
    p2CRow13.className='row ciq1013';
    p2CIQ.insertBefore(p2CRow13,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow13.innerHTML='<span>13/10</span><span>'+(p2CIQ13Jobs[n]||0)+'</span><span>RM'+p2CIQ13[k]+'</span><span>'+(p2CIQ13Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow14=p2CIQ.querySelector('.ciq1014');
  if(!p2CRow14){
    p2CRow14=document.createElement('div');
    p2CRow14.className='row ciq1014';
    p2CIQ.insertBefore(p2CRow14,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow14.innerHTML='<span>14/10</span><span>'+(p2CIQ14Jobs[n]||0)+'</span><span>RM'+p2CIQ14[k]+'</span><span>'+(p2CIQ14Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow15=p2CIQ.querySelector('.ciq1015');
  if(!p2CRow15){
    p2CRow15=document.createElement('div');
    p2CRow15.className='row ciq1015';
    p2CIQ.insertBefore(p2CRow15,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow15.innerHTML='<span>15/10</span><span>'+(p2CIQ15Jobs[n]||0)+'</span><span>RM'+p2CIQ15[k]+'</span><span>'+(p2CIQ15Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow16=p2CIQ.querySelector('.ciq1016');
  if(!p2CRow16){
    p2CRow16=document.createElement('div');
    p2CRow16.className='row ciq1016';
    p2CIQ.insertBefore(p2CRow16,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow16.innerHTML='<span>16/10</span><span>'+(p2CIQ16Jobs[n]||0)+'</span><span>RM'+p2CIQ16[k]+'</span><span>'+(p2CIQ16Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow17=p2CIQ.querySelector('.ciq1017');
  if(!p2CRow17){
    p2CRow17=document.createElement('div');
    p2CRow17.className='row ciq1017';
    p2CIQ.insertBefore(p2CRow17,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow17.innerHTML='<span>17/10</span><span>'+(p2CIQ17Jobs[n]||0)+'</span><span>RM'+p2CIQ17[k]+'</span><span>'+(p2CIQ17Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow18=p2CIQ.querySelector('.ciq1018');
  if(!p2CRow18){
    p2CRow18=document.createElement('div');
    p2CRow18.className='row ciq1018';
    p2CIQ.insertBefore(p2CRow18,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow18.innerHTML='<span>18/10</span><span>'+(p2CIQ18Jobs[n]||0)+'</span><span>RM'+p2CIQ18[k]+'</span><span>'+(p2CIQ18Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow19=p2CIQ.querySelector('.ciq1019');
  if(!p2CRow19){
    p2CRow19=document.createElement('div');
    p2CRow19.className='row ciq1019';
    p2CIQ.insertBefore(p2CRow19,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow19.innerHTML='<span>19/10</span><span>'+(p2CIQ19Jobs[n]||0)+'</span><span>RM'+p2CIQ19[k]+'</span><span>'+(p2CIQ19Paid.includes(n)?'✅':'—')+'</span>';
  let p2CRow20=p2CIQ.querySelector('.ciq1020');
  if(!p2CRow20){
    p2CRow20=document.createElement('div');
    p2CRow20.className='row ciq1020';
    p2CIQ.insertBefore(p2CRow20,p2CIQ.querySelector('.period-oct2-sum'));
  }
  p2CRow20.innerHTML='<span>20/10</span><span>'+(p2CIQ20Jobs[n]||0)+'</span><span>RM'+p2CIQ20[k]+'</span><span>'+(p2CIQ20Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row=p2DS.querySelector('.ds1011');
  if(!p2Row){
    p2Row=document.createElement('div');
    p2Row.className='row dsrow ds1011';
    p2DS.insertBefore(p2Row,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row.innerHTML='<span>11/10</span><span>RM'+p2DS11[k]+'</span><span>'+(p2DS11Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row12=p2DS.querySelector('.ds1012');
  if(!p2Row12){
    p2Row12=document.createElement('div');
    p2Row12.className='row dsrow ds1012';
    p2DS.insertBefore(p2Row12,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row12.innerHTML='<span>12/10</span><span>RM'+p2DS12[k]+'</span><span>'+(p2DS12Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row13=p2DS.querySelector('.ds1013');
  if(!p2Row13){
    p2Row13=document.createElement('div');
    p2Row13.className='row dsrow ds1013';
    p2DS.insertBefore(p2Row13,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row13.innerHTML='<span>13/10</span><span>RM'+p2DS13[k]+'</span><span>'+(p2DS13Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row14=p2DS.querySelector('.ds1014');
  if(!p2Row14){
    p2Row14=document.createElement('div');
    p2Row14.className='row dsrow ds1014';
    p2DS.insertBefore(p2Row14,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row14.innerHTML='<span>14/10</span><span>RM'+p2DS14[k]+'</span><span>'+(p2DS14Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row15=p2DS.querySelector('.ds1015');
  if(!p2Row15){
    p2Row15=document.createElement('div');
    p2Row15.className='row dsrow ds1015';
    p2DS.insertBefore(p2Row15,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row15.innerHTML='<span>15/10</span><span>RM'+p2DS15[k]+'</span><span>'+(p2DS15Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row16=p2DS.querySelector('.ds1016');
  if(!p2Row16){
    p2Row16=document.createElement('div');
    p2Row16.className='row dsrow ds1016';
    p2DS.insertBefore(p2Row16,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row16.innerHTML='<span>16/10</span><span>RM'+p2DS16[k]+'</span><span>'+(p2DS16Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row17=p2DS.querySelector('.ds1017');
  if(!p2Row17){
    p2Row17=document.createElement('div');
    p2Row17.className='row dsrow ds1017';
    p2DS.insertBefore(p2Row17,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row17.innerHTML='<span>17/10</span><span>RM'+p2DS17[k]+'</span><span>'+(p2DS17Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row18=p2DS.querySelector('.ds1018');
  if(!p2Row18){
    p2Row18=document.createElement('div');
    p2Row18.className='row dsrow ds1018';
    p2DS.insertBefore(p2Row18,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row18.innerHTML='<span>18/10</span><span>RM'+p2DS18[k]+'</span><span>'+(p2DS18Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row19=p2DS.querySelector('.ds1019');
  if(!p2Row19){
    p2Row19=document.createElement('div');
    p2Row19.className='row dsrow ds1019';
    p2DS.insertBefore(p2Row19,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row19.innerHTML='<span>19/10</span><span>RM'+p2DS19[k]+'</span><span>'+(p2DS19Paid.includes(n)?'✅':'—')+'</span>';
  let p2Row20=p2DS.querySelector('.ds1020');
  if(!p2Row20){
    p2Row20=document.createElement('div');
    p2Row20.className='row dsrow ds1020';
    p2DS.insertBefore(p2Row20,p2DS.querySelector('.period-oct2-sum'));
  }
  p2Row20.innerHTML='<span>20/10</span><span>RM'+p2DS20[k]+'</span><span>'+(p2DS20Paid.includes(n)?'✅':'—')+'</span>';
  const p2Num=t=>Number((t||'').replace(/[^0-9.-]/g,''))||0;
  const p2CR=[...p2CIQ.querySelectorAll('.row:not(.h)')];
  const p2DR=[...p2DS.querySelectorAll('.dsrow:not(.h)')];
  const p2CA=p2CR.reduce((a,r)=>a+p2Num(r.children[2]?.textContent),0);
  const p2DA=p2DR.reduce((a,r)=>a+p2Num(r.children[1]?.textContent),0);
  const p2Paid=p2CR.reduce((a,r)=>a+((r.children[3]?.textContent||'').includes('✅')?p2Num(r.children[2]?.textContent):0),0)+p2DR.reduce((a,r)=>a+((r.children[2]?.textContent||'').includes('✅')?p2Num(r.children[1]?.textContent):0),0);
  const p2Jobs=p2CR.reduce((a,r)=>a+p2Num(r.children[1]?.textContent),0);
  const p2Sum='<p><span>CIQ 金额</span><b>RM'+p2CA+'</b></p><p><span>DS 金额</span><b>RM'+p2DA+'</b></p><p class="big"><span>CIQ + DS 总金额</span><span>RM'+(p2CA+p2DA)+'</span></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p2Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p2Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p2CA+p2DA-p2Paid)+'</b></p>';
  for(const p2P of [p2CIQ,p2DS]){
    let p2S=p2P.querySelector('.period-oct2-sum');
    if(!p2S){p2S=document.createElement('div');p2S.className='sum period-oct2-sum';p2P.appendChild(p2S)}
    p2S.innerHTML=p2Sum;
  }
  // New period: 21/10-31/10. The previous 11/10-20/10 and earlier periods remain intact.
  const p3Ensure=(panel,klass,header)=>{
    let period=panel.querySelector('.'+klass);
    if(!period){
      period=document.createElement('div');
      period.className='period '+klass;
      period.innerHTML='<h2>21/10 - 31/10</h2>'+header;
    }
    if(panel.firstElementChild!==period)panel.insertBefore(period,panel.firstChild);
    return period;
  };
  const p3CIQ=p3Ensure(p2PanelCIQ,'period-oct3-ciq','<div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>');
  const p3DS=p3Ensure(p2PanelDS,'period-oct3','<div class="row h dsrow"><span>日期</span><span>金额</span><span>PAID</span></div>');
  let p3Row21=p3DS.querySelector('.ds1021');
  if(!p3Row21){
    p3Row21=document.createElement('div');
    p3Row21.className='row dsrow ds1021';
    p3DS.insertBefore(p3Row21,p3DS.querySelector('.period-oct3-sum'));
  }
  p3Row21.innerHTML='<span>21/10</span><span>RM'+p3DS21[k]+'</span><span>'+(p3DS21Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow21=p3CIQ.querySelector('.ciq1021');
  if(!p3CRow21){
    p3CRow21=document.createElement('div');
    p3CRow21.className='row ciq1021';
    p3CIQ.insertBefore(p3CRow21,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow21.innerHTML='<span>21/10</span><span>'+(p3CIQ21Jobs[n]||0)+'</span><span>RM'+p3CIQ21[k]+'</span><span>'+(p3CIQ21Paid.includes(n)?'✅':'—')+'</span>';
  let p3Row22=p3DS.querySelector('.ds1022');
  if(!p3Row22){
    p3Row22=document.createElement('div');
    p3Row22.className='row dsrow ds1022';
    p3DS.insertBefore(p3Row22,p3DS.querySelector('.period-oct3-sum'));
  }
  p3Row22.innerHTML='<span>22/10</span><span>RM'+p3DS22[k]+'</span><span>'+(p3DS22Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow22=p3CIQ.querySelector('.ciq1022');
  if(!p3CRow22){
    p3CRow22=document.createElement('div');
    p3CRow22.className='row ciq1022';
    p3CIQ.insertBefore(p3CRow22,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow22.innerHTML='<span>22/10</span><span>'+(p3CIQ22Jobs[n]||0)+'</span><span>RM'+p3CIQ22[k]+'</span><span>'+(p3CIQ22Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow23=p3CIQ.querySelector('.ciq1023');
  if(!p3CRow23){
    p3CRow23=document.createElement('div');
    p3CRow23.className='row ciq1023';
    p3CIQ.insertBefore(p3CRow23,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow23.innerHTML='<span>23/10</span><span>'+(p3CIQ23Jobs[n]||0)+'</span><span>RM'+p3CIQ23[k]+'</span><span>'+(p3CIQ23Paid.includes(n)?'✅':'—')+'</span>';
  let p3Row23=p3DS.querySelector('.ds1023');
  if(!p3Row23){
    p3Row23=document.createElement('div');
    p3Row23.className='row dsrow ds1023';
    p3DS.insertBefore(p3Row23,p3DS.querySelector('.period-oct3-sum'));
  }
  p3Row23.innerHTML='<span>23/10</span><span>RM'+p3DS23[k]+'</span><span>'+(p3DS23Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow24=p3CIQ.querySelector('.ciq1024');
  if(!p3CRow24){
    p3CRow24=document.createElement('div');
    p3CRow24.className='row ciq1024';
    p3CIQ.insertBefore(p3CRow24,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow24.innerHTML='<span>24/10</span><span>'+(p3CIQ24Jobs[n]||0)+'</span><span>RM'+p3CIQ24[k]+'</span><span>'+(p3CIQ24Paid.includes(n)?'✅':'—')+'</span>';
  let p3Row24=p3DS.querySelector('.ds1024');
  if(!p3Row24){
    p3Row24=document.createElement('div');
    p3Row24.className='row dsrow ds1024';
    p3DS.insertBefore(p3Row24,p3DS.querySelector('.period-oct3-sum'));
  }
  p3Row24.innerHTML='<span>24/10</span><span>RM'+p3DS24[k]+'</span><span>'+(p3DS24Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow25=p3CIQ.querySelector('.ciq1025');
  if(!p3CRow25){
    p3CRow25=document.createElement('div');
    p3CRow25.className='row ciq1025';
    p3CIQ.insertBefore(p3CRow25,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow25.innerHTML='<span>25/10</span><span>'+(p3CIQ25Jobs[n]||0)+'</span><span>RM'+p3CIQ25[k]+'</span><span>'+(p3CIQ25Paid.includes(n)?'✅':'—')+'</span>';
  let p3Row25=p3DS.querySelector('.ds1025');
  if(!p3Row25){
    p3Row25=document.createElement('div');
    p3Row25.className='row dsrow ds1025';
    p3DS.insertBefore(p3Row25,p3DS.querySelector('.period-oct3-sum'));
  }
  p3Row25.innerHTML='<span>25/10</span><span>RM'+p3DS25[k]+'</span><span>'+(p3DS25Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow26=p3CIQ.querySelector('.ciq1026');
  if(!p3CRow26){
    p3CRow26=document.createElement('div');
    p3CRow26.className='row ciq1026';
    p3CIQ.insertBefore(p3CRow26,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow26.innerHTML='<span>26/10</span><span>'+(p3CIQ26Jobs[n]||0)+'</span><span>RM'+p3CIQ26[k]+'</span><span>'+(p3CIQ26Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow27=p3CIQ.querySelector('.ciq1027');
  if(!p3CRow27){
    p3CRow27=document.createElement('div');
    p3CRow27.className='row ciq1027';
    p3CIQ.insertBefore(p3CRow27,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow27.innerHTML='<span>27/10</span><span>'+(p3CIQ27Jobs[n]||0)+'</span><span>RM'+p3CIQ27[k]+'</span><span>'+(p3CIQ27Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow28=p3CIQ.querySelector('.ciq1028');
  if(!p3CRow28){
    p3CRow28=document.createElement('div');
    p3CRow28.className='row ciq1028';
    p3CIQ.insertBefore(p3CRow28,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow28.innerHTML='<span>28/10</span><span>'+(p3CIQ28Jobs[n]||0)+'</span><span>RM'+p3CIQ28[k]+'</span><span>'+(p3CIQ28Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow29=p3CIQ.querySelector('.ciq1029');
  if(!p3CRow29){
    p3CRow29=document.createElement('div');
    p3CRow29.className='row ciq1029';
    p3CIQ.insertBefore(p3CRow29,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow29.innerHTML='<span>29/10</span><span>'+(p3CIQ29Jobs[n]||0)+'</span><span>RM'+p3CIQ29[k]+'</span><span>'+(p3CIQ29Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow30=p3CIQ.querySelector('.ciq1030');
  if(!p3CRow30){
    p3CRow30=document.createElement('div');
    p3CRow30.className='row ciq1030';
    p3CIQ.insertBefore(p3CRow30,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow30.innerHTML='<span>30/10</span><span>'+(p3CIQ30Jobs[n]||0)+'</span><span>RM'+p3CIQ30[k]+'</span><span>'+(p3CIQ30Paid.includes(n)?'✅':'—')+'</span>';
  let p3CRow31=p3CIQ.querySelector('.ciq1031');
  if(!p3CRow31){
    p3CRow31=document.createElement('div');
    p3CRow31.className='row ciq1031';
    p3CIQ.insertBefore(p3CRow31,p3CIQ.querySelector('.period-oct3-sum'));
  }
  p3CRow31.innerHTML='<span>31/10</span><span>'+(p3CIQ31Jobs[n]||0)+'</span><span>RM'+p3CIQ31[k]+'</span><span>'+(p3CIQ31Paid.includes(n)?'✅':'—')+'</span>';
  const p3CR=[...p3CIQ.querySelectorAll('.row:not(.h)')];
  const p3DR=[...p3DS.querySelectorAll('.dsrow:not(.h)')];
  const p3CA=p3CR.reduce((a,r)=>a+p2Num(r.children[2]?.textContent),0);
  const p3DA=p3DR.reduce((a,r)=>a+p2Num(r.children[1]?.textContent),0);
  const p3Paid=p3CR.reduce((a,r)=>a+((r.children[3]?.textContent||'').includes('✅')?p2Num(r.children[2]?.textContent):0),0)+p3DR.reduce((a,r)=>a+((r.children[2]?.textContent||'').includes('✅')?p2Num(r.children[1]?.textContent):0),0);
  const p3Jobs=p3CR.reduce((a,r)=>a+p2Num(r.children[1]?.textContent),0);
  const p3Sum='<p><span>CIQ 金额</span><b>RM'+p3CA+'</b></p><p><span>DS 金额</span><b>RM'+p3DA+'</b></p><p class="big"><span>CIQ + DS 总金额</span><span>RM'+(p3CA+p3DA)+'</span></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p3Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p3Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p3CA+p3DA-p3Paid)+'</b></p>';
  for(const p3P of [p3CIQ,p3DS]){
    let p3S=p3P.querySelector('.period-oct3-sum');
    if(!p3S){p3S=document.createElement('div');p3S.className='sum period-oct3-sum';p3P.appendChild(p3S)}
    p3S.innerHTML=p3Sum;
  }
  // November 1-10 is a new independent period; October and September records remain unchanged.
  const p4Ensure=(panel,klass,header)=>{
    let period=panel.querySelector('.'+klass);
    if(!period){
      period=document.createElement('div');
      period.className='period '+klass;
      period.innerHTML='<h2>1/11 - 10/11</h2>'+header;
    }
    if(panel.firstElementChild!==period)panel.insertBefore(period,panel.firstChild);
    return period;
  };
  const p4CIQ=p4Ensure(p2PanelCIQ,'period-nov1-ciq','<div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>');
  // November and later periods are CIQ-only for every employee.
  // Preserve the historical DS tab and all prior-period DS records.
  // No DS records or period summaries from November 2026 onward.
  // Keep all October and earlier DS periods intact.
  p2PanelDS.querySelectorAll('.period-nov1,.period-nov1-ds').forEach(period=>period.remove());
  const p4CIQ5=[0,0,240,0,0,0,0,0,0,0,0,0,80,0,0,0,0,80,0,40,0,0,0,0,0,0,0,0,0,150,0,0,0,40,0,0,0,0,0,0,0,100,0,0,0,0,0],p4CIQ5Paid=[],p4CIQ5Jobs={"KUAT":0,"ROTI":2,"MICHAEL":2,"QTX":0,"PARTY GIRLS":0};
  let p4CRow1=p4CIQ.querySelector('.ciq1101');
  if(!p4CRow1){
    p4CRow1=document.createElement('div');
    p4CRow1.className='row ciq1101';
    p4CIQ.insertBefore(p4CRow1,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow1.innerHTML='<span>1/11</span><span>'+(p4CIQ1Jobs[n]||0)+'</span><span>RM'+p4CIQ1[k]+'</span><span>'+(p4CIQ1Paid.includes(n)?'✅':'—')+'</span>';
  let p4CRow2=p4CIQ.querySelector('.ciq1102');
  if(!p4CRow2){
    p4CRow2=document.createElement('div');
    p4CRow2.className='row ciq1102';
    p4CIQ.insertBefore(p4CRow2,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow2.innerHTML='<span>2/11</span><span>'+(p4CIQ2Jobs[n]||0)+'</span><span>RM'+p4CIQ2[k]+'</span><span>'+(p4CIQ2Paid.includes(n)?'✅':'—')+'</span>';
  let p4CRow3=p4CIQ.querySelector('.ciq1103');
  if(!p4CRow3){
    p4CRow3=document.createElement('div');
    p4CRow3.className='row ciq1103';
    p4CIQ.insertBefore(p4CRow3,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow3.innerHTML='<span>3/11</span><span>'+(p4CIQ3Jobs[n]||0)+'</span><span>RM'+p4CIQ3[k]+'</span><span>'+(p4CIQ3Paid.includes(n)?'✅':'—')+'</span>';
  let p4CRow4=p4CIQ.querySelector('.ciq1104');
  if(!p4CRow4){
    p4CRow4=document.createElement('div');
    p4CRow4.className='row ciq1104';
    p4CIQ.insertBefore(p4CRow4,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow4.innerHTML='<span>4/11</span><span>'+(p4CIQ4Jobs[n]||0)+'</span><span>RM'+p4CIQ4[k]+'</span><span>'+(p4CIQ4Paid.includes(n)?'✅':'—')+'</span>';
  let p4CRow5=p4CIQ.querySelector('.ciq1105');
  if(!p4CRow5){
    p4CRow5=document.createElement('div');
    p4CRow5.className='row ciq1105';
    p4CIQ.insertBefore(p4CRow5,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow5.innerHTML='<span>5/11</span><span>'+(p4CIQ5Jobs[n]||0)+'</span><span>RM'+p4CIQ5[k]+'</span><span>'+(p4CIQ5Paid.includes(n)?'✅':'—')+'</span>';
  const p4CIQ6=[0,0,160,0,0,0,0,0,0,0,60,0,50,0,150,0,0,80,0,40,0,0,0,0,0,0,0,0,0,0,0,0,50,30,0,0,40,0,50,0,0,460,0,0,0,230,50],p4CIQ6Paid=[],p4CIQ6Jobs={"KUAT":0,"ROTI":1,"MICHAEL":2,"QTX":1,"PARTY GIRLS":0};
  let p4CRow6=p4CIQ.querySelector('.ciq1106');
  if(!p4CRow6){
    p4CRow6=document.createElement('div');
    p4CRow6.className='row ciq1106';
    p4CIQ.insertBefore(p4CRow6,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow6.innerHTML='<span>6/11</span><span>'+(p4CIQ6Jobs[n]||0)+'</span><span>RM'+p4CIQ6[k]+'</span><span>'+(p4CIQ6Paid.includes(n)?'✅':'—')+'</span>';
  const p4CIQ7=[0,100,120,0,0,0,0,70,0,0,150,0,0,0,0,50,0,210,0,770,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,0,80,0,70,0,180,50,620,0,0,230,0],p4CIQ7Paid=[],p4CIQ7Jobs={"KUAT":1,"ROTI":0,"MICHAEL":5,"QTX":2,"PARTY GIRLS":5};
  let p4CRow7=p4CIQ.querySelector('.ciq1107');
  if(!p4CRow7){
    p4CRow7=document.createElement('div');
    p4CRow7.className='row ciq1107';
    p4CIQ.insertBefore(p4CRow7,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow7.innerHTML='<span>7/11</span><span>'+(p4CIQ7Jobs[n]||0)+'</span><span>RM'+p4CIQ7[k]+'</span><span>'+(p4CIQ7Paid.includes(n)?'✅':'—')+'</span>';
  const p4CIQ8=[0,40,180,0,0,0,0,130,0,0,260,230,0,0,40,220,0,370,0,100,0,0,0,0,0,0,0,0,0,100,0,0,370,0,0,0,40,140,0,0,160,0,0,0,0,50,0],p4CIQ8Paid=[],p4CIQ8Jobs={"KUAT":1,"ROTI":0,"MICHAEL":8,"QTX":1,"PARTY GIRLS":4};
  let p4CRow8=p4CIQ.querySelector('.ciq1108');
  if(!p4CRow8){
    p4CRow8=document.createElement('div');
    p4CRow8.className='row ciq1108';
    p4CIQ.insertBefore(p4CRow8,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow8.innerHTML='<span>8/11</span><span>'+(p4CIQ8Jobs[n]||0)+'</span><span>RM'+p4CIQ8[k]+'</span><span>'+(p4CIQ8Paid.includes(n)?'✅':'—')+'</span>';
  const p4CIQ9=[0,0,0,0,40,0,0,160,0,0,0,0,0,0,40,140,160,330,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,60,0,0,130,0,0,0,90,120,0,0,0,0,0],p4CIQ9Paid=[],p4CIQ9Jobs={"KUAT":3,"ROTI":0,"MICHAEL":7,"QTX":3,"PARTY GIRLS":3};
  let p4CRow9=p4CIQ.querySelector('.ciq1109');
  if(!p4CRow9){
    p4CRow9=document.createElement('div');
    p4CRow9.className='row ciq1109';
    p4CIQ.insertBefore(p4CRow9,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow9.innerHTML='<span>9/11</span><span>'+(p4CIQ9Jobs[n]||0)+'</span><span>RM'+p4CIQ9[k]+'</span><span>'+(p4CIQ9Paid.includes(n)?'✅':'—')+'</span>';
  const p4CIQ10=[0,70,210,0,0,0,0,50,0,70,0,0,100,0,150,40,70,240,0,40,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0,0,40,460,0,0,210,0,0,0,0,0,0],p4CIQ10Paid=[],p4CIQ10Jobs={"KUAT":1,"ROTI":2,"MICHAEL":6,"QTX":1,"PARTY GIRLS":5};
  let p4CRow10=p4CIQ.querySelector('.ciq1110');
  if(!p4CRow10){
    p4CRow10=document.createElement('div');
    p4CRow10.className='row ciq1110';
    p4CIQ.insertBefore(p4CRow10,p4CIQ.querySelector('.period-nov1-sum'));
  }
  p4CRow10.innerHTML='<span>10/11</span><span>'+(p4CIQ10Jobs[n]||0)+'</span><span>RM'+p4CIQ10[k]+'</span><span>'+(p4CIQ10Paid.includes(n)?'✅':'—')+'</span>';
  const p4CR=[...p4CIQ.querySelectorAll('.row:not(.h)')];
  const p4CA=p4CR.reduce((a,r)=>a+p2Num(r.children[2]?.textContent),0);
  // Explicit admin payment for DI in 1/11-10/11/2026; not an SP red-cell PAID flag.
  const p4ManualPaid=(n==='DI'?150:0);
  const p4Paid=p4CR.reduce((a,r)=>a+((r.children[3]?.textContent||'').includes('✅')?p2Num(r.children[2]?.textContent):0),0)+p4ManualPaid;
  const p4Jobs=p4CR.reduce((a,r)=>a+p2Num(r.children[1]?.textContent),0);
  const p4Sum='<p><span>CIQ 金额</span><b>RM'+p4CA+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p4Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p4Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p4CA-p4Paid)+'</b></p>';
  let p4S=p4CIQ.querySelector('.period-nov1-sum');
  if(!p4S){p4S=document.createElement('div');p4S.className='sum period-nov1-sum';p4CIQ.appendChild(p4S)}
  p4S.innerHTML=p4Sum;

  // November second period is independent; preserve all earlier periods.
  const p5CIQ11=[30,0,0,0,0,0,0,320,0,0,20,0,0,0,140,220,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,60,50,110,0,0,0,0,0,0,270,0,0,50,0,0,0],p5CIQ11Paid=[],p5CIQ11Jobs={"KUAT":1,"ROTI":0,"MICHAEL":3,"QTX":0,"PARTY GIRLS":4};
  let p5CIQ=p2PanelCIQ.querySelector('.period-nov2-ciq');
  if(!p5CIQ){
    p5CIQ=document.createElement('div');
    p5CIQ.className='period period-nov2-ciq';
    p5CIQ.innerHTML='<h2>11/11 - 20/11</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p5CIQ)p2PanelCIQ.insertBefore(p5CIQ,p2PanelCIQ.firstChild);
  let p5Row=p5CIQ.querySelector('.ciq1111');
  if(!p5Row){p5Row=document.createElement('div');p5Row.className='row ciq1111';p5CIQ.appendChild(p5Row)}
  p5Row.innerHTML='<span>11/11</span><span>'+(p5CIQ11Jobs[n]||0)+'</span><span>RM'+p5CIQ11[k]+'</span><span>'+(p5CIQ11Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ12=[0,170,0,0,50,0,0,100,0,0,0,0,0,0,0,110,0,90,0,0,0,0,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0,0,60,0,60,0,0,0,0,40,0],p5CIQ12Paid=["RICKY"],p5CIQ12Jobs={"KUAT":0,"ROTI":0,"MICHAEL":2,"QTX":0,"PARTY GIRLS":2};
  let p5Row12=p5CIQ.querySelector('.ciq1112');
  if(!p5Row12){p5Row12=document.createElement('div');p5Row12.className='row ciq1112';p5CIQ.insertBefore(p5Row12,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row12.innerHTML='<span>12/11</span><span>'+(p5CIQ12Jobs[n]||0)+'</span><span>RM'+p5CIQ12[k]+'</span><span>'+(p5CIQ12Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ13=[50,220,477,0,0,0,0,160,0,0,440,0,0,0,0,50,60,280,0,0,0,0,0,0,30,0,0,0,0,0,0,0,0,80,0,0,0,130,0,0,260,50,0,0,0,0,0],p5CIQ13Paid=[],p5CIQ13Jobs={"KUAT":3,"ROTI":0,"MICHAEL":6,"QTX":0,"PARTY GIRLS":2};
  let p5Row13=p5CIQ.querySelector('.ciq1113');
  if(!p5Row13){p5Row13=document.createElement('div');p5Row13.className='row ciq1113';p5CIQ.insertBefore(p5Row13,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row13.innerHTML='<span>13/11</span><span>'+(p5CIQ13Jobs[n]||0)+'</span><span>RM'+p5CIQ13[k]+'</span><span>'+(p5CIQ13Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ14=[70,210,110,0,0,0,0,0,0,210,30,0,0,0,40,460,0,200,0,310,0,0,0,0,0,0,0,0,0,50,0,150,0,0,0,0,40,120,0,0,120,140,50,0,0,0,0],p5CIQ14Paid=["KIKI"],p5CIQ14Jobs={"KUAT":0,"ROTI":0,"MICHAEL":5,"QTX":1,"PARTY GIRLS":4};
  let p5Row14=p5CIQ.querySelector('.ciq1114');
  if(!p5Row14){p5Row14=document.createElement('div');p5Row14.className='row ciq1114';p5CIQ.insertBefore(p5Row14,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row14.innerHTML='<span>14/11</span><span>'+(p5CIQ14Jobs[n]||0)+'</span><span>RM'+p5CIQ14[k]+'</span><span>'+(p5CIQ14Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ15=[260,0,100,0,0,0,0,110,90,0,30,0,50,0,40,0,0,40,0,190,0,0,0,0,0,0,0,0,0,50,0,0,660,60,0,0,40,0,0,0,60,170,0,0,0,0,0],p5CIQ15Paid=[],p5CIQ15Jobs={"KUAT":2,"ROTI":1,"MICHAEL":1,"QTX":1,"PARTY GIRLS":2};
  let p5Row15=p5CIQ.querySelector('.ciq1115');
  if(!p5Row15){p5Row15=document.createElement('div');p5Row15.className='row ciq1115';p5CIQ.insertBefore(p5Row15,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row15.innerHTML='<span>15/11</span><span>'+(p5CIQ15Jobs[n]||0)+'</span><span>RM'+p5CIQ15[k]+'</span><span>'+(p5CIQ15Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ16=[0,0,0,0,0,0,0,0,0,0,140,0,220,0,0,60,0,160,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,0,0,160,170,0,0,710,299,0,0,0,0,0],p5CIQ16Paid=[],p5CIQ16Jobs={"KUAT":0,"ROTI":3,"MICHAEL":4,"QTX":4,"PARTY GIRLS":18};
  let p5Row16=p5CIQ.querySelector('.ciq1116');
  if(!p5Row16){p5Row16=document.createElement('div');p5Row16.className='row ciq1116';p5CIQ.insertBefore(p5Row16,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row16.innerHTML='<span>16/11</span><span>'+(p5CIQ16Jobs[n]||0)+'</span><span>RM'+p5CIQ16[k]+'</span><span>'+(p5CIQ16Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ17=[0,0,0,0,0,0,0,60,160,0,30,0,0,0,130,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,60,0,0,360,0,0,0,0,0,0],p5CIQ17Paid=[],p5CIQ17Jobs={"KUAT":1,"ROTI":0,"MICHAEL":3,"QTX":1,"PARTY GIRLS":10};
  let p5Row17=p5CIQ.querySelector('.ciq1117');
  if(!p5Row17){p5Row17=document.createElement('div');p5Row17.className='row ciq1117';p5CIQ.insertBefore(p5Row17,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row17.innerHTML='<span>17/11</span><span>'+(p5CIQ17Jobs[n]||0)+'</span><span>RM'+p5CIQ17[k]+'</span><span>'+(p5CIQ17Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ18=[40,0,230,0,0,0,0,0,50,0,170,0,50,60,40,110,80,280,0,180,0,0,0,0,30,0,0,0,0,100,50,0,0,50,0,0,40,0,0,0,130,110,0,0,0,0,0],p5CIQ18Paid=[],p5CIQ18Jobs={"KUAT":0,"ROTI":0,"MICHAEL":7,"QTX":1,"PARTY GIRLS":4};
  let p5Row18=p5CIQ.querySelector('.ciq1118');
  if(!p5Row18){p5Row18=document.createElement('div');p5Row18.className='row ciq1118';p5CIQ.insertBefore(p5Row18,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row18.innerHTML='<span>18/11</span><span>'+(p5CIQ18Jobs[n]||0)+'</span><span>RM'+p5CIQ18[k]+'</span><span>'+(p5CIQ18Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ19=[0,80,60,0,0,0,0,0,50,0,0,0,0,0,0,0,40,210,0,110,0,0,0,0,30,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,0],p5CIQ19Paid=[],p5CIQ19Jobs={"KUAT":0,"ROTI":0,"MICHAEL":5,"QTX":0,"PARTY GIRLS":0};
  let p5Row19=p5CIQ.querySelector('.ciq1119');
  if(!p5Row19){p5Row19=document.createElement('div');p5Row19.className='row ciq1119';p5CIQ.insertBefore(p5Row19,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row19.innerHTML='<span>19/11</span><span>'+(p5CIQ19Jobs[n]||0)+'</span><span>RM'+p5CIQ19[k]+'</span><span>'+(p5CIQ19Paid.includes(n)?'✅':'—')+'</span>';
  const p5CIQ20=[0,400,0,0,0,0,0,50,0,0,220,0,0,0,0,220,0,550,0,260,0,0,0,0,0,0,0,0,0,0,0,0,200,0,0,0,80,0,220,0,100,100,0,60,0,70,0],p5CIQ20Paid=[],p5CIQ20Jobs={"KUAT":1,"ROTI":0,"MICHAEL":9,"QTX":2,"PARTY GIRLS":3};
  let p5Row20=p5CIQ.querySelector('.ciq1120');
  if(!p5Row20){p5Row20=document.createElement('div');p5Row20.className='row ciq1120';p5CIQ.insertBefore(p5Row20,p5CIQ.querySelector('.period-nov2-sum'))}
  p5Row20.innerHTML='<span>20/11</span><span>'+(p5CIQ20Jobs[n]||0)+'</span><span>RM'+p5CIQ20[k]+'</span><span>'+(p5CIQ20Paid.includes(n)?'✅':'—')+'</span>';
  const p5Rows=[...p5CIQ.querySelectorAll('.row:not(.h)')];
  const p5Total=p5Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  // Explicit admin-paid amount for DI in 11/11-20/11/2026, independent of SP cell colors.
  const p5ManualPaid=(n==='DI'?400:0);
  const p5Paid=p5Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0)+p5ManualPaid;
  const p5Jobs=p5Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p5Sum=p5CIQ.querySelector('.period-nov2-sum');
  if(!p5Sum){p5Sum=document.createElement('div');p5Sum.className='sum period-nov2-sum';p5CIQ.appendChild(p5Sum)}
  p5Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p5Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p5Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p5Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p5Total-p5Paid)+'</b></p>';


  // New CIQ-only period: 21 November through 30 November 2026.
  // Previous November periods and their manual payment adjustments remain untouched.
  const p6CIQ21=[40,40,50,0,0,0,0,0,0,0,340,0,100,0,0,60,0,290,0,60,0,0,0,0,100,0,0,120,0,0,0,0,0,0,0,0,80,240,0,0,300,210,0,0,0,0,0],p6CIQ21Paid=[],p6CIQ21Jobs={"KUAT":0,"ROTI":2,"MICHAEL":6,"QTX":2,"PARTY GIRLS":8};
  let p6CIQ=p2PanelCIQ.querySelector('.period-nov3-ciq');
  if(!p6CIQ){
    p6CIQ=document.createElement('div');
    p6CIQ.className='period period-nov3-ciq';
    p6CIQ.innerHTML='<h2>21/11 - 30/11</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p6CIQ)p2PanelCIQ.insertBefore(p6CIQ,p2PanelCIQ.firstChild);
  let p6Row=p6CIQ.querySelector('.ciq1121');
  if(!p6Row){p6Row=document.createElement('div');p6Row.className='row ciq1121';p6CIQ.appendChild(p6Row)}
  p6Row.innerHTML='<span>21/11</span><span>'+(p6CIQ21Jobs[n]||0)+'</span><span>RM'+p6CIQ21[k]+'</span><span>'+(p6CIQ21Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ22=[220,220,50,0,0,0,0,100,0,0,60,0,0,50,0,120,0,620,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,150,50,0,0,0,40,0],p6CIQ22Paid=[],p6CIQ22Jobs={"KUAT":2,"ROTI":0,"MICHAEL":15,"QTX":1,"PARTY GIRLS":4};
  let p6Row22=p6CIQ.querySelector('.ciq1122');
  if(!p6Row22){p6Row22=document.createElement('div');p6Row22.className='row ciq1122';p6CIQ.insertBefore(p6Row22,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row22.innerHTML='<span>22/11</span><span>'+(p6CIQ22Jobs[n]||0)+'</span><span>RM'+p6CIQ22[k]+'</span><span>'+(p6CIQ22Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ23=[80,0,0,0,0,0,0,50,0,0,160,0,0,0,0,60,50,240,0,0,0,0,0,0,30,0,0,0,0,50,0,0,0,0,0,0,80,0,0,0,60,200,0,0,0,430,0],p6CIQ23Paid=[],p6CIQ23Jobs={"KUAT":1,"ROTI":0,"MICHAEL":5,"QTX":2,"PARTY GIRLS":2};
  let p6Row23=p6CIQ.querySelector('.ciq1123');
  if(!p6Row23){p6Row23=document.createElement('div');p6Row23.className='row ciq1123';p6CIQ.insertBefore(p6Row23,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row23.innerHTML='<span>23/11</span><span>'+(p6CIQ23Jobs[n]||0)+'</span><span>RM'+p6CIQ23[k]+'</span><span>'+(p6CIQ23Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ24=[0,0,50,0,0,0,0,0,0,50,30,0,0,0,0,0,0,570,0,170,0,0,0,0,30,0,0,0,0,50,0,0,0,20,0,0,80,90,60,0,230,0,0,0,0,80,0],p6CIQ24Paid=["KIKI"],p6CIQ24Jobs={"KUAT":0,"ROTI":0,"MICHAEL":14,"QTX":2,"PARTY GIRLS":5};
  let p6Row24=p6CIQ.querySelector('.ciq1124');
  if(!p6Row24){p6Row24=document.createElement('div');p6Row24.className='row ciq1124';p6CIQ.insertBefore(p6Row24,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row24.innerHTML='<span>24/11</span><span>'+(p6CIQ24Jobs[n]||0)+'</span><span>RM'+p6CIQ24[k]+'</span><span>'+(p6CIQ24Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ25=[0,0,0,0,0,0,0,50,0,0,0,0,0,120,60,110,0,580,0,80,0,0,0,0,0,0,0,120,140,0,320,0,100,0,0,0,0,0,0,0,410,100,0,0,0,0,0],p6CIQ25Paid=[],p6CIQ25Jobs={"KUAT":1,"ROTI":0,"MICHAEL":12,"QTX":0,"PARTY GIRLS":10};
  let p6Row25=p6CIQ.querySelector('.ciq1125');
  if(!p6Row25){p6Row25=document.createElement('div');p6Row25.className='row ciq1125';p6CIQ.insertBefore(p6Row25,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row25.innerHTML='<span>25/11</span><span>'+(p6CIQ25Jobs[n]||0)+'</span><span>RM'+p6CIQ25[k]+'</span><span>'+(p6CIQ25Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ26=[70,120,0,0,0,0,0,50,0,0,340,0,50,0,0,0,50,570,0,0,0,0,0,0,0,0,0,0,0,60,0,0,0,90,0,0,160,0,0,0,190,50,0,0,0,50,0],p6CIQ26Paid=[],p6CIQ26Jobs={"KUAT":1,"ROTI":1,"MICHAEL":14,"QTX":4,"PARTY GIRLS":5};
  let p6Row26=p6CIQ.querySelector('.ciq1126');
  if(!p6Row26){p6Row26=document.createElement('div');p6Row26.className='row ciq1126';p6CIQ.insertBefore(p6Row26,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row26.innerHTML='<span>26/11</span><span>'+(p6CIQ26Jobs[n]||0)+'</span><span>RM'+p6CIQ26[k]+'</span><span>'+(p6CIQ26Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ27=[110,40,50,0,0,0,0,110,40,0,0,0,0,0,0,210,0,290,0,290,0,0,0,0,150,0,0,0,0,0,0,0,0,120,0,0,50,0,70,0,120,140,0,0,0,200,0],p6CIQ27Paid=[],p6CIQ27Jobs={"KUAT":2,"ROTI":0,"MICHAEL":7,"QTX":1,"PARTY GIRLS":4};
  let p6Row27=p6CIQ.querySelector('.ciq1127');
  if(!p6Row27){p6Row27=document.createElement('div');p6Row27.className='row ciq1127';p6CIQ.insertBefore(p6Row27,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row27.innerHTML='<span>27/11</span><span>'+(p6CIQ27Jobs[n]||0)+'</span><span>RM'+p6CIQ27[k]+'</span><span>'+(p6CIQ27Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ28=[260,0,0,0,0,0,0,50,0,0,170,0,100,0,0,40,160,950,0,140,0,0,0,0,0,0,0,0,0,50,0,0,40,40,0,0,260,270,0,0,360,40,0,0,0,0,0],p6CIQ28Paid=[],p6CIQ28Jobs={"KUAT":1,"ROTI":2,"MICHAEL":21,"QTX":5,"PARTY GIRLS":11};
  let p6Row28=p6CIQ.querySelector('.ciq1128');
  if(!p6Row28){p6Row28=document.createElement('div');p6Row28.className='row ciq1128';p6CIQ.insertBefore(p6Row28,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row28.innerHTML='<span>28/11</span><span>'+(p6CIQ28Jobs[n]||0)+'</span><span>RM'+p6CIQ28[k]+'</span><span>'+(p6CIQ28Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ29=[40,0,340,0,0,0,0,0,0,0,0,0,260,50,170,0,0,280,0,160,0,0,0,0,30,0,0,0,0,100,0,0,0,40,0,0,0,0,0,0,480,210,0,0,0,0,0],p6CIQ29Paid=[],p6CIQ29Jobs={"KUAT":0,"ROTI":4,"MICHAEL":7,"QTX":0,"PARTY GIRLS":14};
  let p6Row29=p6CIQ.querySelector('.ciq1129');
  if(!p6Row29){p6Row29=document.createElement('div');p6Row29.className='row ciq1129';p6CIQ.insertBefore(p6Row29,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row29.innerHTML='<span>29/11</span><span>'+(p6CIQ29Jobs[n]||0)+'</span><span>RM'+p6CIQ29[k]+'</span><span>'+(p6CIQ29Paid.includes(n)?'✅':'—')+'</span>';
  const p6CIQ30=[30,0,50,0,0,0,0,0,40,0,0,0,150,0,0,180,0,290,0,290,0,0,0,0,30,0,0,70,0,50,0,0,0,240,0,0,0,0,60,0,570,50,130,0,40,50,0],p6CIQ30Paid=[],p6CIQ30Jobs={"KUAT":0,"ROTI":3,"MICHAEL":6,"QTX":0,"PARTY GIRLS":15};
  let p6Row30=p6CIQ.querySelector('.ciq1130');
  if(!p6Row30){p6Row30=document.createElement('div');p6Row30.className='row ciq1130';p6CIQ.insertBefore(p6Row30,p6CIQ.querySelector('.period-nov3-sum'))}
  p6Row30.innerHTML='<span>30/11</span><span>'+(p6CIQ30Jobs[n]||0)+'</span><span>RM'+p6CIQ30[k]+'</span><span>'+(p6CIQ30Paid.includes(n)?'✅':'—')+'</span>';
  const p6Rows=[...p6CIQ.querySelectorAll('.row:not(.h)')];
  const p6Total=p6Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  const p6Paid=p6Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0);
  // Explicit admin Other deduction for DI in 21/11-30/11/2026; not PAID.
  const p6OtherDeduction=(n==='DI'?540:0);
  const p6Jobs=p6Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p6Sum=p6CIQ.querySelector('.period-nov3-sum');
  if(!p6Sum){p6Sum=document.createElement('div');p6Sum.className='sum period-nov3-sum';p6CIQ.appendChild(p6Sum)}
  p6Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p6Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p6Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p6Paid+'</b></p>'+(p6OtherDeduction?'<p><span>Other</span><b>-RM'+p6OtherDeduction+'</b></p>':'')+'<p><span>还剩金额</span><b>RM'+(p6Total-p6Paid-p6OtherDeduction)+'</b></p>';


  // December 1-10 CIQ-only period, independent of all older periods.
  const p7CIQ1=[0,120,0,0,0,0,0,0,0,0,340,0,90,0,220,220,0,40,0,0,0,0,0,0,0,40,0,0,0,0,0,0,250,0,0,0,80,0,80,0,170,0,0,0,0,310,0],p7CIQ1Paid=[],p7CIQ1Jobs={"KUAT":0,"ROTI":2,"MICHAEL":1,"QTX":2,"PARTY GIRLS":6};
  let p7CIQ=p2PanelCIQ.querySelector('.period-dec1-ciq');
  if(!p7CIQ){
    p7CIQ=document.createElement('div');
    p7CIQ.className='period period-dec1-ciq';
    p7CIQ.innerHTML='<h2>1/12 - 10/12</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p7CIQ)p2PanelCIQ.insertBefore(p7CIQ,p2PanelCIQ.firstChild);
  let p7Row1=p7CIQ.querySelector('.ciq1201');
  if(!p7Row1){p7Row1=document.createElement('div');p7Row1.className='row ciq1201';p7CIQ.appendChild(p7Row1)}
  p7Row1.innerHTML='<span>1/12</span><span>'+(p7CIQ1Jobs[n]||0)+'</span><span>RM'+p7CIQ1[k]+'</span><span>'+(p7CIQ1Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ2=[0,0,70,0,0,0,0,100,0,0,160,0,50,220,40,100,0,610,0,0,0,0,0,0,0,0,0,0,0,50,0,50,200,0,0,0,0,90,140,0,170,100,0,0,0,60,0],p7CIQ2Paid=[],p7CIQ2Jobs={"KUAT":2,"ROTI":1,"MICHAEL":14,"QTX":0,"PARTY GIRLS":5};
  let p7Row2=p7CIQ.querySelector('.ciq1202');
  if(!p7Row2){p7Row2=document.createElement('div');p7Row2.className='row ciq1202';p7CIQ.insertBefore(p7Row2,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row2.innerHTML='<span>2/12</span><span>'+(p7CIQ2Jobs[n]||0)+'</span><span>RM'+p7CIQ2[k]+'</span><span>'+(p7CIQ2Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ3=[0,0,60,0,0,0,0,100,0,0,360,0,140,50,160,0,0,200,0,160,0,0,0,0,0,40,0,0,0,50,0,0,0,120,0,0,120,70,0,80,210,100,0,0,0,0,0],p7CIQ3Paid=[],p7CIQ3Jobs={"KUAT":2,"ROTI":3,"MICHAEL":5,"QTX":3,"PARTY GIRLS":7};
  let p7Row3=p7CIQ.querySelector('.ciq1203');
  if(!p7Row3){p7Row3=document.createElement('div');p7Row3.className='row ciq1203';p7CIQ.insertBefore(p7Row3,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row3.innerHTML='<span>3/12</span><span>'+(p7CIQ3Jobs[n]||0)+'</span><span>RM'+p7CIQ3[k]+'</span><span>'+(p7CIQ3Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ4=[40,0,260,0,0,0,0,0,0,0,0,0,40,50,0,80,0,610,0,180,0,0,0,0,30,0,0,0,0,0,0,0,0,20,0,0,40,0,0,0,300,50,0,0,40,0,0],p7CIQ4Paid=[],p7CIQ4Jobs={"KUAT":0,"ROTI":1,"MICHAEL":14,"QTX":1,"PARTY GIRLS":8};
  let p7Row4=p7CIQ.querySelector('.ciq1204');
  if(!p7Row4){p7Row4=document.createElement('div');p7Row4.className='row ciq1204';p7CIQ.insertBefore(p7Row4,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row4.innerHTML='<span>4/12</span><span>'+(p7CIQ4Jobs[n]||0)+'</span><span>RM'+p7CIQ4[k]+'</span><span>'+(p7CIQ4Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ5=[80,0,0,0,0,0,0,130,0,0,240,0,50,120,40,560,0,960,0,0,0,0,0,0,0,0,0,0,0,50,0,160,0,40,0,0,320,0,0,0,469,120,50,0,340,40,0],p7CIQ5Paid=[],p7CIQ5Jobs={"KUAT":2,"ROTI":1,"MICHAEL":24,"QTX":8,"PARTY GIRLS":10};
  let p7Row5=p7CIQ.querySelector('.ciq1205');
  if(!p7Row5){p7Row5=document.createElement('div');p7Row5.className='row ciq1205';p7CIQ.insertBefore(p7Row5,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row5.innerHTML='<span>5/12</span><span>'+(p7CIQ5Jobs[n]||0)+'</span><span>RM'+p7CIQ5[k]+'</span><span>'+(p7CIQ5Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ6=[0,0,0,0,0,0,0,50,120,0,120,0,190,60,0,140,100,490,0,140,0,0,0,0,60,0,0,50,0,0,0,0,0,0,0,0,40,0,160,0,170,0,0,0,0,110,0],p7CIQ6Paid=[],p7CIQ6Jobs={"KUAT":1,"ROTI":4,"MICHAEL":11,"QTX":1,"PARTY GIRLS":6};
  let p7Row6=p7CIQ.querySelector('.ciq1206');
  if(!p7Row6){p7Row6=document.createElement('div');p7Row6.className='row ciq1206';p7CIQ.insertBefore(p7Row6,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row6.innerHTML='<span>6/12</span><span>'+(p7CIQ6Jobs[n]||0)+'</span><span>RM'+p7CIQ6[k]+'</span><span>'+(p7CIQ6Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ7=[0,160,0,0,0,0,0,0,0,0,60,0,0,0,40,30,0,600,0,200,0,0,0,0,90,160,0,50,0,50,0,0,0,0,0,0,240,190,0,0,60,0,0,0,620,40,0],p7CIQ7Paid=[],p7CIQ7Jobs={"KUAT":0,"ROTI":0,"MICHAEL":15,"QTX":6,"PARTY GIRLS":2};
  let p7Row7=p7CIQ.querySelector('.ciq1207');
  if(!p7Row7){p7Row7=document.createElement('div');p7Row7.className='row ciq1207';p7CIQ.insertBefore(p7Row7,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row7.innerHTML='<span>7/12</span><span>'+(p7CIQ7Jobs[n]||0)+'</span><span>RM'+p7CIQ7[k]+'</span><span>'+(p7CIQ7Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ8=[0,0,0,0,0,0,0,0,40,0,0,0,140,60,40,60,0,410,0,0,0,0,0,0,60,0,0,0,0,0,0,0,0,0,0,0,160,140,0,0,140,0,0,0,0,50,0],p7CIQ8Paid=[],p7CIQ8Jobs={"KUAT":0,"ROTI":3,"MICHAEL":9,"QTX":4,"PARTY GIRLS":5};
  let p7Row8=p7CIQ.querySelector('.ciq1208');
  if(!p7Row8){p7Row8=document.createElement('div');p7Row8.className='row ciq1208';p7CIQ.insertBefore(p7Row8,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row8.innerHTML='<span>8/12</span><span>'+(p7CIQ8Jobs[n]||0)+'</span><span>RM'+p7CIQ8[k]+'</span><span>'+(p7CIQ8Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ9=[0,210,50,0,0,0,0,50,0,50,40,0,90,220,0,150,0,200,0,40,0,0,0,0,0,0,0,0,0,0,0,0,550,20,0,0,160,120,80,0,100,40,0,0,0,240,0],p7CIQ9Paid=["KIKI"],p7CIQ9Jobs={"KUAT":1,"ROTI":0,"MICHAEL":5,"QTX":4,"PARTY GIRLS":3};
  let p7Row9=p7CIQ.querySelector('.ciq1209');
  if(!p7Row9){p7Row9=document.createElement('div');p7Row9.className='row ciq1209';p7CIQ.insertBefore(p7Row9,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row9.innerHTML='<span>9/12</span><span>'+(p7CIQ9Jobs[n]||0)+'</span><span>RM'+p7CIQ9[k]+'</span><span>'+(p7CIQ9Paid.includes(n)?'✅':'—')+'</span>';
  const p7CIQ10=[0,0,220,0,0,0,0,360,0,0,0,60,0,0,0,50,0,200,0,0,0,0,0,0,30,0,0,0,0,170,0,0,150,20,0,0,40,70,0,40,0,0,0,0,0,50,0],p7CIQ10Paid=[],p7CIQ10Jobs={"KUAT":4,"ROTI":0,"MICHAEL":5,"QTX":1,"PARTY GIRLS":0};
  let p7Row10=p7CIQ.querySelector('.ciq1210');
  if(!p7Row10){p7Row10=document.createElement('div');p7Row10.className='row ciq1210';p7CIQ.insertBefore(p7Row10,p7CIQ.querySelector('.period-dec1-sum'))}
  p7Row10.innerHTML='<span>10/12</span><span>'+(p7CIQ10Jobs[n]||0)+'</span><span>RM'+p7CIQ10[k]+'</span><span>'+(p7CIQ10Paid.includes(n)?'✅':'—')+'</span>';
  const p7Rows=[...p7CIQ.querySelectorAll('.row:not(.h)')];
  const p7Total=p7Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  const p7Paid=p7Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0);
  // Admin Others deduction for Party Girls in 1/12-10/12; independent of PAID and daily CIQ values.
  const p7OthersDeduction=(n==='PARTY GIRLS'?30:0);
  const p7Jobs=p7Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p7Sum=p7CIQ.querySelector('.period-dec1-sum');
  if(!p7Sum){p7Sum=document.createElement('div');p7Sum.className='sum period-dec1-sum';p7CIQ.appendChild(p7Sum)}
  p7Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p7Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p7Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p7Paid+'</b></p>'+(p7OthersDeduction?'<p><span>Others</span><b>-RM'+p7OthersDeduction+'</b></p>':'')+'<p><span>还剩金额</span><b>RM'+(p7Total-p7Paid-p7OthersDeduction)+'</b></p>';


  // December 11-20 CIQ-only period; previous periods and adjustments remain untouched.
  const p8CIQ11=[200,300,0,0,0,0,0,50,0,0,170,150,40,0,0,0,0,880,0,120,0,0,0,0,0,0,0,0,0,0,0,0,70,0,0,0,120,0,0,0,420,0,0,0,170,40,0],p8CIQ11Paid=[],p8CIQ11Jobs={"KUAT":1,"ROTI":1,"MICHAEL":18,"QTX":3,"PARTY GIRLS":10};
  let p8CIQ=p2PanelCIQ.querySelector('.period-dec2-ciq');
  if(!p8CIQ){
    p8CIQ=document.createElement('div');
    p8CIQ.className='period period-dec2-ciq';
    p8CIQ.innerHTML='<h2>11/12 - 20/12</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p8CIQ)p2PanelCIQ.insertBefore(p8CIQ,p2PanelCIQ.firstChild);
  let p8Row11=p8CIQ.querySelector('.ciq1211');
  if(!p8Row11){p8Row11=document.createElement('div');p8Row11.className='row ciq1211';p8CIQ.appendChild(p8Row11)}
  p8Row11.innerHTML='<span>11/12</span><span>'+(p8CIQ11Jobs[n]||0)+'</span><span>RM'+p8CIQ11[k]+'</span><span>'+(p8CIQ11Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ12=[70,0,0,0,0,0,0,0,160,0,0,0,50,0,0,130,0,530,0,120,0,0,0,0,0,0,0,150,0,0,0,0,0,20,0,0,160,90,0,0,680,0,0,0,0,230,0],p8CIQ12Paid=["XM"],p8CIQ12Jobs={"KUAT":0,"ROTI":1,"MICHAEL":11,"QTX":4,"PARTY GIRLS":18};
  let p8Row12=p8CIQ.querySelector('.ciq1212');
  if(!p8Row12){p8Row12=document.createElement('div');p8Row12.className='row ciq1212';p8CIQ.insertBefore(p8Row12,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row12.innerHTML='<span>12/12</span><span>'+(p8CIQ12Jobs[n]||0)+'</span><span>RM'+p8CIQ12[k]+'</span><span>'+(p8CIQ12Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ13=[40,0,50,0,0,0,0,0,0,0,0,0,0,0,40,0,50,160,0,0,0,0,0,0,60,0,0,0,0,0,0,0,0,0,0,0,0,240,0,0,240,0,0,0,0,440,0],p8CIQ13Paid=[],p8CIQ13Jobs={"KUAT":2,"ROTI":0,"MICHAEL":4,"QTX":0,"PARTY GIRLS":8};
  let p8Row13=p8CIQ.querySelector('.ciq1213');
  if(!p8Row13){p8Row13=document.createElement('div');p8Row13.className='row ciq1213';p8CIQ.insertBefore(p8Row13,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row13.innerHTML='<span>13/12</span><span>'+(p8CIQ13Jobs[n]||0)+'</span><span>RM'+p8CIQ13[k]+'</span><span>'+(p8CIQ13Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ14=[40,40,50,0,0,0,0,80,40,0,0,0,40,0,0,100,0,440,0,320,0,0,0,0,0,0,0,50,0,50,0,0,0,0,0,0,40,40,0,0,100,0,0,0,0,250,0],p8CIQ14Paid=["XM"],p8CIQ14Jobs={"KUAT":2,"ROTI":1,"MICHAEL":11,"QTX":1,"PARTY GIRLS":2};
  let p8Row14=p8CIQ.querySelector('.ciq1214');
  if(!p8Row14){p8Row14=document.createElement('div');p8Row14.className='row ciq1214';p8CIQ.insertBefore(p8Row14,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row14.innerHTML='<span>14/12</span><span>'+(p8CIQ14Jobs[n]||0)+'</span><span>RM'+p8CIQ14[k]+'</span><span>'+(p8CIQ14Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ15=[40,40,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,120,0,40,0,0,0,0,120,0,0,0,0,0,0,0,0,20,0,0,360,10,0,0,290,0,50,50,0,40,0],p8CIQ15Paid=[],p8CIQ15Jobs={"KUAT":0,"ROTI":9,"MICHAEL":3,"QTX":9,"PARTY GIRLS":10};
  let p8Row15=p8CIQ.querySelector('.ciq1215');
  if(!p8Row15){p8Row15=document.createElement('div');p8Row15.className='row ciq1215';p8CIQ.insertBefore(p8Row15,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row15.innerHTML='<span>15/12</span><span>'+(p8CIQ15Jobs[n]||0)+'</span><span>RM'+p8CIQ15[k]+'</span><span>'+(p8CIQ15Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ16=[0,0,50,0,0,0,0,0,90,0,0,0,760,0,0,100,0,80,0,40,0,0,0,0,30,0,0,50,0,150,0,0,100,20,0,0,0,0,440,0,270,0,0,0,60,0,0],p8CIQ16Paid=["XM"],p8CIQ16Jobs={"KUAT":0,"ROTI":12,"MICHAEL":2,"QTX":0,"PARTY GIRLS":7};
  let p8Row16=p8CIQ.querySelector('.ciq1216');
  if(!p8Row16){p8Row16=document.createElement('div');p8Row16.className='row ciq1216';p8CIQ.insertBefore(p8Row16,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row16.innerHTML='<span>16/12</span><span>'+(p8CIQ16Jobs[n]||0)+'</span><span>RM'+p8CIQ16[k]+'</span><span>'+(p8CIQ16Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ17=[0,100,0,0,0,0,0,50,0,0,0,0,0,0,40,220,60,460,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,40,0,0,80,0,0,0,40,0,40,0,0,0,0],p8CIQ17Paid=[],p8CIQ17Jobs={"KUAT":1,"ROTI":0,"MICHAEL":9,"QTX":2,"PARTY GIRLS":1};
  let p8Row17=p8CIQ.querySelector('.ciq1217');
  if(!p8Row17){p8Row17=document.createElement('div');p8Row17.className='row ciq1217';p8CIQ.insertBefore(p8Row17,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row17.innerHTML='<span>17/12</span><span>'+(p8CIQ17Jobs[n]||0)+'</span><span>RM'+p8CIQ17[k]+'</span><span>'+(p8CIQ17Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ18=[0,80,50,0,0,0,0,0,0,0,390,0,0,60,0,210,0,200,0,280,0,0,0,0,0,0,0,60,0,0,0,0,40,0,0,0,240,460,0,0,60,0,0,0,0,110,0],p8CIQ18Paid=["XM"],p8CIQ18Jobs={"KUAT":0,"ROTI":0,"MICHAEL":5,"QTX":6,"PARTY GIRLS":2};
  let p8Row18=p8CIQ.querySelector('.ciq1218');
  if(!p8Row18){p8Row18=document.createElement('div');p8Row18.className='row ciq1218';p8CIQ.insertBefore(p8Row18,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row18.innerHTML='<span>18/12</span><span>'+(p8CIQ18Jobs[n]||0)+'</span><span>RM'+p8CIQ18[k]+'</span><span>'+(p8CIQ18Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ19=[0,0,0,0,0,0,0,50,0,50,310,0,40,0,40,60,0,280,0,220,0,0,0,0,30,0,0,440,0,0,0,0,0,0,0,0,200,470,60,0,370,0,0,0,0,40,0],p8CIQ19Paid=["KIKI","XM"],p8CIQ19Jobs={"KUAT":1,"ROTI":1,"MICHAEL":7,"QTX":5,"PARTY GIRLS":9};
  let p8Row19=p8CIQ.querySelector('.ciq1219');
  if(!p8Row19){p8Row19=document.createElement('div');p8Row19.className='row ciq1219';p8CIQ.insertBefore(p8Row19,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row19.innerHTML='<span>19/12</span><span>'+(p8CIQ19Jobs[n]||0)+'</span><span>RM'+p8CIQ19[k]+'</span><span>'+(p8CIQ19Paid.includes(n)?'✅':'—')+'</span>';
  const p8CIQ20=[100,0,0,0,0,0,0,160,0,0,0,0,0,50,0,40,0,370,0,0,0,0,0,0,60,0,0,0,0,170,0,0,50,150,0,0,240,200,140,0,440,0,0,0,0,90,0],p8CIQ20Paid=[],p8CIQ20Jobs={"KUAT":2,"ROTI":0,"MICHAEL":8,"QTX":3,"PARTY GIRLS":8};
  let p8Row20=p8CIQ.querySelector('.ciq1220');
  if(!p8Row20){p8Row20=document.createElement('div');p8Row20.className='row ciq1220';p8CIQ.insertBefore(p8Row20,p8CIQ.querySelector('.period-dec2-sum'))}
  p8Row20.innerHTML='<span>20/12</span><span>'+(p8CIQ20Jobs[n]||0)+'</span><span>RM'+p8CIQ20[k]+'</span><span>'+(p8CIQ20Paid.includes(n)?'✅':'—')+'</span>';
  const p8Rows=[...p8CIQ.querySelectorAll('.row:not(.h)')];
  const p8Total=p8Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  const p8Paid=p8Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0);
  const p8Jobs=p8Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p8Sum=p8CIQ.querySelector('.period-dec2-sum');
  if(!p8Sum){p8Sum=document.createElement('div');p8Sum.className='sum period-dec2-sum';p8CIQ.appendChild(p8Sum)}
  p8Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p8Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p8Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p8Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p8Total-p8Paid)+'</b></p>';


  // December 21-31 CIQ-only period, preserving all previous period history.
  const p9CIQ21=[40,0,0,0,0,0,0,50,0,0,0,0,50,0,350,200,0,280,0,80,0,0,0,0,30,0,0,0,0,170,0,0,170,30,0,0,0,0,0,0,490,0,0,0,0,0,0],p9CIQ21Paid=[],p9CIQ21Jobs={"KUAT":1,"ROTI":1,"MICHAEL":7,"QTX":0,"PARTY GIRLS":12};
  let p9CIQ=p2PanelCIQ.querySelector('.period-dec3-ciq');
  if(!p9CIQ){
    p9CIQ=document.createElement('div');
    p9CIQ.className='period period-dec3-ciq';
    p9CIQ.innerHTML='<h2>21/12 - 31/12</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p9CIQ)p2PanelCIQ.insertBefore(p9CIQ,p2PanelCIQ.firstChild);
  let p9Row21=p9CIQ.querySelector('.ciq1221');
  if(!p9Row21){p9Row21=document.createElement('div');p9Row21.className='row ciq1221';p9CIQ.appendChild(p9Row21)}
  p9Row21.innerHTML='<span>21/12</span><span>'+(p9CIQ21Jobs[n]||0)+'</span><span>RM'+p9CIQ21[k]+'</span><span>'+(p9CIQ21Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ22=[0,0,50,0,0,0,0,0,0,0,30,0,0,90,40,0,0,120,0,260,0,0,0,0,0,0,0,0,0,150,0,0,160,60,0,0,40,0,0,0,120,0,0,0,0,50,0],p9CIQ22Paid=[],p9CIQ22Jobs={"KUAT":0,"ROTI":0,"MICHAEL":3,"QTX":1,"PARTY GIRLS":4};
  let p9Row22=p9CIQ.querySelector('.ciq1222');
  if(!p9Row22){p9Row22=document.createElement('div');p9Row22.className='row ciq1222';p9CIQ.insertBefore(p9Row22,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row22.innerHTML='<span>22/12</span><span>'+(p9CIQ22Jobs[n]||0)+'</span><span>RM'+p9CIQ22[k]+'</span><span>'+(p9CIQ22Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ23=[40,360,0,0,0,0,0,0,0,50,0,0,100,0,40,60,0,670,0,170,0,0,0,0,0,0,0,0,0,0,0,0,270,0,80,0,80,0,0,0,70,0,0,60,30,210,40],p9CIQ23Paid=["KIKI"],p9CIQ23Jobs={"KUAT":0,"ROTI":2,"MICHAEL":18,"QTX":2,"PARTY GIRLS":1};
  let p9Row23=p9CIQ.querySelector('.ciq1223');
  if(!p9Row23){p9Row23=document.createElement('div');p9Row23.className='row ciq1223';p9CIQ.insertBefore(p9Row23,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row23.innerHTML='<span>23/12</span><span>'+(p9CIQ23Jobs[n]||0)+'</span><span>RM'+p9CIQ23[k]+'</span><span>'+(p9CIQ23Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ24=[200,0,0,0,0,0,0,50,0,0,160,0,150,0,210,50,0,440,0,0,0,0,0,0,0,0,0,0,0,160,0,0,170,0,0,0,280,80,0,0,200,0,0,0,0,0,0],p9CIQ24Paid=[],p9CIQ24Jobs={"KUAT":1,"ROTI":3,"MICHAEL":11,"QTX":7,"PARTY GIRLS":4};
  let p9Row24=p9CIQ.querySelector('.ciq1224');
  if(!p9Row24){p9Row24=document.createElement('div');p9Row24.className='row ciq1224';p9CIQ.insertBefore(p9Row24,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row24.innerHTML='<span>24/12</span><span>'+(p9CIQ24Jobs[n]||0)+'</span><span>RM'+p9CIQ24[k]+'</span><span>'+(p9CIQ24Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ25=[0,0,0,0,0,0,0,0,0,0,60,0,0,0,40,170,0,370,0,0,0,0,0,0,100,0,0,60,0,0,0,0,0,0,0,0,40,0,60,0,360,40,0,0,0,50,0],p9CIQ25Paid=[],p9CIQ25Jobs={"KUAT":0,"ROTI":0,"MICHAEL":6,"QTX":1,"PARTY GIRLS":10};
  let p9Row25=p9CIQ.querySelector('.ciq1225');
  if(!p9Row25){p9Row25=document.createElement('div');p9Row25.className='row ciq1225';p9CIQ.insertBefore(p9Row25,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row25.innerHTML='<span>25/12</span><span>'+(p9CIQ25Jobs[n]||0)+'</span><span>RM'+p9CIQ25[k]+'</span><span>'+(p9CIQ25Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ26=[0,380,480,0,0,0,0,0,0,160,260,0,40,60,40,50,0,160,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,160,0,0,300,40,0,0,60,0,0,0,0,0,0],p9CIQ26Paid=["KIKI"],p9CIQ26Jobs={"KUAT":0,"ROTI":1,"MICHAEL":4,"QTX":6,"PARTY GIRLS":2};
  let p9Row26=p9CIQ.querySelector('.ciq1226');
  if(!p9Row26){p9Row26=document.createElement('div');p9Row26.className='row ciq1226';p9CIQ.insertBefore(p9Row26,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row26.innerHTML='<span>26/12</span><span>'+(p9CIQ26Jobs[n]||0)+'</span><span>RM'+p9CIQ26[k]+'</span><span>'+(p9CIQ26Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ27=[0,320,0,0,0,0,0,220,0,0,660,0,50,0,40,50,50,310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,120,0,0,0,0,160,0],p9CIQ27Paid=[],p9CIQ27Jobs={"KUAT":1,"ROTI":1,"MICHAEL":8,"QTX":0,"PARTY GIRLS":3};
  let p9Row27=p9CIQ.querySelector('.ciq1227');
  if(!p9Row27){p9Row27=document.createElement('div');p9Row27.className='row ciq1227';p9CIQ.insertBefore(p9Row27,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row27.innerHTML='<span>27/12</span><span>'+(p9CIQ27Jobs[n]||0)+'</span><span>RM'+p9CIQ27[k]+'</span><span>'+(p9CIQ27Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ28=[0,0,170,0,0,0,0,0,40,0,250,0,0,0,40,90,0,400,0,140,0,0,0,0,0,0,0,0,0,100,0,0,100,0,0,0,500,0,80,0,30,0,0,0,0,0,0],p9CIQ28Paid=[],p9CIQ28Jobs={"KUAT":0,"ROTI":0,"MICHAEL":10,"QTX":13,"PARTY GIRLS":1};
  let p9Row28=p9CIQ.querySelector('.ciq1228');
  if(!p9Row28){p9Row28=document.createElement('div');p9Row28.className='row ciq1228';p9CIQ.insertBefore(p9Row28,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row28.innerHTML='<span>28/12</span><span>'+(p9CIQ28Jobs[n]||0)+'</span><span>RM'+p9CIQ28[k]+'</span><span>'+(p9CIQ28Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ29=[40,0,0,0,0,0,0,0,40,50,30,0,0,0,0,460,0,240,0,0,0,0,0,0,30,0,0,0,0,0,0,0,160,0,0,0,220,0,0,0,230,0,0,0,0,520,0],p9CIQ29Paid=["KIKI"],p9CIQ29Jobs={"KUAT":0,"ROTI":0,"MICHAEL":6,"QTX":4,"PARTY GIRLS":7};
  let p9Row29=p9CIQ.querySelector('.ciq1229');
  if(!p9Row29){p9Row29=document.createElement('div');p9Row29.className='row ciq1229';p9CIQ.insertBefore(p9Row29,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row29.innerHTML='<span>29/12</span><span>'+(p9CIQ29Jobs[n]||0)+'</span><span>RM'+p9CIQ29[k]+'</span><span>'+(p9CIQ29Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ30=[0,0,0,0,0,0,0,150,80,0,0,0,90,60,0,50,0,160,0,0,0,0,0,0,0,0,0,0,0,50,0,0,0,30,0,0,160,0,70,0,390,0,0,0,0,40,0],p9CIQ30Paid=[],p9CIQ30Jobs={"KUAT":3,"ROTI":2,"MICHAEL":4,"QTX":4,"PARTY GIRLS":12};
  let p9Row30=p9CIQ.querySelector('.ciq1230');
  if(!p9Row30){p9Row30=document.createElement('div');p9Row30.className='row ciq1230';p9CIQ.insertBefore(p9Row30,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row30.innerHTML='<span>30/12</span><span>'+(p9CIQ30Jobs[n]||0)+'</span><span>RM'+p9CIQ30[k]+'</span><span>'+(p9CIQ30Paid.includes(n)?'✅':'—')+'</span>';
  const p9CIQ31=[0,0,240,0,0,0,0,50,0,0,220,0,0,0,40,480,0,370,0,0,0,0,0,0,0,0,0,50,0,150,0,80,160,30,0,0,40,70,0,0,320,0,210,0,0,0,0],p9CIQ31Paid=[],p9CIQ31Jobs={"KUAT":1,"ROTI":0,"MICHAEL":8,"QTX":1,"PARTY GIRLS":9};
  let p9Row31=p9CIQ.querySelector('.ciq1231');
  if(!p9Row31){p9Row31=document.createElement('div');p9Row31.className='row ciq1231';p9CIQ.insertBefore(p9Row31,p9CIQ.querySelector('.period-dec3-sum'))}
  p9Row31.innerHTML='<span>31/12</span><span>'+(p9CIQ31Jobs[n]||0)+'</span><span>RM'+p9CIQ31[k]+'</span><span>'+(p9CIQ31Paid.includes(n)?'✅':'—')+'</span>';
  const p9Rows=[...p9CIQ.querySelectorAll('.row:not(.h)')];
  const p9Total=p9Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  const p9Paid=p9Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0);
  const p9Jobs=p9Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p9Sum=p9CIQ.querySelector('.period-dec3-sum');
  if(!p9Sum){p9Sum=document.createElement('div');p9Sum.className='sum period-dec3-sum';p9CIQ.appendChild(p9Sum)}
  p9Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p9Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p9Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p9Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p9Total-p9Paid)+'</b></p>';


  // January 1-10 2027 CIQ-only period; all earlier periods remain unchanged.
  const p10CIQ1=[0,160,0,0,0,0,0,50,0,0,200,0,50,0,0,100,0,490,0,80,0,0,0,0,30,0,0,0,0,50,0,0,160,230,0,0,40,160,80,0,90,0,0,0,0,20,0],p10CIQ1Paid=[],p10CIQ1Jobs={"KUAT":1,"ROTI":1,"MICHAEL":11,"QTX":1,"PARTY GIRLS":3};
  let p10CIQ=p2PanelCIQ.querySelector('.period-jan1-2027-ciq');
  if(!p10CIQ){
    p10CIQ=document.createElement('div');
    p10CIQ.className='period period-jan1-2027-ciq';
    p10CIQ.innerHTML='<h2>1/1 - 10/1</h2><div class="row h"><span>日期</span><span>工数</span><span>金额</span><span>PAID</span></div>';
  }
  if(p2PanelCIQ.firstElementChild!==p10CIQ)p2PanelCIQ.insertBefore(p10CIQ,p2PanelCIQ.firstChild);
  let p10Row1=p10CIQ.querySelector('.ciq0101-2027');
  if(!p10Row1){p10Row1=document.createElement('div');p10Row1.className='row ciq0101-2027';p10CIQ.appendChild(p10Row1)}
  p10Row1.innerHTML='<span>1/1</span><span>'+(p10CIQ1Jobs[n]||0)+'</span><span>RM'+p10CIQ1[k]+'</span><span>'+(p10CIQ1Paid.includes(n)?'✅':'—')+'</span>';
  const p10Rows=[...p10CIQ.querySelectorAll('.row:not(.h)')];
  const p10Total=p10Rows.reduce((sum,row)=>sum+p2Num(row.children[2]?.textContent),0);
  const p10Paid=p10Rows.reduce((sum,row)=>sum+((row.children[3]?.textContent||'').includes('✅')?p2Num(row.children[2]?.textContent):0),0);
  const p10Jobs=p10Rows.reduce((sum,row)=>sum+p2Num(row.children[1]?.textContent),0);
  let p10Sum=p10CIQ.querySelector('.period-jan1-2027-sum');
  if(!p10Sum){p10Sum=document.createElement('div');p10Sum.className='sum period-jan1-2027-sum';p10CIQ.appendChild(p10Sum)}
  p10Sum.innerHTML='<p><span>CIQ 金额</span><b>RM'+p10Total+'</b></p>'+(stage?'<p><span>CIQ 工数</span><b>'+p10Jobs+' JOB</b></p>':'')+'<p><span>已 PAID</span><b>RM'+p10Paid+'</b></p><p><span>还剩金额</span><b>RM'+(p10Total-p10Paid)+'</b></p>';

}
})();
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).catch(()=>{})}