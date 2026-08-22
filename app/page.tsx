'use client';

import { useMemo, useState } from 'react';

const categories = [
  { name: 'Graphics cards', short: 'GPU', note: 'From 1080p to 4K' },
  { name: 'Processors', short: 'CPU', note: 'Intel & AMD' },
  { name: 'Motherboards', short: 'MB', note: 'AM5 · LGA 1851' },
  { name: 'Memory', short: 'RAM', note: 'DDR4 & DDR5' },
  { name: 'Storage', short: 'SSD', note: 'NVMe & SATA' },
  { name: 'Cooling', short: 'AIO', note: 'Air · Liquid · Fans' },
];

const products = [
  { id: 1, category: 'Cooling', brand: 'ASIAHORSE', name: 'Nyota 360 ARGB Fan Kit', price: 18900, oldPrice: 21500, stock: 'In stock', tag: 'Official stock', visual: 'fan' },
  { id: 2, category: 'Graphics cards', brand: 'ZOTAC GAMING', name: 'GeForce RTX 4070 SUPER Twin Edge', price: 189500, stock: 'Low stock', tag: '1440p pick', visual: 'gpu' },
  { id: 3, category: 'Processors', brand: 'AMD', name: 'Ryzen 7 7700X Processor', price: 62900, oldPrice: 68500, stock: 'In stock', tag: 'AM5', visual: 'cpu' },
  { id: 4, category: 'Memory', brand: 'G.SKILL', name: 'Trident Z5 RGB 32GB DDR5-6000', price: 22900, stock: 'In stock', tag: '6000 MT/s', visual: 'ram' },
];

