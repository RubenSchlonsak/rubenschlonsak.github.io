async page => {
  // Render the live typography, motion trace and artwork to Open Graph cards.
  const root = 'http://127.0.0.1:4717/';
  await page.setViewportSize({width:1200,height:630});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(root);
  const links = await page.locator('.entry a').evaluateAll(nodes=>nodes.map(a=>a.href));
  const artwork = await page.locator('.project').evaluateAll(nodes=>
    Object.fromEntries(nodes.map(el=>[el.href,el.querySelector('img').src])));
  const capture = async id => {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    await page.screenshot({path:'pics/share/'+id+'.jpg',type:'jpeg',quality:94,scale:'css'});
  };
  await page.addStyleTag({content:`
    .hero {min-height:630px;height:630px;display:block;padding:85px 0 0;--signal:148px}
    .mast,.controls,.hero .actions,.section,footer {display:none}
    .intro {width:1060px}
    .affiliation {font-size:16px}
    .hero h1 {font-size:122px;margin-top:30px}
    .lead {font-weight:500;max-width:620px;font-size:26px;line-height:1.35;color:white}
    .portrait {width:726px;left:74%}
    .portrait img {object-position:50% 34%}
  `});
  await page.locator('.lead').evaluate(el=>el.textContent='Smart footwear, wearable sensing & edge AI');
  await page.locator('#signal').waitFor({state:'visible'});
  await capture('profile');
  for (const url of links) {
    await page.goto(url);
    const id = url.split('/').pop().replace('.html','');
    await page.addStyleTag({content:`
      body {background:#0b0c0b;padding:60px 68px;height:630px;overflow:hidden}
      .logo {width:86px}
      .card-top,.card-foot {display:flex;align-items:center;justify-content:space-between}
      .card-top {font-size:22px;font-weight:600;letter-spacing:-.02em}
      .card-top div {gap:24px;display:flex;align-items:center}
      .card-top .kicker {color:var(--lime);font-size:15px}
      .card-main {display:grid;grid-template-columns:1fr 375px;gap:46px;align-items:center;height:405px}
      .card-main h1 {font-size:58px;line-height:1.075;font-weight:600;letter-spacing:-.047em;text-wrap:pretty}
      .card-main img {width:100%;height:auto;max-height:332px;object-fit:contain;display:block;border-radius:8px}
      .card-foot {border-top:1px solid #474747;padding-top:22px;color:#d4d7d0;font:400 18px var(--mono)}
      .card-foot svg {color:var(--lime)}
    `});
    await page.evaluate(async art=>{
      const title=document.querySelector('h1'), img=document.querySelector('figure img');
      const logo=document.querySelector('.logo'), venue=document.querySelector('.paper .label');
      const glyph=document.querySelector('.i-arrow');
      document.body.innerHTML='<div class="card-top"><div>Ruben Schlonsak</div></div><div class="card-main"></div><div class="card-foot">rubenschlonsak.com</div>';
      document.querySelector('.card-top div').prepend(logo);
      document.querySelector('.card-top').append(venue);
      document.querySelector('.card-main').append(title,img);
      document.querySelector('.card-foot').append(glyph);
      if (art) img.src=art;
      await img.decode();
      await document.fonts.ready;
      for(let i=58;title.offsetHeight>340 && i>=36;i--) title.style.fontSize=i+'px';
      if (title.offsetHeight>340 || title.scrollWidth>title.offsetWidth+1) throw Error(title.textContent);
    },artwork[url]||null);
    await capture(id);
  }
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(root);
  return links.length+1;
}
