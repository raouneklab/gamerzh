use("db_gamerzh")


// Création des collections
db.createCollection("joueur")
db.createCollection("tournoi")
db.createCollection("equipe")
db.createCollection("match")


// Insertion des 35 joueurs

db.joueur.insertMany([
  // Capitaines (8) 
  { pseudo: "SombrePro", filiere: "Info", niveau: 95 },
  { pseudo: "MysticPhénix", filiere: "Design", niveau: 88 },
  { pseudo: "SwiftHunter", filiere: "Science", niveau: 72 },
  { pseudo: "MurKeep", filiere: "Eco", niveau: 65 },
  { pseudo: "FortressSentinel", filiere: "Math", niveau: 110 },
  { pseudo: "GardienFort", filiere: "Cyber", niveau: 99 },
  { pseudo: "StoneWarden", filiere: "AI", niveau: 102 },
  { pseudo: "FuryWarrior", filiere: "Info", niveau: 84 },

  // Membres d'équipes (20) 
  { pseudo: "BrutalGuerrier", filiere: "Design", niveau: 76 },
  { pseudo: "IntelTacticien", filiere: "Science", niveau: 91 },
  { pseudo: "ShadowPulse", filiere: "AI", niveau: 105 },
  { pseudo: "NovaSniper", filiere: "Cyber", niveau: 98 },
  { pseudo: "SilentStorm", filiere: "Math", niveau: 87 },
  { pseudo: "IronClaw", filiere: "Info", niveau: 73 },
  { pseudo: "GhostRiderX", filiere: "Design", niveau: 62 },
  { pseudo: "DarkFlameZ", filiere: "Science", niveau: 79 },
  { pseudo: "EchoBlade", filiere: "Eco", niveau: 66 },
  { pseudo: "NightCrawler", filiere: "AI", niveau: 100 },
  { pseudo: "CyberWolf", filiere: "Cyber", niveau: 93 },
  { pseudo: "QuantumFury", filiere: "Science", niveau: 92 },
  { pseudo: "TitanGuard", filiere: "Eco", niveau: 70 },
  { pseudo: "ThunderClaw", filiere: "Eco", niveau: 68 },
  { pseudo: "EcoSpark", filiere: "Eco", niveau: 2 },
  { pseudo: "CrimsonArrow", filiere: "Math", niveau: 86 },
  { pseudo: "PhantomCore", filiere: "Info", niveau: 78 },
  { pseudo: "FireStrike", filiere: "Info", niveau: 77 },
  { pseudo: "BladeMaster", filiere: "Design", niveau: 83 },
  { pseudo: "ZeroPoint", filiere: "AI", niveau: 107 },

  //  Joueurs sans équipe (7) 
  { pseudo: "VenomStrike", filiere: "Design", niveau: 81 },
  { pseudo: "SolarBlade", filiere: "Science", niveau: 90 },
  { pseudo: "MiniByte", filiere: "Info", niveau: 3 },
  { pseudo: "SketchNova", filiere: "Design", niveau: 7 },
  { pseudo: "NeonFlash", filiere: "AI", niveau: 106 },
  { pseudo: "SteelViper", filiere: "Cyber", niveau: 94 },
  { pseudo: "StormBreaker", filiere: "Math", niveau: 89 }
])


// Insertion des équipes

db.equipe.insertMany([
  //  5 équipes Close (4 joueurs chacune) 
  { 
    nom_equipe: "Les Aigles Royaux",
    capitaine: { pseudo: "SombrePro", filiere: "Info", niveau: 95 },
    statut_equipe: "Close",
    membres: ["SombrePro","BrutalGuerrier","IntelTacticien","ShadowPulse"],
    victoires: 31,
    defaites: 9
  },
  { 
    nom_equipe: "Tigers du Ghetto",
    capitaine: { pseudo: "MysticPhénix", filiere: "Design", niveau: 88 },
    statut_equipe: "Close",
    membres: ["MysticPhénix","NovaSniper","SilentStorm","IronClaw"],
    victoires: 27,
    defaites: 13
  },
  { 
    nom_equipe: "Les Lions Indomptables",
    capitaine: { pseudo: "SwiftHunter", filiere: "Science", niveau: 72 },
    statut_equipe: "Close",
    membres: ["SwiftHunter","GhostRiderX","DarkFlameZ","EchoBlade"],
    victoires: 23,
    defaites: 17
  },
  { 
    nom_equipe: "Panthères Noires",
    capitaine: { pseudo: "MurKeep", filiere: "Eco", niveau: 65 },
    statut_equipe: "Close",
    membres: ["MurKeep","TitanGuard","ThunderClaw","EcoSpark"],
    victoires: 25,
    defaites: 15
  },
  { 
    nom_equipe: "Les Dragons de Feu",
    capitaine: { pseudo: "FortressSentinel", filiere: "Math", niveau: 110 },
    statut_equipe: "Close",
    membres: ["FortressSentinel","NightCrawler","CyberWolf","QuantumFury"],
    victoires: 34,
    defaites: 6
  },

  // 3 équipes Open (incomplètes) 
  { 
    nom_equipe: "Étoiles Filantes",
    capitaine: { pseudo: "GardienFort", filiere: "Cyber", niveau: 99 },
    statut_equipe: "Open",
    membres: ["GardienFort","CrimsonArrow","PhantomCore"],
    victoires: 0,
    defaites: 0
  },
  { 
    nom_equipe: "Les Faucons Verts",
    capitaine: { pseudo: "StoneWarden", filiere: "AI", niveau: 102 },
    statut_equipe: "Open",
    membres: ["StoneWarden","FireStrike","BladeMaster"],
    victoires: 0,
    defaites: 0
  },
  { 
    nom_equipe: "Les Renards Rusés",
    capitaine: { pseudo: "FuryWarrior", filiere: "Info", niveau: 84 },
    statut_equipe: "Open",
    membres: ["FuryWarrior","ZeroPoint"],
    victoires: 0,
    defaites: 0
  }
])


