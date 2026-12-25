const pics=Array.from({length:29},(_,id)=>'pics/'+id+'.webp')
const $=q=>document.querySelector(q)
$('.ticker div').innerHTML=('ПАРНИ, ДАВАЙТЕ СОБЕРЁМСЯ В ПЯТНИЦУ<b>✳</b>НАМ НУЖЕН ДВАДЦАТЫЙ АЛЬБОМ<b>✳</b>БАЙКЕРЫ ОПЯТЬ НАМУСОРИЛИ<b>✳</b>КАЛЬЯНЫ СВОИ РАЗДУЛИ<b>✳</b>КОВРЫ КТО ПЫЛЕСОСИТ?<b>✳</b>').repeat(4)
let audio,on=false,timer,n=0
function bass(){
 if(!on)return
 const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
 osc.frequency.setValueAtTime(185,t)
 osc.frequency.exponentialRampToValueAtTime(48,t+.17)
 gain.gain.setValueAtTime(.24,t)
 gain.gain.exponentialRampToValueAtTime(.001,t+.85)
 osc.connect(gain).connect(audio.destination)
 osc.start();osc.stop(t+.9)
}
$('#sound').onclick=e=>{
 audio??=new AudioContext()
 audio.resume()
 on=!on
 e.currentTarget.textContent='◀)) ЗВУК '+(on?'ВКЛ':'ВЫКЛ')
 bass()
}
$('#hit').onclick=()=>{
 bass()
 const talk=$('.talk')
 talk.textContent=['САНЯ, ДОМЕН ТРЯСЁТСЯ!','КОВЁР ВЫТРЯХНУТ','БАЙКЕРЫ ЗАГЛУШИЛИ МОТОРЫ','СНИЗУ ПРОСЯТ ССЫЛКУ','S&F'][n++%5]
 burst()
 talk.hidden=false
 $('.hero').classList.add('loud')
 clearTimeout(timer)
 timer=setTimeout(()=>{talk.hidden=true;$('.hero').classList.remove('loud')},1900)
}
const order=[1,6,12,15,0,3,8,14,4,9,11,2,13,5,10,7,...Array.from({length:13},(_,i)=>i+16)]
const modal=$('dialog')
let current=0
function show(index){
 current=(index+order.length)%order.length
 const id=order[current]
 $('dialog img').src=pics[id]
 $('dialog img').alt='ОБЪЕКТ'
 $('dialog span').textContent=(current+1)+' / 29'
 if(!modal.open)modal.showModal()
}
$('#album').onclick=()=>show(0)
$('#close').onclick=()=>modal.close()
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
modal.onkeydown=e=>{
 if(e.key==='ArrowRight')show(current+1)
 if(e.key==='ArrowLeft')show(current-1)
}
modal.onclick=e=>{if(e.target===modal)modal.close()}

