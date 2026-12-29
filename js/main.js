const projects=[
{name:"Amesta Living",url:"https://amestaliving.com",image:"https://www.amestaliving.com/wp-content/uploads/2024/05/rumah-contoh-merra-severa-di-amesta-living.avif",alt:"Rumah contoh Merra dan Severa di Amesta Living"},
{name:"Puri Galaxy",url:"https://puri-galaxy.com",image:"public/images/projects/puri-galaxy.jpg",alt:"Jasmine Court di Puri Galaxy"},
{name:"Central Park MERR",url:"https://centralpark-merr.com",image:"public/images/projects/central-park-merr.jpg",alt:"Rumah Central Park MERR"},
{name:"Pantai Mentari",url:"https://pantai-mentari.vercel.app",image:"public/images/projects/pantai-mentari.webp",alt:"Hunian di Pantai Mentari"},
{name:"Grand Sunrise",url:"https://grand-sunrise.vercel.app",image:"https://sikumbang.tapera.go.id/public/upload/1648094311650-7201fc3c-5b10-4f58-856d-57a0ac40a54c.jpeg",alt:"Contoh rumah Grand Sunrise"},
{name:"Astha Prambanan",url:"https://astha-prambanan.vercel.app",image:"public/images/projects/astha-prambanan.jpg",alt:"Foto proyek Astha Prambanan"},
{name:"Harvest Link",url:"https://harvest-link.vercel.app",image:"https://cdn.scalev.id/Image/vgBxD-v3MFsYmW5YH251U15FaAjazBALAJOHJLXzdVk/1731612923129-BW_KAWASAN_LEBAR_7__ALLEY.webp",alt:"Kawasan rumah Harvest Link"},
{name:"Verdant Grove, Malang",url:"https://verdantgrovemalang.com",image:"public/images/projects/verdant-grove.jpg",alt:"Rumah Verdant Grove Malang"},
{name:"CitraLand Surabaya",url:"https://citralandsurabaya.vercel.app",image:"public/images/projects/citraland-surabaya.webp",alt:"Fasad Cluster Eastwood CitraLand Surabaya"},
{name:"CitraLand Utara",url:"https://citralandsurabaya.vercel.app/citraland-utara/",image:"public/images/projects/citraland-utara.webp",alt:"Cluster CitraLand Utara"}
];
const grid=document.getElementById("project-grid");
grid.innerHTML=projects.map(p=>`<article class="project-card">
${p.image?`<a class="project-lightbox" href="${p.image}"><img class="project-image" src="${p.image}" alt="${p.alt}" loading="lazy" decoding="async"></a>`:`<div class="project-image placeholder" role="img" aria-label="${p.alt}">Foto proyek menyusul</div>`}
<div class="project-info"><h3>${p.name}</h3><a class="project-link" href="${p.url}" target="_blank" rel="noopener">Visit Website <span>↗</span></a><a class="project-link" href="https://wa.me/6285106895888?text=${encodeURIComponent("Halo, saya ingin bertanya mengenai proyek "+p.name+". Mohon informasinya.")}">Tanya via WhatsApp <span>→</span></a></div></article>`).join("");
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const lightbox=document.getElementById("lightbox"),lightboxImg=lightbox.querySelector(".lightbox-image"),closeBtn=lightbox.querySelector(".lightbox-close");
function openLightbox(src,alt){lightboxImg.src=src;lightboxImg.alt=alt;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");}
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");}
document.querySelectorAll(".project-lightbox").forEach(a=>{a.addEventListener("click",e=>{e.preventDefault();openLightbox(a.href,a.querySelector("img").alt);})});
closeBtn.addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{e.target===lightbox&&closeLightbox();});
document.addEventListener("keydown",e=>{e.key==="Escape"&&lightbox.classList.contains("open")&&closeLightbox();});

const facade = document.querySelector("[data-facade-frames]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (facade && "IntersectionObserver" in window && !reducedMotion.matches) {
  const reel = document.createElement("div");
  reel.className = "second-facade-reel";
  reel.setAttribute("aria-hidden", "true");

  let framesReady;
  let isVisible = false;
  const observer = new IntersectionObserver(async entries => {
    const entry = entries[entries.length - 1];
    isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    if (!isVisible) return;

    framesReady ??= Promise.all(facade.dataset.facadeFrames.trim().split(/\s+/).map(source => {
      const frame = new Image();
      frame.alt = "";
      frame.src = source;
      reel.append(frame);
      return frame.decode();
    })).then(() => true, () => false);

    if (!(await framesReady) || reducedMotion.matches) {
      observer.disconnect();
      return;
    }
    if (!isVisible || reel.isConnected) return;

    observer.disconnect();
    reel.addEventListener("animationend", () => reel.remove(), { once: true });
    facade.append(reel);
    reel.classList.add("is-playing");
  }, { threshold: 0.35 });

  observer.observe(facade);
}

const typingLine = document.querySelector(".second-typing");

if (typingLine && "IntersectionObserver" in window && !reducedMotion.matches) {
  const typingObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < 0.6) return;
    typingObserver.disconnect();
    if (reducedMotion.matches) return;

    const copy = document.createElement("span");
    copy.setAttribute("aria-hidden", "true");
    let delay = 0;
    let lastLetter;

    for (const word of typingLine.textContent.trim().split(/\s+/)) {
      if (lastLetter) copy.append(" ");
      const wordSpan = document.createElement("span");
      wordSpan.className = "second-typing-word";
      for (const character of word) {
        const letter = document.createElement("span");
        letter.className = "second-typing-letter";
        letter.textContent = character;
        letter.style.setProperty("--typing-delay", `${delay}ms`);
        wordSpan.append(letter);
        lastLetter = letter;
        delay += 44;
      }
      copy.append(wordSpan);
    }
    if (!lastLetter) return;

    const finish = () => {
      copy.remove();
      typingLine.classList.remove("is-typing");
    };
    lastLetter.addEventListener("animationend", finish, { once: true });
    lastLetter.addEventListener("animationcancel", finish, { once: true });
    typingLine.append(copy);
    typingLine.classList.add("is-typing");
  }, { threshold: 0.6 });

  typingObserver.observe(typingLine);
}
