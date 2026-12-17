// Carrousel des actualités de la page d'accueil.
// Sans JavaScript, les cartes restent affichées en grille (voir style.css).
(function () {
  const conteneur = document.querySelector("[data-carrousel]");
  if (!conteneur) return;

  const elements = conteneur.querySelectorAll(".carrousel__element");
  if (elements.length < 2) return;

  const DELAI = 5000; // temps entre deux défilements automatiques (millisecondes)
  const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comportement = reduireMouvement ? "auto" : "smooth";

  // Active la mise en forme "carrousel" (voir style.css)
  conteneur.classList.add("carrousel--actif");
  conteneur.setAttribute("role", "region");
  conteneur.setAttribute("aria-label", "Actualités");
  conteneur.setAttribute("tabindex", "0");

  // Boutons précédent / suivant, placés juste après les cartes
  const controles = document.createElement("div");
  controles.className = "carrousel__controles";
  controles.innerHTML =
    '<button type="button" class="carrousel__bouton" data-sens="-1" aria-label="Actualité précédente">←</button>' +
    '<button type="button" class="carrousel__bouton" data-sens="1" aria-label="Actualité suivante">→</button>';
  conteneur.insertAdjacentElement("afterend", controles);

  // Il n'y a rien à faire défiler si toutes les cartes tiennent à l'écran
  function ilYADuDefilement() {
    return conteneur.scrollWidth > conteneur.clientWidth + 2;
  }
  function majControles() {
    controles.style.display = ilYADuDefilement() ? "" : "none";
  }
  majControles();
  window.addEventListener("load", majControles);
  window.addEventListener("resize", majControles);

  // Distance à parcourir pour passer à la carte suivante (largeur d'une carte + écart)
  function pas() {
    const ecart = parseFloat(window.getComputedStyle(conteneur).columnGap) || 0;
    return elements[0].getBoundingClientRect().width + ecart;
  }

  // sens = 1 (suivant) ou -1 (précédent). Revient au début / à la fin en bout de course.
  function aller(sens) {
    if (!ilYADuDefilement()) return;
    const alaFin = conteneur.scrollLeft + conteneur.clientWidth >= conteneur.scrollWidth - 2;
    const audebut = conteneur.scrollLeft <= 2;
    if (sens > 0 && alaFin) {
      conteneur.scrollTo({ left: 0, behavior: comportement });
    } else if (sens < 0 && audebut) {
      conteneur.scrollTo({ left: conteneur.scrollWidth, behavior: comportement });
    } else {
      conteneur.scrollBy({ left: sens * pas(), behavior: comportement });
    }
  }

  controles.addEventListener("click", function (evenement) {
    const bouton = evenement.target.closest("[data-sens]");
    if (bouton) aller(Number(bouton.dataset.sens));
  });

  // Défilement automatique, mis en pause quand on survole ou qu'on utilise le carrousel
  let minuteur = null;
  function demarrer() {
    if (reduireMouvement || minuteur) return;
    minuteur = setInterval(function () { aller(1); }, DELAI);
  }
  function arreter() {
    clearInterval(minuteur);
    minuteur = null;
  }

  const zone = conteneur.parentElement;
  zone.addEventListener("mouseenter", arreter);
  zone.addEventListener("mouseleave", demarrer);
  zone.addEventListener("focusin", arreter);
  zone.addEventListener("focusout", demarrer);

  demarrer();
})();