/* =========================================================
   Bandeau « Chiffres clés » – interaction
   Principe d'AMÉLIORATION PROGRESSIVE :
   - sans JavaScript, les détails (source + tableau) sont visibles :
     aucune information perdue ;
   - avec JavaScript, on les replie et on ajoute un bouton
     « Détails » par carte → bandeau beaucoup plus compact.
   Aucune bibliothèque : uniquement l'API DOM standard.
   ========================================================= */

// Le script est chargé avec « defer » : le HTML est déjà lu ici.

// 1. On récupère toutes les zones de détails du bandeau
const blocsDetails = document.querySelectorAll(".chiffre__details");

blocsDetails.forEach((details) => {
  // La carte parente (<li class="chiffre">) et son titre (<h3>)
  const carte = details.closest(".chiffre");
  const titre = carte.querySelector(".chiffre__libelle");

  // 2. Création du bouton
  // Un vrai <button> : focusable au clavier, activable avec Entrée ET Espace.
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "chiffre__bouton";

  // aria-controls : relie le bouton à la zone qu'il ouvre (via son id)
  bouton.setAttribute("aria-controls", details.id);
  // aria-expanded : annonce « réduit » / « développé » au lecteur d'écran
  bouton.setAttribute("aria-expanded", "false");

  // 3. Intitulé : « Détails » visible + « Population » masqué
  // → 4 boutons aux noms DIFFÉRENTS hors contexte (RGAA 7.1 / WCAG 2.4.6).
  // Le texte visible est au début du nom accessible (WCAG 2.5.3) :
  // la commande vocale « clique sur Détails » fonctionne.
  bouton.textContent = "Détails";
  const precision = document.createElement("span");
  precision.className = "visually-hidden";
  precision.textContent = ` : ${titre.textContent}`;
  bouton.append(precision);

  // 4. Bouton inséré juste AVANT les détails :
  // ordre du DOM = ordre de tabulation = ordre visuel.
  details.before(bouton);

  // 5. On replie les détails. « hidden » les masque pour tout le monde
  // (écran ET lecteurs d'écran).
  details.hidden = true;

  // 6. Clic (le clavier déclenche aussi « click » sur un <button>)
  bouton.addEventListener("click", () => {
    const estOuvert = bouton.getAttribute("aria-expanded") === "true";

    // On inverse l'état, sur le bouton ET sur la zone
    bouton.setAttribute("aria-expanded", String(!estOuvert));
    details.hidden = estOuvert;
  });
});
