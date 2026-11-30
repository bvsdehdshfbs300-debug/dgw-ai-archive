const directory=document.getElementById('siteDirectory');
document.getElementById('openDirectory').onclick=()=>directory.showModal();
document.getElementById('closeDirectory').onclick=()=>directory.close();
document.getElementById('siteSearch').addEventListener('input',event=>{const q=event.target.value.trim().toLowerCase();directory.querySelectorAll('.pd-directory a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q))});
const lightbox=document.getElementById('imageViewer');
document.getElementById('closeImage').onclick=()=>lightbox.close();
for(const dialog of [directory,lightbox])dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()});
for(const dialog of [directory,lightbox])dialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();dialog.close()}});
document.addEventListener('click',event=>{
 const filter=event.target.closest('[data-gallery-group]');
 if(filter){const gallery=filter.closest('.feature-gallery');let count=0;gallery.querySelectorAll('.gallery-card').forEach(card=>{const show=filter.dataset.galleryGroup==='all'||card.dataset.group===filter.dataset.galleryGroup;card.hidden=!show;if(show)count++});gallery.querySelectorAll('[data-gallery-group]').forEach(button=>button.setAttribute('aria-pressed',String(button===filter)));const output=gallery.querySelector('[data-gallery-count]');if(output)output.textContent='正在展示 '+count+' 张真实功能截图';return;}
 const chapter=event.target.closest('[data-video-seek]');
 if(chapter){const v=document.getElementById(chapter.dataset.videoTarget);if(!v)return;const seek=()=>{v.currentTime=Math.min(+chapter.dataset.videoSeek,v.duration||Infinity)};if(v.readyState)seek();else{v.addEventListener('loadedmetadata',seek,{once:true});v.load()}v.play().catch(()=>{});return;}
 const board=event.target.closest('[data-load-board]');
 if(board){const wrapper=board.closest('.board-exhibit'),frame=document.createElement('iframe');frame.src=board.dataset.loadBoard;frame.title='交互式 3D 硬件桌面';frame.allow='fullscreen';wrapper.replaceChildren(frame);wrapper.classList.add('loaded');return;}
 const imageLink=event.target.closest('a.case-image-link');
 if(imageLink&&!event.ctrlKey&&!event.metaKey){const image=imageLink.querySelector('img');if(!image)return;event.preventDefault();const src=imageLink.href;lightbox.querySelector('img').src=src;lightbox.querySelector('img').alt=image.alt;lightbox.querySelector('p').textContent=imageLink.closest('figure')?.querySelector('figcaption')?.textContent||image.alt;lightbox.showModal();}
});
if(innerWidth>800)document.querySelector('.pd-toc details')?.setAttribute('open','');
