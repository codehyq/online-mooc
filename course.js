const el=id=>document.getElementById(id), toc=el('toc'), sections=[...document.querySelectorAll('main section')];
toc.onchange=()=>{location.hash=toc.value;el(toc.value).scrollIntoView()};
function track(){
 const n=sections.filter(s=>s.getBoundingClientRect().top<Math.max(155,innerHeight*.35)).length||1;
 toc.value='p'+n;try{localStorage.moocRead=n}catch{}
}
addEventListener('load',track);addEventListener('scroll',track,{passive:true})
function choice(){
 const a=el('has').checked,b=el('can').checked;
 el('btn').textContent='received = '+a+'，available = '+b+'　→　'+(a?'去使用。先命中有未用券的分支。':b?'立即领取。没有未用券，而且还有资格。':'已领完。无未用券，且当前不可领。')
}
el('has').onchange=el('can').onchange=choice;choice()
let count=0
function simulate(){el('result').textContent='个人计数 '+count+'　/　剩余名额 '+(count?2:3)+'　/　'+(count===0?'尚未申请':count===1?'返回 0，预扣一份。':'返回 4，超限。已增加的计数没有撤回。');el('attempt').disabled=count>=2;el('attempt').textContent=['模拟第一次领取','再领一次','实验结束'][count]}
el('attempt').onclick=()=>{count++;simulate()};el('reset').onclick=()=>{count=0;simulate()};simulate()

function showReview(){
 const id=location.hash.slice(1), target=document.getElementById(id)
 if(!target || !target.matches('details[id^="q"]'))return
 target.open=true
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))
}
addEventListener('hashchange',showReview)
addEventListener('load',showReview)
