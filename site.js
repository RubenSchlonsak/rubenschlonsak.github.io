// The page, its anchors and the publication archive work without scripting.
(() => {
  const mast = document.querySelector('.mast');
  const menu = mast.querySelector('.menu');
  const nav = mast.querySelector('nav');
  const compact = matchMedia('(max-width:820px)');
  const sections = [...nav.querySelectorAll('a[href^="#"]')].map(link => ({
    link, block: document.querySelector(link.hash)
  }));
  function toggle(open) {
    mast.classList.toggle('expanded', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open?'Close navigation':'Open navigation');
  }
  menu.hidden=false;
  menu.addEventListener('click', () => {
    const open = !mast.classList.contains('expanded');
    toggle(open);
    if (open) nav.querySelector('a').focus({preventScroll:true});
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && mast.classList.contains('expanded')) toggle(false);
  });
  document.addEventListener('focusin',event => {
    if (!mast.contains(event.target) && mast.classList.contains('expanded')) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mast.classList.contains('expanded')) {
      toggle(false);
      menu.focus();
    }
  });
  compact.addEventListener('change', ()=>toggle(false));
  let active;
  function scroll() {
    mast.classList.toggle('scrolled', scrollY>16);
    const line = mast.offsetHeight + 60;
    const current = sections.find(({block}) => {
      const rect=block.getBoundingClientRect();
      return rect.top<=line && rect.bottom>line;
    })?.link;
    if (active!==current) {
      sections.forEach(({link}) => link.removeAttribute('aria-current'));
      current?.setAttribute('aria-current','location');
      active=current;
    }
  }
  scroll();
  addEventListener('scroll',scroll,{passive:true});
  addEventListener('resize',scroll);

  const filters = document.querySelector('.tools');
  if (filters) {
    const search = filters.querySelector('input');
    const years = [...filters.querySelectorAll('button')];
    const empty = document.querySelector('.empty');
    const status = document.querySelector('#result-count');
    const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
    const entries = [...document.querySelectorAll('.entry')].map(entry=>({
      entry, text:normalize(entry.textContent+' '+entry.dataset.keywords)
    }));
    let year='';
    function filter() {
      const query=normalize(search.value.trim()).split(/\s+/);
      let count=0;
      for (const {entry,text} of entries) {
        entry.hidden=Boolean(year && entry.dataset.year!==year) || !query.every(q=>text.includes(q));
        if (!entry.hidden) count++;
      }
      years.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.year===year)));
      empty.hidden=count!==0;
      status.textContent=count+' publication'+(count===1?'':'s')+' found';
    }
    years.forEach(b=>b.addEventListener('click',()=>{year=b.dataset.year;filter()}));
    search.addEventListener('input',filter);
    empty.querySelector('button').addEventListener('click',()=>{
      year='';search.value='';filter();search.focus();
    });
    filters.hidden=false;
    addEventListener('pageshow',filter);
    filter();
  }

  const toast = document.createElement('div');
  toast.setAttribute('role','status');
  toast.className='toast';
  toast.hidden=true;
  document.body.append(toast);
  let timeout;
  function clearToast() {
    toast.hidden=true;
    document.querySelector('.copied')?.classList.remove('copied');
  }
  addEventListener('hashchange',clearToast);
  document.querySelectorAll('[data-copy]').forEach(button=>{
    button.hidden=false;
    button.addEventListener('click',async()=>{
      const type=button.dataset.copy;
      const text=type==='email'?document.querySelector('.email a').textContent.trim():
        type==='bib'?document.querySelector('pre code').textContent:
        document.querySelector('[rel=canonical]').href;
      try {
        await navigator.clipboard.writeText(text);
        document.querySelectorAll('.copied').forEach(el=>el.classList.remove('copied'));
        toast.textContent=({email:'Email address',link:'Link',bib:'BibTeX'})[type]+' copied';
        toast.hidden=false;
        button.classList.add('copied');
        clearTimeout(timeout);
        timeout=setTimeout(clearToast,2000);
      } catch {
        window.prompt('Select and copy',text);
      }
    });
  });
})();