const formatPKR = (value: number) => `Rs ${value.toLocaleString('en-PK')}`;

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [compare, setCompare] = useState<number[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
      const queryMatch = !normalized || `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(normalized);
      return categoryMatch && queryMatch;
    });
  }, [activeCategory, query]);

  const toggleCompare = (id: number) => {
    setCompare((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
  };

  return (
    <main>
      <div className="announcement">
        <span>Free nationwide delivery on eligible orders</span>
        <span className="announcement-center">Official AsiaHorse distributor in Pakistan</span>
        <a href="#support">Get build advice</a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="REHBIL LABS home">
          <img src="/rehbil-mark.jpg" alt="" />
          <span>REHBIL <b>LABS</b></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#shop">Shop</a>
          <a href="#builder">PC builder</a>
          <a href="#deals">Deals</a>
          <a href="#builds">Builds</a>
          <a href="#support">Support</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Account">●</button>
          <button className="cart-button" aria-label={`Shopping cart with ${cartCount} items`}><span>Bag</span><b>{cartCount}</b></button>
        </div>
      </header>

      <section className="search-shell" aria-label="Product search">
        <div className="search-box">
          <span className="search-glyph" aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search GPUs, processors, memory, storage…" aria-label="Search products" />
          <kbd>/</kbd>
        </div>
        <a className="compatibility-link" href="#builder"><span>✓</span> Check compatibility</a>
      </section>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Pakistan’s enthusiast PC store</p>
          <h1>Built to perform.<br /><em>Made to be yours.</em></h1>
          <p className="hero-intro">Components, custom builds and straight answers—selected for performance, backed by real after-sale support.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#shop">Shop components <span>→</span></a>
            <a className="button button-secondary" href="#builder">Build your PC</a>
          </div>
          <div className="hero-trust">
            <div><b>24h</b><span>Dispatch target</span></div>
            <div><b>100%</b><span>Genuine products</span></div>
            <div><b>PK</b><span>Nationwide support</span></div>
          </div>
        </div>

        <div className="hero-visual" id="builds" aria-label="REHBIL LABS gaming setup">
          <img src="/rehbil-setup.png" alt="A monochrome gaming desk setup featured by REHBIL LABS" />
          <div className="hero-violet-wash" />
          <div className="hero-product-card">
            <span className="pulse" />
            <div><small>BUILD PROFILE 01</small><b>Darkroom / 1440p</b></div>
            <span className="arrow">↗</span>
          </div>
          <div className="hero-spec"><span>THERMALS</span><b>Optimised airflow</b></div>
        </div>
      </section>

      <section className="category-section" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Browse the lab</p><h2>Find your next upgrade</h2></div>
          <button className="text-link" onClick={() => setActiveCategory('All')}>View all components <span>→</span></button>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <button key={category.name} className={`category-card ${activeCategory === category.name ? 'active' : ''}`} onClick={() => setActiveCategory(activeCategory === category.name ? 'All' : category.name)}>
              <span className="category-code">{category.short}</span>
              <span><b>{category.name}</b><small>{category.note}</small></span>
              <i>↗</i>
            </button>
          ))}
        </div>
      </section>

      <section className="products-section" id="deals">
        <div className="section-heading product-heading">
          <div><p className="eyebrow"><span /> Bench-tested selection</p><h2>{query ? `Results for “${query}”` : activeCategory === 'All' ? 'Featured components' : activeCategory}</h2></div>
          <div className="filter-pills" aria-label="Product filter">
            {['All', 'Cooling', 'Graphics cards', 'Processors'].map((item) => <button key={item} className={activeCategory === item ? 'active' : ''} onClick={() => setActiveCategory(item)}>{item === 'Graphics cards' ? 'GPUs' : item}</button>)}
          </div>
        </div>
        {filteredProducts.length ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-visual ${product.visual}`}>
                  <span className="product-tag">{product.tag}</span>
                  <div className="hardware-shape" aria-hidden="true"><i /><i /><i /></div>
                  <button className={`compare-button ${compare.includes(product.id) ? 'selected' : ''}`} onClick={() => toggleCompare(product.id)} aria-pressed={compare.includes(product.id)}>{compare.includes(product.id) ? '✓ Added' : '+ Compare'}</button>
                </div>
                <div className="product-info">
                  <p>{product.brand}</p>
                  <h3>{product.name}</h3>
                  <div className="product-meta"><span className={product.stock === 'Low stock' ? 'low-stock' : ''}><i />{product.stock}</span><small>Warranty included</small></div>
                  <div className="product-price"><div><b>{formatPKR(product.price)}</b>{product.oldPrice && <del>{formatPKR(product.oldPrice)}</del>}</div><button onClick={() => setCartCount((count) => count + 1)} aria-label={`Add ${product.name} to cart`}>+</button></div>
                </div>
              </article>
            ))}
          </div>
        ) : <div className="empty-state"><b>No matching components yet.</b><span>Try a broader search or ask our team to source it.</span><button onClick={() => { setQuery(''); setActiveCategory('All'); }}>Clear filters</button></div>}
      </section>

      <section className="builder-section" id="builder">
        <div className="builder-copy">
          <p className="eyebrow"><span /> Guided PC builder</p>
          <h2>Your parts.<br />One compatible system.</h2>
          <p>Start with your target resolution and budget. We’ll guide each choice, flag compatibility issues, and keep your total visible.</p>
          <a className="button button-primary" href="#support">Start a guided build <span>→</span></a>
        </div>
        <div className="builder-board">
          <div className="builder-top"><div><small>BUILD STATUS</small><b><span>✓</span> Compatible so far</b></div><strong>Rs 252,000</strong></div>
          {[
            ['01', 'Processor', 'AMD Ryzen 7 7700X', 'Rs 62,900'],
            ['02', 'Graphics card', 'Choose your GPU', 'Required'],
            ['03', 'Motherboard', 'B650 · AM5 filtered', '12 matches'],
          ].map((row, index) => <div className={`builder-row ${index === 1 ? 'builder-row-focus' : ''}`} key={row[0]}><span>{row[0]}</span><div><small>{row[1]}</small><b>{row[2]}</b></div><em>{row[3]}</em><button aria-label={`Choose ${row[1]}`}>{index === 0 ? 'Edit' : '+'}</button></div>)}
          <div className="builder-progress"><span style={{ width: '34%' }} /></div>
          <p>3 of 9 component decisions completed</p>
        </div>
      </section>

      <section className="promise-section" id="support">
        <div><span>01</span><h3>Verified stock</h3><p>Clear availability and direct confirmation before dispatch.</p></div>
        <div><span>02</span><h3>Real compatibility help</h3><p>Human advice when socket names and spec sheets get messy.</p></div>
        <div><span>03</span><h3>After-sale ownership</h3><p>Your build remains our responsibility after it leaves the lab.</p></div>
        <a href="https://rehbillabs.com/contact-us/" target="_blank" rel="noreferrer"><small>NEED A QUICK ANSWER?</small><b>Talk to the lab <span>↗</span></b></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><img src="/rehbil-mark.jpg" alt="" /><span>REHBIL <b>LABS</b></span></a>
        <p>Performance hardware. Honest guidance.<br />Delivered across Pakistan.</p>
        <div><a href="https://www.youtube.com/@REHBIL._LABs" target="_blank" rel="noreferrer">YouTube</a><a href="https://www.tiktok.com/@rehbil_labs" target="_blank" rel="noreferrer">TikTok</a><a href="#support">Support</a></div>
        <small>© 2026 REHBIL LABS<br />Prototype catalog · live inventory pending</small>
      </footer>

      {compare.length > 0 && <div className="compare-dock" role="status"><div><b>{compare.length}/3 selected</b><span>{compare.length < 2 ? 'Select one more product to compare' : 'Ready to compare specifications'}</span></div><button onClick={() => setCompareOpen(true)} disabled={compare.length < 2}>Compare now</button><button className="dock-close" onClick={() => setCompare([])} aria-label="Clear comparison">×</button></div>}

      {compareOpen && (
        <div className="compare-modal" role="dialog" aria-modal="true" aria-label="Product comparison">
          <button className="modal-backdrop" onClick={() => setCompareOpen(false)} aria-label="Close product comparison" />
          <div className="compare-panel">
            <div className="compare-panel-head"><div><p className="eyebrow"><span /> Side-by-side</p><h2>Component comparison</h2></div><button onClick={() => setCompareOpen(false)} aria-label="Close">×</button></div>
            <div className="compare-columns">
              {products.filter((product) => compare.includes(product.id)).map((product) => (
                <article key={product.id}>
                  <small>{product.brand}</small><h3>{product.name}</h3><strong>{formatPKR(product.price)}</strong>
                  <dl><div><dt>Category</dt><dd>{product.category}</dd></div><div><dt>Availability</dt><dd>{product.stock}</dd></div><div><dt>Coverage</dt><dd>Warranty included</dd></div><div><dt>Build fit</dt><dd>Compatibility check available</dd></div></dl>
                  <button onClick={() => setCartCount((count) => count + 1)}>Add to bag</button>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
