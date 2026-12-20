/* Run with Node.js. The committed HTML is what GitHub Pages serves. */
const fs = require('node:fs');
const { papers, teaching, service } = require('./content.js');
const root = 'https://rubenschlonsak.com/';
const name = 'Ruben Schlonsak';
const profiles = {
  'Google Scholar': 'https://scholar.google.com/citations?user=QUKO-ugAAAAJ',
  ORCID: 'https://orcid.org/0009-0004-5664-1162',
  ResearchGate: 'https://www.researchgate.net/profile/Ruben-Schlonsak',
  GitHub: 'https://github.com/RubenSchlonsak',
  LinkedIn: 'https://de.linkedin.com/in/ruben-schlonsak-ba5925375'
};
const university = 'https://www.th-luebeck.de/forschung-und-transfer/promotion/promotion-an-der-th-luebeck/schlonsak-ruben/';
const email = 'ruben.schlonsak@th-luebeck.de';
const person = {
  '@type': 'Person', '@id': root + '#ruben-schlonsak', name, url: root,
  givenName: 'Ruben', familyName: 'Schlonsak', image: root + 'pics/self_bw.jpeg',
  jobTitle: 'Doctoral Researcher',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Technische Hochschule Lübeck', url: 'https://www.th-luebeck.de/' },
  address: { '@type': 'PostalAddress', addressLocality: 'Lübeck', addressCountry: 'DE' },
  knowsAbout: ['Smart footwear', 'Human activity recognition', 'Edge AI', 'Wearable computing', 'Sensor fusion'],
  sameAs: [...Object.values(profiles), university]
};
papers.sort((a,b) => b.year - a.year);
const years = [...new Set(papers.map(p => p.year))];
const file = p => 'publications/' + p.slug + '.html';
const source = p => p.doi ? 'https://doi.org/' + p.doi : p.pdf;
const date = p => p.published.map(n => String(n).padStart(2, '0')).join('-');
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const meta = (key, value, attr = 'name') => `<meta ${attr}="${key}" content="${esc(value)}">`;
const list = (items, render) => items.map(render).join('\n');

const icons = {
  arrow: 'M6 18 18 6M6.5 6H18v11.5',
  down: 'M12 3v17m-7-7 7 7 7-7',
  up: 'M12 21V4m-7 7 7-7 7 7',
  right: 'M3 12h17m-7-7 7 7-7 7',
  back: 'M21 12H4m7-7-7 7 7 7',
  search: 'M16.5 16.5 21 21M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  pause: 'M9 6v12m6-12v12',
  play: 'M8 5v14l11-7z',
  copy: 'M9 8h11v13H9zM5 16H3V3h11v2',
  check: 'm4 12 5 5L20 6',
  pulse: 'M2 12h3m2-5v10m4-15v20m4-16v12m4-9v6m4-4v2',
  close: 'M5 5l14 14m0-14L5 19',
  menu: 'M2 8h20M2 16h20',
  walk: 'M14 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M5 12l2-3 5-1.6 3.5 4 3.5 1M12 7.5l-1.5 6 4.5 3V22M10.5 14l-2 4.5-3 3',
  run: 'M17.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 10l3-3 6 1-4 5 5 3-2.5 6M14 8l2.5 4L21 10M10 13l-4 4-5-2',
  stairs: 'M2 19h6v-5h6V9h6V4h2M3 11l7-7H4m6 0v6',
  link: 'M10 13.5a4.5 4.5 0 0 0 6.8.4l3-3.1a4.7 4.7 0 0 0-6.6-6.7L11.5 6M14 10.5a4.5 4.5 0 0 0-6.8-.4l-3 3.1a4.7 4.7 0 0 0 6.6 6.7l1.7-1.9'
};
function icon(id) {
  return `<svg class="icon i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[id]}"/></svg>`;
}
const ext = (label,url,cls='text-link') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ${icon('arrow')}</a>`;
const brand = `<svg class="logo" viewBox="0 0 76 40" fill="currentColor" aria-hidden="true">
  <g transform="skewX(-11) translate(8 0)">
    <path fill-rule="evenodd" d="M0 37V3h17c8 0 13 4.4 13 11.6 0 5.3-2.8 9.3-7.5 10.8L30 37H19.7l-6.6-10.4H9V37zm9-18h7c3.4 0 5-1.7 5-4.3s-1.6-4.1-5-4.1H9z"/>
    <path d="M58.6 7.2 54 13.4c-3.2-2.2-6.4-3.5-9.8-3.5-2.7 0-4 1.1-4 2.5 0 1.7 1.4 2.3 7 3.6C55 17.7 59 20.1 59 26.6c0 7.2-5.8 11.1-14.1 11.1-6.3 0-11.7-1.8-15.8-5.6l5.3-6.1c3.2 2.6 6.9 4.1 10.9 4.1 2.9 0 4.5-.9 4.5-2.6 0-1.5-1.4-2.3-6.7-3.6-7.2-1.6-12.1-3.7-12.1-10.6C31 7 36.1 2.4 44.6 2.4c5.9 0 10.5 1.7 14 4.8Z"/>
  </g><circle cx="67.3" cy="33" r="4.65" fill="var(--lime)"/></svg>`;

function header(paper) {
  const home = paper ? '../index.html' : '';
  const menu = {home:'Home', research:'Research', research_pub:'Publications', about:'About', teaching:'Teaching'};
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="mast">
    <div class="wrap mast-inner">
      <a class="brand" aria-label="Ruben Schlonsak home" href="${home}#home">${brand}</a>
      <nav id="nav" aria-label="Main">
        ${list(Object.entries(menu), ([id,label]) => `<a href="${home}#${id}"${id === (paper?'research_pub':'home')?' aria-current="location"':''}>${label}</a>`)}
      </nav>
      <a class="btn contact-link" href="${home}#contact">Contact ${icon('arrow')}</a>
      <button class="menu" aria-label="Open navigation" aria-controls="nav" aria-expanded="false" hidden>${icon('menu')}${icon('close')}</button>
    </div>
  </header>`;
}
function footer(home = '') {
  return `<footer><div class="wrap foot-inner">
    <a class="brand" href="${home}#home" aria-label="Ruben Schlonsak home">${brand}</a>
    <span>© ${new Date().getFullYear()} Ruben Schlonsak</span>
    <a class="text-link" href="#top">Back to top ${icon('up')}</a>
  </div></footer>`;
}

