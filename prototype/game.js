
'use strict'
const $=id=>document.getElementById(id)
const sprites=['s5','s9','s6','s7','s8','s4','s10','s11','d14','d15','s5','s7']
const species=['Tôm','Cá hồng','Cá ngừ','Mú lửa','Mực tím','Cá đuôi vàng','Cá cờ','Lồng đèn','Cua','Sò ngọc','Tôm hùm','Mú băng']
const zones=['Vịnh San Hô','Hang Ánh Trăng','Vực Ngọc Trai'],unlock=[1,3,5],levels=[0,12,32,60,96,145,210,295,400,530]
const dishes=['Tôm nướng','Cá nướng lá chuối','Sashimi cá ngừ','Lẩu mú lửa','Mực chiên giòn','Cơm cá áp chảo','Cá cờ xiên nướng','Bún biển đêm','Càng cua hấp','Sò nướng mỡ hành','Tôm hùm bơ tỏi','Thuyền ngọc trai']
const bases=[60,65,140,260,85,90,200,365,125,135,290,530]
const gear=[
 ['Bình khí','s15',[75,175,340,540],n=>(45+n*15)+' giây lặn'],
 ['Túi lưới','s14',[90,220,380,600],n=>(6+n*2)+' chỗ đựng'],
 ['Lao săn','s6',[120,260,420,640],n=>'Vùng trúng +'+(n*3)+'%'],
 ['Bếp than','d12',[150,310,500,800],n=>'Giá bán +'+(n*10)+'%']
]
const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`
const icons={
 coin:path('M5 0h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1H5v-1H3v-2H1v-2H0V5h1V3h2V1h2Z','#4c2c10')+path('M5 1h6v1h2v2h1v1h1v6h-1v1h-1v2h-2v1H5v-1H3v-2H2v-1H1V5h1V4h1V2h2Z','#ffae11')+path('M5 1h6v1h2v2h1v5h-1v2h-2v2H5v-1H3v-2H2V5h1V3h2Z','#ffe444')+path('M6 3h4v1h2v2h1v4h-2v2H6v-1H4V5h2Z','#f49a17')+path('M7 4h3v1h1v5H9v1H6V5h1Z','#ffcf17')+path('M5 2h4v1H5v2H3V3h2Z M7 5h2v5H7Z','#fff9a4'),
 key:path('M10 0h4v1h1v1h1v5h-1v1h-1v1h-4v1H8v2H6v3H4v1H0v-4l7-7V2h1V1h2Zm1 3v3h2V3Z','#593216')+path('M10 1h4v1h1v5h-1v1H9l-3 3v2H4v2H1v-3l7-7V2h2Zm0 2v3h1v1h2V6h1V3h-1V2h-2v1Z','#ffbf1e')+path('M10 1h4v1h-4v1H9v2H8V2h2ZM1 12l7-7 1 1-7 7Z','#fff48b'),
 settings:path('M6 0h4v2l2 1 2-1 2 3-2 2v2l2 2-2 3-2-1-2 1v2H6v-2l-2-1-2 1-2-3 2-2V7L0 5l2-3 2 1 2-1ZM7 5v1H5v4h2v1h2v-1h2V6H9V5Z','#e9faff'),
 pin:path('M5 0h6v1h2v2h1v7h-2v2h-2v2H9v2H7v-2H6v-2H4v-2H2V3h1V1h2Z','#ff7848')+path('M6 3h4v1h1v3h-1v1H6V7H5V4h1Z','#fff6da'),
 mask:path('M2 4h12v1h1v2h1v4h-1v2h-1v1h-4v-1H9v-1H7v1H6v1H2v-1H1v-2H0V7h1V5h1Z','#10213a')+path('M3 5h10v1h1v1h1v4h-1v1h-4v-1H9v-1H7v1H6v1H2v-1H1V7h1V6h1Z','#f58212')+path('M3 6h10v1h1v4h-4V9H6v2H2V7h1Z','#053560')+path('M3 7h10v3h-2V8H5v2H3Z','#21cefa')+path('M4 7h2v1H4v1H3V8h1ZM11 7h1v1h-1Z','#fff'),
 pause:path('M3 2h4v12H3zM10 2h4v12h-4z','white')
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges">${icons[k]}</svg>`
const img=(k,cls='')=>`<img src="art/${k}.webp" class="${cls}" alt="">`
const fish=i=>img(sprites[i],i===11?'ice':i===10?'lobster':'')
const money=n=>`<span class="money">${icon('coin')}${n.toLocaleString('vi-VN')}</span>`
const btn=(a,t,type='primary',disabled=false)=>`<button class="${type}" data-do="${a}" ${disabled?'disabled':''}>${t}</button>`
const bar=(n,id='')=>`<span class="bar"><i id="${id}" style="--fill:${n}%"></i></span>`
const storeName='bepbenvinh_v1'
const init=()=>({gold:40,keys:1,xp:0,zone:0,items:Array(12).fill(0),cooked:Array(12).fill(0),up:[0,0,0,0],orders:[0,4,8],sold:0,trips:0,catches:0,bosses:[false,false,false],chests:0,goal:0,guide:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches})
let p=init(),canSave=true
try{const saved=JSON.parse(localStorage.getItem(storeName));if(saved&&saved.items?.length===12)p={...p,...saved}}catch{canSave=false}
function save(){try{localStorage.setItem(storeName,JSON.stringify(p))}catch{canSave=false}}
const level=()=>levels.filter(n=>p.xp>=n).length
const cap=()=>6+2*p.up[1],air=()=>45+15*p.up[0]
const order=()=>p.orders[p.zone],area=i=>Math.floor(i/4)
function needs(i){return i%4===3?[i,i-3]:[i]}
const missing=i=>needs(i).filter(n=>!p.items[n]),ready=i=>missing(i).length===0
const mastery=i=>Math.min(2,Math.floor(p.cooked[i]/3))
const price=i=>Math.round(bases[i]*(1+.1*p.up[3]+.1*mastery(i)) )+(order()===i?20:0)
const cookable=()=>dishes.map((_,i)=>i).filter(ready)
let dive=null,duel=null,panel='',toastTimer,shoal=[],clock=0,prev=0
const game=$('game'),hero=$('diver')
const tasks=[
 ['Phục vụ vị khách đầu tiên',()=>p.sold,1,30],
 ['Mở một rương dưới biển',()=>p.chests,1,50],
 ['Bắt 1 boss bất kỳ',()=>p.bosses.filter(Boolean).length,1,100],
 ['Nấu 6 món khác nhau',()=>p.cooked.filter(Boolean).length,6,160],
 ['Chinh phục cả 3 boss',()=>p.bosses.filter(Boolean).length,3,300],
 ['Hoàn thành thực đơn',()=>p.cooked.filter(Boolean).length,12,500]
]
function notify(t,ms=2200){clearTimeout(toastTimer);$('notify').innerHTML=t;$('notify').classList.add('on');toastTimer=setTimeout(()=>$('notify').classList.remove('on'),ms)}
function show(title,art,content,key='sheet',closable=true){
 panel=key;$('notify').classList.remove('on')
 $('sheet').innerHTML=`<div class="sheetHead">${img(art)}<h2 id="panelTitle">${title}</h2>${closable?'<button data-do="close" aria-label="Đóng" class="close">×</button>':''}</div><div class="scroll">${content}</div>`
 $('veil').hidden=false
}
function closeSheet(){$('veil').hidden=true;panel='';prev=performance.now()}
function stats(){
 let l=level(),t=tasks[p.goal],claim=t&&t[1]()>=t[2]
 let pct=l===10?100:100*(p.xp-levels[l-1])/(levels[l]-levels[l-1])
 $('stats').innerHTML=`<button id="profile" data-do="profile" aria-label="Kỹ năng và nhiệm vụ">${img('s1')}<div>Cấp ${l}${bar(pct)}</div>${claim?'<span class="claim">!</span>':''}</button><button class="hud" data-do="gear" aria-label="${p.gold} xu, mở nâng cấp">${icon('coin')}${p.gold.toLocaleString('vi-VN')}</button><button class="hud" data-do="keys" aria-label="${p.keys} chìa khóa">${icon('key')}${p.keys}</button><button class="hud square" data-do="settings" aria-label="Cài đặt">${icon('settings')}</button>`
}
function front(){
 save();stats();game.dataset.zone=p.zone;game.classList.toggle('still',!p.motion)
 let i=order(),ok=ready(i),sum=cookable().length
 $('order').classList.toggle('ready',ok)
 $('order').innerHTML=img('d'+i)+`<span><b>${dishes[i]}</b><small>${ok?'Nấu ngay':'Thiếu '+missing(i).map(n=>'1 '+species[n].toLowerCase()).join(', ')}</small></span>`
 $('actions').innerHTML=`<button id="location" data-do="map">${icon('pin')}${zones[p.zone]}<span>${air()} giây</span></button>`+
 (ok?btn('cook-'+i,img('d'+i)+'NẤU MÓN','primary hero')+btn('start','Lặn tiếp','again'):btn('start',icon('mask')+'LẶN BIỂN','primary hero'))
 $('tabs').innerHTML=[['cafe','d12','Quán ăn'],['book','s13','Công thức'],['bag','s14','Kho đồ'],['gear','s15','Trang bị'],['map','d13','Bản đồ']].map(([a,s,t],idx)=>btn(a,img(s)+t+(!idx&&sum?`<em>${sum}</em>`:''),'')).join('')
}
function chest(){
 $('treasure').innerHTML=dive?.opened?'':`<button data-do="chest" aria-label="Rương kho báu">${img('s12')}${icon('key')}</button>`
}
function addFish(id,x,y,size,travel,span,face=false){
 const el=document.createElement('button')
 el.dataset.do=dive?'catch-'+id:'look-'+id
 el.setAttribute('aria-label',species[id]||'Cá rạn san hô')
 el.className='creature'
 el.innerHTML=(id<0?img('s'+(-id)):fish(id))+'<span hidden class="tag"></span>'
 $('pool').appendChild(el)
 shoal.push({id,el,x,y,size,travel,span,face,phase:clock+Math.random()*.15,born:0})
}
function lobby(){
 dive=null;duel=null;game.classList.remove('diving');$('battle').hidden=$('diveUI').hidden=true
 hero.style.left='';hero.style.top='';hero.classList.remove('left')
 $('pool').innerHTML='';shoal=[];chest();front()
 let z=p.zone*4
 addFish(z,65,29,6.6,7,3)
 addFish(z+1,16,20,5.8,6,4,true)
 addFish(-2,57,48,5.4,5,5)
 addFish(-3,80,17,4.7,6,3)
 addFish(-4,16,54,6.3,5,4,true)
 if(innerWidth>720){addFish(z+2,7,40,10,3.5,6,true);addFish(-2,91,42,5,5,4)}
 labelFish();positionFish()
}
function labelFish(){
 for(const f of shoal){
 const tag=f.el.lastElementChild,kind=f.id%4
 const mark=dive&&missing(dive.target).includes(f.id)
 tag.hidden=!dive||(!mark&&kind<2)
 tag.className='tag '+(kind===3?'boss':mark?'want':'')
 tag.textContent=kind===3?'BOSS':kind===2?'Cá lớn':mark?'Cần bắt':''
 if(f.id===10)tag.textContent='Cỡ lớn'
 }
}
function positionFish(){
 const w=$('sea').clientWidth,h=$('sea').clientHeight,unit=Math.min(innerHeight/100,w/35)
 for(const f of shoal){
 let a=((p.motion?clock:0)-f.phase)/f.span
 if(!p.motion)a=0
 const dx=Math.sin(a)*f.travel,dy=Math.sin(2*a)*1.75
 const right=(!f.face?Math.cos(a)<0:Math.cos(a)>0)
 const size=Math.max(45,Math.min(f.size*unit,160))
 f.cx=Math.max(100*(size/2+6)/w,Math.min(100-100*(size/2+6)/w,f.x+(f.face?dx:-dx)))
 f.cy=f.y+dy
 if(dive&&innerHeight<680&&f.y<40)f.cy+=3
 f.el.style.width=size+'px';f.el.style.left=f.cx+'%';f.el.style.top=f.cy+'%'
 f.el.classList.toggle('right',right)
 }
}
$('foam').innerHTML=Array.from({length:26},(_,i)=>`<i style="--x:${(i*37)%100}%;--s:${3+i%6}px;--t:${6+i%8}s;--d:-${i*2.34}s"></i>`).join('')


