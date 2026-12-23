// =====================================================================
//  Configuration des régions et des lieux
// =====================================================================
//  Pour chaque lieu :
//   - nom   : le nom affiché quand on révèle la réponse
//   - image : la capture d'écran du lieu
//   - x, y  : position du lieu sur la carte, en % (0 = gauche/haut, 100 = droite/bas)
//             -> le plus simple : utilise le "Mode éditeur" du site et clique sur la carte
//   - focus (optionnel) : [x, y] en % = point de la capture sur lequel on zoome au début.
//             Sans focus, un point au hasard est choisi à chaque partie.
//
//  Pour ajouter une région plus tard (Kanto, Johto, Hoenn...), copie le bloc
//  "sinnoh" et change le nom, la carte et les lieux.
// =====================================================================

window.REGIONS = {
  sinnoh: {
    nom: "Sinnoh",
    carte: "images/sinnoh/carte.png",
    lieux: [
      // Exemple (décommente et corrige x / y avec le mode éditeur) :
      // { nom: "Bonaugure", image: "images/sinnoh/lieux/bonaugure.png", x: 0, y: 0 },
    ],
  },

  // Région de démonstration pour tester le jeu sans images Pokémon.
  // Tu pourras la supprimer quand Sinnoh sera rempli.
  demo: {
    nom: "Démo (île test)",
    carte: "images/demo/carte.svg",
    lieux: [
      { nom: "Le lac tranquille", image: "images/demo/lac.svg", x: 30, y: 36.7 },
      { nom: "Le mont enneigé", image: "images/demo/montagne.svg", x: 67.5, y: 31 },
      { nom: "La forêt sombre", image: "images/demo/foret.svg", x: 27.5, y: 70 },
      { nom: "Le village du port", image: "images/demo/village.svg", x: 70, y: 73.3 },
    ],
  },
};