function citations(p) {
  return [
    meta('citation_title', p.title), ...p.authors.map(a=>meta('citation_author',a)),
    meta('citation_publication_date', date(p).replaceAll('-','/')),
    meta(p.volume ? 'citation_journal_title' : 'citation_conference_title',p.venue),
    ...(p.doi ? [meta('citation_doi',p.doi)] : []),
    ...(p.publisher ? [meta('citation_publisher',p.publisher)] : []),
    ...(p.volume ? [meta('citation_volume',p.volume)] : []),
    ...(p.issue ? [meta('citation_issue',p.issue)] : []),
    ...(p.pages ? p.pages.split('-').map((v,i)=>meta(i?'citation_lastpage':'citation_firstpage',v)) : [])
  ].join('\n  ');
}

function layout(body, p) {
  const prefix = p ? '../' : '';
  const url = p ? root + file(p) : root;
  const title = p ? p.title + ' | ' + name : 'Ruben Schlonsak | Smart Footwear, Wearable Sensing & Edge AI';
  const description = p ? p.summary : 'Ruben Schlonsak, doctoral researcher at TH Lübeck. Explore smart insoles, on-device AI and human activity recognition through projects, publications and teaching.';
  const graph = p ? {
    '@type':'ScholarlyArticle', '@id':url + '#paper', url, headline:p.title, name:p.title,
    description, image:root+p.image, inLanguage:'en', datePublished:date(p),
    author:p.authors.map(a=>a===name?person:{'@type':'Person',name:a}),
    isPartOf:{'@type':p.volume?'Periodical':'CreativeWork',name:p.venue},
    ...(p.publisher && {publisher:{'@type':'Organization',name:p.publisher}}),
    ...(p.doi && {identifier:'doi:'+p.doi}), sameAs:source(p)
  } : {
    '@type':'ProfilePage', '@id':root+'#profile', name:title, url, mainEntity:person,
    hasPart:papers.map(item=>({'@type':'ScholarlyArticle',name:item.title,url:root+file(item)}))
  };
  const card = 'pics/share/' + (p?.slug || 'profile') + '.jpg';
  const image = fs.existsSync(card) ? card : (p?.image || 'pics/og-card.jpg');
  const alt = p ? (image === card ? p.title : p.alt) : 'Ruben Schlonsak, doctoral researcher in smart footwear and edge AI at TH Lübeck';
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <!-- Generated by build.js. Edit the templates or content.js, then run node build.js. -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  ${meta('description',description)}
  <meta name="author" content="Ruben Schlonsak">
  <meta name="theme-color" content="#090a09">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${prefix}mark.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${prefix}apple-touch-icon.png">
  <link rel="me" href="${profiles.ORCID}">
  <meta property="og:type" content="${p?'article':'profile'}">
  <meta property="og:site_name" content="Ruben Schlonsak">
  ${meta('og:title',title,'property')}
  ${meta('og:description',description,'property')}
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${root+image}">
  ${meta('og:image:alt',alt,'property')}
  ${image===card?'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">':''}
  ${p?citations(p):''}
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...graph}).replaceAll('<','\\u003c')}</script>
  ${p?'':'<link rel="preload" as="image" href="pics/self_bw.jpeg" fetchpriority="high">'}
  <link rel="preload" href="${prefix}fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${prefix}fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${prefix}fonts.css">
  <link rel="stylesheet" href="${prefix}site.css">
  <noscript><style>@media(max-width:820px){.mast nav{display:flex;overflow:auto;gap:22px;padding:0 6vw}.mast nav a{white-space:nowrap}html{scroll-padding-top:120px}.paper{padding-top:135px}}</style></noscript>
  <script src="${prefix}site.js" defer></script>${p?'':'\n  <script src="motion.js" defer></script>'}
