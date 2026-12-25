/* ==========================================================================
   MEGGY BEAUTY : les infos du site, à modifier ici
   --------------------------------------------------------------------------
   Valeur vide = info manquante : le site affiche « à compléter » à la place.
   Sources : fiches Booksy et Google de l'institut, relevées le 24/12/2026.
   ========================================================================== */
window.SITE = {
  telephone: "06 98 94 44 26",

  /* Infos pratiques */
  adresse: "56 avenue du 8 Mai 1945, 13240 Septèmes-les-Vallons",
  arretBus: "Septèmes Centre",
  email: "",                        // À COMPLÉTER

  /* Réservation : page Booksy ouverte par les boutons */
  reservation: "https://booksy.com/fr-fr/61376_meggy-beauty_instituts-de-beaute_118962_septemes-les-vallons",

  /* Réseaux */
  instagram: "",                    // À COMPLÉTER : lien du compte
  instagramWidget: "",              // À COMPLÉTER : classe du widget, ex "elfsight-app-xxxx"

  /* Vidéo immersive (principe Swella) : ex "assets/video/meggy.mp4" */
  video: "assets/video/ambiance-soins.mp4",       // montage d'ambiance libre de droits, à remplacer par une vidéo de Meggy
  videoAffiche: "assets/video/ambiance-soins.webp",

  /* Défilé des styles (principe L'Atelier de Laura).
     video  : une seule vidéo où les filles entrent l'une après l'autre
     arrets : secondes où chaque fille montre ses ongles (null = fin de la vidéo) */
  defile: { video: "assets/video/defile-ongles.mp4", arrets: [2.15, 4.95, 8.0, null] },

  /* Cartes cadeaux vendues sur Booksy */
  cartesCadeaux: [20, 30, 40, 50, 60, 70, 80, 90, 100],
  cartesConditions: "Valable sur toutes les prestations et tous les produits de l’institut. Achat en ligne sur Booksy.",
  cartesLien: "https://booksy.com/fr-fr/61376_meggy-beauty_instituts-de-beaute_118962_septemes-les-vallons",

  /* Avis : recopiés mot pour mot. photo = vraie photo de profil ;
     sans photo, le site affiche l’initiale. */
  noteBooksy: { note: "5.0", avis: 12 },   // à mettre à jour quand la fiche Booksy change
  avisLien: "https://booksy.com/fr-fr/61376_meggy-beauty_instituts-de-beaute_118962_septemes-les-vallons",
  avis: [
    { nom: "Laudicina", date: "mai 2026 · Booksy", note: 5, texte: "Excellente esthéticienne, professionnelle, douce et à l’écoute. Les épilations sont impeccables et les soins du corps et du visage sont de grande qualité. Un vrai moment de bien-être à chaque rendez-vous. Je recommande sans hésiter !" },
    { nom: "Diaz", date: "septembre 2025 · Booksy", note: 5, texte: "L’accueil est chaleureux, Mégane est aux petits soins avec ses clientes. Je vous recommande fortement de prendre rendez-vous ! Au top ❤️" },
    { nom: "Laura", photo: "assets/img/avis/laura.webp", date: "novembre 2025 · Booksy", note: 5, texte: "parfait , megane est très professionnelle et mes ongles ont une tenue parfaite ." },
    { nom: "Muriel S.", date: "octobre 2025 · Booksy", note: 5, texte: "Le salon est tres propre. Megane est au top. Très souriante et professionnelle. Les prix sont tres corrects. Je recommande" },
    { nom: "Roux", date: "octobre 2026 · Booksy", note: 5, texte: "Épilation propre et nette ! Je recommande Meggy Beauty . Merci !" },
    { nom: "L’univers Des Rituels", photo: "assets/img/avis/univers.webp", date: "janvier 2026 · Google", note: 5, texte: "Je recommande fortement cet institut ! Megan est aux petits soins, vous ressortez tout en beauté ! En passant par le visage et jusqu’au bout des pieds ! J’ai hâte de mon prochain rendez-vous 🙂" },
    { nom: "Nini", photo: "assets/img/avis/nini.webp", date: "novembre 2026 · Booksy", note: 5, texte: "toujours aussi parfait" },
    { nom: "Roux", date: "novembre 2025 · Booksy", note: 5, texte: "Épilation nette et bien faite. Merci Meggan" }
  ]
};
