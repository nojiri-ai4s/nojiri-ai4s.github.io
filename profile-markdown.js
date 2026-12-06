'use strict';
window.MathJax={tex:{inlineMath:[['$','$'],['\\(','\\)']],displayMath:[['$$','$$'],['\\[','\\]']],packages:{'[-]':['autoload','require','html']}},startup:{typeset:false},options:{enableMenu:false}};
function profileHTML(source,base){
  // Preserve TeX through Markdown, but leave fenced and inline code alone.
  const formulas=[];const token='AI4SMATH'+Math.random().toString(36).slice(2)+'X';
  const prepared=source.replace(/```[^]*?```|~~~[^]*?~~~|`[^`\n]+`|\$\$[^]*?\$\$|\\\[[^]*?\\\]|\\\([^\n]*?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$/g,s=>{
    if(s.startsWith('`')||s.startsWith('~~~'))return s;
    return token+(formulas.push(s)-1)+'Z';
  });
  const template=document.createElement('template');template.innerHTML=marked.parse(prepared,{gfm:true});
  const allowed=new Set('P H1 H2 H3 H4 H5 H6 UL OL LI A IMG STRONG EM DEL BLOCKQUOTE PRE CODE HR BR TABLE THEAD TBODY TR TH TD'.split(' '));
  const safeURL=(value,image)=>{try{const u=new URL(value,base);if(!['http:','https:'].includes(u.protocol))return null;if(image && u.origin!==location.origin && u.protocol!=='https:')return null;return u.href;}catch{return null;}};
  function clean(parent){for(const n of [...parent.childNodes]){if(n.nodeType===3){n.textContent=n.textContent.replace(new RegExp(token+'(\\d+)Z','g'),(_,i)=>formulas[Number(i)]??'');continue;}if(n.nodeType!==1){n.remove();continue;}if(!allowed.has(n.tagName)){n.remove();continue;}const attrs={};for(const a of [...n.attributes]){attrs[a.name]=a.value;n.removeAttribute(a.name);}if(n.tagName==='A'){const href=safeURL(attrs.href,false);if(href){n.setAttribute('href',href);n.setAttribute('rel','noopener noreferrer');}}if(n.tagName==='IMG'){const src=safeURL(attrs.src,true);if(!src){n.remove();continue;}n.setAttribute('src',src);n.setAttribute('alt',attrs.alt||'');n.setAttribute('loading','lazy');}if(n.tagName==='OL'&&/^\d+$/.test(attrs.start||''))n.setAttribute('start',attrs.start);clean(n);}}
  clean(template.content);return template.content;
}
async function loadMemberMarkdown(id,language,target){
  return loadMarkdownDirectory('profiles/'+encodeURIComponent(id)+'/',language,target,false);
}
function loadAnnouncementMarkdown(path,language,target){
  return loadMarkdownDirectory(path,language,target,true);
}
async function loadMarkdownDirectory(path,language,target,announcement){
  if(!target)return;const base=new URL(path,location.href);
  try{for(const l of [language,language==='ja'?'en':'ja']){const response=await fetch(new URL(l+'.md',base),{cache:'no-store'});if(response.status===404)continue;if(!response.ok)throw Error('HTTP '+response.status);const source=await response.text();if(!target.isConnected)return;if(!source.trim())continue;target.append(profileHTML(source,base));target.hidden=!target.textContent.trim()&&!target.querySelector('img,hr');if(!target.hidden&&window.MathJax?.startup?.promise){await MathJax.startup.promise;if(target.isConnected)await MathJax.typesetPromise([target]);}return;}if(announcement&&target.isConnected){target.hidden=false;target.textContent=language==='ja'?'詳細文書は準備中です。':'Details are not yet available.';}}
  catch(e){console.error('Markdown '+path+':',e);if(target.isConnected){target.hidden=false;target.textContent=language==='ja'?'文書を読み込めませんでした。':'Could not load document.';}}
}
