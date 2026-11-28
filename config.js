// ============================================================
//  CONFIGURATION DE L'APPLI IHTS
//  C'est le seul fichier à modifier.
// ============================================================

window.IHTS_CONFIG = {
  // Titre affiché en haut de la page
  titre: "Vœux IHTS 2027",

  // Connexion Supabase (voir README, étape 1).
  // Laisser vide = mode démo (les données restent sur l'appareil).
  supabaseUrl: "",
  supabaseKey: "",

  // Liste des 12 agents (remplacer par les vrais noms)
  agents: [
    "BENY Pascal",
    "BOIVIN Nicolas",
    "BOULAIN Laurent",
    "DELABARRE Pierre-Antoine",
    "GAHERY Cédrick",
    "ISARD Sébastien",
    "LEGOUPIL Aurore",
    "LEGOUPIL Wilfried",
    "LEGROS David",
    "MAHBOUB Youssef",
    "SAMAIN Sébastien"
  ],

  // Date limite de saisie (format AAAA-MM-JJ). Après cette date, la saisie est verrouillée.
  // Laisser vide = pas de date limite, saisie toujours ouverte.
  dateLimite: "",

  // Règles
  objectifJS: 10,   // gardes de jour de 12 h
  objectifNS: 8,    // gardes de nuit de 12 h
  maxParMois: 2,    // maximum d'IHTS (JS + NS) par agent et par mois

  // Premier mois de la période (12 mois au total)
  debut: "2027-02"
};
