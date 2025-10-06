
async function fetchJSON(url){ const r=await fetch(url, {cache:'no-store'}); if(!r.ok) return null; return await r.json(); }
async function fetchText(url){ const r=await fetch(url, {cache:'no-store'}); if(!r.ok) return ''; return await r.text(); }

// Exhibitions page
async function renderExhibitions(){
  const holder = document.getElementById('exhibitions-root');
  if(!holder) return;
  const data = await fetchJSON('../data/exhibitions.json');
  if(!data) return;
  const mkList = (items)=> items.map(i=>`<p>${i.year} — <em>${i.title}</em>, ${i.venue}${i.city?`, ${i.city}`:''}.</p>`).join('');
  const soloImgs = (data.solo_rotator||[]).map((src,i)=>`<img src='${src}' alt='' class='${i===0?'active':''}'>`).join('');
  const groupImgs = (data.group_rotator||[]).map((src,i)=>`<img src='${src}' alt='' class='${i===0?'active':''}'>`).join('');
  holder.innerHTML = `
    <section><h2>Exhibitions</h2>
      <h3>Solo</h3>
      <div id="solo-rotator" class="rotator">${soloImgs}</div>
      <div class="list">${mkList(data.solo||[])}</div>
      <div style="height:24px"></div>
      <h3>Group</h3>
      <div id="group-rotator" class="rotator">${groupImgs}</div>
      <div class="list">${mkList(data.group||[])}</div>
    </section>`;
  startRotators();
}

// Publications
async function renderPublications(){
  const holder = document.getElementById('publications-root');
  if(!holder) return;
  const data = await fetchJSON('../data/publications.json');
  if(!data) return;
  holder.innerHTML = `<section><h2>Publications</h2>${(data.items||[]).map(i=>`<p><em>${i.title}</em>, ${i.publisher}${i.year?`, ${i.year}`:''}.</p>`).join('')}</section>`;
}

// Writing / Press
async function renderPress(){
  const holder = document.getElementById('writing-root');
  if(!holder) return;
  const data = await fetchJSON('../data/press.json');
  if(!data) return;
  holder.innerHTML = `<section><h2>Writing</h2>${(data.items||[]).map(i=>{
    const link = i.link ? ` — <a href='${i.link}' target='_blank' rel='noopener'>link</a>` : '';
    return `<p>${i.date?i.date+' — ':''}${i.publication?i.publication+': ':''}<em>${i.title||''}</em>${link}</p>`;
  }).join('')}</section>`;
}

// Home — Bio from Markdown
async function renderBio(){
  const holder = document.getElementById('bio-root');
  if(!holder) return;
  const md = await fetchText('data/bio.md');
  if(!md) return;
  // very light markdown to paragraphs
  const html = md.split(/\n\n+/).map(p=>`<p>${p.replace(/\n/g,' ')}</p>`).join('');
  holder.innerHTML = `<section><h2>Bio</h2>${html}</section>`;
}

// Simple rotator
function startRotators(){
  document.querySelectorAll('.rotator').forEach(rot=>{
    const imgs = Array.from(rot.querySelectorAll('img')); if(imgs.length<2) return;
    let i=0; setInterval(()=>{ imgs[i].classList.remove('active'); i=(i+1)%imgs.length; imgs[i].classList.add('active'); }, 4000);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderExhibitions(); renderPublications(); renderPress(); renderBio();
});
