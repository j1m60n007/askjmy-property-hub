const projects=[
{name:"CitraLand Surabaya",url:"https://citralandsurabaya.vercel.app",image:"public/images/projects/citraland-surabaya.webp",alt:"Fasad Cluster Eastwood CitraLand Surabaya"},
{name:"Wisata Bukit Mas",url:"https://wisatabukitmas.vercel.app/",image:"https://wisatabukitmas.vercel.app/public/images/exterior/finch-680.avif",alt:"Fasad tipe The Finch di Chester, Wisata Bukit Mas"},
{name:"Amesta Living",url:"https://amestaliving.com",image:"https://www.amestaliving.com/wp-content/uploads/amesta-home/assets/hero-avana.webp",alt:"Render fasad Cluster Avana di Amesta Living Surabaya Timur"},
{name:"Puri Galaxy",url:"https://puri-galaxy.com",image:"public/images/projects/puri-galaxy.jpg",alt:"Jasmine Court di Puri Galaxy"},
{name:"Central Park MERR",url:"https://centralpark-merr.com",image:"public/images/projects/central-park-merr.jpg",alt:"Rumah Central Park MERR"},
{name:"Pantai Mentari",url:"https://pantai-mentari.vercel.app",image:"public/images/projects/pantai-mentari.webp",alt:"Hunian di Pantai Mentari"},
{name:"Grand Sunrise",url:"https://grand-sunrise.vercel.app",image:"https://sikumbang.tapera.go.id/public/upload/1648094311650-7201fc3c-5b10-4f58-856d-57a0ac40a54c.jpeg",alt:"Contoh rumah Grand Sunrise"},
{name:"Astha Prambanan",url:"https://astha-prambanan.vercel.app",image:"public/images/projects/astha-prambanan.jpg",alt:"Foto proyek Astha Prambanan"},
{name:"Harvest Link",url:"https://harvest-link.vercel.app",image:"https://cdn.scalev.id/Image/vgBxD-v3MFsYmW5YH251U15FaAjazBALAJOHJLXzdVk/1731612923129-BW_KAWASAN_LEBAR_7__ALLEY.webp",alt:"Kawasan rumah Harvest Link"},
{name:"Verdant Grove, Malang",url:"https://verdantgrovemalang.com",image:"public/images/projects/verdant-grove.jpg",alt:"Rumah Verdant Grove Malang"},
{name:"CitraLand Utara",url:"https://citralandsurabaya.vercel.app/citraland-utara/",image:"https://citralandsurabaya.vercel.app/images/brosur/utara/aspen.webp",alt:"Fasad tipe Aspen di Palma Grandia, CitraLand Utara"}
];
const grid=document.getElementById("project-grid");
grid.innerHTML=projects.map((p,i)=>`<article class="project-card">
${p.image?`<a class="project-lightbox" aria-label="Perbesar foto ${p.name}" href="${p.image}"><img class="project-image" src="${p.image}" alt="${p.alt}" loading="${i<4?"eager":"lazy"}" decoding="async"></a>`:`<div class="project-image placeholder" role="img" aria-label="${p.alt}">Foto proyek menyusul</div>`}
<div class="project-info">
  <h3><a class="project-name" href="${p.url}" target="_blank" rel="noopener" aria-label="Lihat ${p.name} di tab baru">${p.name}&nbsp;<span aria-hidden="true">↗</span></a></h3>
  <a class="project-wa" href="https://wa.me/6285106895888?text=${encodeURIComponent("Halo Pak Jemmy, saya ingin bertanya mengenai proyek "+p.name+". Mohon informasinya.")}" title="Tanya tentang ${p.name} via WhatsApp" aria-label="Tanya tentang ${p.name} via WhatsApp">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path fill-rule="evenodd" d="M12 1a11 11 0 0 0-9.55 16.46L1 23l5.67-1.49A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.74 16.65l-.36-.22-3.08.81.82-3-.24-.39A9 9 0 0 1 12 3Z"/>
      <path d="M8.35 6.6c-.41 0-.74.12-1.05.46-.34.36-1.08 1.08-1.08 2.61 0 1.55 1.1 3.03 1.27 3.25.16.22 2.19 3.42 5.47 4.68 2.7 1.04 3.36.59 3.98.27.61-.32 1.57-1.07 1.77-1.92.21-.85.21-1.58.15-1.72-.07-.13-.27-.2-.57-.35l-2.53-1.19c-.32-.12-.55-.18-.78.18-.22.34-.95 1.2-1.15 1.42-.2.23-.39.25-.72.09a8.81 8.81 0 0 1-3.83-3.35c-.18-.3-.04-.48.12-.64.54-.54.91-1.02 1.03-1.32.1-.24.06-.44-.02-.61l-.91-2.17c-.15-.36-.32-.47-.64-.47Z" transform="translate(.8 1) scale(.91)"/>
    </svg>
  </a>
</div></article>`).join("");
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const lightbox=document.getElementById("lightbox"),lightboxImg=lightbox.querySelector(".lightbox-image"),closeBtn=lightbox.querySelector(".lightbox-close");
let previousFocus;
function openLightbox(src,alt){previousFocus=document.activeElement;lightboxImg.src=src;lightboxImg.alt=alt;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");closeBtn.focus({preventScroll:true});}
function closeLightbox(){previousFocus?.focus({preventScroll:true});lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");}
document.querySelectorAll(".project-lightbox").forEach(a=>{a.addEventListener("click",e=>{e.preventDefault();openLightbox(a.href,a.querySelector("img").alt);})});
closeBtn.addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{e.target===lightbox&&closeLightbox();});
document.addEventListener("keydown",e=>{e.key==="Escape"&&lightbox.classList.contains("open")&&closeLightbox();});

// Reverse each effect from its current position, including mid-animation.
function setupLegacySecondHome() {
  const line = document.querySelector('.second-typing');
  const facade = document.querySelector('[data-facade-frames]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!line || !facade || !window.IntersectionObserver) return;

  let lastY = scrollY;
  let direction = 1;
  const effects = [];
  const copy = document.createElement('span');
  copy.setAttribute('aria-hidden', 'true');
  const letters = [];
  for (const word of line.textContent.trim().split(/\s+/)) {
    if (letters.length) copy.append(' ');
    const group = document.createElement('span');
    group.className = 'second-typing-word';
    for (const char of word) {
      const letter = document.createElement('span');
      letter.textContent = char;
      group.append(letter);
      letters.push(letter);
    }
    copy.append(group);
  }
  line.append(copy);
  line.classList.add('is-typing');

  function effect(element, duration, render) {
    let position = 0, frame = 0, time = 0, active = false;
    function tick(now) {
      frame = 0;
      position = Math.min(1, Math.max(0, position + direction * Math.max(0, now - time) / duration));
      time = now;
      render(position);
      if (direction > 0 ? position < 1 : position > 0) frame = requestAnimationFrame(tick);
    }
    function play() {
      if (!active || reduced.matches || frame) return;
      time = performance.now();
      frame = requestAnimationFrame(tick);
    }
    effects.push(play);
    function refresh() {
      const rect = element.getBoundingClientRect();
      const portion = (Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top)) / Math.max(1, Math.min(innerHeight, rect.height));
      active = portion >= 0.35;
      if (active && !reduced.matches) { play(); return; }
      cancelAnimationFrame(frame);
      frame = 0;
      position = reduced.matches || rect.top < 0 ? 1 : 0;
      render(position);
    }
    refresh();
    new IntersectionObserver(refresh, {threshold:[0,0.35,1]}).observe(element);
    reduced.addEventListener('change', refresh);
    window.addEventListener('resize', refresh);
  }

  let shown = -1;
  effect(line, letters.length * 44, progress => {
    const n = Math.round(progress * letters.length);
    if (n === shown) return;
    letters.forEach((letter, i) => letter.style.opacity = i < n ? '1' : '0');
    shown = n;
  });

  addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 3) return;
    const next = scrollY > lastY ? 1 : -1;
    lastY = scrollY;
    if (direction === next) return;
    direction = next;
    effects.forEach(play => play());
  }, {passive:true});

  const preload = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    preload.disconnect();
    const reel = document.createElement('div');
    reel.className = 'second-facade-reel';
    reel.setAttribute('aria-hidden','true');
    const frames = facade.dataset.facadeFrames.trim().split(/\s+/).map(src => {
      const photo = new Image();
      photo.alt = '';
      photo.src = src;
      reel.append(photo);
      return photo.decode();
    });
    Promise.all(frames).then(() => {
      facade.append(reel);
      effect(facade, 2850, progress => {
        const step = progress * (frames.length + 1);
        const index = Math.floor(step);
        const t = Math.min(1, (step - index) * 2);
        const offset = 1 - index - t*t*(3 - 2*t);
        reel.style.transform = 'translateX(' + offset * 100 + '%)';
      });
    }).catch(() => reel.remove());
  }, {rootMargin:'850px 0px'});
  preload.observe(facade);
}

