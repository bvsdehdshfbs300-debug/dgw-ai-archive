import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
export function buildDocuments(root){
 const pub=path.join(root,'public'),read=n=>fs.readFileSync(path.join(root,'portfolio',n),'utf8');
 const notes=JSON.parse(fs.readFileSync(path.join(root,'content/graph/data.json'),'utf8')).notes;
 const entries=[...notes.map(n=>({id:n.id,title:n.title})),{id:'overview',title:'FPGA 教学平台 · 完整功能介绍'}];
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const local=(html,id)=>html.replace(/https:\/\/bvsdehdshfbs300-debug\.github\.io\/dgw-ai-archive\//g,'./').replace(/href="(?:\.\/)?graph\/"/g,'href="graph/index.html"');
 const fonts=read('extra.css').match(/@font-face\{[^}]+\}/g)?.join('\n')||'';
 const directory=entries.map(n=>`<a href="${n.id}.html">${esc(n.title)} ↗</a>`).join('');
 const manifest=[];
 for(const item of entries){
  const file=path.join(pub,item.id+'.html'),original=fs.readFileSync(file,'utf8');
  const match=original.match(/<article\b[^>]*>([\s\S]*?)<\/article>/);if(!match)throw new Error('Missing complete article: '+item.id);
  const article=local(match[1],item.id),title=original.match(/<h1 class="article-title">([\s\S]*?)<\/h1>/)?.[1]||esc(item.title);
  const headings=[...article.matchAll(/<h2\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(m=>`<a href="#${m[1]}">${m[2].replace(/<[^>]+>/g,'').replace(/&ZeroWidthSpace;/g,'')}</a>`).join('');
  const description=original.match(/<meta name="description" content="([^"]*)"/)?.[1]||'地瓜丸的项目、探索与实践。';
  const styles=[...original.matchAll(/<link\b[^>]*href="[^"]+\.css"[^>]*>/g)].map(m=>m[0]).join('');
  const related=notes.filter(n=>n.id!==item.id).slice(0,4).map(n=>`<a href="${n.id}.html">${esc(n.title)} ↗</a>`).join('');
  const html=`<!doctype html><html lang="zh-CN" saved-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a0a0b"><title>${title} · 地瓜丸</title><meta name="description" content="${description}"><link rel="icon" href="https://dgwfpga.cn/portfolio-media/20261109/assets/mascot/mascot-explaining.png"><link rel="stylesheet" href="index.css"><style>${fonts}\n${read('document.css')}</style></head><body class="portfolio-document" data-portfolio-document="${item.id}"><header class="pd-header"><a class="pd-brand" href="index.html"><img src="https://dgwfpga.cn/portfolio-media/20261109/assets/mascot/mascot-explaining.png" alt="地瓜丸吉祥物">地瓜丸 <small>PROJECTS & PRACTICE</small></a><nav class="pd-nav"><a href="projects.html">全部项目</a><a href="graph/index.html">关系图</a><a href="contact.html">去找地瓜丸</a><button id="openDirectory" type="button">目录 ☰</button></nav></header><section class="pd-title"><a class="pd-eyebrow" href="index.html">DGW / PROJECTS & PRACTICE / 返回首页 ↗</a><h1>${title}</h1><p>${description}</p></section><div class="pd-shell"><article>${article}</article><aside class="pd-toc"><details><summary>本页目录</summary>${headings||'<a href="#">回到顶部</a>'}</details></aside></div><section class="pd-related"><p>CONTINUE EXPLORING / 继续看看</p><nav><a href="projects.html">全部作品 ↗</a><a href="graph/index.html">项目关系图 ↗</a>${related}</nav></section><footer class="pd-footer"><span>把想法，做成看得见的作品。／地瓜丸 · 项目与实践</span><nav><a href="index.html">项目首页</a><a href="contact.html">联系我</a><a href="https://beian.miit.gov.cn/">苏ICP备2026085680号</a></nav></footer><a class="pd-mascot" href="mascot.html" aria-label="认识吉祥物"><img src="https://dgwfpga.cn/portfolio-media/20261109/assets/mascot/mascot-explaining.png" alt="地瓜丸小伙伴"></a><dialog class="pd-dialog" id="siteDirectory" aria-label="全站目录"><div class="pd-dialog-head"><span>DGW / 全部项目与文章</span><button id="closeDirectory" type="button">关闭 ×</button></div><input id="siteSearch" type="search" aria-label="搜索项目与文章" placeholder="搜索项目与文章…"><nav class="pd-directory">${directory}</nav></dialog><dialog class="pd-dialog pd-lightbox" id="imageViewer" aria-label="查看原图"><div class="pd-dialog-head"><span>IMAGE / 查看原图</span><button id="closeImage" type="button">关闭 ×</button></div><img alt=""><p></p></dialog><script>${read('document.js')}</script></body></html>`;
  if(!html.includes(article))throw new Error('Article not preserved: '+item.id);
  if(!styles)throw new Error('Missing source stylesheet: '+item.id);
  fs.writeFileSync(file,html.replace('<link rel="stylesheet" href="index.css">',styles));manifest.push({id:item.id,title:item.title,articleBytes:Buffer.byteLength(article),sha256:crypto.createHash('sha256').update(article).digest('hex')});
 }
 fs.writeFileSync(path.join(pub,'site-pages.json'),JSON.stringify(manifest,null,2));
 console.log('Migrated '+manifest.length+' complete articles into the personal site shell.');
}
