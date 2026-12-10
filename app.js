const Q=`За одной из этих дверей тебя ждёт наш вечер. Какую откроешь?|I|II|III
Какое сочетание цветов притягивает твой взгляд?|Бордовый и золотой|Зелёный и коричневый|Синий и кремовый
Какой вид из окна своего дома хотел бы увидеть?|Озеро среди гор|Лес и тихий пруд|Крыши вечернего города
С какого напитка начнём наш вечер?|Горячий шоколад|Цитрусовый лимонад|Ягодный коктейль|На усмотрение шефа
Какой предмет ты бы забрал из антикварной лавки?|Шахматная фигура|Старинное зеркало|Книга рецептов
Какое меню ты бы доверил шеф-повару?|Знакомые с детства блюда в необычном исполнении|Сытная еда без лишних церемоний|Необычные сочетания и ресторанная подача
Какая погода особенно располагает остаться дома?|Тихий снегопад|Солнечная погода|Дождь за окном
Какой аромат заставит тебя заглянуть на кухню?|Выпечка и шоколад|Жареное мясо и лук|Чеснок и ароматные травы
Если бы наш столик можно было перенести куда угодно, где бы мы поужинали?|В купе поезда среди снежных гор|В домике на дереве|На крыше с видом на Париж
Если бы тебе подарили один из этих домов, какой бы ты выбрал?|Уютный дом с камином|Уединённый дом с большой гостиной|Дом с просторной кухней
Какое сочетание продуктов кажется тебе интереснее?|Шоколад и карамель|Мясо и жареный лук|Сыр и клубника
Выбери карту с предсказанием на вечер|I|II|III
Какой десерт ты бы заказал?|Шоколадный торт|Имбирное печенье|Крем-брюле
Как выглядит твой идеальный вечер дома?|Плед, приглушённый свет и любимый фильм|Диван, вкусняшки и никаких обязанностей|Вкусный ужин и неспешный вечер вдвоём
Какую способность ты хотел бы получить на один день?|Останавливать время в самые приятные моменты|Получать всё необходимое, не вставая с дивана|Создавать идеальные вещи с первой попытки
Перед тобой три шкатулки. Какую откроешь?|I|II|III
Какая жизненная философия тебе ближе?|Не стоит забывать о простых радостях, даже когда становишься взрослым|Неважно, что думают окружающие. Главное — быть собой|Даже из самых простых вещей можно создать нечто удивительное
Какую картину ты бы повесил дома?|Старинный пейзаж|Забавный портрет|Натюрморт
Какое слово тебе сейчас ближе?|Тепло|Свобода|Удовольствие
Выбери сервировку нашего столика|Праздничная|Домашняя|Ресторанная
Какой свет создаёт для тебя самую приятную атмосферу?|Тёплые гирлянды|Пламя костра|Мерцание свечей
Какой формат ужина тебе ближе?|Большой праздничный стол с множеством угощений|Любимые горячие закуски, которые можно есть руками|Несколько небольших блюд, поданных по очереди
Какое правило вводим на сегодняшний вечер?|Забываем о времени|Никуда не выходим|Ни в чём вкусном себе не отказываем
Как планируешь расплачиваться за ужин?|Комплиментами шеф-повару|Объятиями и поцелуями|Готов обсудить условия после дегустации
Все пожелания приняты. Последнее решение за тобой|Оставить программу, составленную по моим ответам|Полностью довериться судьбе`.split('\n').map(x=>x.split('|'))
const pictures={0:'a0',2:'a1',4:'a2',12:'a3',15:'a4',3:'b0',5:'b1',6:'b2',7:'b3',9:'b4',10:'c0',17:'c1',19:'c2',20:'c3',21:'c4'}
const weights=[2,2,2,0,2,3,2,3,2,2,3,1,3,0,0,2,2,2,2,2,2,3,0,0]
const codes=['042','317','586'],fortune=['Сегодня одно знакомое с детства чудо вернётся к тебе за ужином.','Сегодня можно забыть о приличиях. Последний кусочек достанется тебе.','Сегодня тебя удивит сочетание двух вещей, которые ты и не думал соединять.']
const pick=a=>a[Math.floor(Math.random()*a.length)]
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fresh(){return {version:2,i:-2,a:[],order:Q.map((q,i)=>{let a=q.slice(1).map((_,j)=>j);return i===24?a:i===3?[...shuffle([0,1,2]),3]:shuffle(a)}),result:null,accepted:false}}
let s=fresh()
try{s=JSON.parse(localStorage.getItem('dinner-v1'))||s}catch{}
if(!s.version){
 s.version=2
 if(!s.accepted){
  if(s.i>8){s.resume=s.i;s.i=8}
  s.a[8]=null;s.result=null
 }
}
function score(a){if(a[24]===1)return pick([0,1,2]);let t=[0,0,0];weights.forEach((w,i)=>{if(w)t[a[i]]+=w});return pick([0,1,2].filter(j=>t[j]===Math.max(...t)))}
const app=document.getElementById('app'),brand='<div class="brand"><small>Пивной ресторан</small><b>«На кухне»</b></div><div class="rule">── ✧ ──</div>',button=(id,t,c='primary')=>'<button class="'+c+'" data-act="'+id+'">'+t+'</button>'
const answer=i=>Q[i][1+s.a[i]],number=()=>'№ BC — '+codes[s.result],rows=()=>[['Гостей','Двое'],['Дата','13 декабря'],['Время','20:00'],['Место','Пивной ресторан «На кухне»'],['Меню','Секретное дегустационное'],['Оплата',answer(23)]]
function art(i,j){
 if(i===8)return '<span class="photo destination" style="background-position:'+j*50+'% center"></span>'
 let f=pictures[i]
 if(f&&j<3)return '<span class="photo" style="background-image:url('+f[0]+'.jpg);background-position:'+j*50+'% '+Number(f[1])*25+'%"></span>'
 if(i===1)return '<span class="swatch" style="background:linear-gradient(90deg,'+['#721932 50%,#d1a342','#334d33 50%,#794923','#243e68 50%,#fff5cf'][j]+' 50%)"></span>'
 if(i===11)return '<span class="card">'+(s.a[i]===j?'✷':'☽')+'</span>'
 let icon=({18:['✧','✧','✧'],24:['✉','⚄']})[i]
 return icon?'<span class="symbol">'+icon[j]+'</span>':''
}
function quiz(i){
 let a=s.a[i],compact=[0,11,15].includes(i),photo=pictures[i]||i===11||i===8
 return brand+'<small>Вопрос '+(i+1)+' из 25</small><div class="track"><div style="width:'+(i+1)*4+'%"></div></div><h1>'+Q[i][0]+'</h1>'+(i===11?'<em>Доверься интуиции.</em>':'')+'<div class="choices '+(photo?'photos ':'')+(i===8?'places ':'')+(compact?'compact':'')+'">'+s.order[i].map((j,k)=>'<button class="choice" '+(i===3&&j===3?'style="grid-column:1/-1" ':'')+'data-act="opt'+j+'" aria-pressed="'+(a===j)+'" '+(compact?'aria-label="'+(i===0?['Дубовая дверь','Зелёная дверь','Синяя дверь']:i===15?['Бордовая шкатулка','Деревянная шкатулка','Синяя шкатулка']:['Первая карта','Вторая карта','Третья карта'])[i===11?k:j]+'"':'')+'>'+art(i,j)+(compact?['I','II','III'][k]:Q[i][j+1])+'</button>').join('')+'</div>'+(i===11&&a!=null?'<p role="status"><em>'+fortune[a]+'</em></p>':'')+'<div class="nav">'+button('back','← Назад','')+(a!=null?button('next',i===24?'Получить билет':'Дальше →'):'')+'</div>'
}
function ticket(){return brand+'<small>'+(s.accepted?'Приглашение принято':'Бронирование подготовлено')+'</small><h1>Твой вечер ждёт тебя.</h1>'+rows().map(([k,v])=>'<div class="row"><span>'+k+'</span><span>'+v+'</span></div>').join('')+'<div class="bars"></div>'+number()+'<p><em>Единственная просьба — приходи голодным.</em></p>'+(s.accepted?'<p class="note">Отправь мне номер брони и свои пожелания, чтобы я подготовила вечер. Выбери наш чат и нажми «Отправить».</p>'+button('share','Поделиться ответом')+button('copy','Скопировать ответ','secondary')+button('save','Сохранить билет','secondary')+'<p id="status" role="status"></p><div id="fallback"></div>'+button('reset','Пройти заново','note'):button('accept','Принимаю приглашение')+'<br>'+button('back','← Изменить ответы','note'))}
function render(){
 try{localStorage.setItem('dinner-v1',JSON.stringify(s))}catch{}
 let i=s.i
 app.innerHTML=i===-2?'<section class="cover"><small>Лично в руки · Для тебя</small><h1>Приглашение на вечерний стендап</h1><button data-act="open"><img src="letter.jpg" alt="Конверт с сургучной печатью">Коснись печати, чтобы открыть письмо</button></section>':'<section class="paper '+(i===25?'ticket':'')+'">'+(i===-1?brand+'<h1>У меня для тебя сюрприз.</h1><p>Ответь на 25 вопросов, и я составлю программу вечера по твоему вкусу. Что именно тебя ждёт, узнаешь за ужином.</p><em>С любовью, твой шеф-повар</em><p>'+button('next','Выбрать свой вечер')+'</p>'+button('back','К конверту','note'):i===25?ticket():quiz(i))+'</section>'
 let title=app.querySelector('h1');title.tabIndex=-1;title.focus({preventScroll:true});window.scrollTo(0,0)
}
function message(){return ['Принимаю приглашение! ♥',number(),'Аперитив — '+answer(3),'Правило вечера — '+answer(22),'Оплата — '+answer(23),'Программа — '+answer(24),'До встречи 13 декабря на кухне в 20:00!'].join('\n')}
async function share(copy){
 let text=message(),status=document.getElementById('status')
 try{if(!copy&&navigator.share){await navigator.share({text});return}
 await navigator.clipboard.writeText(text);status.textContent='Ответ скопирован. Вставь его в наш чат и отправь.'}
 catch(e){if(e.name==='AbortError')return;status.textContent='Скопируй ответ и отправь его в наш чат.';let box=document.createElement('textarea');box.rows=7;box.value=text;box.readOnly=true;document.getElementById('fallback').replaceChildren(box);box.select()}
}
function save(){
 let c=document.createElement('canvas');c.width=1000;c.height=1370;let g=c.getContext('2d')
 g.fillStyle='#f6e5c4';g.fillRect(0,0,1000,1370);g.strokeStyle='#946d40';for(let d of [28,37])g.strokeRect(d,d,1000-2*d,1370-2*d)
 g.fillStyle='#68182d';g.textAlign='center'
 function line(t,y,size,style=''){g.font=style+' '+size+'px Georgia';g.fillText(t,500,y,850)}
 line('П И В Н О Й   Р Е С Т О Р А Н',128,25);line('«На кухне»',212,76,'italic');line('✧',275,40);line('Приглашение принято',354,54)
 rows().forEach(([k,v],i)=>{line(k,438+i*112,25);line(v,481+i*112,37)})
 for(let x=130;x<866;x+=26)for(let [o,w] of [[0,2],[6,5],[14,1],[20,4]])g.fillRect(x+o,1080,w,76)
 line(number(),1212,40);line('Единственная просьба — приходи голодным.',1290,34,'italic')
 let a=document.createElement('a');a.href=c.toDataURL();a.download='dinner-'+codes[s.result]+'.png';a.click()
 document.getElementById('status').textContent='Если билет не скачался, нажми и удерживай картинку ниже, чтобы сохранить её.'
 let img=new Image();img.src=a.href;img.style.width='100%';img.alt='Билет '+number();document.getElementById('fallback').replaceChildren(img)
}
app.onclick=e=>{
 let b=e.target.closest('button');if(!b)return
 let a=b.dataset.act
 if(a==='open'){b.disabled=true;b.classList.add('opening');setTimeout(()=>{s.i=-1;render()},420);return}
 if(a==='share'||a==='copy')return share(a==='copy')
 if(a==='save')return save()
 if(a==='reset'){if(!confirm('Начать заново? Сначала сохрани билет, если хочешь его оставить.'))return;s=fresh()}
 if(a==='accept')s.accepted=true
 if(a==='back')s.i--
 if(a.startsWith('opt')){let j=Number(a.slice(3));if(s.a[s.i]!==j)s.result=null;s.a[s.i]=j;if(s.i===8&&s.resume){s.i=s.resume;delete s.resume}else if(s.i!==11)s.i++}
 if(a==='next')s.i++
 if(s.i===25&&s.result===null)s.result=score(s.a)
 render()
}
render()
