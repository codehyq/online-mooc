const el=id=>document.getElementById(id)
function race(early){
 el('early').setAttribute('aria-pressed',early)
 el('late').setAttribute('aria-pressed',!early)
 const write='消费者提交事务，用户券从 0 行变 1 行。'
 const query=early?'列表还查不到券，按钮显示「立即领取」。':'列表已查到券，按钮显示「去使用」。'
 el('timeline').innerHTML=['领取请求返回成功，页面弹出提示。',...(early?[query,write]:[write,query]),'手动刷新后，按钮显示「去使用」。'].map((v,i)=>'<span><b>0'+(i+1)+'</b>　'+v+'</span>').join('')
}
el('early').onclick=()=>race(true);el('late').onclick=()=>race(false);race(true)
function choice(){
 const has=el('has').checked,can=el('can').checked
 el('btn').textContent=has?'去使用 · 已持有未使用券，优先显示这个入口。':can?'立即领取 · 没有未使用券，还有领取资格。':'已领完 · 没有未使用券，也不能再领。'
}
el('has').onchange=el('can').onchange=choice;choice()
let attempts=0
function render(){
 const ok=attempts>0?1:0,left=3-ok
 el('result').innerHTML='<b>第 '+attempts+' 次申请</b><table><tr><td>检查项</td><td>现有脚本</td><td>先查再加</td></tr><tr><td>个人计数</td><td>'+attempts+'</td><td>'+ok+'</td></tr><tr><td>剩余名额</td><td>'+left+'</td><td>'+left+'</td></tr></table>'+(attempts===0?'先点一次申请，观察两列。':attempts===1?'都返回 0，预扣成功。再点一次。':'都返回 4，拒绝申请。只有左栏继续增加个人计数。')
}
el('attempt').onclick=()=>{attempts++;render()};el('reset').onclick=()=>{attempts=0;render()};render()
const chapters=[...document.querySelectorAll('article[id]')],nav=el('catalog')
let last=''
function track(){
 const id=chapters.filter(c=>c.getBoundingClientRect().top<155).pop()?.id||'p1'
 if(last===id)return
 last=id
 for(const a of nav.children){
  const active=a.hash==='#'+id
  a.classList.toggle('active',active)
  if(active&&getComputedStyle(nav).position==='sticky'){
   const y=a.getBoundingClientRect().top-nav.getBoundingClientRect().top
   if(y<0||y+a.offsetHeight>nav.clientHeight)nav.scrollTop+=y-nav.clientHeight/2
  }
 }
 try{localStorage.moocRead=id.slice(1)}catch{}
}
function jump(){
 const target=el(location.hash.slice(1))
 if(target?.matches('details')){target.open=true;target.scrollIntoView()}
 track()
}
addEventListener('hashchange',jump);addEventListener('scroll',track,{passive:true});addEventListener('load',jump);jump()