function recipeRow(i){
 let locked=level()<unlock[area(i)],want=order()===i,ok=ready(i)
 let note=locked?'Mở ở cấp '+unlock[area(i)]:ok?'Đủ nguyên liệu':'Thiếu '+missing(i).map(n=>species[n].toLowerCase()).join(', ')
 return btn('detail-'+i,`${img('d'+i)}<span class="fit"><b>${dishes[i]}</b><small class="${ok?'good':'muted'}">${note}${want?' · Khách gọi':''}</small></span>${locked?'':money(price(i))}`,'cell line '+(locked?'locked':ok?'selected':''))
}
function ingredients(i){
 return needs(i).map(n=>`<div class="line">${fish(n)}<span class="fit">${species[n]}</span><b class="${p.items[n]?'good':'bad'}">${p.items[n]} / 1</b></div>`).join('')
}
function cafe(){
 const i=order(),more=cookable().filter(n=>n!==i)
 show('Quán ăn','d12',`<div class="barline"><b>Đã bán ${p.sold} suất</b>${money(p.gold)}</div>
 <div class="panel hl"><div class="line">${img('d'+i)}<div class="fit"><h3>${dishes[i]}</h3><small>Khách gọi · Thưởng 20 xu</small></div>${money(price(i))}</div>
 ${ingredients(i)}
 ${ready(i)?btn('cook-'+i,'Nấu và phục vụ'):btn('start','Lặn tìm nguyên liệu')}
 </div><p class="small muted">Bán thêm ${3-p.sold%3} suất để nhận 1 chìa khóa.</p>
 ${more.length?'<h3>Khách vãng lai</h3><div class="rows">'+more.map(recipeRow).join('')+'</div>':'<p>Khách vãng lai sẵn lòng thử mọi món bạn đủ nguyên liệu để nấu.</p>'}
 ${btn('book','Xem công thức','secondary')}`,'cafe')
}
function book(){show('Sổ công thức','s13',`<div class="barline"><b>Đã nấu ${p.cooked.filter(Boolean).length}/12 món</b>${money(p.gold)}</div>`+zones.map((z,n)=>`<h3>${z} · Cấp ${unlock[n]}</h3><div class="rows">${[0,1,2,3].map(k=>recipeRow(n*4+k)).join('')}</div>`).join(''),'book')}
function detail(i){
 let z=area(i),locked=level()<unlock[z],ok=ready(i),m=mastery(i)
 show('Công thức','s13',`<div class="center">${img('d'+i,'bigpic')}<h2>${dishes[i]}</h2><p>${money(price(i))} ${i===order()?'· Đã cộng 20 xu tiền thưởng':''}</p></div>
 <div class="panel">${ingredients(i)}<small class="muted">${zones[z]} · ${['Nguyên liệu thường','Nguyên liệu thường','Cỡ lớn · Kéo trúng 2 lần','Boss · Kéo trúng 3 lần'][i%4]}</small></div>
 <p>Đã nấu ${p.cooked[i]} suất · Tay nghề +${m*10}%</p>
 <small class="muted">${m===2?'Đã đạt tay nghề cao nhất.':'Nấu thêm '+(3-p.cooked[i]%3)+' suất để tăng 10% giá gốc.'}</small>
 ${locked?btn('map','Xem vùng cấp '+unlock[z],'secondary'):ok?btn('cook-'+i,'Nấu và phục vụ'):btn('hunt-'+i,'Lặn tại '+zones[z])}${btn('book','Sổ công thức','link')}`,'detail')
}
function cook(i){
 if(!ready(i)||level()<unlock[area(i)])return
 const gain=price(i),bonus=i===order(),old=mastery(i)
 needs(i).forEach(n=>p.items[n]--)
 p.gold+=gain;p.cooked[i]++;p.sold++
 if(p.sold%3===0)p.keys++
 if(bonus){
 const base=area(i)*4
 const next=[base,base+1,base+2,base,base+1,base+3]
 p.orders[area(i)]=next[p.cooked.slice(base,base+4).reduce((a,b)=>a+b,0)%next.length]
 if(order()===i)p.orders[area(i)]=base+(i+1)%4
 }
 front()
 const up=p.sold===1&&!p.up[0],canContinue=cookable().length
 show('Khách đã dùng món','d12',`<div class="center">${img('d'+i,'bigpic')}<h2>${dishes[i]}</h2><h2>+${money(gain)}</h2><p class="muted">${bonus?'Đúng món khách gọi, đã cộng 20 xu.':'Khách vãng lai rất thích món này.'}</p></div>
 ${p.sold%3===0?'<div class="panel hl">Cứ 3 suất bán ra, bạn nhận 1 chìa khóa. Đã cộng 1 chìa!</div>':''}
 ${mastery(i)>old?'<p class="good">Tay nghề tăng! Giá món này tăng thêm 10% giá gốc.</p>':''}
 ${up?'<div class="panel tint">Đã đủ xu mua bình khí. Nâng cấp để lặn thêm 15 giây.</div>':''}
 ${up?btn('gear','Nâng cấp bình khí'):canContinue?btn('cafe','Phục vụ tiếp'):btn('start','Lặn chuyến mới')}
 ${btn('close','Về bến','secondary')}`,'served')
}
function bag(){
 const list=p.items.map((v,i)=>v?btn('detail-'+i,`${fish(i)}<b>${species[i]} ×${v}</b>`,'cell'):'').join('')
 show('Kho đồ','s14',`<div class="barline"><h3>${p.items.reduce((a,b)=>a+b,0)} nguyên liệu</h3>${icon('key')}<b>${p.keys} chìa</b></div>
 ${list?'<p class="muted small">Chạm vào nguyên liệu để xem món tương ứng.</p><div class="shelf">'+list+'</div>':'<div class="panel center">'+img('s14','bigpic')+'<p>Kho đang trống. Hãy lặn tìm '+missing(order()).map(k=>species[k].toLowerCase()).join(', ')+' cho khách nhé!</p></div>'}
 <p>Túi lưới chứa ${cap()} nguyên liệu mỗi chuyến. Kho trên bờ không giới hạn.</p>
 ${cookable().length?btn('cafe','Vào quán nấu món'):btn('start','Lặn biển')}${btn('keys','Cách tìm chìa khóa','link')}`,'bag')
}
function gearPage(){
 show('Nâng cấp','s15',`<div class="barline"><b>Trang bị của bạn</b>${money(p.gold)}</div>`+gear.map(([name,art,cost,desc],i)=>{
 const n=p.up[i],c=cost[n]
 return `<div class="panel"><div class="line">${img(art)}<div class="fit"><h3>${name} · Cấp ${n+1}</h3><small class="muted">${desc(n)}</small></div></div>${c?`<div class="barline"><b class="good">Mới · ${desc(n+1)}</b>${money(c)}</div>`+btn('buy-'+i,c<=p.gold?'Nâng cấp':'Thiếu '+(c-p.gold)+' xu',c<=p.gold?'primary':'secondary',c>p.gold):'<b class="good">Đã nâng tối đa</b>'}</div>`
 }).join(''),'gear')
}
function buy(i){
 let cost=gear[i][2][p.up[i]]
 if(!cost||p.gold<cost)return
 const y=$('sheet').lastElementChild.scrollTop
 p.up[i]++;p.gold-=cost;front();gearPage();$('sheet').lastElementChild.scrollTop=y
 notify(gear[i][0]+' · '+gear[i][3](p.up[i]))
}
function mapPage(){
 show('Bản đồ biển','d13',`<p>Kỹ năng lặn cấp ${level()} · ${p.xp} XP</p>`+zones.map((z,i)=>{
 let active=p.zone===i,locked=unlock[i]>level()
 return `<div class="panel ${active?'tint':''}"><div class="barline"><h3>${z}</h3><span class="chip">${active?'Đang chọn':'Cấp '+unlock[i]}</span></div><div class="line">${fish(4*i+3)}<div class="fit"><b>Boss ${species[4*i+3]} ${p.bosses[i]?'✓':''}</b><small>${species.slice(i*4,i*4+3).join(' · ')}</small></div></div>${locked?`<small class="bad">Cần thêm ${levels[unlock[i]-1]-p.xp} XP để mở 4 món mới.</small>`:active?btn('start','Lặn ở đây'):btn('zone-'+i,'Chọn vùng','secondary')}</div>`
 }).join('')+btn('book','Xem các món theo vùng','link'),'map')
}
function profile(){
 let l=level(),task=tasks[p.goal],next=unlock.find(v=>v>l)
 show('Sổ thợ lặn','s1',`<div class="panel tint"><h3>Kỹ năng lặn · Cấp ${l}</h3><p>${p.xp} XP ${l<10?'· Còn '+(levels[l]-p.xp)+' XP lên cấp':'· Tối đa'}</p><small>${next?'Mở '+zones[unlock.indexOf(next)]+' ở cấp '+next+'.':'Đã mở cả ba vùng biển.'} Cá thường +3 XP, cỡ lớn +8 XP, boss +15 XP.</small></div>
 ${task?`<div class="panel hl"><div class="barline"><h3>Nhiệm vụ</h3>${money(task[3])}</div><p>${task[0]} · ${Math.min(task[1](),task[2])}/${task[2]}</p>${task[1]()>=task[2]?btn('claim','Nhận thưởng'):''}</div>`:'<h3>Hoàn thành mọi nhiệm vụ!</h3>'}
 <div class="panel"><h3>Nhật ký</h3><p>${p.trips} chuyến lặn · ${p.catches} lần bắt thành công</p><p>${p.sold} suất đã bán · ${p.chests} rương đã mở</p><p>${p.bosses.filter(Boolean).length}/3 boss · ${p.cooked.filter(Boolean).length}/12 món</p></div>${btn('map','Mở bản đồ','secondary')}`,'profile')
}
function keys(){
 show('Chìa khóa & rương','s12',`<div class="panel center">${img('s12','bigpic')}<h3>Bạn có ${p.keys} chìa khóa</h3><p>Mỗi chuyến có 1 rương. Dùng 1 chìa dưới nước để nhận ${40+p.zone*25} xu tại ${zones[p.zone]}.</p></div><p>Bán thêm ${3-p.sold%3} suất để nhận 1 chìa miễn phí. Rương không chiếm chỗ trong túi lưới.</p>${p.keys?btn('start','Lặn tìm rương'):btn('cafe','Vào quán ăn')}`,'keys')
}
function settings(){
 show('Cài đặt','s1',`<h3>Bếp Bên Vịnh</h3><p class="muted small">${canSave?'Tiến độ tự lưu trên trình duyệt này sau mỗi thao tác và khi kết thúc chuyến lặn.':'Trình duyệt đang chặn lưu tiến độ. Dữ liệu chỉ giữ trong phiên này.'}</p>`+
 btn('guide','Cách chơi','secondary')+btn('motion','Chuyển động nền · '+(p.motion?'Bật':'Tắt'),'secondary')+btn('profile','Nhiệm vụ và thành tích','secondary')+btn('reset','Chơi lại từ đầu','link'),'settings')
}
function guide(){
 show('Cách chơi','s13',`<div class="panel"><h3>1. Xem đơn</h3><p>Chạm bong bóng trên quán. Đúng món được thêm 20 xu, món khác vẫn bán được ở Quán ăn.</p></div>
 <div class="panel"><h3>2. Đi lặn</h3><p>Chạm sinh vật để bơi tới bắt. Với cá lớn và boss, nhấn Kéo khi vạch trắng nằm trong vùng xanh. Chạm rương để dùng chìa khóa.</p></div>
 <div class="panel"><h3>3. Lên bờ</h3><p>Hết khí, bạn tự về bến và giữ toàn bộ nguyên liệu. Nấu món, nâng bình khí và tích XP để mở vùng mới.</p></div>${btn('close','Đã hiểu')}`,'guide')
}