const songs=[
['Бобры, бобры, вы моя мечта','Бобров позвали на бэк-вокал. За ночь они построили плотину из акустических панелей.',1],
['Папин кадиллак','Папа разрешил взять машину до десяти. В 09:58 мы уточнили, до десяти какого дня.',15],
['Два парня в походе','Взяли палатку, гитару, пульт и два монитора. Третий день ходят по студии и ищут удлинитель.',8],
['Колыбельная для Феди','Федя уснул на диване. Одну руку положил под голову. Вторую пришлось оставить в коридоре.',4],
['Ковры','Вытряхнули ковёр после байкеров. Нашли ключ на 13, полкило табака и педаль, которую два года считали украденной.',3],
['Медвежиха 1.0','Файл называется 1.0. Остальные версии у Жени в телеге под названием «вот этот точно».',12],
['Доширак','На еду скинулись по сотке. На домен Саня почему-то нашёл деньги сразу.',6],
['Плотина','Бобры вернулись за гонораром. Пришлось отдать ещё две панели.',21],
['В садах на Смолино','15 минут 39 секунд. Первые четырнадцать сосед заводит триммер.',14],
['За баней','Сорок минут искали, куда делся вокалист. Название треку дали уже по факту.',0],
['Яблочный пирог','Мама просила вернуть противень. Он с марта под малым барабаном. Без него уже не тот звук.',11],
['Летом в деревне','В три ночи дед пришёл узнать, долго ли ещё. На записи это единственная разборчивая фраза.',10],
['Палатки на болоте','Бобры прислали фото с объекта. Теперь понятно, куда ушли панели.',24],
['Перловка — стиралка судьбы','Стирали чехлы с дивана. Из-за дисбаланса машинка прошла в соседнюю комнату и там дописала соло.',2],
['Гена','Гена, если ты это читаешь, у нас до сих пор пишется твоя дорожка.',20],
['Тургояк','Эхо с другого берега получилось лучше. Оставили его, наш вокал убрали.',9],
['Пастух неудачник','Создал чат на восемь человек. Предложил собраться в пятницу. Семь просмотров.',23],
['Вихрь преисподней','Так звучит пылесос, когда добирается до угля от кальяна.',25],
['Этим летом','В пятницу точно запишем. Каким летом, решим в пятницу.',5],
['Юрий курит 2','На первом дубле Юра вышел покурить. На втором мы уже записывали его партию сами.',7]]
let picked=0
function selectSong(i){
 picked=i
 const [title,story]=songs[i]
 $('#num').textContent='ХИТ № '+String(i+1).padStart(2,'0')+' / 20'
 $('h3').textContent=title
 $('#story').textContent=story
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches) $('.display').animate([{transform:'translateY(3px)',filter:'brightness(1.6)'},{transform:'none',filter:'none'}],220)
 Array.from($('#tracks').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
songs.forEach(([title],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>'+String(i+1).padStart(2,'0')+' ▪</small>'+title
 b.onclick=()=>{selectSong(i);bass();if($('.display').getBoundingClientRect().top<0) $('.display').scrollIntoView({block:'start'})}
 $('#tracks').append(b)
})
$('#shuffle').onclick=()=>selectSong((picked+1+Math.floor(Math.random()*19))%20)
selectSong(0)

$('.stamp').style.clipPath='polygon('+Array.from({length:44},(_,i)=>{
 const a=i*Math.PI/22,r=i%2?44:50
 return (50+Math.sin(a)*r)+'% '+(50+Math.cos(a)*r)+'%'
}).join(',')+')'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),sparks=[]
hero.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=hero.getBoundingClientRect()
 hero.style.setProperty('--rx',(e.clientY-r.top-r.height/2)*-26/r.height+'deg')
 hero.style.setProperty('--ry',(e.clientX/r.width-.5)*32+'deg')
}
function resize(){canvas.width=hero.clientWidth;canvas.height=hero.clientHeight}
new ResizeObserver(resize).observe(hero)
resize()
function burst(){
 $('#hit em').textContent='×'+n
 if(reduced.matches)return
 const d=$('.deck').getBoundingClientRect(),r=hero.getBoundingClientRect()
 for(let i=0;i<155;i++){
  const a=Math.random()*6.28,v=(.35+Math.random())*d.width*.023
  sparks.push([d.left-r.left+d.width/2,d.top-r.top+d.height/2,Math.cos(a)*v,Math.sin(a)*v,1])
 }
}
let last=0
function paint(t){
 requestAnimationFrame(paint)
 if(t-last<16||document.hidden||hero.getBoundingClientRect().bottom<0)return
 const dt=Math.min(2,(t-last)/16.7);last=t
 const w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 if(reduced.matches)return
 if(sparks.length<140)sparks.push([Math.random()*w,h,.6+Math.random(),-1-Math.random()*3,1])
 ctx.globalCompositeOperation='lighter'
 for(let i=sparks.length-1;i>=0;i--){
  const p=sparks[i]
  ctx.globalAlpha=p[4]
  ctx.strokeStyle=i%3?'#ff5722':'#ffb84d';ctx.lineWidth=i%2?2:1
  ctx.beginPath();ctx.moveTo(p[0],p[1])
  p[0]+=p[2]*dt;p[1]+=p[3]*dt
  ctx.lineTo(p[0]+p[2],p[1]+p[3]);ctx.stroke()
  p[4]-=dt*(Math.abs(p[2])>2?.014:.004)
  if(p[4]<=0||p[1]<0||p[0]>w)sparks.splice(i,1)
 }
}
requestAnimationFrame(paint)

