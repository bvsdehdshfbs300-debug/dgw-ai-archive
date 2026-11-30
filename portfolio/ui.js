const track=document.getElementById('track'),stage=document.getElementById('stage');
const progressTo=value=>{const reduced=document.documentElement.classList.contains('reduced')||document.documentElement.classList.contains('no-webgl');if(reduced){document.getElementById('lab').scrollIntoView();return}scrollTo({top:track.offsetTop+(track.offsetHeight-innerHeight)*value,behavior:'smooth'})};
document.querySelectorAll('[data-grid]').forEach(b=>b.addEventListener('click',()=>progressTo(.96)));
document.querySelectorAll('[data-scroll-top]').forEach(b=>b.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'})));
const menu=document.getElementById('menuDialog');
document.getElementById('openMenu').onclick=()=>{menu.showModal();document.body.classList.add('menu-open')};
const closeMenu=()=>{menu.close();document.body.classList.remove('menu-open')};
document.getElementById('closeMenu').onclick=closeMenu;menu.addEventListener('close',()=>document.body.classList.remove('menu-open'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu()}});
document.getElementById('loadBoard').onclick=()=>{const frame=document.createElement('iframe');frame.src='https://dgwfpga.cn/portfolio-media/20261109/board-viewer/';frame.title='交互式 3D 硬件桌面';frame.loading='lazy';document.getElementById('board-frame').replaceChildren(frame)};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduced');
// The regular links remain available even if the 3D module cannot load.
setTimeout(()=>{if(!stage.dataset.ready&&!document.documentElement.classList.contains('reduced'))document.documentElement.classList.add('no-webgl')},12000);

const categories=document.getElementById('categoryDialog');
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();categories.querySelectorAll('[data-category-panel]').forEach(panel=>panel.hidden=panel.dataset.categoryPanel!==link.dataset.category);categories.showModal();document.body.classList.add('menu-open')}));
document.getElementById('closeCategory').onclick=()=>categories.close();
categories.addEventListener('close',()=>document.body.classList.remove('menu-open'));
categories.addEventListener('click',e=>{if(e.target===categories){const r=categories.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)categories.close()}});