function startDive(target=order()){
 closeSheet();$('notify').classList.remove('on')
 dive={t:air(),bag:[],opened:false,gain:0,oldLevel:level(),oldXP:p.xp,busy:0,target}
 game.classList.add('diving');$('diveUI').hidden=false;hero.style.left='48%';hero.style.top='39%'
 $('pool').innerHTML='';shoal=[];chest()
 let b=p.zone*4
 addFish(b,28,29,7.7,13,2.2);addFish(b+1,74,32,8.5,13,2.6,true)
 addFish(b+2,23,53,12,6,3.15,true);addFish(b+3,76,55,14,6,2.5)
 addFish(b,53,73,7.5,12,2.75,true);addFish(b+1,18,76,8,9,2)
 $('diveUI').innerHTML=`<div class="meters"><span id="oxygen"></span>${bar(100,'oxygenBar')}${img('s14')}<span id="count"></span>${icon('key')}<span id="numkeys"></span><button class="square hud" data-do="pause" aria-label="Tạm dừng">${icon('pause')}</button></div><div class="target" id="target"></div><div class="diveFt"><span id="hint"></span>${btn('return','Lên bờ')}</div>`
 labelFish();positionFish();refreshDive();prev=performance.now()
}
function acquired(i){return p.items[i]+dive.bag.filter(n=>n===i).length}
function refreshDive(){
 const need=needs(dive.target).filter(i=>!acquired(i))
 $('count').textContent=dive.bag.length+'/'+cap();$('numkeys').textContent=p.keys
 $('target').innerHTML=need.length?'Cần bắt '+need.map(n=>fish(n)+species[n]).join(' và '):img('d'+dive.target)+'Đã đủ nguyên liệu!'
 $('hint').textContent=dive.bag.length>=cap()?'Túi đã đầy. Có thể mở rương rồi lên bờ.':need.length?'Chạm cá hoặc tôm để bắt.':'Bắt thêm hoặc lên bờ nấu món.'
 if(p.zone>0&&need.length&&dive.bag.length<cap())$('hint').textContent='Chạm sinh vật để bắt.'
 updateTime()
 for(const f of shoal)if(f.id%4<2)f.el.lastElementChild.hidden=!need.includes(f.id)
}
function updateTime(){
 const sec=Math.ceil(dive.t)
 $('oxygen').textContent='O₂ '+sec+'s'
 $('oxygen').style.color=sec<=10?'#ffad8e':'white'
 $('oxygenBar').style.setProperty('--fill',dive.t/air()*100+'%')
 if(duel)$('duelTime').textContent=sec+'s'
}
function swimTo(x,y){
 hero.classList.toggle('left',x<50)
 hero.style.left=x+(x<50?10:-10)+'%';hero.style.top=y+'%'
}
function catchFish(i,el){
 let f=shoal.find(a=>a.el===el)
 if(!dive||!f||f.born||duel||dive.busy>clock)return
 if(dive.bag.length>=cap()){notify('Túi đã đầy. Hãy lên bờ!');return}
 swimTo(f.cx,f.cy)
 if(i%4>=2){
 dive.busy=clock+.3
 beginDuel(f)
 }else{collect(f)}
}
function collect(f){
 const i=f.id,xp=[3,3,8,15][i%4]
 dive.bag.push(i);dive.gain+=xp
 const puff=document.createElement('div')
 puff.className='pop';puff.style.left=Math.max(22,Math.min(78,f.cx))+'%';puff.style.top=f.cy+'%';puff.textContent=species[i]+' +'+xp+' XP'
 $('sea').appendChild(puff);setTimeout(()=>puff.remove(),1150)
 f.born=clock+([3.4,3.4,7,999][i%4]);f.el.hidden=true
 refreshDive()
 if(dive.bag.length===cap())notify('Đầy túi! Lên bờ để nấu món.')
}
function openChest(){
 if(!dive){keys();return}
 if(dive.opened)return
 if(!p.keys){notify('Hết chìa! Bán thêm '+(3-p.sold%3)+' suất để nhận chìa.');return}
 show('Kho báu','s12',`<div class="center">${img('s12','bigpic')}<h3>Đổi 1 chìa lấy ${money(40+p.zone*25)}</h3></div><p>Bạn còn ${p.keys} chìa. Đồng hồ đang tạm dừng.</p>${btn('open','Mở rương')}${btn('close','Để sau','secondary')}`,'chest')
}
function beginDuel(f){
 const boss=f.id%4===3
 duel={f,boss,hits:0,miss:0,goal:boss?3:2,width:(boss?24:32)+p.up[2]*3,center:boss?62:46,t:0,pos:0,speed:(boss?83:63)+p.zone*6,wait:0,playing:!p.guide}
 $('battle').hidden=false
 $('battle').innerHTML=`<div class="battlebox"><div class="battleinfo"><span>${boss?'BOSS':'CỠ LỚN'}</span><b>O₂ <span id="duelTime"></span></b></div>
 ${fish(f.id)}<h2>${species[f.id]}</h2><p id="duelText">Nhấn Kéo khi vạch trắng vào vùng xanh.</p>
 <div class="track"><div id="green"></div><div id="cursor"></div></div><div class="battleinfo"><b id="hits">Trúng 0/${duel.goal}</b><b id="miss">Trượt 0/3</b></div>
 ${btn('pull',p.guide?'Bắt đầu thử thách':'KÉO!')}<button data-do="escape">Thả đi</button></div>`
 if(p.guide)$('duelText').textContent='Nhấn Kéo khi vạch trắng vào vùng xanh. Trượt 3 lần, cá sẽ thoát. Khí đang tạm dừng.'
 duelDraw(0);updateTime()
}
function duelDraw(dt){
 let d=duel
 d.t+=dt;d.pos=100-Math.abs((d.t*d.speed)%200-100)
 $('green').style.left=d.center-d.width/2+'%';$('green').style.width=d.width+'%'
 $('cursor').style.left=d.pos+'%'
}
function pull(){
 let d=duel
 if(!d)return
 if(!d.playing){p.guide=false;d.playing=true;$('duelText').textContent='Nhấn Kéo khi vạch trắng vào vùng xanh.';document.querySelector('[data-do="pull"]').textContent='KÉO!';return}
 if(clock<d.wait)return
 d.wait=clock+.27
 const hit=Math.abs(d.pos-d.center)<=d.width/2
 if(hit)d.hits++;else d.miss++
 if(d.hits>=d.goal||d.miss>=3){endDuel(hit);return}
 $('hits').textContent='Trúng '+d.hits+'/'+d.goal;$('miss').textContent='Trượt '+d.miss+'/3'
 $('duelText').textContent=hit?'Trúng rồi! Kéo thêm '+(d.goal-d.hits)+' lần.':'Trượt rồi! Canh vạch vào vùng xanh.'
 if(hit){d.center=d.center>50?28:71;duelDraw(0)}
}
function endDuel(ok){
 const f=duel.f;duel=null;$('battle').hidden=true
 if(ok)collect(f)
 else{f.el.hidden=true;f.born=clock+3;notify('Cá đã bơi đi. Có thể thử lại sau ít giây.')}
}
function pause(){
 if(!dive)return
 show('Tạm dừng','s15',`<p>${zones[p.zone]} · Còn ${Math.ceil(dive.t)} giây</p><p>Túi ${dive.bag.length}/${cap()} · Đã kiếm ${dive.gain} XP.</p>${btn('close','Tiếp tục')}${btn('return','Lên bờ','secondary')}`,'pause')
}
function finish(timeout=false){
 if(!dive)return
 const d=dive
 p.trips++;p.catches+=d.bag.length;p.xp+=d.gain
 d.bag.forEach(n=>{p.items[n]++;if(n%4===3)p.bosses[area(n)]=true})
 let meal=ready(d.target)?d.target:order()
 let unlocked=zones.filter((_,i)=>d.oldLevel<unlock[i]&&level()>=unlock[i])
 const counts=[...new Set(d.bag)].map(n=>`<div class="cell">${fish(n)}<b>${species[n]} ×${d.bag.filter(i=>n===i).length}</b></div>`).join('')
 lobby()
 show(timeout?'Hết khí · Đã về bến':'Chuyến lặn hoàn tất','s1',`
 <div class="barline"><h3>+${d.gain} XP · Cấp ${level()}</h3><b>${d.bag.length}/${cap()} nguyên liệu</b></div>
 ${counts?`<div class="shelf">${counts}</div><small class="good">Đã cất toàn bộ nguyên liệu vào kho.</small>`:'<p>Chưa có nguyên liệu. Chạm vào từng sinh vật để bắt.</p>'}
 ${d.opened?`<p>Mở rương · +${money(40+p.zone*25)}</p>`:''}
 ${unlocked.length?`<div class="panel hl">Vừa mở ${unlocked.join(', ')} và ${unlocked.length*4} công thức mới!${btn('map','Chọn vùng mới','secondary')}</div>`:''}
 ${ready(meal)?btn('cook-'+meal,'Nấu '+dishes[meal].toLowerCase()+' · '+price(meal)+' xu'):cookable().length?btn('cafe','Vào quán nấu món'):btn('start','Lặn tiếp')}
 ${btn('close','Về bến','secondary')}`,'summary')
}
function tick(ms){
 const dt=prev?Math.max(0,(ms-prev)/1000):0;prev=ms
 if(!panel&&!document.hidden&&(!duel||duel.playing)){
 clock+=dt
 if(dive){
 dive.t=Math.max(0,dive.t-dt)
 if(dive.t<=0)finish(true)
 else{
 updateTime()
 if(duel)duelDraw(dt)
 shoal.forEach(f=>{if(f.born&&clock>=f.born){f.born=0;f.el.hidden=false}})
 }
 }
 if(!duel)positionFish()
 }
 requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{prev=performance.now();if(document.hidden&&dive&&!panel)pause()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(panel)closeSheet();else if(dive)pause();else settings()}
 if(e.code==='Space'&&duel&&!panel){e.preventDefault();if(!e.repeat)pull()}
})
$('game').addEventListener('click',e=>{
 let el=e.target.closest('[data-do]')
 if(e.target===$('veil')){closeSheet();return}
 if(!el||el.disabled||panel&&!el.closest('#sheet')||!panel&&duel&&!el.closest('#battle'))return
 const a=el.dataset.do.split('-')[0],i=Number(el.dataset.do.slice(a.length+1))
 switch(a){
 case 'close':closeSheet();break
 case 'start':startDive();break
 case 'cafe':cafe();break
 case 'book':book();break
 case 'bag':bag();break
 case 'gear':gearPage();break
 case 'map':mapPage();break
 case 'keys':keys();break
 case 'settings':settings();break
 case 'motion':p.motion=!p.motion;front();settings();break
 case 'look':if(i>=0)detail(i);else notify('Cá cảnh ở bến · Chọn Lặn biển để tìm nguyên liệu.');break
 case 'guide':guide();break
 case 'reset':show('Chơi lại từ đầu','s1','<p>Toàn bộ xu, cấp độ và món đã mở trên thiết bị này sẽ bị xóa. Bạn muốn bắt đầu lại?</p>'+btn('close','Giữ tiến độ')+btn('clear','Xóa tiến độ','secondary'),'reset');break
 case 'clear':if(panel==='reset'){p=init();closeSheet();lobby()}break
 case 'profile':profile();break
 case 'claim':{const t=tasks[p.goal];if(t&&t[1]()>=t[2]){p.gold+=t[3];p.goal++;front();profile();notify('Đã nhận '+t[3]+' xu!')}}break
 case 'zone':if(level()>=unlock[i]){p.zone=i;closeSheet();lobby();notify(zones[i])}break
 case 'hunt':if(level()>=unlock[area(i)]){p.zone=area(i);front();startDive(i)}break
 case 'detail':detail(i);break
 case 'buy':buy(i);break
 case 'cook':cook(i);break
 case 'catch':catchFish(i,el);break
 case 'chest':openChest();break
 case 'open':if(panel==='chest'&&dive&&!dive.opened&&p.keys){p.keys--;let n=40+p.zone*25;p.gold+=n;p.chests++;dive.opened=true;closeSheet();swimTo(84,78);chest();refreshDive();save();notify('Kho báu +'+n+' xu!')}break
 case 'pull':pull();break
 case 'escape':endDuel(false);break
 case 'pause':pause();break
 case 'return':finish();break
 }
})
lobby();requestAnimationFrame(tick)

