/* =========================================================
   Western Feed & Pet Supply, page logic (keyed by body[data-page])
   ========================================================= */
(function(){
const W = window.WF, D = W.D, { $, $$, icon, money, esc } = W;

/* ---------- Shared: ZIP checker ---------- */
function zipResultHTML(zip){
  const z = W.zoneFor(zip);
  if(!z) return { ok:false, html:`<b>Sorry, ${esc(zip)} is outside our delivery area right now.</b><br>You can still order for <a href="delivery.html#pickup" style="text-decoration:underline">in-store or curbside pickup</a>, or call us, we’re expanding soon.` };
  const dates = W.nextDates(z.days, 3).map(W.fmtDate).join(' · ');
  return { ok:true, z, html:`<b>Great news, we deliver to ${esc(zip)}!</b><br>Delivered from our <b>${z.storeObj.name}</b> store every <b>${z.days.map(d=>W.DAYL[d]).join(', ')}</b>.<br>Next available: ${dates}<br><span class="muted">Fee ${money(z.fee)} · free over ${money(D.freeDeliveryMin)} · ${money(z.min)} minimum</span>` };
}
function initZipForms(){
  $$('[data-zip]').forEach(f=>{
    const out = f.nextElementSibling;
    const input = $('input', f);
    input.value = W.store.get('wf_zip','') || '';
    f.addEventListener('submit', e=>{
      e.preventDefault(); const zip=input.value.trim();
      if(!/^\d{5}$/.test(zip)){ out.className='zip-result is-show no'; out.innerHTML='Please enter a valid 5-digit ZIP code.'; return; }
      const r = zipResultHTML(zip); W.store.set('wf_zip', zip);
      out.className = `zip-result is-show ${r.ok?'ok':'no'}`; out.innerHTML = r.html;
    });
  });
}

/* ---------- Home ---------- */
function home(){
  // hero: full-bleed slider; image + text change together on a fixed 3s timer (hover does not pause)
  $$('.hs [data-ic]').forEach(el=>el.outerHTML = icon(el.dataset.ic, el.dataset.ic==='arrow'?'icon--arrow':''));
  const slides=$$('.hs__slide'); let si=0, hsTimer;
  const goHero = n => {
    n=(n+slides.length)%slides.length; if(n===si) return;
    slides[si].classList.remove('is-active'); si=n; slides[si].classList.add('is-active');
  };
  const startHero = () => { clearInterval(hsTimer); hsTimer=setInterval(()=>goHero(si+1), 3000); };
  startHero();
  let sx=null; const hsEl=$('.hs');
  hsEl.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  hsEl.addEventListener('touchend',e=>{ if(sx===null) return; const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50){ goHero(si+(dx<0?1:-1)); startHero(); } sx=null; });

  $$('main [data-ic]').forEach(el=>el.outerHTML = icon(el.dataset.ic));
  const arrow = icon('arrow');

  // 4. shop by category: round photo on a tinted card, one per animal
  const petCount = id => D.products.filter(p=>W.petsOf(p).includes(id)).length;
  const CC = ['#E6F3FE','#FFEEE9','#FFF6DB','#E7F8EF','#F0ECFD','#FDEBF3','#E3F6F5','#FFF0E0','#EEF3E2','#E9EEFB','#FBF0E6','#F3E8FA','#E2F4FA','#FCEFD9'];
  const catCards = dup => D.pets.map((p,i)=>`<a class="ccat" href="shop.html?pet=${p.id}" style="--cc:${CC[i%CC.length]}"${dup?' aria-hidden="true" tabindex="-1"':''}>
      <span class="ccat__img"><img src="${p.img}" alt="" loading="lazy"></span>
      <b class="ccat__name">${esc(p.name)}</b><small class="ccat__count">${petCount(p.id)} products</small>
      <span class="ccat__go" aria-hidden="true">${arrow}</span>
    </a>`).join('');
  // one row, full width, seamless loop: the set is rendered twice and the track slides by half
  const cg = $('#catGrid');
  cg.innerHTML = `<div class="ccats__track">${catCards(false)}${catCards(true)}</div>`;
  // horizontal auto-scroll that loops forever; also swipe / trackpad / drag sideways
  (()=>{
    let pos = 0, last = 0, hold = false, drag = null;
    const half = () => cg.scrollWidth / 2;
    const wrap = () => { const h = half(); if(h<=0) return; if(pos >= h) pos -= h; if(pos < 0) pos += h; };
    const tick = t => {
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      if(!hold && !drag){ pos += dt * 0.04; wrap(); cg.scrollLeft = pos; }
      requestAnimationFrame(tick);
    };
    cg.addEventListener('scroll', () => { if(hold || drag){ pos = cg.scrollLeft; const h=half(); if(pos >= h){ pos -= h; cg.scrollLeft = pos; } else if(pos <= 0 && h>0){ pos += h; cg.scrollLeft = pos; } } }, {passive:true});
    cg.addEventListener('mouseenter', () => hold = true);
    cg.addEventListener('mouseleave', () => hold = false);
    cg.addEventListener('focusin', () => hold = true);
    cg.addEventListener('focusout', () => hold = false);
    cg.addEventListener('touchstart', () => hold = true, {passive:true});
    cg.addEventListener('touchend', () => setTimeout(()=>hold = false, 1500), {passive:true});
    cg.addEventListener('pointerdown', e => { if(e.pointerType !== 'mouse') return; drag = {x:e.clientX, s:cg.scrollLeft, moved:false}; });
    window.addEventListener('pointermove', e => { if(!drag) return; const dx = e.clientX - drag.x; if(Math.abs(dx) > 5){ drag.moved = true; cg.classList.add('is-drag'); } if(drag.moved) cg.scrollLeft = drag.s - dx; });
    window.addEventListener('pointerup', () => { if(!drag) return; pos = cg.scrollLeft; wrap(); drag = null; setTimeout(()=>cg.classList.remove('is-drag'), 0); });
    cg.addEventListener('click', e => { if(cg.classList.contains('is-drag')) e.preventDefault(); }, true);
    cg.addEventListener('dragstart', e => e.preventDefault());
    requestAnimationFrame(tick);
  })();

  // 5. delivery and pickup: static comparison cards; only the order cutoff comes from data
  const cut = D.cutoffHour>12 ? (D.cutoffHour-12)+'pm' : D.cutoffHour+'am';
  $$('[data-cutoff]').forEach(el=>el.textContent = cut);

  $('#bestTrack').innerHTML = D.products.filter(p=>p.best).sort((a,b)=>a.best-b.best).slice(0,10).map(W.productCard).join('');
  // brands: infinite zigzag diamond marquee. One loop = brand list x4 (always even, so the
  // up/down pattern never breaks at the seam); two loops in the track, animated by -50%.
  (()=>{
    const box=$('#brandGrid'); if(!box) return;
    const list=D.brands.map(b=>({b, n:D.products.filter(p=>p.brand===b.id).length})).sort((x,y)=>y.n-x.n);
    const loop=[].concat(list,list,list,list);
    const tile=({b,n},i,copy)=>`<a class="dmd${i%2?' is-low':''}" style="--i:${i%7}" href="shop.html?brand=${b.id}" title="${esc(b.name)}"${copy?' tabindex="-1" aria-hidden="true"':` aria-label="Shop ${esc(b.name)}, ${n} product${n===1?'':'s'}"`}><span class="dmd__flip"><span class="dmd__logo">${b.logo?`<img src="${b.logo}" alt=""${b.invert?' class="is-invert"':''} loading="lazy">`:`<span class="dmd__word">${esc(b.name)}</span>`}</span><span class="dmd__back"><b>${esc(b.name)}</b><small>${n} product${n===1?'':'s'}</small></span></span></a>`;
    // only the first occurrence of each brand is focusable / announced
    box.innerHTML=`<div class="dmdwall__track">${[0,1].map(c=>loop.map((x,i)=>tile(x,i,c||i>=list.length)).join('')).join('')}</div>`;
  })();
  $('#reviewTrack').innerHTML = D.reviews.map(r=>`<div class="review"><span class="stars">${'★'.repeat(r.stars)}</span><p>“${esc(r.text)}”</p><div class="review__who"><span class="avatar">${r.name[0]}</span><span><b>${esc(r.name)}</b><small>${esc(r.pet)} · Google review</small></span></div></div>`).join('');
  // 8. new arrivals
  $('#newGrid').innerHTML = D.products.filter(p=>p.isNew).slice(0,4).map(W.productCard).join('');

  // 9. subscribe and save: one autoship favorite per animal
  $('#subGrid').innerHTML = ['dog','cat','horse','wildlife'].map(pet=>D.products.filter(p=>p.subscribe && p.pet===pet).sort((a,b)=>b.reviews-a.reviews)[0]).filter(Boolean).map(W.productCard).join('');

  // 12. newsletter: pet chips report their state; a thank-you line confirms the signup in place
  const nl = $('.nlx');
  nl.addEventListener('click', e=>{ const c=e.target.closest('.nlx__pet'); if(c) c.setAttribute('aria-pressed', String(!c.classList.contains('is-on'))); });
  nl.addEventListener('submit', ()=>{ const em=$('input[type=email]',nl); if(!em.checkValidity()) return;
    const pets=$$('.nlx__pet.is-on span',nl).map(s=>s.textContent.toLowerCase());
    setTimeout(()=>{ $$('.nlx__pet',nl).forEach(c=>c.setAttribute('aria-pressed','false'));
      $('.nlx__done',nl).innerHTML = `${icon('check','icon--sm')} You are on the list! Watch your inbox for deals${pets.length?' for your '+pets.join(', '):''}.`;
      nl.classList.add('is-done'); }, 0);
  });
  $('input[type=email]',nl).addEventListener('input', ()=>nl.classList.remove('is-done'));

  // 13. store finder: big live map + floating card (tabs, today, all hours, details, actions, ZIP lookup)
  const sq = s => encodeURIComponent(`Western Feed & Pet Supply, ${s.address}, ${s.city}`);
  const dirUrl = s => 'https://www.google.com/maps/dir/?api=1&destination=' + sq(s);
  const mapSrc = s => 'https://maps.google.com/maps?q=' + sq(s) + '&z=15&output=embed';
  const tel = s => 'tel:' + s.phone.replace(/\D/g,'');
  const today = new Date().getDay(), week = [1,2,3,4,5,6,0], DN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let curStore = null, hoursOpen = false;
  const mqMap = matchMedia('(max-width:640px)'); // phones: map hidden, so do not load it
  mqMap.addEventListener('change', ()=>{ if(!mqMap.matches && curStore && !$('#stxMap').src) drawStore(curStore); });
  $('#storeList').innerHTML = D.stores.map(s=>{ const st=W.storeStatus(s); return `<button type="button" class="stx__tab" role="tab" aria-selected="false" data-store="${s.id}"><i class="${st.open?'is-open':''}"></i>${s.name}</button>`; }).join('');
  const drawStore = id => {
    const s=D.stores.find(x=>x.id===id); if(!s) return; const st=W.storeStatus(s); const h=W.hoursFor(s,today); const zone=D.zones.find(z=>z.store===s.id);
    const prev=curStore, ids=D.stores.map(x=>x.id);
    if(curStore!==id || !$('#stxMap').src){ if(!mqMap.matches){ const fr=$('#stxMap'); if(prev&&prev!==id){ fr.parentElement.classList.add('is-loading'); fr.onload=()=>fr.parentElement.classList.remove('is-loading'); } fr.src = mapSrc(s); fr.title = `Map of the ${s.name} store`; } }
    curStore = id;
    $('#storePanel').innerHTML = `
      <div class="stx__photo"><img src="${s.img}" alt="${s.name} storefront"><span class="stx__status ${st.open?'is-open':''}"><i></i>${st.text}</span>
        <div class="stx__name"><h3>${s.name}</h3><p>${s.address}, ${s.city}</p></div></div>
      <button type="button" class="stx__today" aria-expanded="${hoursOpen}" aria-controls="stxWeek">
        ${icon('clock','icon--sm')}<span>Today</span><b>${h[0]} to ${h[1]}</b><em>All hours ${icon('down','icon--sm')}</em></button>
      <ul class="stx__week" id="stxWeek" ${hoursOpen?'':'hidden'}>${week.map(d=>{ const x=W.hoursFor(s,d); return `<li class="${d===today?'is-today':''}"><span>${W.DAYL[d]}</span><b>${x[0]} to ${x[1]}</b></li>`; }).join('')}</ul>
      <ul class="stx__facts">
        <li>${icon('phone','icon--sm')}<a href="${tel(s)}">${s.phone}</a></li>
        <li>${icon('syringe','icon--sm')}<span>Shot clinic · ${s.clinic.replace('Every ','')}</span></li>
        ${zone?`<li>${icon('truck','icon--sm')}<span>Delivers ${zone.days.map(d=>DN[d]).join(', ')}</span></li>`:''}
      </ul>
      <div class="stx__ctas">
        <a class="btn btn--primary" href="${dirUrl(s)}" target="_blank" rel="noopener">${icon('pin','icon--sm')} Directions</a>
        <a class="btn btn--outline" href="${tel(s)}">${icon('phone','icon--sm')} Call</a>
      </div>`;
    if(prev && prev!==id){ const pn=$('#storePanel'); pn.classList.remove('is-in-l','is-in-r'); void pn.offsetWidth; pn.classList.add(ids.indexOf(id)<ids.indexOf(prev)?'is-in-l':'is-in-r'); pn.scrollTop=0; }
  };
  const movePill = () => { const wrap=$('#storeList'), t=$('.stx__tab.is-active',wrap); if(!t) return; wrap.classList.add('has-pill'); wrap.style.setProperty('--pill-x',t.offsetLeft+'px'); wrap.style.setProperty('--pill-w',t.offsetWidth+'px'); };
  window.addEventListener('resize', movePill);
  const pick = id => { $$('.stx__tab').forEach(t=>{ const on=t.dataset.store===id; t.classList.toggle('is-active',on); t.setAttribute('aria-selected',on); }); movePill(); drawStore(id); };
  $('#storeList').addEventListener('click', e=>{ const b=e.target.closest('[data-store]'); if(b){ pick(b.dataset.store); $('#storeMsg').textContent=''; } });
  $('#storeList').addEventListener('keydown', e=>{ if(!['ArrowLeft','ArrowRight'].includes(e.key)) return; const t=$$('.stx__tab'); const i=t.indexOf(document.activeElement); if(i<0) return; const n=t[(i+(e.key==='ArrowRight'?1:t.length-1))%t.length]; n.focus(); n.click(); });
  $('#storePanel').addEventListener('click', e=>{ const t=e.target.closest('.stx__today'); if(!t) return; hoursOpen=!hoursOpen; t.setAttribute('aria-expanded',hoursOpen); $('#stxWeek').hidden=!hoursOpen; });
  $('#storeFind').addEventListener('submit', e=>{ e.preventDefault(); const zip=$('#stxZip').value.trim(), msg=$('#storeMsg');
    if(!/^\d{5}$/.test(zip)){ msg.className='stx__msg is-no'; msg.textContent='Please enter a 5 digit ZIP code.'; return; }
    const z=W.zoneFor(zip);
    if(z){ pick(z.store); msg.className='stx__msg is-ok'; msg.innerHTML=`${icon('check','icon--sm')} Your nearest store is <b>${z.storeObj.name}</b>`; }
    else { msg.className='stx__msg is-no'; msg.textContent='No match for that ZIP. Pick a store above.'; }
  });
  pick(D.stores[0].id);
}
const postCard = p => `<a class="post" href="blog.html?post=${p.id}"><div class="post__img"><img src="${p.img}" alt="" loading="lazy"></div><div class="post__body"><span class="post__date">${p.date} · ${p.cat}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p><span class="link-arrow">Read more ${icon('arrow')}</span></div></a>`;

/* ---------- Shop / collection ---------- */
function sizeBucket(label){ const m=label.match(/([\d.]+)\s*lb/); if(!m) return null; const n=+m[1]; return n<10?'s':n<=25?'m':'l'; }
function shop(){
  const st = {
    pets: W.param('pet') ? [W.param('pet')] : [], types: W.param('type') ? [W.param('type')] : [],
    brands: W.param('brand') ? [W.param('brand')] : [], sizes:[], avail: W.param('sale') ? ['sale'] : [],
    sub: W.param('sub') || '', q: W.param('q') || '', min:'', max:'', sort: W.param('sort') || 'featured'
  };
  const types = [...new Set(D.products.map(p=>p.type))];
  const count = fn => D.products.filter(fn).length;
  const AV = {subscribe:'Autoship eligible', ship:'Ships via UPS', sale:'On sale', new:'New arrivals'};
  const SZ = {s:'Under 10 lb', m:'10 to 25 lb', l:'26 lb & up'};
  const PR = [['','25','Under $25'],['25','50','$25 to $50'],['50','','$50 & up']];
  const group = (key, title, opts) => `<div class="fgroup" data-g="${key}"><button type="button" aria-expanded="true">${title} ${icon('down')}</button><div class="fgroup__body">${opts.map(o=>`<label class="check${o.img?' check--pet':''}"><input type="checkbox" value="${o.v}" ${st[key].includes(o.v)?'checked':''}>${o.img?`<img src="${o.img}" alt="" loading="lazy">`:''}<span>${o.l}</span><small>${o.c}</small></label>`).join('')}</div></div>`;

  // filter panel: header with clear, groups, quick price ranges, mobile "show results" footer
  $('#filters').innerHTML = `<div class="filters__head"><h3>Filters <span class="filters__n" id="fHeadN" hidden></span></h3><button class="icon-btn filters__x" data-close aria-label="Close filters">${icon('x')}</button></div>
    <div class="filters__body">`
    + group('pets','Pet', D.pets.map(p=>({v:p.id,l:p.name,img:p.img,c:count(x=>W.petsOf(x).includes(p.id))})))
    + group('types','Product type', types.map(t=>({v:t,l:t,c:count(x=>x.type===t)})))
    + group('brands','Brand', D.brands.map(b=>({v:b.id,l:b.name,c:count(x=>x.brand===b.id)})).filter(o=>o.c))
    + `<div class="fgroup" data-g="price"><button type="button" aria-expanded="true">Price ${icon('down')}</button><div class="fgroup__body">
        <div class="price-pills">${PR.map(r=>`<button type="button" data-min="${r[0]}" data-max="${r[1]}">${r[2]}</button>`).join('')}</div>
        <div class="price-range"><input type="number" min="0" placeholder="$ Min" id="pMin" aria-label="Minimum price"><span>to</span><input type="number" min="0" placeholder="$ Max" id="pMax" aria-label="Maximum price"></div></div></div>`
    + group('sizes','Bag size', Object.entries(SZ).map(([v,l])=>({v,l,c:count(x=>x.sizes.some(s=>sizeBucket(s[0])===v))})))
    + group('avail','Availability', Object.entries(AV).map(([v,l])=>({v,l,c:count(x=> v==='new'?x.isNew : x[v])})))
    + `</div><div class="filters__foot"><button type="button" class="btn btn--outline" id="clearAll">Clear all</button><button type="button" class="btn btn--primary" id="showRes">Show results</button></div>`;

  const pt = W.param('pet') && W.pet(W.param('pet'));
  const br = W.param('brand') && W.brand(W.param('brand'));
  const title = st.q ? `Results for “${esc(st.q)}”` : pt ? esc(pt.name) : br ? esc(br.name) : W.param('type') ? esc(W.param('type')) : 'All Products';
  $('#shopTitle').innerHTML = title;
  $('#shopCrumb').textContent = st.q ? 'Search' : pt ? pt.name : br ? br.name : W.param('type') || 'All products';
  $('#petTabs').innerHTML = `<a class="pet-tab ${!st.pets.length?'is-active':''}" href="shop.html"><span class="pet-tab__all">${icon('pawFill')}</span><span>All pets</span></a>` + D.pets.map(p=>`<a class="pet-tab ${st.pets.length===1&&st.pets[0]===p.id?'is-active':''}" href="shop.html?pet=${p.id}"><img src="${p.img}" alt=""><span>${p.name}</span></a>`).join('');
  $('#sort').value = st.sort;
  const tabs = $('#petTabs');
  const psBtns = $$('[data-ps]');
  psBtns.forEach(b=>b.innerHTML = icon(+b.dataset.ps<0 ? 'left' : 'right'));
  const psSync = () => { const max = tabs.scrollWidth - tabs.clientWidth - 2; psBtns[0].hidden = tabs.scrollLeft <= 2; psBtns[1].hidden = tabs.scrollLeft >= max; tabs.parentElement.classList.toggle('has-prev', !psBtns[0].hidden); tabs.parentElement.classList.toggle('has-next', !psBtns[1].hidden); };
  psBtns.forEach(b=>b.addEventListener('click', ()=>tabs.scrollBy({left: +b.dataset.ps * tabs.clientWidth * .7, behavior:'smooth'})));
  tabs.addEventListener('scroll', psSync, {passive:true}); window.addEventListener('resize', psSync);
  const actTab = $('.pet-tab.is-active', tabs); if(actTab && actTab.offsetLeft + actTab.offsetWidth > tabs.clientWidth) tabs.scrollLeft = actTab.offsetLeft - 60;
  requestAnimationFrame(psSync);

  // live search inside the shop
  const qIn = $('#shopQ'), qX = $('#shopQx');
  $('#shopSearchIc').innerHTML = icon('search'); qX.innerHTML = icon('x');
  qIn.value = st.q;
  const setHead = () => {
    const t = st.q ? `Results for “${esc(st.q)}”` : pt ? esc(pt.name) : br ? esc(br.name) : W.param('type') ? esc(W.param('type')) : 'All Products';
    $('#shopTitle').innerHTML = t;
    $('#shopCrumb').textContent = st.q ? 'Search' : pt ? pt.name : br ? br.name : W.param('type') || 'All products';
    const u = new URL(location.href); st.q ? u.searchParams.set('q', st.q) : u.searchParams.delete('q'); history.replaceState(null, '', u);
  };
  let qt;
  qIn.addEventListener('input', ()=>{ qX.hidden = !qIn.value; clearTimeout(qt); qt = setTimeout(()=>{ st.q = qIn.value.trim(); setHead(); apply(); }, 250); });
  qIn.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); clearTimeout(qt); st.q = qIn.value.trim(); setHead(); apply(); } if(e.key==='Escape' && qIn.value){ e.stopPropagation(); qX.click(); } });
  qX.addEventListener('click', ()=>{ qIn.value=''; qX.hidden=true; st.q=''; setHead(); apply(); qIn.focus(); });

  // grid density (desktop): 3 or 4 per row, remembered
  const setCols = n => { $('#shopGrid').classList.toggle('grid--3', n==='3'); $('#shopGrid').classList.toggle('grid--4', n==='4'); $$('.view-toggle button').forEach(b=>{ const on=b.dataset.cols===n; b.classList.toggle('is-active',on); b.setAttribute('aria-pressed',on); }); W.store.set('wf_cols', n); };
  setCols(W.store.get('wf_cols','4'));
  $('.view-toggle').addEventListener('click', e=>{ const b=e.target.closest('[data-cols]'); if(b) setCols(b.dataset.cols); });

  const syncBoxes = () => $$('#filters [data-g] input[type=checkbox]').forEach(i=>{ i.checked = st[i.closest('[data-g]').dataset.g].includes(i.value); });
  const apply = () => {
    let list = W.searchProducts(st.q);
    if(st.pets.length) list = list.filter(p=>W.petsOf(p).some(x=>st.pets.includes(x)));
    if(st.types.length) list = list.filter(p=>st.types.includes(p.type));
    if(st.brands.length) list = list.filter(p=>st.brands.includes(p.brand));
    if(st.sizes.length) list = list.filter(p=>p.sizes.some(s=>st.sizes.includes(sizeBucket(s[0]))));
    if(st.sub) list = list.filter(p=>p.sub===st.sub);
    if(st.min!=='') list = list.filter(p=>W.minPrice(p)>=+st.min);
    if(st.max!=='') list = list.filter(p=>W.minPrice(p)<=+st.max);
    st.avail.forEach(a=>{ list = list.filter(p=> a==='new'?p.isNew : a==='sale'?p.sale : p[a]); });
    const s = st.sort;
    list = [...list].sort((a,b)=> s==='price-asc'?W.minPrice(a)-W.minPrice(b) : s==='price-desc'?W.minPrice(b)-W.minPrice(a) : s==='best'?(a.best||99)-(b.best||99) : s==='new'?(b.isNew?1:0)-(a.isNew?1:0) : s==='rating'?b.rating-a.rating : 0);
    const n = list.length;
    if(document.activeElement!==qIn && qIn.value!==st.q){ qIn.value = st.q; qX.hidden = !st.q; setHead(); }
    $('#resCount').innerHTML = `<b>${n}</b> product${n===1?'':'s'}`;
    $('#showRes').textContent = n ? `Show ${n} product${n===1?'':'s'}` : 'No matches, adjust filters';
    $('#shopGrid').innerHTML = n ? list.map(W.productCard).join('') : `<div class="empty" style="grid-column:1/-1">${icon('search')}<h3>No products match those filters</h3><p class="muted">Try removing a filter or searching for something else.</p><button class="btn btn--primary" id="emptyClear">Clear all filters</button></div>`;
    // quick filter chips (mirror the Availability group)
    $('#quickChips').innerHTML = Object.entries(AV).map(([v,l])=>{ const on=st.avail.includes(v); return `<button type="button" class="qchip ${on?'is-on':''}" aria-pressed="${on}" data-av="${v}">${on?icon('check','icon--sm'):''}${l}</button>`; }).join('');
    // price pills state
    $$('.price-pills button').forEach(b=>b.classList.toggle('is-on', b.dataset.min===st.min && b.dataset.max===st.max && (st.min||st.max)!==''));
    // active chips + filter count badge
    const chips=[];
    if(st.q) chips.push(['q','',`“${st.q}”`]);
    if(st.sub) chips.push(['sub','',st.sub]);
    st.pets.forEach(v=>chips.push(['pets',v,W.pet(v).name]));
    st.types.forEach(v=>chips.push(['types',v,v]));
    st.brands.forEach(v=>chips.push(['brands',v,W.brand(v).name]));
    st.sizes.forEach(v=>chips.push(['sizes',v,SZ[v]]));
    st.avail.forEach(v=>chips.push(['avail',v,AV[v]]));
    if(st.min!==''||st.max!=='') chips.push(['price','',`${st.min?money(+st.min):'$0'} to ${st.max?money(+st.max):'any'}`]);
    $('#activeChips').innerHTML = chips.length ? chips.map(c=>`<span class="achip">${esc(c[2])}<button type="button" data-k="${c[0]}" data-v="${esc(c[1])}" aria-label="Remove ${esc(c[2])}">${icon('x')}</button></span>`).join('') + `<button type="button" class="achip__clear" id="chipsClear">Clear all</button>` : '';
    const fc = $('#filterCount'); fc.hidden = !chips.length; fc.textContent = chips.length;
    const fh = $('#fHeadN'); fh.hidden = !chips.length; fh.textContent = chips.length; $('#clearAll').disabled = !chips.length;
  };
  const setPrice = (mn,mx) => { st.min=mn; st.max=mx; $('#pMin').value=mn; $('#pMax').value=mx; };
  const clearAll = () => { Object.assign(st,{pets:[],types:[],brands:[],sizes:[],avail:[],sub:'',q:''}); setPrice('',''); syncBoxes(); apply(); };

  $('#filters').addEventListener('change', e=>{
    const g=e.target.closest('[data-g]'); if(!g || e.target.type!=='checkbox') return;
    st[g.dataset.g] = $$('input:checked',g).map(i=>i.value); apply();
  });
  $('#filters').addEventListener('click', e=>{
    const b=e.target.closest('.fgroup>button'); if(b){ const g=b.parentElement; g.classList.toggle('is-closed'); b.setAttribute('aria-expanded', !g.classList.contains('is-closed')); return; }
    const pp=e.target.closest('.price-pills button'); if(pp){ const on=pp.classList.contains('is-on'); on ? setPrice('','') : setPrice(pp.dataset.min, pp.dataset.max); apply(); }
  });
  let pt2; ['pMin','pMax'].forEach(id=>$('#'+id).addEventListener('input',()=>{ clearTimeout(pt2); pt2=setTimeout(()=>{ st.min=$('#pMin').value; st.max=$('#pMax').value; apply(); },350); }));
  $('#sort').addEventListener('change', e=>{ st.sort=e.target.value; apply(); });
  $('#clearAll').addEventListener('click', clearAll);
  $('#showRes').addEventListener('click', ()=>$('#filters [data-close]').click());
  $('#quickChips').addEventListener('click', e=>{ const q=e.target.closest('[data-av]'); if(!q) return; const v=q.dataset.av;
    st.avail = st.avail.includes(v) ? st.avail.filter(x=>x!==v) : [...st.avail, v]; syncBoxes(); apply(); });
  document.addEventListener('click', e=>{
    if(e.target.closest('#emptyClear') || e.target.closest('#chipsClear')) return clearAll();
    const c=e.target.closest('#activeChips [data-k]'); if(!c) return;
    const k=c.dataset.k, v=c.dataset.v;
    if(k==='q') st.q=''; else if(k==='sub') st.sub=''; else if(k==='price') setPrice('','');
    else st[k]=st[k].filter(x=>x!==v);
    syncBoxes(); apply();
  });
  $('#openFilters').addEventListener('click', ()=>W.openPanel('filters'));
  apply();
}