</head>
<body${p?' class="detail"':''}>
  ${header(p)}
  ${body}
  ${footer(p?'../index.html':'')}
</body>
</html>
`.replace(/^[\t ]+$/gm, '');
}

function hero() {
  return `<section class="hero" id="home" aria-labelledby="name">
    <div class="portrait"><img src="pics/self_bw.jpeg" width="1024" height="1024" alt="Ruben Schlonsak" fetchpriority="high"></div>
    <div class="wrap intro">
      <div class="kicker affiliation"><span class="beacon"></span>Doctoral researcher <span class="slash">/</span> TH Lübeck</div>
      <h1 id="name">Ruben <br>Schlonsak<span aria-hidden="true" class="period">.</span></h1>
      <p class="lead">I build <strong>smart insoles</strong> that recognize how you move. <strong>The AI runs right at your feet.</strong></p>
      <div class="actions">
        <a class="btn primary" href="#research">Explore research ${icon('down')}</a>
        ${ext('Google Scholar',profiles['Google Scholar'],'scholar text-link')}
      </div>
    </div>
    <div class="instrument" hidden>
      <canvas id="signal" aria-hidden="true"></canvas>
      <div class="wrap controls">
        <span class="kicker motion-label">${icon('pulse')} Simulated <span>motion </span>signal</span>
        <div role="group" aria-label="Simulated movement" class="modes">
          ${list(['Walk','Run','Stairs'],(v,i)=>`<button data-mode="${i}" aria-pressed="${i===0}">${icon(v.toLowerCase())}${v}</button>`)}
        </div>
        <button id="playback" class="round" aria-label="Pause motion">${icon('pause')}${icon('play')}</button>
      </div>
    </div>
  </section>`;
}

function research() {
  const featured = ['insole','motion','terrain'].map(art => papers.find(p=>p.feature?.art===art));
  return `<section id="research" class="section wrap">
    <div class="section-head">
      <div><p class="kicker label">Research</p><h2>Selected work<span>.</span></h2></div>
      <a class="text-link" href="#research_pub">All publications ${icon('down')}</a>
    </div>
    <div class="features">
      ${list(featured,({feature:f,...p}) => `<a class="project" href="${file(p)}">
        <div class="art"><img src="pics/research/${f.art}.webp" width="1536" height="1024" loading="lazy" decoding="async" alt="${esc(f.alt)}"></div>
        <div class="kicker">${esc(f.topic)}</div>
        <h3>${esc(f.name)} ${icon('arrow')}</h3>
        <p>${esc(f.description)}</p>
      </a>`)}
    </div>
  </section>`;
}

function authors(p) {
  return p.authors.map(a=>a===name?`<strong>${name}</strong>`:esc(a)).join(', ');
}
function library() {
  return `<section class="library section" id="research_pub">
    <div class="wrap">
      <div class="section-head">
        <div><p class="kicker label">Paper index</p>
        <h2>Publications<sup>${papers.length}</sup></h2></div>
        ${ext('Google Scholar',profiles['Google Scholar'])}
      </div>
      <div class="tools" hidden>
        <div class="years" role="group" aria-label="Filter by event year">
          ${list(['All',...years],(y,i)=>`<button class="year" type="button" aria-pressed="${i===0}" data-year="${i?y:''}">${y}</button>`)}
        </div>
        <label class="search">${icon('search')}<input type="search" autocomplete="off" aria-label="Search publications" placeholder="Search papers or authors"></label>
      </div>
      <div role="status" id="result-count" class="sr"></div>
      <div class="index">
      ${list(papers,p=>`<article class="entry" data-year="${p.year}" data-keywords="${esc([p.topic,p.type,p.venue,p.doi,p.feature?.topic].join(' '))}">
        <a href="${file(p)}">
          <div class="venue"><span>${esc(p.event)}</span> ${p.year}</div>
          <div class="entry-copy"><h3>${esc(p.title)}</h3><p>${authors(p)}</p>${p.award?`<span class="award">★ ${esc(p.award)}</span>`:''}</div>
          <span class="entry-type">${esc(p.type)}</span>
          ${icon('arrow')}
        </a>
      </article>`)}
      </div>
      <div class="empty" hidden><p>No publications match your search.</p><button class="btn">Clear filters ${icon('close')}</button></div>
    </div>
  </section>`;
}

function about() {
  return `<section id="about" class="section wrap bio">
    <div><p class="kicker label">About me</p><h2>From code <br>to <em>footwear.</em></h2></div>
    <div class="story">
      <p>Walking on gravel and climbing stairs feel different. How much of that difference can a shoe pick up?</p>
      <p>I’m Ruben, a doctoral researcher in the Cyber-Physical &amp; Human Systems group at <a href="${university}">Technische Hochschule Lübeck</a> in northern Germany. I study human activity recognition, wearable sensing and edge AI.</p>
      <p>I started in computer science. My master’s thesis took me to the Max Planck Institute for Evolutionary Biology in Plön, where I worked on image recognition. These days, I design sensor prototypes, record movement with participants and make neural networks small enough to run on a microcontroller.</p>
      <p>Outside the lab, I play guitar.</p>
      <div class="profile-links">${ext('TH Lübeck',university)}${ext('ORCID',profiles.ORCID)}${ext('Research group','https://cphs.mylab.th-luebeck.de/')}</div>
      <details id="skills">
        <summary>Methods &amp; tools</summary>
        <dl class="tools-list">
          <dt>Wearables</dt><dd>Sensor fusion, capacitive sensing, on-device inference, CAD, PCB design, 3D printing</dd>
          <dt>Machine learning</dt><dd>PyTorch, TensorFlow, Keras, scikit-learn</dd>
          <dt>Data analysis</dt><dd>Python, NumPy, pandas, SciPy, Matplotlib</dd>
          <dt>Development</dt><dd>JavaScript, React, Node.js, Docker, Kubernetes, CI/CD</dd>
        </dl>
      </details>
    </div>
  </section>`;
}
function academic() {
  return `<section class="work section" id="teaching">
    <div class="wrap">
      <p class="kicker label">Academic work</p>
      <div class="columns">
        <div><h2>Teaching<span>.</span></h2>
          <dl>${list(teaching,t=>`<div><dt>${esc(t.semester)}</dt><dd>${list(t.courses,c=>`<span>${esc(c.name)} <small>${esc(c.kind)}</small></span>`)}</dd></div>`)}</dl>
        </div>
        <div id="service"><h2>Service<span>.</span></h2>
          <dl>${list(service,s=>`<div><dt>${esc(s.term)}</dt><dd>${esc(s.role)}</dd></div>`)}</dl>
        </div>
      </div>
    </div>
  </section>`;
}

function contact() {
  return `<section class="section wrap contact" id="contact">
    <p class="kicker label">Contact</p>
    <h2>Get in touch<span>.</span></h2>
    <p>For research collaborations, talks or questions about my work, email me at</p>
    <div class="email"><a href="mailto:${email}">${email} ${icon('arrow')}</a>
      <button class="round" data-copy="email" aria-label="Copy email address" hidden>${icon('copy')}${icon('check')}</button></div>
    <div class="profile-links">${list(Object.entries(profiles),([label,url])=>ext(label,url))}</div>
  </section>`;
}

function bibtex(p) {
  const article = !!p.volume;
  const type = article?'article':'inproceedings';
  const fields = {
    title: '{'+p.title+'}', author: p.authors.join(' and '),
    [article?'journal':'booktitle']:p.venue,
    year:p.published[0], publisher:p.publisher, volume:p.volume, number:p.issue,
    pages:p.pages?.replace('-','--'), doi:p.doi, url:source(p)
  };
  const id = p.authors[0].split(' ').at(-1) + p.published[0] + p.slug.replaceAll('-','');
  return `@${type}{${id},\n` + Object.entries(fields).filter(([,v])=>v)
    .map(([k,v])=>`  ${k} = {${['url','doi'].includes(k)?v:String(v).replace(/[&%_#]/g, '\\$&')}}`).join(',\n') + '\n}';
}

function paperPage(p, i) {
  const next = papers[(i+1)%papers.length];
  const pdf = !p.doi && p.pdf;
  return layout(`<main id="main" class="wrap paper">
    <a class="text-link back" href="../index.html#research_pub">${icon('back')} All publications</a>
    <article>
      <div class="kicker label">${esc(p.event)} ${p.year} <span>/</span> ${esc(p.type)}</div>
      <h1>${esc(p.title)}</h1>
      <p class="byline">${authors(p)}</p>
      ${p.award?`<p class="award">★ ${esc(p.award)}</p>`:''}
      <div class="paper-body">
        <div>
          <p>${esc(p.summary)}</p>
          <div class="actions">
            ${ext(pdf?'Read paper (PDF)':'View paper',source(p),'btn primary')}
            <a class="text-link" href="#cite">Cite ${icon('down')}</a>
            <button class="text-link" hidden data-copy="link">Copy link ${icon('link')}${icon('check')}</button>
          </div>
          <dl class="facts">
            <div><dt>Venue</dt><dd>${esc(p.venue)}</dd></div>
            <div><dt>${pdf?'Presented':'Published'}</dt><dd>${p.published[0]}${p.publisher?' · '+esc(p.publisher):''}${p.pages?' · '+(p.volume?'Article ':'pp. ')+p.pages.replace('-','–'):''}</dd></div>
            ${p.doi?`<div><dt>DOI</dt><dd>${ext(p.doi,source(p))}</dd></div>`:''}
          </dl>
        </div>
        <figure><img src="../${p.image}" alt="${esc(p.alt)}"></figure>
      </div>
      <section id="cite">
        <div class="section-head">
          <h2>Cite this work<span>.</span></h2>
          <button class="btn" hidden data-copy="bib">Copy BibTeX ${icon('copy')}${icon('check')}</button>
        </div>
        <pre tabindex="0"><code>${esc(bibtex(p))}</code></pre>
      </section>
    </article>
    <a class="next" href="../${file(next)}"><span class="kicker">Next paper ${icon('right')}</span>${esc(next.title)}</a>
  </main>`,p);
}

fs.mkdirSync('publications', {recursive:true});
if (new Set(papers.map(p=>p.slug)).size !== papers.length) throw Error('Duplicate paper slug');
papers.forEach((p,i)=>{
  if (!/^[a-z0-9-]+$/.test(p.slug) || !source(p)?.startsWith('https://') || !fs.existsSync(p.image)) throw Error('Check record: ' + p.title);
  fs.writeFileSync(file(p),paperPage(p,i));
});
const index = layout(`<main id="main">
    ${hero()}
    ${research()}
    ${library()}
    ${about()}
    ${academic()}
    ${contact()}
  </main>`);
fs.writeFileSync('index.html',index);
fs.writeFileSync('mark.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84"><rect fill="#090a09" width="84" height="84" rx="14"/><g transform="translate(4 22)" fill="white">${brand.slice(brand.indexOf('<g '),-6).replace('var(--lime)','#c1ff40')}</g></svg>\n`);
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list(['', ...papers.map(file)],path=>`  <url><loc>${root+path}</loc></url>`)}
</urlset>
`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${root}sitemap.xml\n`);
console.log(`Generated homepage and ${papers.length} publication pages.`);
