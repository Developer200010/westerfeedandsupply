/* =========================================================
   Western Feed & Pet Supply, shared core
   Header / footer / cart / search / cards / animations
   ========================================================= */
(function(){
const D = WF_DATA;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ---------- Icons (inline SVG) ---------- */
const ICONS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart:'<path d="M6 7h13l-1.5 9h-10z"/><path d="M6 7 5 3H2"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  store:'<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6z"/><path d="M10 20v-5h4v5"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M15 6l-6 6 6 6"/>', right:'<path d="M9 6l6 6-6 6"/>',
  down:'<path d="M6 9l6 6 6-6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h10"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  send:'<path d="M4 12 20 4l-6 16-3-7z"/>',
  leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.8-3M4 5v4h4"/><path d="M4 13a8 8 0 0 0 14.8 3M20 19v-4h-4"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12"/><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 0 6-1.5S14 5 12 9"/>',
  paw:'<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3z"/>',
  pawFill:'<g stroke="none" fill="currentColor"><ellipse cx="6.5" cy="9.5" rx="2" ry="2.5"/><ellipse cx="10" cy="5.5" rx="2" ry="2.5"/><ellipse cx="14.5" cy="5.5" rx="2" ry="2.5"/><ellipse cx="18" cy="9.5" rx="2" ry="2.5"/><path d="M7.5 17c0-3.2 2.2-6 4.7-6s4.8 2.8 4.8 6c0 2.4-2 3-4.8 3s-4.7-.6-4.7-3z"/></g>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  google:'<path d="M20 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.5a3.9 3.9 0 0 1-1.7 2.5v2.1h2.7c1.6-1.5 2.5-3.6 2.5-6.2z"/><path d="M12 20.5c2.3 0 4.2-.8 5.5-2.1l-2.7-2.1c-.7.5-1.7.8-2.8.8a4.9 4.9 0 0 1-4.6-3.4H4.6v2.2A8.5 8.5 0 0 0 12 20.5z"/>',
  fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
  ig:'<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".6"/>',
  syringe:'<path d="m18 3 3 3M15 6l3 3M8 13l-4 4v3h3l4-4M7 10l7 7M10 7l7 7 2-2-7-7z"/>',
  home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>'
};
const icon = (n, c='') => `<svg class="icon ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;

/* ---------- Helpers ---------- */
const money = n => '$' + (Math.round(n*100)/100).toFixed(2);
const param = k => new URLSearchParams(location.search).get(k);
const store = {
  get:(k,f)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? f; }catch(e){ return f; } },
  set:(k,v)=>localStorage.setItem(k, JSON.stringify(v))
};
const product = id => D.products.find(p=>p.id===id);
const brand = id => D.brands.find(b=>b.id===id) || {name:id};
const pet = id => D.pets.find(p=>p.id===id);
const petsOf = p => p.pets || [p.pet];
const priceAt = (p,i=0) => { const base = p.sizes[i][1]; return p.sale ? base*(1-p.sale) : base; };
const minPrice = p => Math.min(...p.sizes.map((s,i)=>priceAt(p,i)));
const stars = r => '★★★★★'.slice(0,Math.round(r)) + '☆☆☆☆☆'.slice(0,5-Math.round(r));
const imgCls = p => p.cover ? 'cover' : '';
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Store hours ---------- */
const toMin = t => { const m = t.match(/(\d+):(\d+)(am|pm)/); let h = +m[1]%12; if(m[3]==='pm') h+=12; return h*60 + +m[2]; };
const hoursFor = (s, day) => day===0 ? s.hours.sun : day===6 ? s.hours.sat : s.hours.wk;
function storeStatus(s, now=new Date()){
  const h = hoursFor(s, now.getDay()); const cur = now.getHours()*60+now.getMinutes();
  const open = cur>=toMin(h[0]) && cur<toMin(h[1]);
  return { open, hours:`${h[0]} to ${h[1]}`, text: open ? `Open today · until ${h[1]}` : (cur<toMin(h[0]) ? `Opens today ${h[0]}` : 'Closed · opens tomorrow') };
}

/* ---------- Delivery ---------- */
const DAYN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAYL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function zoneFor(zip){
  zip = String(zip||'').trim();
  const z = D.zones.find(z=>z.zips.includes(zip));
  return z ? {...z, storeObj: D.stores.find(s=>s.id===z.store)} : null;
}
/* next n available dates for given weekday list, honoring cutoff & blocked dates */
function nextDates(days, n=6, now=new Date()){
  const out=[]; const d=new Date(now); d.setHours(0,0,0,0);
  d.setDate(d.getDate() + (now.getHours()>=D.cutoffHour ? 2 : 1));
  let guard=0;
  while(out.length<n && guard++<60){
    if(days.includes(d.getDay()) && !D.blocked.includes(iso(d))) out.push(new Date(d));
    d.setDate(d.getDate()+1);
  }
  return out;
}
const fmtDate = d => `${DAYN[d.getDay()]}, ${d.toLocaleString('en-US',{month:'short'})} ${d.getDate()}`;

/* ---------- Cart ---------- */
const cart = {
  items(){ return store.get('wf_cart', []); },
  save(items){ store.set('wf_cart', items); updateCount(true); document.dispatchEvent(new CustomEvent('cart:change')); },
  add(id, size=0, qty=1, sub=null){
    const items = this.items(); const key = `${id}|${size}|${sub||0}`;
    const ex = items.find(i=>i.key===key);
    ex ? ex.qty += qty : items.push({key,id,size,qty,sub});
    this.save(items);
    const p = product(id);
    toast(`<b>${esc(p.name)}</b> added to cart <a href="cart.html">View cart</a>`, p.img);
  },
  setQty(key, qty){ let items=this.items(); const it=items.find(i=>i.key===key); if(!it) return; it.qty=Math.max(1,Math.min(99,qty)); this.save(items); },
  remove(key){ this.save(this.items().filter(i=>i.key!==key)); },
  clear(){ this.save([]); },
  lines(){ return this.items().map(i=>{ const p=product(i.id); if(!p) return null; const unit = priceAt(p,i.size)*(i.sub?1-D.subDiscount:1); return {...i,p,unit,total:unit*i.qty,sizeLabel:p.sizes[i.size][0]}; }).filter(Boolean); },
  count(){ return this.items().reduce((a,i)=>a+i.qty,0); },
  subtotal(){ return this.lines().reduce((a,l)=>a+l.total,0); }
};
function updateCount(bump){
  $$('[data-cart-count]').forEach(el=>{ const c=cart.count(); el.textContent=c; el.style.display=c?'grid':'none'; if(bump){ el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } });
}

/* ---------- Wishlist ---------- */
const wish = {
  list(){ return store.get('wf_wish', []); },
  has(id){ return this.list().includes(id); },
  toggle(id){ const l=this.list(); const i=l.indexOf(id); i>-1?l.splice(i,1):l.push(id); store.set('wf_wish',l); return i===-1; }
};

/* ---------- Toast ---------- */
let toastT;
function toast(html, img){
  let t = $('#toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.innerHTML = (img?`<img src="${img}" alt="">`:'') + `<span>${html}</span>`;
  requestAnimationFrame(()=>t.classList.add('is-show'));
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('is-show'), 3200);
}

/* ---------- Product card ---------- */
function productCard(p){
  const b = brand(p.brand); const multi = p.sizes.length>1;
  const badges = [
    p.sale ? `<span class="tag tag--sale">${Math.round(p.sale*100)}% off</span>` : '',
    p.isNew ? '<span class="tag tag--accent">New</span>' : '',
    p.best && p.best<=6 && !p.sale && !p.isNew ? '<span class="tag">Best seller</span>' : ''
  ].join('');
  const priceHTML = i => `${money(priceAt(p,i))}${p.sale?`<s>${money(p.sizes[i][1])}</s>`:''}`;
  return `<article class="card" data-pid="${p.id}">
    <div class="card__media">
      <div class="card__badges">${badges}</div>
      <button class="heart ${wish.has(p.id)?'is-on':''}" data-wish="${p.id}" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button>
      <a class="card__img" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" class="${imgCls(p)}" loading="lazy"></a>
    </div>
    <div class="card__body">
      <div class="card__top"><span class="card__brand">${esc(b.name)}</span><span class="card__rating" aria-label="Rated ${p.rating} out of 5"><span class="stars" aria-hidden="true">★</span><b>${p.rating.toFixed(1)}</b><span>(${p.reviews})</span></span></div>
      <a class="card__title" href="product.html?id=${p.id}">${esc(p.name)}</a>
      ${multi ? `<div class="card__sizes" role="group" aria-label="Size">${p.sizes.map((s,i)=>`<button type="button" data-size="${i}" class="${i?'':'is-on'}" aria-pressed="${!i}">${s[0]}</button>`).join('')}</div>` : ''}
      <div class="card__foot">
        <div class="card__price ${p.sale?'is-sale':''}" data-price>${priceHTML(0)}</div>
        <button class="card__add" type="button" data-add="${p.id}" data-idx="0" aria-label="Add ${esc(p.name)} to cart">${icon('bag')}<span>Add</span></button>
      </div>
    </div>
  </article>`;
}
function bindCards(root=document){
  root.addEventListener('click', e=>{
    const w = e.target.closest('[data-wish]');
    if(w){ e.preventDefault(); const on = wish.toggle(w.dataset.wish); w.classList.toggle('is-on', on); toast(on?'Saved to your wishlist':'Removed from wishlist'); return; }
    const sz = e.target.closest('.card [data-size]');
    if(sz){ const card = sz.closest('.card'); const p = D.products.find(x=>x.id===card.dataset.pid); const i = +sz.dataset.size;
      $$('[data-size]',card).forEach(b=>{ const on=b===sz; b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on); });
      $('[data-price]',card).innerHTML = `${money(priceAt(p,i))}${p.sale?`<s>${money(p.sizes[i][1])}</s>`:''}`;
      $('[data-add]',card).dataset.idx = i; return; }
    const a = e.target.closest('[data-add]');
    if(a){ e.preventDefault(); cart.add(a.dataset.add, +(a.dataset.idx||0), 1); openCartDrawer(); return; }
    const card = e.target.closest('.card[data-pid]');
    if(card && !e.target.closest('a,button,input,select,label') && !getSelection().toString()){
      const url = 'product.html?id=' + encodeURIComponent(card.dataset.pid);
      (e.ctrlKey || e.metaKey) ? window.open(url, '_blank') : (location.href = url);
    }
  });
}

/* ---------- Header ---------- */
function megaPets(){
  const groups = [...new Set(D.pets.map(p=>p.group))];
  const cols = groups.map(g=>`<div class="mega__col"><h4>${g}</h4>
    ${D.pets.filter(p=>p.group===g).map(pt=>`<a class="mega__pet" href="shop.html?pet=${pt.id}"><img src="${pt.img}" alt="">${pt.name}</a>`).join('')}</div>`).join('');
  return `<div class="mega"><div class="container mega__inner mega__inner--pets">${cols}
    <a class="mega__promo" href="autoship.html"><img src="${IMG}dog-delivery.jpg" alt=""><div><h3>Never run out of feed again</h3><p>Autoship on your schedule, skip, pause or cancel anytime.</p><span class="btn btn--light btn--sm">How it works ${icon('arrow','icon--arrow')}</span></div></a>
  </div></div>`;
}
function megaBrands(){
  const tiles = D.brands.map(b=>`<a class="mbl" href="shop.html?brand=${b.id}" aria-label="Shop ${esc(b.name)}" title="${esc(b.name)}">
      ${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}"${b.invert?' class="is-invert"':''}>`:`<span class="mbl__word">${esc(b.name)}</span>`}
    </a>`).join('');
  return `<div class="mega"><div class="container mega__inner mega__inner--brands">
    <div class="mbl-wall">
      <div class="mbl-wall__head"><h4>Shop by brand</h4><span>${D.brands.length} brands we trust</span></div>
      <div class="mbl-wall__grid">${tiles}
        <a class="mbl mbl--all" href="brands.html"><span>All brands</span>${icon('arrow')}</a>
      </div>
    </div>
  </div></div>`;
}
const NAV = [
  {href:'index.html', label:'Home', page:'home'},
  {href:'shop.html', label:'Shop by Pet', page:'shop', mega:'pets'},
  {href:'brands.html', label:'Shop by Brand', page:'brands', mega:'brands'},
  {href:'specials.html', label:'December Specials', page:'specials', hl:true},
  {href:'autoship.html', label:'Autoship', page:'autoship'},
  {href:'delivery.html', label:'Local Delivery & Pickup', page:'delivery'},
  {href:'locations.html', label:'Locations & Hours', page:'locations'},
  {href:'about.html', label:'About', page:'about', drop:[['about.html','Our Story'],['locations.html#clinics','Shot Clinics'],['blog.html','From the Barn (Blog)'],['contact.html','Contact Us']]}
];
function renderHeader(){
  const page = document.body.dataset.page;
  const main = D.stores[0]; const st = storeStatus(main);
  const nav = NAV.map(n=>{
    const cls = `nav__link ${n.page===page?'is-active':''} ${n.hl?'nav__link--hl':''}`;
    if(n.mega) return `<li class="has-mega"><a class="${cls}" href="${n.href}">${n.label} ${icon('down')}</a>${n.mega==='pets'?megaPets():megaBrands()}</li>`;
    if(n.drop) return `<li class="dropdown"><a class="${cls}" href="${n.href}">${n.label} ${icon('down')}</a><div class="dropdown__menu">${n.drop.map(d=>`<a href="${d[0]}">${d[1]}</a>`).join('')}</div></li>`;
    return `<li><a class="${cls}" href="${n.href}">${n.label}</a></li>`;
  }).join('');
  const msgs = [
    `${icon('truck','icon--sm')} Free local delivery on orders over $${D.freeDeliveryMin} · <a href="delivery.html">Check your ZIP</a>`,
    `Holiday hours: all stores closed Dec 25 &amp; Jan 1 · <a href="locations.html">See hours</a>`,
    `Stocking stuffers from $3.99 &amp; 20% off CBD this month · <a href="specials.html">Shop specials</a>`
  ];
  $('#site-header').outerHTML = `
  <div class="announce"><div class="container announce__inner">
    <button aria-label="Previous message" data-ann="-1">${icon('left','icon--sm')}</button>
    <div class="announce__track">${msgs.map((m,i)=>`<p class="${i?'':'is-active'}">${m}</p>`).join('')}</div>
    <button aria-label="Next message" data-ann="1">${icon('right','icon--sm')}</button>
  </div></div>
  <header class="header" id="header">
    <div class="container header__main">
      <button class="icon-btn header__burger" aria-label="Open menu" data-open="menuDrawer">${icon('menu')}</button>
      <a class="logo" href="index.html" aria-label="Western Feed & Pet Supply home"><img src="${IMG}logo.png" alt="Western Feed & Pet Supply logo"><span class="logo__text"><strong>Western Feed</strong><small>&amp; Pet Supply · Since 1932</small></span></a>
      <form class="search" action="shop.html" role="search" id="searchForm">
        <div class="search__box"><input type="search" name="q" placeholder="Search food, feed, brands…" autocomplete="off" aria-label="Search products"><button type="submit" aria-label="Search">${icon('search')}</button></div>
        <div class="suggest" id="suggest"></div>
      </form>
      <div class="header__meta">
        <a class="meta-chip" href="locations.html">${icon('clock')}<span><b><i class="dot ${st.open?'':'closed'}"></i>${st.open?'Open now':'Closed now'}</b>${st.hours} · Carmichael</span></a>
        <a class="meta-chip" href="tel:9164851311">${icon('phone')}<span><b>${D.phone}</b>Call the store</span></a>
      </div>
      <div class="header__actions">
        <button class="icon-btn search-toggle" aria-label="Search" style="display:none">${icon('search')}</button>
        <a class="icon-btn" href="account.html" aria-label="Account">${icon('user')}</a>
        <a class="icon-btn" href="account.html#wishlist" aria-label="Wishlist">${icon('heart')}</a>
        <button class="icon-btn" aria-label="Open cart" data-open="cartDrawer">${icon('cart')}<span class="badge-count" data-cart-count>0</span></button>
      </div>
    </div>
    <nav class="nav" aria-label="Main"><div class="container"><ul class="nav__list">${nav}</ul></div></nav>
  </header>
  ${renderMobileMenu()}
  ${renderCartDrawer()}
  <div class="overlay" id="overlay"></div>`;
}
function renderMobileMenu(){
  const acc = (title, links) => `<div class="m-acc"><button>${title} ${icon('down')}</button><div class="m-acc__panel">${links}</div></div>`;
  const pets = D.pets.map(p=>`<a href="shop.html?pet=${p.id}">${p.name}</a>`).join('');
  const brands = D.brands.map(b=>`<a href="shop.html?brand=${b.id}">${b.name}</a>`).join('') + '<a href="brands.html">All brands →</a>';
  return `<aside class="drawer drawer--left" id="menuDrawer" aria-label="Menu">
    <div class="drawer__head"><a class="logo" href="index.html"><img src="${IMG}logo.png" alt="" style="width:40px;height:40px"><span class="logo__text"><strong>Western Feed</strong></span></a><button class="icon-btn" data-close aria-label="Close menu">${icon('x')}</button></div>
    <div class="drawer__body m-nav">
      <form action="shop.html" class="search__box" style="margin:8px 0 10px"><input type="search" name="q" placeholder="Search products…" aria-label="Search"><button aria-label="Search">${icon('search')}</button></form>
      <a href="index.html">Home</a>
      ${acc('Shop by Pet', pets)}
      ${acc('Shop by Brand', brands)}
      <a href="specials.html" style="color:var(--accent)">December Specials</a>
      <a href="autoship.html">Autoship &amp; Save</a>
      <a href="delivery.html">Local Delivery &amp; Pickup</a>
      <a href="locations.html">Locations &amp; Hours</a>
      ${acc('About', '<a href="about.html">Our Story</a><a href="locations.html#clinics">Shot Clinics</a><a href="blog.html">Blog</a><a href="contact.html">Contact</a>')}
      <a href="account.html">My Account</a>
      <div class="m-nav__meta">
        <a class="meta-chip" href="tel:9164851311" style="border:0;padding:0">${icon('phone')}<span><b>${D.phone}</b>Call the store</span></a>
        <a class="meta-chip" href="locations.html" style="border:0;padding:0">${icon('pin')}<span><b>3 Sacramento-area stores</b>Carmichael · Sacramento · Orangevale</span></a>
      </div>
    </div>
  </aside>`;
}

/* ---------- Cart drawer ---------- */
function renderCartDrawer(){
  return `<aside class="drawer drawer--right" id="cartDrawer" aria-label="Cart">
    <div class="drawer__head"><h3>Your Cart</h3><button class="icon-btn" data-close aria-label="Close cart">${icon('x')}</button></div>
    <div class="drawer__body" id="drawerBody"></div>
    <div class="drawer__foot" id="drawerFoot"></div>
  </aside>`;
}
function progressHTML(sub){
  const left = D.freeDeliveryMin - sub; const pct = Math.min(100, sub/D.freeDeliveryMin*100);
  return `<div class="progress"><p>${left>0?`You’re <b>${money(left)}</b> away from <b>free local delivery</b>`:'🎉 You’ve unlocked <b>free local delivery</b>!'}</p><div class="progress__bar"><span style="width:${pct}%"></span></div></div>`;
}
function drawCart(){
  const body=$('#drawerBody'), foot=$('#drawerFoot'); if(!body) return;
  const lines = cart.lines();
  if(!lines.length){
    body.innerHTML = `<div class="empty" style="margin-top:20px;border:0">${icon('cart')}<h3>Your cart is empty</h3><p class="muted">Let’s find something your animals will love.</p><a href="shop.html" class="btn btn--primary">Start shopping ${icon('arrow','icon--arrow')}</a></div>`;
    foot.innerHTML=''; return;
  }
  const sub = cart.subtotal();
  body.innerHTML = progressHTML(sub) + lines.map(l=>`<div class="mini-line">
    <div class="line__img"><img src="${l.p.img}" alt="" class="${imgCls(l.p)}"></div>
    <div><a class="line__name" href="product.html?id=${l.id}">${esc(l.p.name)}</a>
      <div class="line__meta">${l.sizeLabel}${l.sub?` · Autoship every ${l.sub} wks`:''}</div>
      <div class="mini-line__row"><div class="qty qty--sm"><button data-q="-1" data-k="${l.key}" aria-label="Decrease">${icon('minus','icon--sm')}</button><input value="${l.qty}" readonly aria-label="Quantity"><button data-q="1" data-k="${l.key}" aria-label="Increase">${icon('plus','icon--sm')}</button></div><b>${money(l.total)}</b></div>
      <button class="line__remove" data-rm="${l.key}">Remove</button>
    </div></div>`).join('');
  foot.innerHTML = `<div class="sum-row total" style="margin:0 0 4px;border:0;padding-top:0"><span>Subtotal</span><span>${money(sub)}</span></div>
    <p class="muted" style="font-size:12.5px;margin:0 0 14px">Delivery, pickup &amp; taxes calculated at checkout.</p>
    <a href="cart.html" class="btn btn--primary btn--block">Choose delivery or pickup ${icon('arrow','icon--arrow')}</a>`;
}
function openCartDrawer(){ drawCart(); openPanel('cartDrawer'); }

/* ---------- Panels ---------- */
function openPanel(id){ $('#'+id)?.classList.add('is-open'); $('#overlay')?.classList.add('is-open'); document.body.style.overflow='hidden'; }
function closePanels(){ $$('.drawer.is-open,.filters.is-open').forEach(d=>d.classList.remove('is-open')); $('#overlay')?.classList.remove('is-open'); document.body.style.overflow=''; }

/* ---------- Search with suggestions & synonyms ---------- */
function expandQuery(q){
  q = q.toLowerCase().trim(); let terms=[q];
  Object.entries(D.synonyms).forEach(([k,v])=>{ if(q.includes(k)) terms.push(q.replace(k,v)); });
  return terms;
}
function searchProducts(q){
  if(!q) return D.products;
  const terms = expandQuery(q);
  return D.products.filter(p=>{
    const hay = [p.name, brand(p.brand).name, p.type, p.sub, ...petsOf(p).map(x=>pet(x)?.name), p.desc].join(' ').toLowerCase();
    return terms.some(t=>t.split(/\s+/).every(w=>hay.includes(w)));
  });
}
function initSearch(){
  const form=$('#searchForm'); if(!form) return;
  const input=$('input',form), box=$('#suggest'); let idx=-1;
  const TREND = ['Dog food','Layer feed','Timothy hay','Wild bird seed','Cat food','Salt block'];
  const recent = () => store.get('wf_recent', []);
  const remember = q => { q=q.trim(); if(!q) return; store.set('wf_recent', [q, ...recent().filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,5)); };
  const rx = q => new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');
  const hl = (t,q) => esc(t).replace(rx(esc(q)), '<mark>$1</mark>');
  const go = `<span class="sg__go">${icon('arrow')}</span>`;
  const foot = `<div class="sg__foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>`;
  const render = () => {
    const q=input.value.trim(); let h='';
    if(!q){
      const r = recent();
      if(r.length) h += `<div class="sg__sec"><div class="sg__head"><span>Recent searches</span><button type="button" class="sg__clear" data-clear>Clear</button></div>
        <div class="sg__chips">${r.map(t=>`<a class="sg__chip sg__nav" href="shop.html?q=${encodeURIComponent(t)}" data-q="${esc(t)}">${icon('clock')}${esc(t)}</a>`).join('')}</div></div>`;
      h += `<div class="sg__sec"><div class="sg__head"><span>Trending now</span></div>
        <div class="sg__chips">${TREND.map(t=>`<a class="sg__chip sg__nav" href="shop.html?q=${encodeURIComponent(t)}" data-q="${esc(t)}">${icon('search')}${t}</a>`).join('')}</div></div>
        <div class="sg__sec"><div class="sg__head"><span>Shop by pet</span><a href="shop.html" class="sg__more">View all</a></div>
        <div class="sg__pets">${D.pets.map(p=>`<a class="sg__pet sg__nav" href="shop.html?pet=${p.id}"><img src="${p.img}" alt="" loading="lazy"><span>${p.name.replace(' & Equine','').replace(' & Poultry','')}</span></a>`).join('')}</div></div>`;
    } else {
      const ql = q.toLowerCase();
      const res = searchProducts(q).slice(0,5);
      const pets = D.pets.filter(p=>p.name.toLowerCase().includes(ql)).slice(0,3);
      const types = [...new Set(D.products.map(p=>p.sub))].filter(t=>t.toLowerCase().includes(ql)).slice(0,3);
      const brands = D.brands.filter(b=>b.name.toLowerCase().includes(ql)).slice(0,4);
      if(pets.length || types.length) h += `<div class="sg__sec"><div class="sg__head"><span>Categories</span></div>`
        + pets.map(p=>`<a class="sg__row sg__nav" href="shop.html?pet=${p.id}"><img class="sg__round" src="${p.img}" alt=""><span class="sg__txt"><b>${hl(p.name,q)}</b><small>${D.products.filter(x=>petsOf(x).includes(p.id)).length} products</small></span>${go}</a>`).join('')
        + types.map(t=>`<a class="sg__row sg__nav" href="shop.html?sub=${encodeURIComponent(t)}" data-q="${esc(t)}"><span class="sg__icbox">${icon('search')}</span><span class="sg__txt"><b>${hl(t,q)}</b><small>Product type</small></span>${go}</a>`).join('') + `</div>`;
      if(brands.length) h += `<div class="sg__sec"><div class="sg__head"><span>Brands</span></div><div class="sg__brands">${brands.map(b=>`<a class="sg__brand sg__nav" href="shop.html?brand=${b.id}" title="${esc(b.name)}">${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}"${b.invert?' class="is-invert"':''}>`:`<b>${esc(b.name)}</b>`}</a>`).join('')}</div></div>`;
      if(res.length) h += `<div class="sg__sec"><div class="sg__head"><span>Products</span></div>`
        + res.map(p=>`<a class="sg__row sg__prod sg__nav" href="product.html?id=${p.id}" data-q="${esc(q)}"><span class="sg__thumb"><img src="${p.img}" alt=""></span><span class="sg__txt"><b>${hl(p.name,q)}</b><small>${brand(p.brand).name}</small></span><span class="sg__price">${money(minPrice(p))}</span></a>`).join('') + `</div>`
        + `<a class="sg__all sg__nav" href="shop.html?q=${encodeURIComponent(q)}" data-q="${esc(q)}">See all results for “${esc(q)}” ${icon('arrow')}</a>`;
      if(!h) h = `<div class="sg__empty">${icon('search')}<b>No matches for “${esc(q)}”</b><span>Try “dog food”, “hay” or “seed”.</span></div>`;
    }
    box.innerHTML = `<div class="sg__scroll">${h}</div>${foot}`;
    idx=-1; box.classList.add('is-open'); input.setAttribute('aria-expanded','true');
  };
  const close = () => { box.classList.remove('is-open'); input.setAttribute('aria-expanded','false'); };
  input.setAttribute('aria-controls','suggest'); input.setAttribute('aria-expanded','false');
  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', e=>{
    if(e.key==='Escape'){ close(); return; }
    const items=$$('.sg__nav',box); if(!items.length) return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); idx=(idx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length; items.forEach((it,i)=>it.classList.toggle('is-focus',i===idx)); items[idx].scrollIntoView({block:'nearest'}); }
    if(e.key==='Enter' && idx>-1){ e.preventDefault(); const it=items[idx]; if(it.dataset.q) remember(it.dataset.q); location.href=it.href; }
  });
  form.addEventListener('submit', ()=>remember(input.value));
  box.addEventListener('click', e=>{
    if(e.target.closest('[data-clear]')){ e.preventDefault(); store.set('wf_recent', []); render(); input.focus(); return; }
    const a=e.target.closest('[data-q]'); if(a) remember(a.dataset.q);
  });
  document.addEventListener('click', e=>{ if(e.target.isConnected && !form.contains(e.target)) close(); });
  const tog=$('.search-toggle');
  const mq = matchMedia('(max-width:640px)');
  const setTog = () => tog.style.display = mq.matches ? 'grid' : 'none';
  setTog(); mq.addEventListener('change', setTog);
  tog.addEventListener('click', ()=>{ form.classList.toggle('is-mobile-open'); if(form.classList.contains('is-mobile-open')) input.focus(); });
}