/* ---------- Product page ---------- */
function feedingFor(p){
  if(p.pet==='dog' && p.type==='Food') return `<table class="feed-table"><tr><th>Dog weight</th><th>Cups per day</th></tr><tr><td>5 to 15 lb</td><td>½ to 1¼</td></tr><tr><td>16 to 30 lb</td><td>1¼ to 2</td></tr><tr><td>31 to 50 lb</td><td>2 to 3</td></tr><tr><td>51 to 75 lb</td><td>3 to 4</td></tr><tr><td>76 to 100 lb</td><td>4 to 5</td></tr></table><p class="muted" style="margin-top:12px">Adjust for age, activity and body condition. Transition over 7 days.</p>`;
  if(p.pet==='cat' && p.type==='Food') return `<table class="feed-table"><tr><th>Cat weight</th><th>Cups per day</th></tr><tr><td>Kitten (2 to 12 mo)</td><td>½ to 1</td></tr><tr><td>5 to 9 lb</td><td>⅓ to ¾</td></tr><tr><td>10 to 14 lb</td><td>¾ to 1</td></tr></table><p class="muted" style="margin-top:12px">Always provide fresh water. Transition gradually over 7 to 10 days.</p>`;
  if(p.pet==='horse') return '<p>Feed 0.5 to 1% of body weight per day alongside quality forage, split into two or more meals. Make changes gradually over 7 to 10 days and consult your veterinarian for horses with special needs.</p>';
  if(p.pet==='wildlife') return '<p>Fill feeders regularly and clean every two weeks. Offer fresh water nearby and store seed in a cool, dry, sealed container.</p>';
  if(p.pet==='chicken') return '<p>Offer layer feed free choice to hens from about 18 weeks. Keep scratch grains to a small afternoon handful, provide oyster shell on the side and always keep clean water available.</p>';
  if(['cattle','goat','sheep'].includes(p.pet)) return '<p>Provide good quality forage first, then feed or minerals as directed on the label. Make changes gradually over 7 to 10 days and keep fresh water available. Sheep need sheep-specific minerals without added copper.</p>';
  if(p.pet==='pig') return '<p>Feed according to weight and growth stage, usually 4 to 6 lb per day for a finishing hog. Keep fresh water available at all times and introduce new feeds gradually.</p>';
  if(['rabbit','guinea-pig'].includes(p.pet)) return '<p>Offer unlimited fresh hay daily. Feed pellets at roughly ¼ cup per 5 lb body weight, plus fresh leafy greens. Guinea pigs need daily vitamin C.</p>';
  if(['hamster','gerbil'].includes(p.pet)) return '<p>Feed about 1 to 2 tablespoons a day, refreshed daily. Provide chew items for healthy teeth and fresh water from a bottle or bowl.</p>';
  if(p.pet==='ferret') return '<p>Ferrets eat small meals often: keep food available throughout the day and change water daily. Transition foods gradually over 7 days.</p>';
  return '<p>Follow package directions. Ask our in-store team for personalized feeding guidance.</p>';
}
function product(){
  const p = W.product(W.param('id')) || D.products[0];
  const b = W.brand(p.brand), pt = W.pet(p.pet);
  document.title = `${b.name} ${p.name} | Western Feed & Pet Supply`;
  let size = 0, qty = 1, mode = 'once', every = 4;
  const imgs = [p.img, pt.img, W.D.products.find(x=>x.pet===p.pet && x.id!==p.id)?.img].filter(Boolean);
  const gImg = i => `class="${i===0?W.imgCls(p):'cover'}"`;
  const related = D.products.filter(x=>x.id!==p.id && W.petsOf(x).some(y=>W.petsOf(p).includes(y)));
  const fbt = related.slice(0,2);

  $('#pdpCrumbs').innerHTML = `<a href="index.html">Home</a><span><a href="shop.html?pet=${pt.id}">${pt.name}</a></span><span><a href="shop.html?pet=${pt.id}&type=${encodeURIComponent(p.type)}">${p.type}</a></span><span>${esc(p.name)}</span>`;
  $('#pdp').innerHTML = `
    <div class="gallery reveal">
      <div class="gallery__thumbs">${imgs.map((src,i)=>`<button class="${i?'':'is-active'}" data-img="${i}" aria-label="View image ${i+1}"><img src="${src}" alt="" ${gImg(i)}></button>`).join('')}</div>
      <div class="gallery__main" id="gMain"><div class="card__badges">${p.sale?`<span class="tag tag--sale">${Math.round(p.sale*100)}% off</span>`:''}${p.isNew?'<span class="tag tag--accent">New</span>':''}</div><img src="${imgs[0]}" alt="${esc(b.name+' '+p.name)}" ${gImg(0)} id="gImg"></div>
    </div>
    <div class="reveal">
      <a class="pdp__brand" href="shop.html?brand=${p.brand}">${esc(b.name)}</a>
      <h1>${esc(p.name)}</h1>
      <div class="pdp__rating"><span class="stars">${W.stars(p.rating)}</span><b style="color:var(--ink)">${p.rating}</b> · <a href="#tabs" style="text-decoration:underline">${p.reviews} reviews</a></div>
      <div class="pdp__price" id="price"></div>
      <div class="opt-label">Size <span id="sizeLabel"></span></div>
      <div class="sizes" id="sizes">${p.sizes.map((s,i)=>`<button class="size ${i?'':'is-active'}" data-size="${i}">${s[0]}<small>${money(W.priceAt(p,i))}</small></button>`).join('')}</div>
      ${p.subscribe ? `<div class="opt-label">Purchase options</div>
      <div class="buy-opt" id="buyOpt">
        <label class="is-active"><input type="radio" name="buy" value="once" checked><span><b>One-time purchase</b><small>Delivery, pickup or curbside</small></span></label>
        <label><input type="radio" name="buy" value="sub"><span style="flex:1"><b>Autoship &amp; save 5% <span class="tag tag--accent">Save</span></b><small>Skip, pause or cancel anytime · local delivery or pickup</small>
          <select class="select" id="every" aria-label="Delivery frequency"><option value="2">Every 2 weeks</option><option value="4" selected>Every 4 weeks (most popular)</option><option value="6">Every 6 weeks</option></select></span></label>
      </div>` : ''}
      <div class="buy-row">
        <div class="qty"><button data-qty="-1" aria-label="Decrease">${icon('minus')}</button><input id="qty" value="1" aria-label="Quantity" inputmode="numeric"><button data-qty="1" aria-label="Increase">${icon('plus')}</button></div>
        <button class="btn btn--primary" id="addBtn">${icon('bag')} Add to cart</button>
        <button class="icon-btn heart ${W.wish.has(p.id)?'is-on':''}" data-wish="${p.id}" style="position:static;width:50px;height:50px" aria-label="Save to wishlist">${icon('heart')}</button>
      </div>
      <span class="stock ${p.deliveryOnly?'':''}">In stock at all 3 stores</span>
      <div class="fulfil">
        <div><b class="yes">${icon('truck')} Local delivery</b>Free over $${D.freeDeliveryMin}. <a href="delivery.html" style="text-decoration:underline">Check ZIP</a></div>
        <div><b class="yes">${icon('store')} Pickup &amp; curbside</b>Ready in about 2 hours</div>
        <div><b class="${p.ship?'yes':'no'}">${icon('box')} ${p.ship?'Ships via UPS':'Local only'}</b>${p.ship?'Ships anywhere in CA':'Too heavy to ship, delivery or pickup'}</div>
      </div>
      <p style="margin-top:22px">${esc(p.desc)}</p>
    </div>`;

  $('#tabs').innerHTML = `<div class="tabs__nav" role="tablist">${['Description','Ingredients','Feeding Guide','Delivery & Pickup','Reviews ('+p.reviews+')'].map((t,i)=>`<button class="${i?'':'is-active'}" data-tab="${i}" role="tab">${t}</button>`).join('')}</div>
    <div class="tabs__panel is-active"><p>${esc(p.desc)}</p><ul><li>Brand: ${esc(b.name)}</li><li>Category: ${pt.name} · ${p.type}</li><li>Available sizes: ${p.sizes.map(s=>s[0]).join(', ')}</li><li>${p.subscribe?'Eligible for Autoship & Save 5%':'One-time purchase only'}</li></ul></div>
    <div class="tabs__panel"><p>${esc(p.ingredients)}</p></div>
    <div class="tabs__panel">${feedingFor(p)}</div>
    <div class="tabs__panel"><p><b>Local delivery:</b> from the store closest to you on scheduled delivery days (about a 3-mile radius). Free over $${D.freeDeliveryMin}, otherwise from $5.99.</p><p><b>In-store pickup:</b> choose Carmichael, Sacramento or Orangevale and a pickup time at checkout.</p><p><b>Curbside:</b> one-time orders only, tell us your vehicle and we’ll bring it out.</p>${p.ship?'<p><b>UPS shipping:</b> available for this item.</p>':'<p><b>UPS shipping:</b> not available for this item due to weight.</p>'}</div>
    <div class="tabs__panel">${D.reviews.slice(0,3).map(r=>`<div style="padding:16px 0;border-bottom:1px solid var(--line)"><span class="stars">${'★'.repeat(r.stars)}</span><p style="margin:6px 0">“${esc(r.text)}”</p><small class="muted">${esc(r.name)} · verified buyer</small></div>`).join('')}</div>`;

  const fbtSet = [p, ...fbt];
  const fbtTotal = () => $$('#fbt input:checked').reduce((a,c)=>a+W.priceAt(W.product(c.value),0),0);
  $('#fbt').innerHTML = `<div class="fbt__items">${fbtSet.map((x,i)=>`${i?'<span class="fbt__plus">+</span>':''}<label class="fbt__item"><img src="${x.img}" alt="" class="${W.imgCls(x)}"><span>${esc(x.name)}</span><b>${money(W.priceAt(x,0))}</b><input type="checkbox" value="${x.id}" checked aria-label="Include ${esc(x.name)}"></label>`).join('')}</div>
    <div class="fbt__total"><span class="muted">Total for selected</span><b id="fbtTotal"></b><button class="btn btn--accent" id="fbtAdd">Add selected to cart <svg class="icon icon--arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>`;
  const updFbt = () => $('#fbtTotal').textContent = money(fbtTotal());
  $('#fbt').addEventListener('change', updFbt); updFbt();
  $('#fbtAdd').addEventListener('click', ()=>{ $$('#fbt input:checked').forEach(c=>W.cart.add(c.value,0,1)); W.openCartDrawer(); });
  $('#relatedGrid').innerHTML = related.slice(0,4).map(W.productCard).join('') || D.products.slice(0,4).map(W.productCard).join('');

  const render = () => {
    const unit = W.priceAt(p,size), base = p.sizes[size][1];
    const final = mode==='sub' ? unit*(1-D.subDiscount) : unit;
    $('#price').innerHTML = `${money(final)}${final<base?`<s>${money(base)}</s><span class="save">Save ${money(base-final)}</span>`:''}`;
    $('#sizeLabel').textContent = p.sizes[size][0];
  };
  $('#sizes').addEventListener('click', e=>{ const b=e.target.closest('[data-size]'); if(!b) return; size=+b.dataset.size; $$('#sizes .size').forEach(x=>x.classList.toggle('is-active',x===b)); render(); });
  $('#buyOpt')?.addEventListener('change', e=>{ if(e.target.name==='buy'){ mode=e.target.value; $$('#buyOpt label').forEach(l=>l.classList.toggle('is-active', $('input',l).checked)); render(); } if(e.target.id==='every') every=+e.target.value; });
  $('#every')?.addEventListener('click', e=>{ e.stopPropagation(); });
  $$('[data-qty]').forEach(b=>b.addEventListener('click',()=>{ qty=Math.max(1,Math.min(99,qty + +b.dataset.qty)); $('#qty').value=qty; }));
  $('#qty').addEventListener('change', e=>{ qty=Math.max(1,Math.min(99,parseInt(e.target.value)||1)); e.target.value=qty; });
  $('#addBtn').addEventListener('click', ()=>{ W.cart.add(p.id, size, qty, mode==='sub'?every:null); W.openCartDrawer(); });
  // gallery & zoom
  $$('[data-img]').forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.img; const g=$('#gImg'); g.src=imgs[i]; g.className = i===0?W.imgCls(p):'cover'; $$('[data-img]').forEach(x=>x.classList.toggle('is-active',x===b)); }));
  const gm=$('#gMain');
  gm.addEventListener('mousemove', e=>{ const r=gm.getBoundingClientRect(); $('#gImg').style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`; });
  gm.addEventListener('click', ()=>gm.classList.toggle('is-zoom'));
  gm.addEventListener('mouseleave', ()=>gm.classList.remove('is-zoom'));
  // tabs
  $('#tabs').addEventListener('click', e=>{ const t=e.target.closest('[data-tab]'); if(!t) return; $$('#tabs [data-tab]').forEach(x=>x.classList.toggle('is-active',x===t)); $$('#tabs .tabs__panel').forEach((x,i)=>x.classList.toggle('is-active', i===+t.dataset.tab)); });
  render();
}

/* ---------- Cart & fulfillment ---------- */
const COUPONS = { PACK10:{type:'pct',v:.10,label:'10% off'}, STOCKING5:{type:'amt',v:5,min:30,label:'$5 off $30+'} };
function cartPage(){
  const F = Object.assign({mode:'delivery', zip:W.store.get('wf_zip',''), store:'carmichael', date:'', slot:'', vehicle:'', color:'', notes:''}, W.store.get('wf_ful',{}));
  let coupon = W.store.get('wf_coupon', null);
  const saveF = () => W.store.set('wf_ful', F);

  const calc = () => {
    const lines = W.cart.lines(), sub = W.cart.subtotal();
    const hasSub = lines.some(l=>l.sub), allShip = lines.every(l=>l.p.ship);
    const savings = lines.filter(l=>l.sub).reduce((a,l)=>a + W.priceAt(l.p,l.size)*l.qty*D.subDiscount,0);
    let disc = 0; const c = coupon && COUPONS[coupon];
    if(c){ if(c.type==='pct') disc = sub*c.v; else if(sub>=(c.min||0)) disc = c.v; }
    let fee = 0, feeLabel = 'Pickup', err = '';
    const zone = W.zoneFor(F.zip);
    if(F.mode==='delivery'){
      feeLabel='Local delivery';
      if(!zone) err = 'Enter a ZIP code in our delivery area.';
      else { fee = sub>=D.freeDeliveryMin ? 0 : zone.fee; if(sub<zone.min) err = `Local delivery from ${zone.storeObj.name} has a ${money(zone.min)} minimum, add ${money(zone.min-sub)} more.`; }
    } else if(F.mode==='ship'){ feeLabel='UPS shipping'; fee = sub>=99 ? 0 : 9.99; }
    else if(F.mode==='curbside'){ feeLabel='Curbside pickup'; }
    const tax = (sub-disc)*0.0875;
    return { lines, sub, hasSub, allShip, savings, disc, fee, feeLabel, err, zone, tax, total: sub-disc+fee+tax };
  };

  const pickupDates = () => {
    const now=new Date(), out=[]; const d=new Date(now); d.setHours(0,0,0,0);
    if(now.getHours()>=16) d.setDate(d.getDate()+1);
    while(out.length<7){ if(!D.blocked.includes(W.iso(d))) out.push(new Date(d)); d.setDate(d.getDate()+1); }
    return out;
  };
  const dateBtns = dates => dates.map(d=>`<button type="button" class="slot ${F.date===W.iso(d)?'is-active':''}" data-date="${W.iso(d)}">${W.DAYN[d.getDay()]}<small>${d.toLocaleString('en-US',{month:'short'})} ${d.getDate()}</small></button>`).join('');
  const slotBtns = (slots, dateIso) => slots.map(s=>{
    let past=false; const today=W.iso(new Date())===dateIso;
    if(today && /am|pm/.test(s) && !s.includes(' to ')){ const m=s.match(/(\d+):(\d+)(am|pm)/); let h=+m[1]%12+(m[3]==='pm'?12:0); past = h <= new Date().getHours()+1; }
    return `<button type="button" class="slot ${F.slot===s?'is-active':''}" data-slot="${esc(s)}" ${past?'disabled':''}>${s}</button>`;
  }).join('');
  const storeSelect = () => `<div class="field"><label for="fStore">Pickup store</label><select class="select" id="fStore">${D.stores.map(s=>`<option value="${s.id}" ${F.store===s.id?'selected':''}>${s.name}, ${s.address}</option>`).join('')}</select></div>`;

  const renderFul = c => {
    const tab = (m, ic, t, s, dis) => `<button type="button" class="ful-tab ${F.mode===m?'is-active':''}" data-mode="${m}" ${dis?'disabled':''}>${icon(ic)}${t}<small>${s}</small></button>`;
    let html = `<div class="ful-tabs">${tab('delivery','truck','Local delivery','Free over $'+D.freeDeliveryMin)}${tab('pickup','store','In-store pickup','Free')}${tab('curbside','car','Curbside','One-time only', c.hasSub)}${tab('ship','box','UPS shipping','Select items', !c.allShip)}</div>`;
    if(c.hasSub) html += `<div class="note">${icon('info')}<span>Curbside pickup is for one-time orders. Autoship items can use local delivery or in-store pickup.</span></div>`;
    if(F.mode==='delivery'){
      const z=c.zone;
      html += `<div class="field"><label for="fZip">Delivery ZIP code</label><input class="input" id="fZip" inputmode="numeric" maxlength="5" value="${esc(F.zip)}" placeholder="e.g. 95608"></div>`;
      if(F.zip && !z) html += `<div class="note note--warn">${icon('info')}<span>${esc(F.zip)} is outside our current delivery zones. Choose pickup or curbside, or <a href="contact.html" style="text-decoration:underline">contact us</a>.</span></div>`;
      if(z){
        const dates = W.nextDates(z.days, 6);
        if(!dates.some(d=>W.iso(d)===F.date)) F.date='';
        html += `<div class="note note--ok">${icon('check')}<span>Delivered from our <b>${z.storeObj.name}</b> store on ${z.days.map(d=>W.DAYL[d]).join(', ')}. Order by 2pm the day before.</span></div>
          <div class="opt-label">Delivery date</div><div class="slots">${dateBtns(dates)}</div>
          <div class="opt-label">Time window</div><div class="slots">${slotBtns(D.slots, F.date)}</div>
          <div class="field" style="margin-top:16px"><label for="fNotes">Delivery instructions (optional)</label><input class="input" id="fNotes" value="${esc(F.notes)}" placeholder="Gate code, leave in garage, etc."></div>`;
      }
    } else if(F.mode==='pickup' || F.mode==='curbside'){
      const dates = pickupDates(); if(!dates.some(d=>W.iso(d)===F.date)) F.date='';
      html += storeSelect() + `<div class="opt-label">Pickup date</div><div class="slots">${dateBtns(dates)}</div><div class="opt-label">Pickup time</div><div class="slots">${slotBtns(D.pickupSlots, F.date)}</div>`;
      if(F.mode==='curbside') html += `<div class="form-row" style="margin-top:16px"><div class="field"><label for="fVeh">Vehicle make &amp; model</label><input class="input" id="fVeh" value="${esc(F.vehicle)}" placeholder="e.g. Ford F-150"></div><div class="field"><label for="fColor">Vehicle color</label><input class="input" id="fColor" value="${esc(F.color)}" placeholder="e.g. Silver"></div></div>
        <div class="field"><label for="fNotes">Arrival instructions</label><input class="input" id="fNotes" value="${esc(F.notes)}" placeholder="Parking spot, call when here, etc."></div>
        <div class="note">${icon('phone')}<span>When you arrive, call the store or reply to your “ready” text, we’ll bring your order out.</span></div>`;
      else html += `<div class="note">${icon('info')}<span>We’ll email you when your order is ready. Orders are held for 3 days.</span></div>`;
    } else if(F.mode==='ship'){
      html += `<div class="note">${icon('info')}<span>UPS Ground shipping within California, $9.99, free over $99. Arrives in 2 to 5 business days. <i>(Rates subject to final UPS integration.)</i></span></div>
        <div class="field"><label for="fAddr">Shipping address</label><input class="input" id="fAddr" value="${esc(F.notes)}" placeholder="Street, city, ZIP"></div>`;
    }
    $('#fulBody').innerHTML = html;
  };

  const render = () => {
    const c = calc();
    if(!c.lines.length){
      $('#cartWrap').innerHTML = `<div class="empty">${icon('cart')}<h2>Your cart is empty</h2><p class="muted">Browse our best sellers or shop by pet.</p><a href="shop.html" class="btn btn--primary">Start shopping ${icon('arrow','icon--arrow')}</a></div>`;
      return;
    }
    $('#cartLines').innerHTML = c.lines.map(l=>`<div class="line">
      <a class="line__img" href="product.html?id=${l.id}"><img src="${l.p.img}" alt="" class="${W.imgCls(l.p)}"></a>
      <div><a class="line__name" href="product.html?id=${l.id}">${esc(W.brand(l.p.brand).name)} ${esc(l.p.name)}</a>
        <div class="line__meta">${l.sizeLabel} · ${money(l.unit)} each ${l.sub?`<br><span class="tag tag--soft">${icon('refresh','icon--sm')} Autoship every ${l.sub} weeks · 5% off</span>`:''}</div>
        <div class="qty qty--sm"><button data-cq="-1" data-k="${l.key}" aria-label="Decrease">${icon('minus','icon--sm')}</button><input value="${l.qty}" readonly aria-label="Quantity"><button data-cq="1" data-k="${l.key}" aria-label="Increase">${icon('plus','icon--sm')}</button></div></div>
      <div class="line__right"><span class="line__price">${money(l.total)}</span><button class="line__remove" data-crm="${l.key}">Remove</button></div></div>`).join('');
    if((F.mode==='curbside' && c.hasSub) || (F.mode==='ship' && !c.allShip)) { F.mode='delivery'; }
    renderFul(c);
    const c2 = calc();
    $('#summary').innerHTML = W.progressHTML(c2.sub)
      + `<div class="sum-row"><span>Subtotal (${W.cart.count()} items)</span><span>${money(c2.sub)}</span></div>`
      + (c2.savings?`<div class="sum-row"><span>Autoship savings</span><span class="green">−${money(c2.savings)}</span></div>`:'')
      + (c2.disc?`<div class="sum-row"><span>Coupon ${coupon}</span><span class="green">−${money(c2.disc)}</span></div>`:'')
      + `<div class="sum-row"><span>${c2.feeLabel}</span><span>${c2.fee?money(c2.fee):'<span class="green">Free</span>'}</span></div>`
      + `<div class="sum-row"><span>Estimated tax</span><span>${money(c2.tax)}</span></div>`
      + `<div class="sum-row total"><span>Total</span><span>${money(c2.total)}</span></div>`
      + `<form class="coupon" id="couponForm"><input class="input" id="couponIn" placeholder="Discount code" value="${coupon||''}" aria-label="Discount code"><button class="btn btn--outline btn--sm">${coupon?'Remove':'Apply'}</button></form><small class="muted">Try PACK10 or STOCKING5</small>`
      + (c2.err?`<div class="note note--warn">${icon('info')}<span>${c2.err}</span></div>`:'')
      + `<button class="btn btn--primary btn--block" id="checkout" style="margin-top:16px;height:52px">${icon('shield')} Secure checkout</button>
        <div class="pay-icons"><span>VISA</span><span>Mastercard</span><span>AMEX</span><span> Pay</span><span>G Pay</span></div>`;
  };

  // events
  const wrap = $('#cartWrap');
  wrap.addEventListener('click', e=>{
    const q=e.target.closest('[data-cq]'); if(q){ const it=W.cart.items().find(i=>i.key===q.dataset.k); W.cart.setQty(q.dataset.k, it.qty + +q.dataset.cq); return; }
    const r=e.target.closest('[data-crm]'); if(r){ W.cart.remove(r.dataset.crm); return; }
    const m=e.target.closest('[data-mode]'); if(m && !m.disabled){ F.mode=m.dataset.mode; F.date=''; F.slot=''; saveF(); render(); return; }
    const d=e.target.closest('[data-date]'); if(d){ F.date=d.dataset.date; F.slot=''; saveF(); render(); return; }
    const s=e.target.closest('[data-slot]'); if(s && !s.disabled){ F.slot=s.dataset.slot; saveF(); render(); return; }
    if(e.target.closest('#checkout')) checkout();
  });
  wrap.addEventListener('change', e=>{
    const id=e.target.id;
    if(id==='fZip'){ F.zip=e.target.value.trim(); W.store.set('wf_zip',F.zip); F.date=''; F.slot=''; }
    if(id==='fStore'){ F.store=e.target.value; }
    if(id==='fVeh') F.vehicle=e.target.value; if(id==='fColor') F.color=e.target.value;
    if(id==='fNotes'||id==='fAddr') F.notes=e.target.value;
    saveF(); if(id==='fZip'||id==='fStore') render();
  });
  wrap.addEventListener('submit', e=>{
    if(e.target.id!=='couponForm') return; e.preventDefault();
    if(coupon){ coupon=null; } else { const v=$('#couponIn').value.trim().toUpperCase(); if(COUPONS[v]){ coupon=v; W.toast(`Code ${v} applied, ${COUPONS[v].label}`); } else { W.toast('That code isn’t valid'); return; } }
    W.store.set('wf_coupon', coupon); render();
  });
  document.addEventListener('cart:change', render);

  function checkout(){
    const c = calc(); const errs=[];
    if(c.err) errs.push(c.err);
    if(F.mode!=='ship' && !F.date) errs.push('Choose a date.');
    if(F.mode!=='ship' && !F.slot) errs.push('Choose a time.');
    if(F.mode==='curbside' && (!F.vehicle || !F.color)) errs.push('Add your vehicle details for curbside.');
    if(F.mode==='ship' && !F.notes) errs.push('Add a shipping address.');
    if(errs.length){ W.toast(errs[0]); return; }
    const id = 'WF' + String(Date.now()).slice(-6);
    const storeObj = F.mode==='delivery' ? c.zone.storeObj : D.stores.find(s=>s.id===F.store);
    const order = { id, at:Date.now(), mode:F.mode, date:F.date, slot:F.slot, store:storeObj?.name, total:c.total, items:c.lines.map(l=>({id:l.id,size:l.size,qty:l.qty,sub:l.sub})) };
    W.store.set('wf_orders', [order, ...W.store.get('wf_orders',[])]);
    const subs = W.store.get('wf_subs',[]);
    c.lines.filter(l=>l.sub).forEach(l=>{ const nd=new Date(); nd.setDate(nd.getDate()+l.sub*7); subs.push({sid:'S'+Math.random().toString(36).slice(2,8), id:l.id, size:l.size, qty:l.qty, every:l.sub, status:'active', next:W.iso(nd), mode:F.mode}); });
    W.store.set('wf_subs', subs);
    W.cart.clear(); W.store.set('wf_coupon', null);
    const when = F.mode==='ship' ? 'Ships in 1 to 2 business days via UPS' : `${W.fmtDate(new Date(F.date+'T00:00'))} · ${F.slot}`;
    const how = {delivery:`Local delivery from ${storeObj.name}`, pickup:`In-store pickup at ${storeObj.name}`, curbside:`Curbside pickup at ${storeObj.name}`, ship:'UPS Ground shipping'}[F.mode];
    $('#modal').innerHTML = `<div class="modal__bg" data-mclose></div><div class="modal__box"><button class="icon-btn modal__close" data-mclose aria-label="Close">${icon('x')}</button>
      <div class="success-ic">${icon('check')}</div><h2>Thank you! Order ${id} is confirmed.</h2>
      <p><b>${how}</b><br>${when}</p><p class="muted">A confirmation email is on its way${F.mode!=='delivery'&&F.mode!=='ship'?', and we’ll text you when your order is ready':''}.${c.hasSub?' Your Autoship is set up, manage it anytime in your account.':''}</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a href="account.html" class="btn btn--primary">View my account</a><a href="shop.html" class="btn btn--outline">Keep shopping</a></div></div>`;
    $('#modal').classList.add('is-open');
  }
  $('#modal').addEventListener('click', e=>{ if(e.target.closest('[data-mclose]')) $('#modal').classList.remove('is-open'); });
  render();
}

/* ---------- Account ---------- */
function account(){
  const user = () => W.store.get('wf_user', null);
  const root = $('#accountRoot');
  const renderAuth = () => {
    root.innerHTML = `<div class="auth panel reveal is-in">
      <div class="auth-tabs"><button class="is-active" data-at="login">Sign in</button><button data-at="register">Create account</button></div>
      <form id="authForm" novalidate>
        <div class="field reg" style="display:none"><label for="aName">Full name</label><input class="input" id="aName" placeholder="Jane Smith"><span class="err">Please enter your name</span></div>
        <div class="field"><label for="aEmail">Email</label><input class="input" id="aEmail" type="email" placeholder="you@example.com"><span class="err">Enter a valid email</span></div>
        <div class="field"><label for="aPass">Password</label><input class="input" id="aPass" type="password" placeholder="At least 6 characters"><span class="err">Password must be at least 6 characters</span></div>
        <button class="btn btn--primary btn--block" id="authBtn">Sign in</button>
        <p class="muted" style="font-size:12.5px;text-align:center;margin-top:14px">Demo only, accounts are stored in this browser. Shopify customer accounts will replace this.</p>
      </form></div>`;
    let mode='login';
    root.addEventListener('click', e=>{ const t=e.target.closest('[data-at]'); if(!t) return; mode=t.dataset.at; $$('[data-at]').forEach(b=>b.classList.toggle('is-active',b===t)); $$('.reg').forEach(r=>r.style.display=mode==='register'?'':'none'); $('#authBtn').textContent = mode==='register'?'Create account':'Sign in'; });
    $('#authForm').addEventListener('submit', e=>{
      e.preventDefault(); let ok=true;
      const chk=(id,cond)=>{ const f=$('#'+id).closest('.field'); f.classList.toggle('invalid',!cond); ok=ok&&cond; };
      if(mode==='register') chk('aName', $('#aName').value.trim().length>1);
      chk('aEmail', /^\S+@\S+\.\S+$/.test($('#aEmail').value)); chk('aPass', $('#aPass').value.length>=6);
      if(!ok) return;
      W.store.set('wf_user', {name: $('#aName').value.trim() || $('#aEmail').value.split('@')[0], email:$('#aEmail').value});
      renderDash();
    });
  };
  const subRow = s => { const p=W.product(s.id); if(!p) return ''; return `<div class="sub-card"><img src="${p.img}" alt="" class="${W.imgCls(p)}">
    <div><b style="color:var(--ink)">${esc(p.name)}</b><div class="muted" style="font-size:13px">${p.sizes[s.size][0]} × ${s.qty} · every ${s.every} weeks · ${money(W.priceAt(p,s.size)*(1-D.subDiscount)*s.qty)}</div>
    <div style="margin-top:6px;font-size:13px"><span class="status ${s.status!=='active'?'status--'+s.status:''}">${s.status}</span> ${s.status==='active'?`&nbsp;Next: <b>${W.fmtDate(new Date(s.next+'T00:00'))}</b>`:''}</div></div>
    <div class="sub-card__actions">${s.status==='cancelled'?'':`
      <select class="select" data-every="${s.sid}" style="width:auto;padding:8px 10px;font-size:13px" aria-label="Change frequency">${[2,4,6].map(w=>`<option value="${w}" ${s.every===w?'selected':''}>Every ${w} wks</option>`).join('')}</select>
      ${s.status==='active'?`<button class="btn btn--outline btn--sm" data-sact="skip" data-sid="${s.sid}">Skip next</button><button class="btn btn--outline btn--sm" data-sact="pause" data-sid="${s.sid}">Pause</button>`:`<button class="btn btn--primary btn--sm" data-sact="resume" data-sid="${s.sid}">Resume</button>`}
      <button class="btn btn--sm" style="color:var(--danger)" data-sact="cancel" data-sid="${s.sid}">Cancel</button>`}</div></div>`; };
  const renderDash = () => {
    const u=user(), orders=W.store.get('wf_orders',[]), subs=W.store.get('wf_subs',[]), wl=W.wish.list().map(W.product).filter(Boolean);
    const tabs=[['overview','home','Overview'],['orders','bag','Order history'],['subs','refresh','Autoship'],['wishlist','heart','Wishlist'],['profile','user','Profile & addresses']];
    root.innerHTML = `<div class="dash">
      <nav class="dash__nav">${tabs.map((t,i)=>`<button data-dt="${t[0]}" class="${i?'':'is-active'}">${icon(t[1])} ${t[2]}</button>`).join('')}<button data-logout>${icon('x')} Sign out</button></nav>
      <div>
        <section class="dash__panel is-active" data-dp="overview"><h2>Hi ${esc(u.name)} 👋</h2><p class="muted">Manage orders, Autoship and saved items.</p>
          <div class="grid grid--3" style="margin-top:20px">
            <div class="panel"><small class="muted">Orders</small><h2 style="margin:6px 0 0">${orders.length}</h2></div>
            <div class="panel"><small class="muted">Active Autoships</small><h2 style="margin:6px 0 0">${subs.filter(s=>s.status==='active').length}</h2></div>
            <div class="panel"><small class="muted">Wishlist</small><h2 style="margin:6px 0 0">${wl.length}</h2></div>
          </div>
          ${orders[0]?`<h3 style="margin-top:30px">Most recent order</h3>${orderRow(orders[0])}`:`<div class="empty" style="margin-top:24px"><h3>No orders yet</h3><a class="btn btn--primary" href="shop.html">Start shopping</a></div>`}
        </section>
        <section class="dash__panel" data-dp="orders"><h2>Order history</h2>${orders.length?orders.map(orderRow).join(''):'<p class="muted">You haven’t placed any orders yet.</p>'}</section>
        <section class="dash__panel" data-dp="subs"><h2>Autoship subscriptions</h2><p class="muted">Skip, pause, change frequency or cancel anytime.</p><div id="subList">${subs.length?subs.map(subRow).join(''):`<div class="empty"><h3>No Autoships yet</h3><p class="muted">Choose “Autoship &amp; save 5%” on any eligible product.</p><a class="btn btn--primary" href="autoship.html">Learn about Autoship</a></div>`}</div></section>
        <section class="dash__panel" data-dp="wishlist"><h2>Wishlist</h2>${wl.length?`<div class="grid grid--3">${wl.map(W.productCard).join('')}</div>`:'<p class="muted">Tap the heart on any product to save it here.</p>'}</section>
        <section class="dash__panel" data-dp="profile"><h2>Profile &amp; addresses</h2><form class="panel" id="profForm"><div class="form-row"><div class="field"><label>Name</label><input class="input" id="pName" value="${esc(u.name)}"></div><div class="field"><label>Email</label><input class="input" value="${esc(u.email)}" disabled></div></div>
          <div class="field"><label>Delivery address</label><input class="input" id="pAddr" value="${esc(u.addr||'')}" placeholder="Street address"></div><div class="form-row"><div class="field"><label>ZIP code</label><input class="input" id="pZip" value="${esc(W.store.get('wf_zip',''))}" maxlength="5"></div><div class="field"><label>Preferred store</label><select class="select" id="pStore">${D.stores.map(s=>`<option ${u.store===s.id?'selected':''} value="${s.id}">${s.name}</option>`).join('')}</select></div></div>
          <button class="btn btn--primary">Save changes</button></form></section>
      </div></div>`;
    const showTab = k => { $$('[data-dt]').forEach(b=>b.classList.toggle('is-active',b.dataset.dt===k)); $$('[data-dp]').forEach(p=>p.classList.toggle('is-active',p.dataset.dp===k)); };
    if(location.hash==='#wishlist') showTab('wishlist');
    root.onclick = e=>{
      const t=e.target.closest('[data-dt]'); if(t) showTab(t.dataset.dt);
      if(e.target.closest('[data-logout]')){ W.store.set('wf_user',null); renderAuth(); }
      const a=e.target.closest('[data-sact]');
      if(a){ const subs=W.store.get('wf_subs',[]); const s=subs.find(x=>x.sid===a.dataset.sid); const act=a.dataset.sact;
        if(act==='skip'){ const d=new Date(s.next+'T00:00'); d.setDate(d.getDate()+s.every*7); s.next=W.iso(d); W.toast('Next delivery skipped'); }
        if(act==='pause'){ s.status='paused'; W.toast('Autoship paused'); }
        if(act==='resume'){ s.status='active'; W.toast('Autoship resumed'); }
        if(act==='cancel'){ if(!confirm('Cancel this Autoship?')) return; s.status='cancelled'; W.toast('Autoship cancelled'); }
        W.store.set('wf_subs',subs); $('#subList').innerHTML=subs.map(subRow).join(''); }
    };
    root.onchange = e=>{ const s=e.target.closest('[data-every]'); if(!s) return; const subs=W.store.get('wf_subs',[]); subs.find(x=>x.sid===s.dataset.every).every=+s.value; W.store.set('wf_subs',subs); $('#subList').innerHTML=subs.map(subRow).join(''); W.toast('Frequency updated'); };
    $('#profForm').addEventListener('submit', e=>{ e.preventDefault(); const u=user(); u.name=$('#pName').value; u.addr=$('#pAddr').value; u.store=$('#pStore').value; W.store.set('wf_user',u); W.store.set('wf_zip',$('#pZip').value); W.toast('Profile saved'); });
  };
  const orderRow = o => `<div class="order-row"><div><b style="color:var(--ink)">#${o.id}</b><div class="muted" style="font-size:13px">${new Date(o.at).toLocaleDateString()} · ${o.items.reduce((a,i)=>a+i.qty,0)} items · ${{delivery:'Local delivery',pickup:'In-store pickup',curbside:'Curbside',ship:'UPS'}[o.mode]}${o.store?' · '+o.store:''}</div></div><span class="status">${o.mode==='ship'?'Processing':'Scheduled'}</span><b>${money(o.total)}</b></div>`;
  user() ? renderDash() : renderAuth();
}

/* ---------- Brands ---------- */
function brands(){
  const list = [...D.brands].sort((a,b)=>a.name.localeCompare(b.name));
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const has = new Set(list.map(b=>b.name[0].toUpperCase()));
  $('#letters').innerHTML = `<button class="is-active" data-l="">All</button>` + letters.map(l=>`<button data-l="${l}" ${has.has(l)?'':'disabled'}>${l}</button>`).join('');
  const draw = l => { $('#brandGrid').innerHTML = list.filter(b=>!l||b.name[0].toUpperCase()===l).map(b=>{
    const items=D.products.filter(p=>p.brand===b.id), n=items.length;
    const logo=b.logo ? `<img src="${b.logo}" alt="${esc(b.name)} logo" loading="lazy"${b.invert?' class="is-invert"':''}>` : `<span class="bcard__word">${esc(b.name)}</span>`;
    return `<a class="bcard" href="shop.html?brand=${b.id}" aria-label="Shop ${esc(b.name)}">
      <div class="bcard__logo">${logo}<span class="bcard__count">${n} product${n===1?'':'s'}</span></div>
      <div class="bcard__body">
        <b class="bcard__name">${esc(b.name)}</b>
        <small class="bcard__tag">${esc(b.tag)}</small>
        <span class="bcard__cta">Shop brand <i>${icon('arrow')}</i></span>
      </div>
    </a>`; }).join(''); };
  $('#letters').addEventListener('click', e=>{ const b=e.target.closest('[data-l]'); if(!b||b.disabled) return; $$('#letters button').forEach(x=>x.classList.toggle('is-active',x===b)); draw(b.dataset.l); });
  draw('');
}

/* ---------- Specials ---------- */
function specials(){ $('#saleGrid').innerHTML = D.products.filter(p=>p.sale || p.id.startsWith('sp-')).map(W.productCard).join(''); }

/* ---------- Autoship ---------- */
function autoship(){ $('#autoGrid').innerHTML = D.products.filter(p=>p.subscribe).sort((a,b)=>(a.best||99)-(b.best||99)).slice(0,8).map(W.productCard).join(''); }

/* ---------- Delivery ---------- */
function delivery(){
  const zt=$('#zoneTable'); if(!zt) return;
  zt.innerHTML = `<table class="ztable"><thead><tr><th>Delivering store</th><th>ZIP codes served</th><th>Delivery days</th><th>Fee</th><th>Minimum</th></tr></thead><tbody>${D.zones.map(z=>{ const s=D.stores.find(x=>x.id===z.store); return `<tr><td><b>${s.name}</b><br><small class="muted">${s.address}</small></td><td>${z.zips.map(x=>`<span class="pill">${x}</span>`).join('')}</td><td>${z.days.map(d=>W.DAYL[d]).join(', ')}</td><td>${money(z.fee)}<br><small class="muted">Free over $${D.freeDeliveryMin}</small></td><td>${money(z.min)}</td></tr>`; }).join('')}</tbody></table>`;
}

/* ---------- Locations ---------- */
function locations(){
  const DN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const tel = s => 'tel:' + s.phone.replace(/\D/g,'');
  const q = s => encodeURIComponent(`Western Feed & Pet Supply, ${s.address}, ${s.city}`);
  const dirUrl = s => 'https://www.google.com/maps/dir/?api=1&destination=' + q(s);
  const mapSrc = s => 'https://maps.google.com/maps?q=' + q(s) + '&z=15&output=embed';
  const today = new Date().getDay();
  const modal = $('#modal'); let lastFocus = null;

  // hero: quick facts + ZIP finder
  $('#locFacts').innerHTML = [['store','3 locations'],['clock','Open 7 days'],['truck','Local delivery'],['syringe','Weekend shot clinics']].map(([i,t])=>`<li>${icon(i,'icon--sm')}${t}</li>`).join('');
  $('#locPin').innerHTML = icon('pin');

  // compact cards: only what you need at a glance, the rest lives in the dialog
  $('#storeGrid').innerHTML = D.stores.map(s=>{ const st=W.storeStatus(s); const h=W.hoursFor(s,today); return `
    <article class="lcard" data-store="${s.id}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View details for the ${s.name} store">
      <div class="lcard__img"><img src="${s.img}" alt="" loading="lazy"><span class="lcard__status ${st.open?'is-open':''}"><i></i>${st.open?'Open now':'Closed now'}</span></div>
      <div class="lcard__body">
        <h3>${s.name}</h3>
        <p class="lcard__line">${icon('pin','icon--sm')}<span>${s.address}, ${s.city.replace(/,.*/,'')}</span></p>
        <p class="lcard__line">${icon('clock','icon--sm')}<span>Today <b>${h[0]} to ${h[1]}</b></span></p>
        <div class="lcard__foot">
          <span class="lcard__more">View details ${icon('arrow','icon--sm')}</span>
          <a class="lcard__ic" href="${tel(s)}" aria-label="Call the ${s.name} store">${icon('phone','icon--sm')}</a>
          <a class="lcard__ic" href="${dirUrl(s)}" target="_blank" rel="noopener" aria-label="Directions to the ${s.name} store">${icon('pin','icon--sm')}</a>
        </div>
      </div>
    </article>`; }).join('');

  // store dialog: map, photo, full week, services, clinic, quick switch
  const openStore = id => {
    const s = D.stores.find(x=>x.id===id); if(!s) return;
    const st = W.storeStatus(s); const zone = D.zones.find(z=>z.store===s.id);
    const week = [1,2,3,4,5,6,0];
    if(!modal.classList.contains('is-open')) lastFocus = document.activeElement;
    modal.classList.add('modal--store');
    modal.innerHTML = `<div class="modal__bg" data-mclose></div>
      <div class="modal__box smodal" role="dialog" aria-modal="true" aria-labelledby="smTitle">
        <button class="icon-btn modal__close" data-mclose aria-label="Close">${icon('x')}</button>
        <div class="smodal__media">
          <img class="smodal__photo" src="${s.img}" alt="${s.name} storefront">
          <div class="smodal__map"><iframe src="${mapSrc(s)}" title="Map of the ${s.name} store" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
        </div>
        <div class="smodal__info">
          <span class="smodal__status ${st.open?'is-open':''}"><i></i>${st.text}</span>
          <h2 id="smTitle">${s.name}</h2>
          <div class="smodal__contact">
            <a href="${dirUrl(s)}" target="_blank" rel="noopener">${icon('pin','icon--sm')}<span>${s.address}<br>${s.city}</span></a>
            <a href="${tel(s)}">${icon('phone','icon--sm')}<span>${s.phone}</span></a>
          </div>
          <h4>Opening hours</h4>
          <ul class="smodal__hours">${week.map(d=>{ const h=W.hoursFor(s,d); return `<li class="${d===today?'is-today':''}"><span>${W.DAYL[d]}${d===today?' <i>Today</i>':''}</span><b>${h[0]} to ${h[1]}</b></li>`; }).join('')}</ul>
          <h4>At this store</h4>
          <ul class="smodal__svc">
            <li>${icon('bag','icon--sm')}<span><b>In-store pickup</b>Ready in about 2 hours</span></li>
            <li>${icon('car','icon--sm')}<span><b>Curbside</b>Call when you arrive</span></li>
            ${zone?`<li>${icon('truck','icon--sm')}<span><b>Local delivery</b>${zone.days.map(d=>DN[d]).join(', ')} · $${zone.fee}</span></li>`:''}
            <li>${icon('syringe','icon--sm')}<span><b>Shot clinic</b>${s.clinic}</span></li>
          </ul>
          <div class="smodal__ctas">
            <a class="btn btn--primary" href="${dirUrl(s)}" target="_blank" rel="noopener">${icon('pin','icon--sm')} Get directions</a>
            <a class="btn btn--outline" href="${tel(s)}">${icon('phone','icon--sm')} Call store</a>
          </div>
          <div class="smodal__switch"><span>Other stores</span>${D.stores.filter(x=>x.id!==s.id).map(x=>`<button type="button" data-store="${x.id}">${x.name} ${icon('arrow','icon--sm')}</button>`).join('')}</div>
        </div>
      </div>`;
    modal.classList.add('is-open'); document.documentElement.classList.add('no-scroll');
    $('.modal__close', modal).focus();
  };
  const closeStore = () => {
    if(!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open'); document.documentElement.classList.remove('no-scroll');
    if(lastFocus) lastFocus.focus();
  };

  $('#storeGrid').addEventListener('click', e=>{
    if(e.target.closest('a')) return;            // call / directions keep working
    const c = e.target.closest('.lcard'); if(c) openStore(c.dataset.store);
  });
  $('#storeGrid').addEventListener('keydown', e=>{
    const c = e.target.closest('.lcard'); if(c && e.target===c && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); openStore(c.dataset.store); }
  });
  modal.addEventListener('click', e=>{
    if(e.target.closest('[data-mclose]')) return closeStore();
    const sw = e.target.closest('.smodal__switch [data-store]'); if(sw) openStore(sw.dataset.store);
  });
  document.addEventListener('keydown', e=>{
    if(!modal.classList.contains('is-open')) return;
    if(e.key==='Escape') return closeStore();
    if(e.key==='Tab'){ // keep focus inside the dialog
      const f = $$('a[href],button,iframe', modal).filter(x=>x.offsetParent); if(!f.length) return;
      const first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });

  // ZIP finder: highlight the matching store and open it
  $('#locFind').addEventListener('submit', e=>{
    e.preventDefault(); const zip=$('#locZip').value.trim(); const msg=$('#locMsg');
    $$('.lcard').forEach(c=>c.classList.remove('is-match'));
    if(!/^\d{5}$/.test(zip)){ msg.className='lochero__msg is-err'; msg.textContent='Please enter a 5 digit ZIP code.'; return; }
    const z = W.zoneFor(zip);
    if(!z){ msg.className='lochero__msg is-err'; msg.textContent='We could not match that ZIP. Please pick the store closest to you below.'; return; }
    msg.className='lochero__msg is-ok'; msg.innerHTML=`${icon('check','icon--sm')} Your nearest store is <b>${z.storeObj.name}</b>.`;
    const card=$(`.lcard[data-store="${z.store}"]`); card.classList.add('is-match'); openStore(z.store);
  });
  if(W.param('store')) openStore(W.param('store'));

  if($('#clinicGrid')) $('#clinicGrid').innerHTML = D.stores.map(s=>`<div class="panel" style="text-align:center"><span class="trust__ic" style="margin:0 auto 12px">${icon('syringe')}</span><h3>${s.name}</h3><p style="margin:0 0 4px"><b>${s.clinic}</b></p><p class="muted" style="margin:0">${s.address} · ${s.phone}</p></div>`).join('');
}

/* ---------- Blog ---------- */
function blog(){
  const id = W.param('post'); const post = D.posts.find(p=>p.id===id);
  if(post){
    document.title = post.title + ' | Western Feed & Pet Supply';
    document.body.classList.add('is-article');
    const words = [post.excerpt, ...post.body].join(' ').split(/\s+/).length, mins = Math.max(2, Math.round(words/200)+1);
    const [lead, ...rest] = post.body;
    // pull quote = first sentence of the second paragraph
    const quote = (rest[0]||'').split(/(?<=\.)\s/)[0];
    const pets = {Wildlife:['wildlife'], Equine:['horse'], 'Dog & Cat':['dog','cat']}[post.cat] || [];
    const shop = D.products.filter(p=>pets.includes(p.pet)).slice(0,4);
    const url = encodeURIComponent(location.href), ttl = encodeURIComponent(post.title);
    const linkIc = '<svg class="icon" viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
    const share = `<div class="ed-share" aria-label="Share this story">
        <button type="button" class="ed-share__btn" data-copy aria-label="Copy link">${linkIc}</button>
        <a class="ed-share__btn" href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener" aria-label="Share on Facebook">${icon('fb')}</a>
        <a class="ed-share__btn" href="mailto:?subject=${ttl}&body=${url}" aria-label="Share by email">${icon('mail')}</a></div>`;
    const arrowSvg = '<svg class="icon icon--arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    $('#blogRoot').innerHTML = `<article class="ed">
      <header class="ed-head">
        <div class="crumbs"><a href="index.html">Home</a><span><a href="blog.html">Blog</a></span><span>${esc(post.cat)}</span></div>
        <span class="ed-kicker">${esc(post.cat)}</span>
        <h1 class="ed-title">${esc(post.title)}</h1>
        <p class="ed-dek">${esc(post.excerpt)}</p>
        <div class="ed-byline">
          <img src="assets/img/logo-badge.png" alt="" class="ed-byline__av">
          <div class="ed-byline__who"><b>The Western Feed Team</b><span>${post.date} · ${mins} min read</span></div>
          ${share}
        </div>
      </header>
      <figure class="ed-cover"><div class="ed-cover__frame" style="--cover:url('${post.img}')"><img src="${post.img}" alt="${esc(post.title)}"></div><figcaption>From the Barn · ${esc(post.cat)} notes from our Sacramento stores</figcaption></figure>
      <div class="ed-body">
        <p class="ed-lead">${esc(lead)}</p>
        ${quote?`<blockquote class="ed-quote"><p>${esc(quote)}</p><cite>Western Feed &amp; Pet Supply</cite></blockquote>`:''}
        ${rest.map(t=>`<p>${esc(t)}</p>`).join('')}
        <aside class="ed-note">
          <span class="ed-note__ic">${icon('chat')}</span>
          <div><b>Questions? Ask the people who feed them too.</b><p>Our team has been helping Sacramento families since 1932. Stop by any of our three stores or give us a call.</p></div>
          <a href="locations.html" class="btn btn--accent btn--sm">Find a store ${arrowSvg}</a>
        </aside>
        <div class="ed-foot"><span>Filed under <a href="blog.html">${esc(post.cat)}</a></span>${share}</div>
      </div>
    </article>
    ${shop.length?`<section class="ed-shop"><div class="ed-sec-head"><span class="ed-kicker">Shop this story</span><h2>Everything mentioned, in stock</h2></div><div class="grid grid--4">${shop.map(W.productCard).join('')}</div></section>`:''}
    <section class="ed-more"><div class="ed-sec-head"><span class="ed-kicker">Keep reading</span><h2>More from the Barn</h2></div><div class="grid grid--3">${D.posts.filter(p=>p.id!==id).slice(0,3).map(postCard).join('')}</div>
      <div class="sec-more"><a href="blog.html" class="btn btn--accent">All stories ${arrowSvg}</a></div></section>`;
    $('#blogRoot').addEventListener('click', e=>{ const c=e.target.closest('[data-copy]'); if(!c) return;
      (navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>W.toast('Link copied'),()=>W.toast('Copy the link from the address bar')); });
    return;
  }
  const cats = ['All', ...new Set(D.posts.map(p=>p.cat))];
  $('#blogRoot').innerHTML = `<div class="filter-pills">${cats.map((c,i)=>`<button class="${i?'':'is-active'}" data-c="${c}">${c}</button>`).join('')}</div><div class="grid grid--3" id="postList"></div>`;
  const draw = c => $('#postList').innerHTML = D.posts.filter(p=>c==='All'||p.cat===c).map(postCard).join('');
  $('#blogRoot').addEventListener('click', e=>{ const b=e.target.closest('[data-c]'); if(!b) return; $$('[data-c]').forEach(x=>x.classList.toggle('is-active',x===b)); draw(b.dataset.c); });
  draw('All');
}

/* ---------- Contact ---------- */
function contact(){
  const topic = W.param('topic'); if(topic==='feed') $('#cTopic').value='Feeding advice';
  $('#contactForm').addEventListener('submit', e=>{
    e.preventDefault(); let ok=true;
    const chk=(id,cond)=>{ const f=$('#'+id).closest('.field'); f.classList.toggle('invalid',!cond); ok=ok&&cond; };
    chk('cName', $('#cName').value.trim().length>1); chk('cEmail', /^\S+@\S+\.\S+$/.test($('#cEmail').value)); chk('cMsg', $('#cMsg').value.trim().length>9);
    if(!ok) return;
    const msgs=W.store.get('wf_msgs',[]); msgs.push({name:$('#cName').value, email:$('#cEmail').value, topic:$('#cTopic').value, store:$('#cStore').value, msg:$('#cMsg').value, at:Date.now()}); W.store.set('wf_msgs',msgs);
    e.target.reset(); W.toast('Thanks! Your message was sent, we reply within one business day.');
  });
}

const PAGES = { home, shop, product, cart:cartPage, account, brands, specials, autoship, delivery, locations, blog, contact };
document.addEventListener('DOMContentLoaded', ()=>{ initZipForms(); PAGES[document.body.dataset.page]?.(); });
})();
