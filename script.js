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
  },
  {
    src: "images/foto11.png",
    caps: [
      "wilfredito el golem de nieve, vigilando bajo la lluvia sin quejarse.",
      "Lloviendo a cántaros y wilfredito ahí, firme, cara de poker.",
      "«SEÑORES» — tatiii, momentos antes de que nadie le hiciera caso."
    ]
  },
  {
    src: "images/foto12.png",
    caps: [
      "El submarino/avión casero listo para zarpar de noche.",
      "Base con muelle propio, porque ya éramos gente de mar.",
      "A punto de despegar en nuestra nave de madera y vidrio."
    ]
  },
  {
    src: "images/foto13.png",
    caps: [
      "Rumbo al End, con el portal brillando como una estrella solitaria.",
      "Navegando la oscuridad total hacia lo desconocido (el End).",
      "El viaje más largo: cielo negro, dos tripulantes y mucha fe."
    ]
  },
  {
    src: "images/foto14.png",
    caps: [
      "Un totem de la humildad flotando, iluminando el camino.",
      "Perdidos en el vacío, pero con estilo y buena compañía.",
      "La lucecita que nos guiaba mientras fingíamos saber a dónde íbamos."
    ]
  },
  {
    src: "images/foto15.png",
    caps: [
      "Sobre las nubes, viendo amanecer como si fuéramos dioses del cielo.",
      "Volando sobre el mundo entero en nuestra nave improvisada.",
      "El atardecer más alto que vimos en todo el server."
    ]
  },
  {
    src: "images/foto16.jpg",
    caps: [
      "Recorriendo la casa nueva como si fuéramos los dueños de una mansión.",
      "Pasillos infinitos, cofres llenos y tatiii posando para la foto.",
      "El interior quedó tan lindo que hasta daba miedo ensuciarlo."
    ]
  },
  {
    src: "images/foto17.jpg",
    caps: [
      "«tira nomas» — «vamos boss tu puedes» — clásica noche de pesca.",
      "Pescando de madrugada mientras Gabito hacía de coach personal.",
      "El fantasma volando de fondo mientras nosotros, tranquilos, pescando."
    ]
  },
  {
    src: "images/foto18.jpg",
    caps: [
      "La mansión terminada, de noche, con toda la granja funcionando.",
      "De choza a mansión con enredaderas: el glow up definitivo.",
      "Cosecha lista, antorchas encendidas y la casa de nuestros sueños."
    ]
  },
  {
    src: "images/foto19.jpg",
    caps: [
      "Portal del Nether al lado de casa, por si se necesita escapar rápido.",
      "La nave estacionada justo en la puerta, como un garaje de lujo.",
      "Toda la tripulación reunida frente a la base ya terminada."
    ]
  },
  {
    src: "images/foto20.jpg",
    caps: [
      "Hasta el cerdito quiso posar para la foto de la mansión.",
      "Jardín, enredaderas y un cerdito paseando como si nada.",
      "El detalle final: flores, hiedra y mucho cariño puesto en cada bloque."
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
  if (w < 640) return 210;
  if (w < 900) return 290;
  return 380;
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

// ---------- Hover (desktop, sin arrastre): pausa + agranda ----------
items.forEach((el, i) => {
  el.addEventListener('mouseenter', () => {
    if (dragging) return;
    paused = true;
    activeIndex = i;
    items.forEach((other, j) => {
      other.classList.toggle('active', j === i);
      other.classList.toggle('shrink', j !== i);
    });
  });

  el.addEventListener('mouseleave', () => {
    if (dragging) return;
    paused = false;
    activeIndex = null;
    items.forEach(other => {
      other.classList.remove('active');
      other.classList.remove('shrink');
    });
  });
});

// ---------- Arrastre / swipe: gira el carrusel hacia el lado que deslizás ----------
// Funciona con mouse y con dedo (Pointer Events unifica ambos), tanto para
// buscar más rápido las fotos como para que en celular SÍ se pueda deslizar.
// IMPORTANTE: como usamos setPointerCapture para el arrastre, el navegador
// retargetea el evento "click" al contenedor y nunca llega a la foto.
// Por eso NO usamos "click" para abrir el modal: detectamos el tap nosotros
// mismos comparando pointerdown -> pointerup (si no hubo arrastre, es un tap).
const orbitWrap = document.querySelector('.orbit-wrap');
let dragging = false;
let dragMoved = false;
let dragStartX = 0;
let dragStartAngle = 0;
let startItemIndex = null;
const DRAG_SENSITIVITY = 0.45;
const TAP_THRESHOLD = 6; // px de movimiento máximo para que cuente como "tap"

orbitWrap.addEventListener('pointerdown', (e) => {
  dragging = true;
  dragMoved = false;
  dragStartX = e.clientX;
  dragStartAngle = globalAngle;
  paused = true;
  orbitWrap.classList.add('grabbing');

  const itemEl = e.target.closest('.orbit-item');
  startItemIndex = itemEl ? Number(itemEl.dataset.index) : null;

  try { orbitWrap.setPointerCapture(e.pointerId); } catch (err) {}
});

orbitWrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > TAP_THRESHOLD) dragMoved = true;
  globalAngle = dragStartAngle + dx * DRAG_SENSITIVITY;
  render();
});

function endDrag(e){
  if (!dragging) return;
  dragging = false;
  orbitWrap.classList.remove('grabbing');
  try { orbitWrap.releasePointerCapture(e.pointerId); } catch (err) {}

  // Si no hubo arrastre real, fue un tap/click: abrimos esa foto.
  if (!dragMoved && startItemIndex !== null){
    openModal(startItemIndex);
  }
  startItemIndex = null;

  setTimeout(() => {
    if (activeIndex === null) paused = false;
  }, 500);
}
orbitWrap.addEventListener('pointerup', endDrag);
orbitWrap.addEventListener('pointercancel', endDrag);

// Evita que el navegador intente hacer scroll de página al deslizar sobre el carrusel (celular)
orbitWrap.style.touchAction = 'pan-y';

// ---------- Rueda del mouse también gira el carrusel ----------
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
