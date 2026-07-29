// ---------- Data: fotos + descripciones random y graciosas ----------
const fotos = [
  {
    src: "images/foto1.png",
    caps: [
      "Día 1: llegamos al mundo sin saber ni dónde queda el norte.",
      "Spawneamos en medio del bosque y ya nos sentíamos exploradores expertos.",
      "El comienzo de todo, cuando un árbol todavía daba miedo."
    ]
  },
  {
    src: "images/foto2.png",
    caps: [
      "La base subterránea: sin ventanas, pero con mucha personalidad.",
      "Escondidos bajo tierra como topos organizados.",
      "Nuestro búnker anti-creepers, decorado con mucho amor y poca luz."
    ]
  },
  {
    src: "images/foto3.png",
    caps: [
      "Minando en busca de diamantes... y encontrando amatistas gigantes.",
      "Pico en mano, corazón latiendo por si aparecía un enderman.",
      "Excavando la montaña como si fuera nuestro segundo trabajo."
    ]
  },
  {
    src: "images/foto4.png",
    caps: [
      "Domando caballos salvajes, nivel: casi salimos volando dos veces.",
      "El caballo aceptó ser montado, pero seguía mirándonos raro.",
      "Nueva mascota adquirida: cuatro patas y muy mal genio."
    ]
  },
  {
    src: "images/foto5.png",
    caps: [
      "La casa nueva con vista al mar, porque ya nos cansamos de la cueva.",
      "Cofres por todos lados: el orden nunca fue nuestro fuerte.",
      "Frente a la playa, con cama y todo, ya éramos gente de bien."
    ]
  },
  {
    src: "images/foto6.png",
    caps: [
      "Admirando la base desde afuera como quien mira una obra de arte.",
      "El progreso de la casa: de choza a mansión con vista panorámica.",
      "Foto oficial de orgullo constructor, tomada desde el celular."
    ]
  },
  {
    src: "images/foto7.png",
    caps: [
      "Pescando mientras la granja crecía sola: multitarea nivel experto.",
      "Ni el sol raro del bug nos sacó de la caña de pescar.",
      "Cultivos infinitos y una caña de pescar que nunca descansa."
    ]
  },
  {
    src: "images/foto8.png",
    caps: [
      "Momento random viendo música mientras el diamante brillaba de fondo.",
      "Pausa oficial para escuchar salsa y admirar la base terminada.",
      "Multitarea: minecraft en una pantalla, salsa romántica en la otra."
    ]
  },
  {
    src: "images/foto9.png",
    caps: [
      "Construimos una piscina... que jamás usamos.",
      "De noche, con armadura completa, por si las moscas (o los creepers).",
      "El deck con piscina: el lujo minecraftero que nos merecíamos."
    ]
  },
  {
    src: "images/foto10.png",
    caps: [
      "Atardecer perfecto para fingir que no había ningún creeper cerca.",
      "El mejor momento del día: sol bajando y nadie explotó.",
      "Cerrando el capítulo con un atardecer digno de postal."
    ]
  }
];

const orbit = document.getElementById('orbit');
const items = [];

fotos.forEach((foto, i) => {
  const el = document.createElement('div');
  el.className = 'orbit-item';
  el.dataset.index = i;
  el.innerHTML = `<div class="pic"><img src="${foto.src}" alt="foto minecraft ${i+1}" loading="lazy"></div>`;
  orbit.appendChild(el);
  items.push(el);
});

// ---------- Orbit rotation logic ----------
const n = items.length;
const step = 360 / n;
let globalAngle = 0;
let autoSpeed = 0.15; // grados por frame
let paused = false;
let activeIndex = null;
let wheelResumeTimeout = null;

function getRadius(){
  const w = window.innerWidth;
  if (w < 640) return 190;
  if (w < 900) return 260;
  return 340;
}

function render(){
  const radius = getRadius();
  items.forEach((el, i) => {
    const angleDeg = (i * step) + globalAngle;
    const rad = angleDeg * Math.PI / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad); // -1 back, 1 front

    if (activeIndex === i){
      el.style.transform = `translate3d(${x}px, 0, 0) scale(1)`;
      el.style.zIndex = 999;
      el.style.opacity = 1;
      el.style.filter = 'none';
    } else {
      const scale = 0.55 + 0.35 * ((z + 1) / 2);
      const opacity = 0.35 + 0.55 * ((z + 1) / 2);
      el.style.transform = `translate3d(${x}px, 0, 0) scale(${scale})`;
      el.style.zIndex = Math.round((z + 1) * 100);
      el.style.opacity = activeIndex === null ? opacity : opacity * 0.5;
      el.style.filter = activeIndex === null ? 'none' : 'brightness(0.5) blur(0.5px)';
    }
  });
}

function tick(){
  if (!paused && activeIndex === null){
    globalAngle += autoSpeed;
  }
  render();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

window.addEventListener('resize', render);

// ---------- Hover: pause + enlarge ----------
items.forEach((el, i) => {
  el.addEventListener('mouseenter', () => {
    paused = true;
    activeIndex = i;
    items.forEach((other, j) => {
      other.classList.toggle('active', j === i);
      other.classList.toggle('shrink', j !== i);
    });
  });

  el.addEventListener('mouseleave', () => {
    paused = false;
    activeIndex = null;
    items.forEach(other => {
      other.classList.remove('active');
      other.classList.remove('shrink');
    });
  });

  el.addEventListener('click', () => openModal(i));

  // touch support: tap once to preview, tap again to open
  el.addEventListener('touchstart', (e) => {
    if (activeIndex !== i){
      e.preventDefault();
      paused = true;
      activeIndex = i;
      items.forEach((other, j) => {
        other.classList.toggle('active', j === i);
        other.classList.toggle('shrink', j !== i);
      });
    }
  }, { passive: false });
});

// ---------- Mouse wheel rotates the orbit ----------
const orbitWrap = document.querySelector('.orbit-wrap');
orbitWrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  const delta = e.deltaY > 0 ? -8 : 8;
  globalAngle += delta;
  paused = true;
  render();
  clearTimeout(wheelResumeTimeout);
  wheelResumeTimeout = setTimeout(() => {
    if (activeIndex === null) paused = false;
  }, 900);
}, { passive: false });

// ---------- Modal ----------
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const closeModalBtn = document.getElementById('closeModal');
const modalOverlay = document.getElementById('modalOverlay');

function openModal(i){
  const foto = fotos[i];
  const cap = foto.caps[Math.floor(Math.random() * foto.caps.length)];
  modalImg.src = foto.src;
  modalCaption.textContent = cap;
  modal.classList.add('open');
}

function closeModal(){
  modal.classList.remove('open');
}

closeModalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ---------- Floating pixel dust ----------
const dustContainer = document.getElementById('floatingBlocks');
for (let i = 0; i < 24; i++){
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + 'vw';
  s.style.animationDuration = (8 + Math.random() * 12) + 's';
  s.style.animationDelay = (Math.random() * 10) + 's';
  s.style.width = s.style.height = (6 + Math.random() * 8) + 'px';
  dustContainer.appendChild(s);
}