/* ---------- Footer ---------- */
function renderFooter(){
  const el=$('#site-footer'); if(!el) return;
  el.outerHTML = `
  <section class="container"><div class="features">
    <div class="feature">${icon('truck')}<div><b>Free Local Delivery</b><small>On orders over $${D.freeDeliveryMin}</small></div></div>
    <div class="feature">${icon('car')}<div><b>Pickup &amp; Curbside</b><small>Ready at 3 local stores</small></div></div>
    <div class="feature">${icon('shield')}<div><b>Secure Payments</b><small>Card, Apple Pay &amp; Google Pay</small></div></div>
    <div class="feature">${icon('chat')}<div><b>Real Feed Experts</b><small>Family-run since 1932</small></div></div>
  </div></section>
  <footer class="footer" style="margin-top:60px">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="logo" href="index.html"><img src="${IMG}logo.png" alt="Western Feed & Pet Supply"><span class="logo__text"><strong>Western Feed</strong><small>&amp; Pet Supply</small></span></a>
          <p>Serving Sacramento’s pets and their people for over 90 years. Great service, great products, great prices.</p>
          <div class="socials"><a href="#" aria-label="Facebook">${icon('fb')}</a><a href="#" aria-label="Instagram">${icon('ig')}</a><a href="#" aria-label="Google reviews">${icon('star')}</a></div>
        </div>
        <div><h4>Shop</h4><ul class="footer__pets">${D.pets.map(p=>`<li><a href="shop.html?pet=${p.id}">${p.name}</a></li>`).join('')}<li><a href="brands.html">All Brands</a></li></ul></div>
        <div><h4>Customer Care</h4><ul><li><a href="delivery.html">Local Delivery</a></li><li><a href="delivery.html#pickup">Pickup &amp; Curbside</a></li><li><a href="autoship.html">Autoship</a></li><li><a href="account.html">My Account</a></li><li><a href="contact.html">Contact Us</a></li><li><a href="delivery.html#faq">FAQs</a></li></ul></div>
        <div><h4>About</h4><ul><li><a href="about.html">Our Story</a></li><li><a href="locations.html">Locations &amp; Hours</a></li><li><a href="locations.html#clinics">Shot Clinics</a></li><li><a href="specials.html">Specials</a></li><li><a href="blog.html">Blog</a></li></ul></div>
        <div class="footer__news"><h4>Join Our Pack</h4><p style="font-size:13.5px;margin:0 0 8px">Monthly specials, new arrivals &amp; feeding tips, straight to your inbox.</p>
          <form data-news><input type="email" required placeholder="Enter your email" aria-label="Email"><button aria-label="Subscribe">${icon('send','icon--sm')}</button></form></div>
      </div>
      <div class="footer__stores">${D.stores.map(s=>`<div class="footer__store">${icon('pin')}<div><b>${s.name}</b>${s.address}, ${s.city}<br><a href="tel:${s.phone.replace(/\D/g,'')}">${s.phone}</a></div></div>`).join('')}</div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Western Feed &amp; Pet Supply. All rights reserved.</span>
        <span class="dh-credit">Made with ❤️ by <a href="https://digitalheroesco.com/" target="_blank" rel="noopener"><img src="${IMG}dh-logo-dark.webp" alt="Digital Heroes logo"><span class="dh-name">Digital Heroes</span></a></span>
        <div class="footer__legal"><a href="#">Privacy Policy</a><a href="#">Terms</a><a href="delivery.html">Delivery Policy</a><a href="#">Returns</a><a href="#">Accessibility</a></div>
      </div>
    </div>
  </footer>`;
}