// Intro text only: reveal the original card after 4.5 seconds, then run legacy effects.
function setupSecondHome() {
  const wrap = document.querySelector('.second-wrap');
  const card = wrap?.querySelector('.second-card');
  const intro = wrap?.querySelector('.kinetic-intro');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || !card || !window.IntersectionObserver || motion.matches) return;
  let legacyStarted = false;
  const startLegacy = () => { if (!legacyStarted && !motion.matches) { legacyStarted = true; setupLegacySecondHome(); } };
  const revealCard = () => { wrap.classList.remove('kinetic-ready','kinetic-playing','kinetic-reveal'); startLegacy(); };
  let timer = 0, cleanupTimer = 0, finished = false, started = false;
  const finish = (immediate = false) => {
    if (finished && !immediate) return;
    finished = true;
    observer.disconnect();
    clearTimeout(timer);
    clearTimeout(cleanupTimer);
    if (immediate) {
      revealCard();
      return;
    }
    wrap.classList.add('kinetic-reveal');
    cleanupTimer = setTimeout(revealCard, 280);
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .25 || started || finished) return;
    started = true;
    observer.disconnect();
    wrap.classList.add('kinetic-playing');
    timer = setTimeout(finish, 4500);
  }, {threshold:[0,.25]});
  wrap.classList.add('kinetic-ready');
  observer.observe(wrap);
  card.addEventListener('focus', () => finish(true), {once:true});
  card.addEventListener('pointerdown', () => finish(true), {once:true});
  motion.addEventListener('change', () => { if (motion.matches) finish(true); });
}
setupSecondHome();
