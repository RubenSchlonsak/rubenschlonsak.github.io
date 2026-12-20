// An illustrative signal, never sensor data. Each mode changes the cadence,
// impulse width and rebound of the trace, with a short crossfade between them.
(() => {
  const panel = document.querySelector('.instrument');
  const canvas = document.querySelector('#signal');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const playback = document.querySelector('#playback');
  const buttons = [...panel.querySelectorAll('[data-mode]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches, visible = false, frame = 0;
  let previous = 0, time = 0, mode = 0, blend = 1, from = 0;
  let width, height, dpr;
  const {sin, cos, exp, PI} = Math;
  const bump = x => exp(-x*x);
  const pace = [.10, .21, .135];
  const frequency = [1, 1.58, 1.18];
  const impulse = [8, 10, 7];
  const rebound = [.20, .42, .30];

  // Phase shifts between the projected traces make a ribbon of successive steps.
  function stride(x, depth, kind) {
    const cycles = (width < 700 ? 1.8 : 3.28) * frequency[kind];
    const t = x*cycles + .285 + time + depth*.18;
    const u = t - Math.floor(t);
    const v = u + .027*sin(t*4.6 - time*9);
    const recoil = rebound[kind];
    const roll = kind === 0 ? .42*bump((v-.235)*6.5) + .13*bump((v-.37)*10) :
      kind === 1 ? .19*bump((v-.28)*7.5) :
      .60*bump((v-.23)*7) - .16*bump((v-.38)*10);
    const push = (.83+.16*sin(t*3.1-time*6))*bump((v-.56)*impulse[kind]);
    const impact = recoil*bump((v-.73)*11);
    const envelope = Math.min(1, u*8, (1-u)*7);
    const ripple = .025*sin(14*PI*u)*sin(PI*u)**2;
    return envelope*(roll + push - impact + ripple)*(.89 + .12*cos(5.2*t-1.6*depth)) + .065*sin(2*PI*t);
  }
  function lineY(x,z) {
    const offset = x + .012*cos(11*x-time*4+z*2.7)*z;
    const a = stride(offset,z,mode);
    const value = blend===1 ? a : a*blend + stride(offset,z,from)*(1-blend);
    // Keep the peaks low under the left-hand text and lift them towards the portrait.
    const amp = .41 + .17*sin(PI*x)**2 + .08*sin(4*PI*x-1);
    const base = .658 + .064*sin(x*14-2*z+time*2) + z*.057;
    const y = base - amp * value * (1-z*.39);
    // Keep the entire stroke in view on both compact and high-DPI screens.
    const inset = y < .23 ? .23 - .13*Math.tanh((.23-y)/.13) :
      y > .79 ? .79 + .1*Math.tanh((y-.79)/.1) : y;
    return height * inset;
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    const step = width < 700 ? 45 : 75;
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#d9e3ce36';
    ctx.beginPath();
    for(let i=0;i<width;i+=step/5) {
      const px = Math.round(i)+.5;
      ctx.moveTo(px,height-4);
      ctx.lineTo(px,height-(i%step===0?12:7));
    }
    ctx.stroke();
    ctx.strokeStyle = '#d9e3ce20';
    ctx.setLineDash([2,5]);
    ctx.beginPath();
    for(let i=0;i<width;i+=step*2) {
      ctx.moveTo(i+.5,height*.24);
      ctx.lineTo(i+.5,height-10);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    const lines = width<700?16:27;
    const interval = Math.max(2.6,width/410);
    ctx.lineJoin = 'round';
    for(let i=lines;i>=0;i--) {
      const z = i/lines;
      ctx.beginPath();
      for (let px = 0;px<width+interval;px+=interval) {
        const y = lineY(px/width,z);
        if (!px) ctx.moveTo(0,y);
        else ctx.lineTo(px,y);
      }
      ctx.strokeStyle = i===0 ? '#c1ff40' : 'rgba(177,241,50,'+(.055+.32*(1-z)**2)+')';
      ctx.lineWidth = i===0 ? 1.7 : .83;
      ctx.stroke();
    }
    // Bright points ride the front trace. The other lines are motion trails.
    const markers = width < 700 ? [.19,.61,.88] : [.095,.294,.512,.707,.883];
    for(const x of markers) {
      const px = x*width, py = lineY(x,0);
      ctx.fillStyle = '#c1ff4028';
      ctx.beginPath();
      ctx.arc(px,py,8,0,2*PI);
      ctx.fill();
      ctx.fillStyle = '#d9ff73';
      ctx.beginPath();
      ctx.arc(px,py,3.25,0,2*PI);
      ctx.fill();
    }
  }
  function resize() {
    width=canvas.clientWidth; height=canvas.clientHeight;
    dpr=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw();
  }
  function tick(now) {
    if (now-previous >= 33) {
      const dt = Math.min((now-previous)/1000,.065);
      previous = now;
      time += dt*pace[mode];
      blend = Math.min(1,blend+dt*2.7);
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    playback.classList.toggle('paused',!playing);
    playback.setAttribute('aria-label',playing?'Pause motion':'Play motion');
    if (playing && visible && !document.hidden) {
      previous=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  buttons.forEach((button,index)=>button.addEventListener('click',()=>{
    if (index===mode) return;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    from=mode; mode=index; blend=playing?0:1;
    draw();
  }));
  playback.addEventListener('click',()=>{playing=!playing;update()});
  reduced.addEventListener('change',()=>{playing=!reduced.matches;update()});
  document.addEventListener('visibilitychange', update);
  // Let the portrait paint before starting canvas work.
  function start() {
    panel.hidden=false;
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas);
    update();
  }
  const portrait = document.querySelector('.portrait img');
  portrait.decode().catch(()=>{}).then(()=>requestAnimationFrame(()=>requestAnimationFrame(start)));
})();