const masks={
6:'M0 198L9 188 29 182Q25 153 54 132L72 126 71 105 75 88Q79 43 126 40Q172 39 178 86L161 134Q184 141 185 169L215 176 240 211V320H0Z',
1:'M0 278L15 262 12 232 26 185Q46 148 71 170L76 84 88 85 105 133 116 169 130 143 134 103 143 103 150 141 163 162 185 100 198 103 196 151 222 176 240 186 240 216 224 224 230 320H0Z',
4:'M88 320L91 208 82 186 78 178 69 173Q-8 188 10 136L25 106 51 91 64 106 58 111 32 111 35 151 64 149Q80 140 95 147L109 140 102 104Q104 76 124 79Q151 82 138 139L153 146Q165 139 188 148L211 152 196 119 170 114 177 99 205 111Q266 183 181 173L163 195 157 230 166 320Z',
0:'M108 184L119 157 140 136 135 109Q145 79 164 105L165 118 185 126 222 164 222 179 193 189 184 187 183 320H147L129 267 130 194Z',
9:'M83 412L103 296 106 240 102 205 116 185 113 171Q93 171 84 141L76 137 76 126Q58 93 98 80Q135 74 141 113L142 134 143 151 161 161Q200 164 210 227L212 289 201 410Z',
11:'M46 0H105L114 10 110 48 157 77 216 55 224 65 173 100Q186 168 149 169L121 262 37 217 32 188 38 162 31 137 59 78 77 64 60 40Z',
12:'M0 320V221Q4 204 32 201L53 91Q71 13 138 41Q183 48 186 138L205 193Q240 201 240 222V320Z',
14:'M19 320L39 277 89 249 125 210 120 181 105 167 94 114Q95 58 153 55Q217 30 226 114L229 168 218 207 240 238V320Z',
8:'M0 0H78L88 24 72 86 78 114 94 52Q110 20 145 44L141 85 149 134 145 177 179 187 162 202 84 211 139 239 148 255 83 265 76 320H0Z',
15:'M39 72L67 28 86 24 83 9 97 5 103 14 101 29 129 52 139 49 159 75Q197 68 194 109Q172 150 135 111L127 96Q124 133 65 121Q38 127 39 72Z'}
function cut(id,box,stroke=6){
 const key='mask'+id+'_'+stroke
 return '<svg viewBox="'+box+'" aria-hidden="true"><defs><path id="'+key+'" d="'+masks[id]+'"/><clipPath id="clip'+key+'"><use href="#'+key+'"/></clipPath></defs><use href="#'+key+'" stroke="white" stroke-width="'+stroke+'" stroke-linejoin="round"/><image width="240" height="'+(id===15?135:id===9?427:320)+'" href="'+pics[id]+'" preserveAspectRatio="none" clip-path="url(#clip'+key+')"/></svg>'
}
$('.sanya').innerHTML=cut(6,'-12 31 264 264',3)
const wall=$('.wall')
let z=20
const layout=[
[0,0,3,24,-12,'97 86 137 205'],[1,15,1,32,7,'-5 78 250 239'],[11,38,0,29,-9,'23 -4 210 265'],[14,55,4,27,6,'12 35 236 290'],[9,77,2,19,8,'60 68 164 355'],
[12,-3,26,28,-7,'-6 24 252 292'],[4,15,27,32,6,'-6 73 252 226'],[6,37,22,32,-6,'-6 29 252 290'],[8,62,28,23,9,'-6 -6 191 300'],[15,71,38,29,-10,'32 0 170 140']]
for(const [id,x,y,w,angle,box] of layout){
 const el=document.createElement('button')
 el.className='sticker'
 el.setAttribute('aria-label','Открыть фото '+(order.indexOf(id)+1))
 el.innerHTML=cut(id,box)
 el.style.cssText='left:'+x+'%;top:'+y+'vw;width:'+w+'%;--angle:'+angle+'deg'
 wall.append(el)
 let drag,moved=false
 el.onpointerdown=e=>{
  moved=false
  el.style.zIndex=++z
  drag=[e.clientX,e.clientY,el.offsetLeft,el.offsetTop]
  if(el.hasPointerCapture(e.pointerId)||e.isTrusted)el.setPointerCapture(e.pointerId)
 }
 el.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.hypot(dx,dy)<6&&!moved)return
  moved=true
  el.style.left=Math.max(0,Math.min(wall.clientWidth-el.offsetWidth,drag[2]+dx))+'px'
  el.style.top=Math.max(0,Math.min(wall.clientHeight-el.offsetHeight,drag[3]+dy))+'px'
 }
 el.onlostpointercapture=()=>drag=null
 el.onclick=e=>{if(!moved||!e.detail)show(order.indexOf(id))}
}
for(const [word,x,y,angle] of [['04:37',2,14,-10],['174',48,13,12],['ДОМЕН ЕСТЬ.',69,31,-8],['ЗАПИСЬ НЕ ШЛА.',34,56,6]]){
 const tag=document.createElement('span')
 tag.textContent=word
 tag.style.cssText='left:'+x+'%;top:'+y+'vw;transform:rotate('+angle+'deg)'
 wall.append(tag)
}


const reveal=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 reveal.disconnect()
 if(reduced.matches)return
 document.querySelectorAll('.sticker').forEach((el,i)=>el.animate([
 {translate:'0 18vw',rotate:'30deg',scale:.2,opacity:0},
 {translate:'0 -2vw',rotate:'-6deg',scale:1.1,opacity:1,offset:.78},
 {translate:'0 0',rotate:'0deg',scale:1,opacity:1}
 ],{duration:480,delay:i*55,fill:'backwards'}))
})
reveal.observe(wall)

