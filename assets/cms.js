
async function fetchJSON(url){ const r=await fetch(url, {cache:'no-store'}); if(!r.ok) return null; return await r.json(); }
async function fetchText(url){ const r=await fetch(url, {cache:'no-store'}); if(!r.ok) return ''; return await r.text(); }

function startRotators(){
  document.querySelectorAll('.rotator').forEach(rot=>{
    const imgs = Array.from(rot.querySelectorAll('img'));
    if(imgs.length<2) return;
    let i=0; imgs[i].classList.add('active');
    setInterval(()=>{ imgs[i].classList.remove('active'); i=(i+1)%imgs.length; imgs[i].classList.add('active'); }, 3500);
  });
}

// Exhibitions (bold year + title; venue/city normal). Includes top rotators per section.
async function renderExhibitions(){
  const holder = document.getElementById('exhibitions-root'); if(!holder) return;
  const data = await fetchJSON('../data/exhibitions.json'); if(!data) return;
  const makeEntry = (it)=>{
    const city = it.city ? `, ${it.city}` : '';
    return `<div class="entry"><span class="bold">${it.year}</span> — <span class="bold">${it.title}</span><br><span class="normal">${it.venue||''}${city}</span></div>`;
  };
  const soloImgs = (data.solo_rotator||[]).map((src,i)=>`<img src="${src}" alt="">`).join('');
  const groupImgs = (data.group_rotator||[]).map((src,i)=>`<img src="${src}" alt="">`).join('');
  holder.innerHTML = `
    <section><h2>Exhibitions</h2>
      <h3>Solo</h3>
      <div class="rotator">${soloImgs}</div>
      <div class="list">${(data.solo||[]).map(makeEntry).join('')}</div>
      <div style="height:24px"></div>
      <h3>Group</h3>
      <div class="rotator">${groupImgs}</div>
      <div class="list">${(data.group||[]).map(makeEntry).join('')}</div>
    </section>`;
  startRotators();
}

// PRESS page: Monographs/Catalogues + Selected Articles + Awards
async function renderPress(){
  const root = document.getElementById('press-root'); if(!root) return;
  const pubs = await fetchJSON('../data/publications.json');
  const press = await fetchJSON('../data/press.json');
  const awards = await fetchJSON('../data/awards.json');
  let html = '<section><h2>Press</h2>';
  if(pubs && pubs.items){
    html += '<h3>Monographs and Catalogues</h3>';
    html += pubs.items.map(i=>{
      const parts = [i.city, i.publisher, i.notes].filter(Boolean).join('; ');
      return `<p><span class="bold">${i.year}</span> — <span class="bold">${i.title}</span><br><span class="normal">${parts}</span></p>`;
    }).join('');
  }
  if(press && press.items){
    html += '<h3>Selected Articles</h3>';
    html += press.items.map(i=>{
      const line1 = `<span class="bold">${i.year}</span> — <span class="bold">${i.citation||i.title||''}</span>`;
      const line2 = [i.publication, i.date].filter(Boolean).join(', ');
      const link = i.link ? ` — <a href="${i.link}" target="_blank" rel="noopener">link</a>` : '';
      return `<p>${line1}<br><span class="normal">${line2}</span>${link}</p>`;
    }).join('');
  }
  if(awards && awards.items){
    html += '<h3>Awards and Residencies</h3>';
    html += awards.items.map(i=>`<p><span class="bold">${i.year||''}</span> ${i.title}</p>`).join('');
  }
  html += '</section>';
  root.innerHTML = html;
}

// Collections page: only Selected Public Collections
async function renderCollections(){
  const root = document.getElementById('collections-root'); if(!root) return;
  const publics = await fetchJSON('../data/public_collections.json');
  let html = '<section><h2>Collections</h2>';
  if(publics && publics.items){
    html += '<h3>Selected Public Collections</h3>';
    html += publics.items.map(i=>`<p>${i.name}</p>`).join('');
  }
  html += '</section>';
  root.innerHTML = html;
}

// Bio on home
async function renderBio(){
  const el = document.getElementById('bio-root'); if(!el) return;
  const md = await fetch('data/bio.md', {cache:'no-store'}).then(r=>r.ok?r.text():'').catch(()=>'');
  if(!md) return;
  const html = md.split(/\\n\\n+/).map(p=>`<p>${p.replace(/\\n/g,' ')}</p>`).join('');
  el.innerHTML = `<section><h2>Bio</h2>${html}</section>`;
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderExhibitions(); renderPress(); renderCollections(); renderBio();
});