// Calcul de la performance des équipes Close

db.equipe.aggregate([
  { $match: { statut_equipe: "Close" } },   // Sélection des équipes Close
  { 
    $project: {
      _id: 0,
      nom_equipe: 1,
      performance: {
        $multiply: [
          { 
            $divide: [
              "$victoires", 
              { $add: ["$victoires", "$defaites"] } 
            ] 
          },
          100
        ]
      }
    }
  },
  { $sort: { performance: -1 } },           // Tri par performance décroissante
  { $out: "perfermances" }           // Enregistrement du résultat
]);

// mise à jour des équipes
db.equipe.updateOne(
  { nom_equipe: "Étoiles Filantes" },
  { $push: { membres: "VenomStrike" } }
)
db.equipe.updateOne(
  { nom_equipe: "Les Faucons Verts"},
  {   $push: { membres: "SolarBlade" }        }

)
db.equipe.updateOne(
  {nom_equipe:"Les Renards Rusés" },
  { $push: { membres: { $each: ["MiniByte", "SketchNova"] } } }
  
)


// création d’un tournoi

db.tournoi.insertOne({
  nom_tournoi: "Champions 2025",
  etat: "En cours",
  date_debut: new Date("2025-11-06"),
  date_fin: new Date("2025-11-12"),
  equipes_participantes: [
    "Les Aigles Royaux",
    "Tigers du Ghetto",
    "Les Lions Indomptables",
    "Panthères Noires",
    "Les Dragons de Feu",
    "Étoiles Filantes",
    "Les Faucons Verts",
    "Les Renards Rusés"
  ]
})



const equipes = [
  "Les Aigles Royaux",
  "Tigers du Ghetto",
  "Les Lions Indomptables",
  "Panthères Noires",
  "Les Dragons de Feu",
  "Étoiles Filantes",
  "Les Faucons Verts",
  "Les Renards Rusés"
]

// Quarts de finale
db.match.insertMany([
  { nom_match: "Quart 1", equipe1: equipes[0], equipe2: equipes[1], score_equipe1: null, score_equipe2: null, phase: "Quart de finale", tournoi: "Champions 2025" },
  { nom_match: "Quart 2", equipe1: equipes[2], equipe2: equipes[3], score_equipe1: null, score_equipe2: null, phase: "Quart de finale", tournoi: "Champions 2025" },
  { nom_match: "Quart 3", equipe1: equipes[4], equipe2: equipes[5], score_equipe1: null, score_equipe2: null, phase: "Quart de finale", tournoi: "Champions 2025" },
  { nom_match: "Quart 4", equipe1: equipes[6], equipe2: equipes[7], score_equipe1: null, score_equipe2: null, phase: "Quart de finale", tournoi: "Champions 2025" }
])

//  Demi-finales 
db.match.insertMany([
  { nom_match: "Demi 1", equipe1: "Gagnant Quart 1", equipe2: "Gagnant Quart 2", score_equipe1: null, score_equipe2: null, phase: "Demi-finale", tournoi: "Champions 2025" },
  { nom_match: "Demi 2", equipe1: "Gagnant Quart 3", equipe2: "Gagnant Quart 4", score_equipe1: null, score_equipe2: null, phase: "Demi-finale", tournoi: "Champions 2025" }
])

// Finale 
db.match.insertOne({
  nom_match: "Finale",
  equipe1: "Gagnant Demi 1",
  equipe2: "Gagnant Demi 2",
  score_equipe1: null,
  score_equipe2: null,
  phase: "Finale",
  tournoi: "Champions 2025"
})


// Quarts de finale

db.match.updateOne(
  { nom_match: "Quart 1", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 3, score_equipe2: 1, gagnant: "Les Aigles Royaux" } }
)

db.match.updateOne(
  { nom_match: "Quart 2", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 2, score_equipe2: 4, gagnant: "Panthères Noires" } }
)

db.match.updateOne(
  { nom_match: "Quart 3", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 5, score_equipe2: 2, gagnant: "Les Dragons de Feu" } }
)

db.match.updateOne(
  { nom_match: "Quart 4", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 1, score_equipe2: 3, gagnant: "Les Renards Rusés" } }
)
// Demi-finales

db.match.updateOne(
  { nom_match: "Demi 1", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 3, score_equipe2: 4, gagnant: "Panthères Noires" } }
)

db.match.updateOne(
  { nom_match: "Demi 2", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 5, score_equipe2: 2, gagnant: "Les Dragons de Feu" } }
)


// Finale

db.match.updateOne(
  { nom_match: "Finale", tournoi: "Champions 2025" },
  { $set: { score_equipe1: 1, score_equipe2: 3, gagnant: "Les Dragons de Feu" } }
)
// Résultat des matchs (ordre décroissant)
const top3 = db.match.aggregate([
  { $match: { tournoi: "Champions 2025" } },
  { $project: { scores: [
      { equipe: "$equipe1", score: "$score_equipe1" },
      { equipe: "$equipe2", score: "$score_equipe2" }
  ]}},
  { $unwind: "$scores" },
  { $group: { _id: "$scores.equipe", total_score: { $sum: "$scores.score" } } },
  { $sort: { total_score: -1 } },
   {$limit :    3 },
  { $project: { _id: 0, equipe: "$_id", total_score: 1 } } ,
  

]).toArray();
db.tournoi.updateOne(
  { nom_tournoi: "Champions 2025" },
  { $set: { classement: top3 } }
);