/* ---------- Reveal on scroll ---------- */
function initReveal(){
  const els=$$('.reveal,.reveal-stagger');
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('is-in')); return; }
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target); } }),{threshold:.12, rootMargin:'0px 0px -40px 0px'});
  els.forEach(e=>io.observe(e));
}

/* ---------- Carousel ---------- */
function initCarousels(){
  $$('[data-carousel]').forEach(c=>{
    const track=$('.carousel__track',c);
    $$('[data-dir]',c.closest('section')||c).forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:(+b.dataset.dir)*track.clientWidth*.8,behavior:'smooth'})));
  });
}

/* ---------- Featured Deals: flyer tilt, mobile scroll stack, discount count-up ---------- */
function initDeals(){
  const wrap=$('[data-deals]');
  if(!wrap||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if(matchMedia('(hover:hover)').matches) $$('.deal',wrap).forEach(d=>{
    const tilt=(x,y)=>{ d.style.setProperty('--ry',x+'deg'); d.style.setProperty('--rx',y+'deg'); };
    d.addEventListener('pointermove',e=>{
      const r=d.getBoundingClientRect();
      tilt(((e.clientX-r.left)/r.width-.5)*18,(.5-(e.clientY-r.top)/r.height)*14);
    });
    d.addEventListener('pointerleave',()=>tilt(0,0));
  });
  /* mobile: cards pin and stack, driven by scroll position */
  const cards=$$('.deal',wrap), mq=matchMedia('(max-width:640px)'), PEEK=10;
  let tops=[], H=0, tick=false, lastW=0;
  const draw=()=>{
    tick=false;
    if(!mq.matches||!H) return;
    const pos=cards.map(d=>d.getBoundingClientRect().top);
    for(let n=1;n<cards.length;n++){
      const p=Math.min(1,Math.max(0,1-(pos[n]-tops[n])/H)).toFixed(3);
      cards[n].style.setProperty('--p',p);
      if(n===1) cards[0].style.setProperty('--p',p);
    }
  };
  const measure=()=>{
    wrap.classList.toggle('is-stack',mq.matches);
    cards.forEach(d=>d.style.removeProperty('--h'));
    if(!mq.matches) return;
    H=Math.max(...cards.map(d=>d.offsetHeight));
    const hdr=$('#header'), base=Math.min((hdr?hdr.offsetHeight:0)+10, innerHeight-H-PEEK-12);
    tops=cards.map((_,n)=>base+n*PEEK);
    cards.forEach((d,n)=>{ d.style.setProperty('--h',H+'px'); d.style.setProperty('--top',tops[n]+'px'); });
    draw();
  };
  measure(); lastW=innerWidth;
  addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);
  /* width only: the mobile address bar showing or hiding must not re-pin the cards mid-scroll */
  addEventListener('resize',()=>{ if(innerWidth!==lastW){ lastW=innerWidth; measure(); } });
  addEventListener('scroll',()=>{ if(!tick){ tick=true; requestAnimationFrame(draw); } },{passive:true});

  const num=$('[data-countup]',wrap);
  if(!num||!('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(es=>{
    if(!es.some(e=>e.isIntersecting)) return;
    io.disconnect();
    const end=+num.dataset.countup, t0=performance.now();
    const step=t=>{ const p=Math.min(1,Math.max(0,(t-t0)/1200)); num.textContent=Math.round(end*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  },{threshold:.6});
  io.observe(num);
}

/* ---------- Accordions (FAQ / mobile menu / filters) ---------- */
function initAccordions(){
  document.addEventListener('click', e=>{
    const q=e.target.closest('.faq__q');
    if(q){ const it=q.parentElement, a=$('.faq__a',it); it.classList.toggle('is-open'); a.style.maxHeight = it.classList.contains('is-open') ? a.scrollHeight+'px' : 0; }
    const m=e.target.closest('.m-acc>button');
    if(m){ const it=m.parentElement, p=$('.m-acc__panel',it); it.classList.toggle('is-open'); p.style.maxHeight = it.classList.contains('is-open') ? p.scrollHeight+'px' : 0; }
  });
}

/* ---------- Newsletter (mock) ---------- */
function initNewsletters(){
  document.addEventListener('submit', e=>{
    const f=e.target.closest('[data-news]'); if(!f) return;
    e.preventDefault(); const em=$('input[type=email]',f);
    if(!em.checkValidity()){ em.focus(); return; }
    const list=store.get('wf_news',[]); list.push({email:em.value, pets:$$('.chip.is-on',f).map(c=>c.textContent), at:Date.now()}); store.set('wf_news',list);
    f.reset(); $$('.chip.is-on',f).forEach(c=>c.classList.remove('is-on'));
    toast('Thanks for joining the pack! Check your inbox for a welcome coupon.');
  });
  document.addEventListener('click', e=>{ const c=e.target.closest('.chip'); if(c) c.classList.toggle('is-on'); });
}

/* ---------- Global init ---------- */
function init(){
  renderHeader(); renderFooter(); updateCount(); initSearch(); initAccordions(); initNewsletters(); bindCards();
  // announcement rotator
  const ps=$$('.announce__track p'); let ai=0;
  const show = d => { ps[ai].classList.remove('is-active'); ps[ai].classList.add('is-out'); const prev=ps[ai]; setTimeout(()=>prev.classList.remove('is-out'),500); ai=(ai+d+ps.length)%ps.length; ps[ai].classList.add('is-active'); };
  let at=setInterval(()=>show(1),4500);
  $$('[data-ann]').forEach(b=>b.addEventListener('click',()=>{ clearInterval(at); show(+b.dataset.ann); at=setInterval(()=>show(1),4500); }));
  // sticky header shadow
  // expose full header height (announcement + header + nav) so sections can fill exactly one screen
  const setHdr = () => { if(scrollY<10) document.documentElement.style.setProperty('--hdr', ($('.announce').offsetHeight + $('#header').offsetHeight) + 'px'); };
  setHdr(); addEventListener('resize', setHdr); addEventListener('load', setHdr);
  document.body.insertAdjacentHTML('beforeend', `<button class="to-top" id="toTop" aria-label="Back to top">${icon('arrow')}</button>`);
  const h=$('#header'), tt=$('#toTop');
  const onS=()=>{ h.classList.toggle('is-scrolled', scrollY>10); tt.classList.toggle('is-show', scrollY>700); };
  onS(); addEventListener('scroll', onS, {passive:true});
  tt.addEventListener('click', ()=>scrollTo({top:0, behavior:'smooth'}));
  // panels
  document.addEventListener('click', e=>{
    const o=e.target.closest('[data-open]'); if(o){ o.dataset.open==='cartDrawer' ? openCartDrawer() : openPanel(o.dataset.open); }
    if(e.target.closest('[data-close]') || e.target.id==='overlay') closePanels();
    const q=e.target.closest('#drawerBody [data-q]'); if(q){ const it=cart.items().find(i=>i.key===q.dataset.k); cart.setQty(q.dataset.k, it.qty + +q.dataset.q); }
    const r=e.target.closest('#drawerBody [data-rm]'); if(r) cart.remove(r.dataset.rm);
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePanels(); });
  document.addEventListener('cart:change', drawCart);
  initCarousels();
  initDeals();
  requestAnimationFrame(initReveal);
}

window.WF = { D, $, $$, icon, money, param, store, product, brand, pet, petsOf, priceAt, minPrice, stars, imgCls, esc,
  cart, wish, toast, productCard, bindCards, openCartDrawer, openPanel, closePanels, searchProducts,
  storeStatus, hoursFor, zoneFor, nextDates, fmtDate, iso, DAYN, DAYL, progressHTML, initReveal };
document.addEventListener('DOMContentLoaded', init);
})();
