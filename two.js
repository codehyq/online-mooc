const byId=id=>document.getElementById(id),input=byId('amount')
const money=c=>'¥'+(c/100).toFixed(2)
function calc(){
 const total=Number(input.value)*100
 byId('price').textContent=money(total)
 document.querySelectorAll('#choices button').forEach(b=>b.setAttribute('aria-pressed',b.value===input.value))
 const trials=['AB','BA'].map(order=>{
  let rest=total,steps=[]
  for(const c of order){
   const save=c==='A'?(rest>=10000?2000:0):Math.min(5000,Math.floor(rest*20/100))
   rest-=save
   steps.push(save?c+' 省 '+money(save)+'，剩 '+money(rest):'A 未满 100，跳过')
  }
  return [rest,'<div><strong>'+order.split('').join(' → ')+'　实付 '+money(rest)+'</strong>'+steps.join('<br>')+'</div>']
 })
 const d=trials[0][0]-trials[1][0]
 byId('result').innerHTML=trials.map(t=>t[1]).join('')+'<b>'+(d===0?'两种顺序实付相同':(d>0?'先打折':'先满减')+'少付 '+money(Math.abs(d)))+'</b>'
}
for(const v of [95,100,120,125,400]){
 const b=document.createElement('button');b.value=v;b.textContent='¥'+v;b.onclick=()=>{input.value=v;calc()};byId('choices').append(b)
}
input.oninput=calc;calc()
function jump(){
 const el=byId(location.hash.slice(1))
 if(el?.matches('details')){el.open=true;el.scrollIntoView()}
}
window.addEventListener('hashchange',jump);jump()
const chapters=[...document.querySelectorAll('article[id]')]
function highlight(){
 let id=chapters.filter(e=>e.getBoundingClientRect().top<180).pop()?.id
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
 if(id?.startsWith('p'))try{localStorage.mooc2read=id.slice(1)}catch{}
}
window.addEventListener('scroll',highlight,{passive:true});highlight()
