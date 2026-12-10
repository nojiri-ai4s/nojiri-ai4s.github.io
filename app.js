'use strict';
const params=new URLSearchParams(location.search);let lang=params.get('lang')==='en'?'en':'ja';let db;
const words={ja:{home:'ホーム',members:'メンバー',publications:'論文',talks:'講演',recentP:'最近の論文',recentT:'最近の講演',all:'すべて',empty:'登録された成果はまだありません。',more:'一覧を見る',year:'年',person:'メンバー',profile:'個人ウェブサイト',back:'メンバー一覧',error:'データを読み込めませんでした。ローカルではHTTPサーバーを使用してください。'},en:{home:'Home',members:'Members',publications:'Publications',talks:'Talks',recentP:'Recent publications',recentT:'Recent talks',all:'All',empty:'No entries yet.',more:'View all',year:'Year',person:'Member',profile:'Personal website',back:'All members',error:'Could not load data. Use an HTTP server for local preview.'}};
const t=k=>words[lang][k];const local=v=>typeof v==='string'?v:(v?.[lang]||v?.en||v?.ja||'');const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const safe=u=>{try{const x=new URL(u);return ['http:','https:'].includes(x.protocol)?esc(x.href):''}catch{return ''}};const link=(u,label)=>safe(u)?`<a href="${safe(u)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:'';const memberName=id=>local(db.members.find(m=>m.id===id)?.name)||id;const sorted=items=>[...items].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
function route(){return decodeURIComponent(location.hash.slice(1)||'home')}
function entry(x,kind){const people=kind==='publications'?(x.authors||''):(x.speakers||x.members||[]).map(memberName).join(', ');const meta=[people,local(x.venue),x.date].filter(Boolean).map(esc).join(' · ');return `<article class="entry"><h3>${esc(local(x.title))}</h3><div class="meta">${meta}</div><div class="links">${link(x.url,'Link')}${link(x.arxiv,'arXiv')}${link(x.doi,'DOI')}${link(x.slides,'Slides')}${link(x.video,'Video')}</div></article>`}
function entries(items,kind){return items.length?sorted(items).map(x=>entry(x,kind)).join(''):`<p class="empty">${t('empty')}</p>`}
function photo(m){return `<img class="member-photo" src="images/members/${encodeURIComponent(m.id)}.jpg" alt="${esc(local(m.name))}" loading="lazy" onerror="this.onerror=null;this.src='images/members/placeholder.svg'">`}
function tiles(){return `<div class="grid">${db.members.map(m=>`<article class="tile"><a href="#member/${encodeURIComponent(m.id)}">${photo(m)}</a><h3><a href="#member/${encodeURIComponent(m.id)}">${esc(local(m.name))}</a></h3><div class="meta">${esc(local(m.affiliation))}</div></article>`).join('')}</div>`}
function section(title,kind,items){return `<section class="section"><div class="section-head"><h2>${title}</h2><a href="#${kind}">${t('more')}</a></div>${entries(items,kind)}</section>`}
function listing(kind){const items=db[kind];const years=[...new Set(items.map(x=>String(x.date||'').slice(0,4)).filter(Boolean))].sort().reverse();return `<h1>${t(kind)}</h1><div class="filters"><label>${t('year')} <select id="year"><option value="">${t('all')}</option>${years.map(y=>`<option>${esc(y)}</option>`).join('')}</select></label><label>${t('person')} <select id="person"><option value="">${t('all')}</option>${db.members.map(m=>`<option value="${esc(m.id)}">${esc(local(m.name))}</option>`).join('')}</select></label></div><div id="results">${entries(items,kind)}</div>`}
function newsPath(x){return /^announcements\/[a-zA-Z0-9_-]+\/$/.test(x.path||'')?x.path:'';}
function activeNews(){
 const now=new Date(); const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
 return sorted(db.news.filter(x=>x.active!==false&&(!x.date||x.date<=today)&&(!x.end_date||x.end_date>=today)));
}
function newsSection(){
 const items=activeNews(); if(!items.length)return '';
 return `<section class="announcements"><h2>${lang==='ja'?'お知らせ':'Announcements'}</h2>${items.map(x=>`<article class="entry"><div class="meta">${esc(x.date||'')}</div><h3>${esc(local(x.title))}</h3><p>${esc(local(x.description))}</p><div class="links">${newsPath(x)?`<a href="#announcement/${newsPath(x).split('/')[1]}">${lang==='ja'?'詳細を読む':'Read more'}</a>`:''}${link(x.url,lang==='ja'?'外部リンク':'External link')}</div></article>`).join('')}</section>`;
}
function announcementFor(r){return activeNews().find(x=>newsPath(x)==='announcements/'+r.slice(13)+'/');}
function homeTalkSections() {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth()+1).padStart(2,'0'),
    String(now.getDate()).padStart(2,'0')
  ].join('-');

  const upcoming = db.talks
    .filter(x => x.date >= today)
    .sort((a,b) => a.date.localeCompare(b.date));

  const recent = sorted(
    db.talks.filter(x => x.date < today)
  ).slice(0,5);

  const title = lang === 'ja'
    ? '今後の講演予定' : 'Upcoming talks';

  const empty = lang === 'ja'
    ? '現在、講演予定はありません。'
    : 'No upcoming talks.';

  return `<section class="section">
    <div class="section-head">
      <h2>${title}</h2>
      <a href="#talks">${t('more')}</a>
    </div>
    ${upcoming.length
      ? upcoming.map(x => entry(x,'talks')).join('')
      : `<p class="empty">${empty}</p>`}
    </section>`
    + section(t('recentT'),'talks',recent);
}
function render(){if(!db)return;document.documentElement.lang=lang;document.querySelector('#language').textContent=lang==='ja'?'English':'日本語';const r=route();document.querySelector('#nav').innerHTML=['home','members','publications','talks'].map(k=>`<a href="#${k}" class="${r===k||(k==='members'&&r.startsWith('member/'))?'active':''}">${t(k)}</a>`).join('');let html;if(r==='home'){html=`<section class="hero"><div class="eyebrow">RESEARCH · AI4S</div><h1>${esc(local(db.site.title))}</h1><p>${esc(local(db.site.description))}</p></section>${newsSection()}<h2>${t('members')}</h2>${tiles()}${section(t('recentP'),'publications',sorted(db.publications).slice(0,5))}${homeTalkSections()}`}else if(r==='members'){html=`<h1>${t('members')}</h1>${tiles()}`}else if(r.startsWith('member/')){const m=db.members.find(x=>x.id===r.slice(7));html=m?`<a href="#members">← ${t('back')}</a><div class="profile-photo">${photo(m)}</div><h1>${esc(local(m.name))}</h1><p class="meta">${esc(local(m.affiliation))}</p><p class="profile">${esc(local(m.bio))}</p>${link(m.url,t('profile'))}<section id="member-markdown" class="member-markdown" hidden></section><h2>${t('publications')}</h2>${entries(db.publications.filter(x=>x.members.includes(m.id)),'publications')}<h2>${t('talks')}</h2>${entries(db.talks.filter(x=>x.members.includes(m.id)),'talks')}`:`<p>${t('empty')}</p>`}else if(r.startsWith('announcement/')){const a=announcementFor(r);html=a?`<a href="#home">← ${t('home')}</a><h1>${esc(local(a.title))}</h1><p class="meta">${esc(a.date||'')}</p><section id="announcement-markdown" class="member-markdown" hidden></section>${link(a.url,lang==='ja'?'外部リンク':'External link')}`:`<a href="#home">← ${t('home')}</a><p>${lang==='ja'?'掲載中のお知らせはありません。':'This announcement is not currently available.'}</p>`}else if(['publications','talks'].includes(r)){html=listing(r)}else{html=`<a href="#home">${t('home')}</a>`}document.querySelector('#main').innerHTML=html;if(r.startsWith('member/')){const m=db.members.find(x=>x.id===r.slice(7));if(m)loadMemberMarkdown(m.id,lang,document.querySelector('#member-markdown'));}if(r.startsWith('announcement/')){const a=announcementFor(r);if(a)loadAnnouncementMarkdown(newsPath(a),lang,document.querySelector('#announcement-markdown'));}if(['publications','talks'].includes(r)){const update=()=>{const y=document.querySelector('#year').value,p=document.querySelector('#person').value;document.querySelector('#results').innerHTML=entries(db[r].filter(x=>(!y||x.date.startsWith(y))&&(!p||x.members.includes(p))),r)};document.querySelector('#year').onchange=update;document.querySelector('#person').onchange=update}}
document.querySelector('#language').onclick=()=>{lang=lang==='ja'?'en':'ja';const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);render()};window.addEventListener('hashchange',render);Promise.all(['site','members','publications','talks','news'].map(async k=>{
 const path=`data/${k}.json`;
 try {const res=await fetch(path,{cache:'no-store'});if(k==='news'&&res.status===404)return [k,[]];if(!res.ok)throw Error(`HTTP ${res.status}`);const value=await res.json();if(k==='news'&&!Array.isArray(value))throw Error('Expected JSON array');return [k,value];}
 catch(e){if(k==='news'){console.error(`${path}: ${e.message}`);return [k,[]];}throw Error(`${path}: ${e.message}`);}
})).then(x=>{db=Object.fromEntries(x);render()}).catch(e=>{
 console.error(e);document.querySelector('#main').textContent=(location.protocol==='file:'?t('error'):(lang==='ja'?'データ読み込み・表示エラー: ':'Data loading/rendering error: '))+ ' '+e.message;
});
