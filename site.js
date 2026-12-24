const $ = s => document.querySelector(s), R = document.documentElement; R.classList.add("js");
// Le compteur descend avec la page
const etapes = [...document.querySelectorAll("[data-n]")], n = $("#n");
const descendre = () => {
  const y = scrollY + innerHeight * .5; let v = 1;
  etapes.forEach((e, i) => { const h = e.getBoundingClientRect().top + scrollY, s = etapes[i + 1], a = +e.dataset.n, b = s ? +s.dataset.n : 100, f = s ? s.getBoundingClientRect().top + scrollY : h + 1; if (y >= h) v = a + (b - a) * Math.min(1, (y - h) / (f - h)); });
  if (scrollY < 40) v = 1; n.textContent = Math.round(v); R.style.setProperty("--p", v / 100); n.parentNode.classList.toggle("fin", $(".prix").getBoundingClientRect().top < innerHeight * .9);
};
let attend = false; addEventListener("scroll", () => { if (!attend) { attend = true; requestAnimationFrame(() => { attend = false; descendre(); }); } }, { passive: true }); addEventListener("resize", descendre); descendre();
// Les salles se rallument
const io = new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle("allume", e.isIntersecting)), { rootMargin: "-22% 0px -22% 0px" }); document.querySelectorAll(".salle").forEach(e => io.observe(e));
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches, film = $("video");
if (calme) film.controls = true; else new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? film.play().catch(() => { film.controls = true; }) : film.pause()), { threshold: .25 }).observe(film);
// Un vrai choix du jeu
$("#c-rep").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (!b.dataset.r) { location.hash = "t-gens"; return; }
  $("#c-img").src = "img/d1.webp"; $("#c-img").alt = "La porte ouverte sur une plaine de cendre"; $("#t-choix").textContent = "Il n'y a personne";
  $("#c-texte").textContent = (b.dataset.r === "0" ? "La porte s'ouvre. Trop tard de quelques minutes." : "Deux heures plus tard, la porte s'ouvre enfin.") + " Un masque est posé par terre. À l'intérieur, gravé au couteau : « L'air est bon. »";
  $("#c-rep").innerHTML = '<button type="button">Voir qui vit ici<small>La suite se joue dans le Puits.</small></button>';
});
