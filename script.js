"use strict";
const views = [...document.querySelectorAll("[data-view]")];
const nav = document.querySelector(".site-nav");
const routes = new Set(views.map(view => view.dataset.view));
const names = {inicio:"HUELLAS",fabricacion:"Fabricación",modulos:"Módulos",colores:"Mezcla colores",nosotros:"Nosotros",kit:"Haz tu kit"};
let current = null;
function showView() {
  const hash = location.hash.slice(1);
  if (hash === "contenido") return;
  const route = routes.has(hash) ? hash : "inicio";
  if (current === route) return;
  current = route;
  views.forEach(view => { view.hidden = view.dataset.view !== route; });
  nav.dataset.home = String(route === "inicio");
  nav.querySelectorAll("[data-route]").forEach(link => {
    if (link.dataset.route === route) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  document.title = route === "inicio" ? "HUELLAS — Kit de estampación modular" : names[route] + " — HUELLAS";
  window.scrollTo({top:0,behavior:"instant"});
  const active = views.find(view => view.dataset.view === route);
  active.classList.remove("enter");
  requestAnimationFrame(() => active.classList.add("enter"));
}
window.addEventListener("hashchange", showView);
showView();
nav.addEventListener("click", event => {
  const link = event.target.closest("[data-route]");
  if (link && link.dataset.route === current) window.scrollTo({top:0,behavior:"smooth"});
});
const inkNames={C:"CIAN",M:"MAGENTA",Y:"AMARILLO",K:"NEGRO",W:"BLANCO"};
const inks={C:["#66b2d6","CIAN"],M:["#c90079","MAGENTA"],Y:["#ffeb39","AMARILLO"],K:["#252525","NEGRO"],W:["#ffffff","BLANCO"]};
const mixes={CM:["#70539e","VIOLETA"],CY:["#63a357","VERDE"],MY:["#e64b39","ROJO"],CK:["#31536a","CIAN OSCURO"],KM:["#65103f","MAGENTA OSCURO"],KY:["#807529","OLIVA"],CW:["#b5d9eb","CIAN CLARO"],MW:["#e87ebd","ROSA"],WY:["#fff49b","AMARILLO CLARO"],KW:["#929292","GRIS"]};
const color1=document.querySelector("#color1"), color2=document.querySelector("#color2");
const sample=document.querySelector("#mix-sample"), resultName=document.querySelector("#mix-name"), description=document.querySelector("#mix-description");
function updateMix() {
  const a=color1.value,b=color2.value;
  const [hex,name]=a===b ? inks[a] : mixes[[a,b].sort().join("")];
  sample.style.backgroundColor=hex;
  sample.setAttribute("aria-label",name.toLowerCase()+" aproximado");
  resultName.textContent=name;
  if (a!==b) resultName.append(document.createElement("br"),"APROXIMADO");
  description.textContent=inkNames[a]+" + "+inkNames[b];
}
color1.addEventListener("change",updateMix);
color2.addEventListener("change",updateMix);
let next=0;
document.querySelectorAll("[data-ink]").forEach(button => button.addEventListener("click",()=>{
  (next===0 ? color1 : color2).value=button.dataset.ink;
  next=1-next;
  updateMix();
}));
updateMix();


// A small interactive composition: the same geometric modules, recombined.
const composition = document.querySelector("#about-pattern");
const recombine = document.querySelector("#recombine");
const compositionStatus = document.querySelector("#composition-status");
const compositions = [
  ["assets/comunidad-1.svg", "Cuartos de círculo que se unen en figuras compartidas."],
  ["assets/comunidad-2.svg", "Cuartos de círculo reorganizados en una serie de formas entrelazadas."],
  ["assets/comunidad-3.svg", "Cuartos de círculo, cuadrados y triángulos reunidos en una nueva figura."]
];
let compositionIndex = 0;
if (composition && recombine && compositionStatus) {
  recombine.addEventListener("click", () => {
    compositionIndex = (compositionIndex + 1) % compositions.length;
    const [src, alt] = compositions[compositionIndex];
    composition.setAttribute("src", src);
    composition.setAttribute("alt", alt);
    compositionStatus.textContent = "Nueva composición " + (compositionIndex + 1) + " de " + compositions.length;
    composition.classList.remove("recomposed");
    requestAnimationFrame(() => composition.classList.add("recomposed"));
  });
}
