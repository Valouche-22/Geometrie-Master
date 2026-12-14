import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// GéoMaître — données : rappels triangles / quadrilatères et angles
// ============================================================================
// GéoMaître — données : rappels triangles / quadrilatères et angles
// ============================================================================
// GéoMaître — données : rappels triangles / quadrilatères et angles
// ============================================================================
// GéoMaître — données : rappels triangles / quadrilatères et angles
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "bases",
    "image": "paralleles-perpendiculaires.svg",
    "imageAlt": "Deux droites perpendiculaires à une même droite",
    "name": "Droites, segments et notations",
    "shortName": "Bases",
    "category": "variable",
    "summary": "Deux points définissent une droite ; (AB) droite, [AB] segment, [AB) demi-droite, AB distance.",
    "pitfalls": "AB sans crochets ni parenthèses est une mesure, pas un objet géométrique.",
    "items": [
      {
        "title": "Droite (AB)",
        "desc": "Ensemble infini de points alignés passant par A et B",
        "words": "(AB)",
        "example": "Deux points définissent une droite."
      },
      {
        "title": "Segment [AB]",
        "desc": "Points alignés limités par les extrémités A et B",
        "words": "[AB]",
        "example": "Le segment a deux extrémités."
      },
      {
        "title": "Demi-droite [AB)",
        "desc": "Extrémité en A, passe par B",
        "words": "[AB)",
        "example": "Une seule extrémité : A."
      },
      {
        "title": "Distance AB",
        "desc": "Mesure entre A et B, pas un objet",
        "words": "AB = 6 cm",
        "example": "On ne trace pas AB, on le mesure."
      },
      {
        "title": "Perpendiculaires",
        "desc": "Deux droites qui se coupent en formant un angle droit",
        "words": "d ⊥ d'",
        "example": "Angle droit = 90°."
      },
      {
        "title": "Parallèles",
        "desc": "Aucun point commun, ou droites confondues",
        "words": "d // d'",
        "example": "Distance constante entre elles."
      }
    ]
  },
  {
    "id": "constructions",
    "image": "bissectrice.svg",
    "imageAlt": "Bissectrice d'un angle de sommet O",
    "name": "Médiatrice et bissectrice",
    "shortName": "Constructions",
    "category": "variable",
    "summary": "Médiatrice : milieu + perpendiculaire, points à égale distance des extrémités. Bissectrice : partage l'angle en deux angles égaux.",
    "pitfalls": "La médiatrice passe par le milieu du segment, pas par un sommet du triangle en général.",
    "items": [
      {
        "title": "Médiatrice de [AB]",
        "desc": "Droite par le milieu de [AB], perpendiculaire à [AB]",
        "words": "milieu + ⊥",
        "example": "Deux conditions, les deux."
      },
      {
        "title": "Propriété médiatrice",
        "desc": "Tout point de la médiatrice est à égale distance de A et B",
        "words": "MA = MB",
        "example": "C'est l'outil pour prouver une égalité de longueurs."
      },
      {
        "title": "Bissectrice",
        "desc": "Droite par le sommet, partage l'angle en deux angles égaux",
        "words": "Â = 60°, bissectrice : 30° et 30°",
        "example": "Elle passe par le sommet de l'angle."
      },
      {
        "title": "Construction compas",
        "desc": "Médiatrice et bissectrice se tracent à la règle et au compas",
        "words": "arcs de cercle",
        "example": "Les traits de construction justifient le tracé."
      },
      {
        "title": "Distance point-droite",
        "desc": "Distance du point au pied de la perpendiculaire",
        "words": "A à d : AI, avec (AI) ⊥ d",
        "example": "Mesurée perpendiculairement, pas en oblique."
      }
    ]
  },
  {
    "id": "droites_remarquables",
    "image": "cercle-circonscrit.svg",
    "imageAlt": "Cercle circonscrit à un triangle, centre O",
    "name": "Droites remarquables et centres",
    "shortName": "Droites remarquables",
    "category": "invariable",
    "summary": "Médianes → centre de gravité, hauteurs → orthocentre, médiatrices → centre du cercle circonscrit, bissectrices → centre du cercle inscrit.",
    "pitfalls": "Ne mélange pas les centres : hauteurs = orthocentre, médiatrices = cercle circonscrit.",
    "items": [
      {
        "title": "Médiane",
        "desc": "Sommet au milieu du côté opposé",
        "words": "centre de gravité",
        "example": "Les 3 médianes sont concourantes."
      },
      {
        "title": "Hauteur",
        "desc": "Sommet, perpendiculaire au côté opposé",
        "words": "orthocentre",
        "example": "Les 3 hauteurs sont concourantes."
      },
      {
        "title": "Médiatrices",
        "desc": "Milieu de chaque côté, perpendiculaire au côté",
        "words": "centre du cercle circonscrit",
        "example": "À égale distance des 3 sommets."
      },
      {
        "title": "Bissectrices",
        "desc": "Partagent chaque angle en deux angles égaux",
        "words": "centre du cercle inscrit",
        "example": "Concourantes en un point."
      },
      {
        "title": "Centre de gravité",
        "desc": "Sur chaque médiane, aux 2/3 depuis le sommet",
        "words": "AG = 2/3 de la médiane",
        "example": "Le tiers restant va vers le milieu."
      }
    ]
  },
  {
    "id": "triangles_particuliers",
    "image": "cercle-inscrit.svg",
    "imageAlt": "Cercle inscrit dans un triangle, centre I",
    "name": "Triangles isocèle et équilatéral",
    "shortName": "Isocèle, équilatéral",
    "category": "invariable",
    "summary": "Isocèle : deux côtés égaux, angles à la base égaux, quatre droites confondues au sommet principal. Équilatéral : trois côtés égaux, angles de 60°.",
    "pitfalls": "Dans un triangle isocèle en A, les angles égaux sont B̂ et Ĉ, à la base [BC].",
    "items": [
      {
        "title": "Isocèle en A",
        "desc": "AB = AC, sommet principal A, base [BC]",
        "words": "B̂ = Ĉ",
        "example": "Angles à la base égaux."
      },
      {
        "title": "Droites confondues",
        "desc": "Hauteur, médiane, bissectrice de Â, médiatrice de [BC]",
        "words": "une seule droite",
        "example": "Axe de symétrie de la figure."
      },
      {
        "title": "Équilatéral",
        "desc": "Trois côtés de même longueur",
        "words": "angles de 60°",
        "example": "60° + 60° + 60° = 180°."
      },
      {
        "title": "Équilatéral, centres",
        "desc": "Orthocentre, inscrit, circonscrit, gravité confondus",
        "words": "un seul point",
        "example": "Toutes les droites remarquables aussi."
      },
      {
        "title": "Réciproques",
        "desc": "Deux droites remarquables confondues : isocèle ; deux centres confondus : équilatéral",
        "words": "à savoir dans les deux sens",
        "example": "Utile pour démontrer la nature."
      }
    ]
  },
  {
    "id": "triangle_rectangle",
    "image": "triangle-rectangle.svg",
    "imageAlt": "Triangle rectangle et milieu de l'hypoténuse",
    "name": "Triangle rectangle",
    "shortName": "Rectangle",
    "category": "variable",
    "summary": "Rectangle en A : Â = 90°, hypoténuse [BC] opposée à A. Centre du cercle circonscrit = milieu de l'hypoténuse.",
    "pitfalls": "L'hypoténuse est le côté opposé à l'angle droit, jamais un côté de l'angle droit.",
    "items": [
      {
        "title": "Rectangle en A",
        "desc": "Deux côtés perpendiculaires, Â = 90°",
        "words": "(AB) ⊥ (AC)",
        "example": "L'angle droit est en A."
      },
      {
        "title": "Hypoténuse",
        "desc": "Côté opposé à l'angle droit",
        "words": "[BC] si rectangle en A",
        "example": "Le plus grand côté."
      },
      {
        "title": "Cercle circonscrit",
        "desc": "Centre = milieu de l'hypoténuse",
        "words": "milieu de [BC]",
        "example": "Vrai dans les deux sens."
      },
      {
        "title": "Angles aigus",
        "desc": "Les deux autres angles sont complémentaires",
        "words": "B̂ + Ĉ = 90°",
        "example": "180° − 90° = 90°."
      },
      {
        "title": "Pythagore",
        "desc": "Carré de l'hypoténuse = somme des carrés des autres côtés",
        "words": "BC² = AB² + AC²",
        "example": "Pour calculer une longueur."
      }
    ]
  },
  {
    "id": "somme_inegalite",
    "image": "somme-angles.svg",
    "imageAlt": "Les trois angles d'un triangle",
    "name": "Somme des angles et inégalité triangulaire",
    "shortName": "Angles, inégalité",
    "category": "invariable",
    "summary": "Somme des angles d'un triangle : 180°. Inégalité triangulaire : chaque côté ≤ somme des deux autres, sinon triangle non constructible.",
    "pitfalls": "Un triangle de côtés 2, 3 et 10 n'existe pas : 2 + 3 < 10.",
    "items": [
      {
        "title": "Somme des angles",
        "desc": "Toujours 180° dans un triangle",
        "words": "60° + 50° + 70° = 180°",
        "example": "Pour trouver un angle manquant."
      },
      {
        "title": "Inégalité triangulaire",
        "desc": "AC ≤ AB + BC pour tous points A, B, C",
        "words": "égalité si B sur [AC]",
        "example": "Cas d'égalité : points alignés."
      },
      {
        "title": "Constructible",
        "desc": "Chaque côté < somme des deux autres",
        "words": "5, 6, 7 : oui",
        "example": "2, 3, 10 : non."
      },
      {
        "title": "Alignement",
        "desc": "Angles qui ne font pas 180° : pas alignés",
        "words": "45° + 50° + 65° = 160°",
        "example": "160° ≠ 180°, donc faux."
      },
      {
        "title": "Angle manquant",
        "desc": "180° moins les deux angles connus",
        "words": "180° − 90° − 35° = 55°",
        "example": "Méthode de base des calculs."
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "médiane / médiatrice",
    "caseA": "Médiane : sommet au milieu du côté opposé",
    "caseB": "Médiatrice : milieu du côté, perpendiculaire, sans sommet imposé"
  },
  {
    "word": "hauteur / médiane",
    "caseA": "Hauteur : perpendiculaire au côté opposé",
    "caseB": "Médiane : aboutit au milieu du côté opposé"
  },
  {
    "word": "orthocentre / circonscrit",
    "caseA": "Orthocentre : intersection des hauteurs",
    "caseB": "Centre du cercle circonscrit : intersection des médiatrices"
  },
  {
    "word": "gravité / inscrit",
    "caseA": "Centre de gravité : intersection des médianes, aux 2/3",
    "caseB": "Centre du cercle inscrit : intersection des bissectrices"
  },
  {
    "word": "isocèle en A",
    "caseA": "AB = AC, angles égaux en B et C",
    "caseB": "L'angle en A, au sommet principal, n'est pas forcément égal aux autres"
  },
  {
    "word": "hypoténuse",
    "caseA": "Côté opposé à l'angle droit",
    "caseB": "Jamais un côté qui forme l'angle droit"
  },
  {
    "word": "(AB) / [AB] / AB",
    "caseA": "(AB) droite, [AB] segment",
    "caseB": "AB distance, une mesure"
  },
  {
    "word": "constructible",
    "caseA": "5, 6, 7 : chaque côté < somme des deux autres",
    "caseB": "2, 3, 10 : 2 + 3 < 10, impossible"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Bases et constructions",
    "subtitle": "Notations, médiatrice, bissectrice, parallèles et perpendiculaires",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Notations, médiatrice et bissectrice",
        "image2": "notations.svg",
        "imageAlt2": "Droite, segment et demi-droite passant par A et B",
        "image": "mediatrice.svg",
        "imageAlt": "Médiatrice du segment AB",
        "body": "Rappel du premier partiel : d'abord bien lire les notations, puis deux droites à ne pas confondre, la médiatrice et la bissectrice.\n\n• (AB) : la droite, infinie des deux côtés.\n• [AB] : le segment, limité par A et B.\n• [AB) : la demi-droite d'extrémité A, qui passe par B.\n• AB : la distance, une mesure (ex. AB = 6 cm).\n\n• PERPENDICULAIRES : elles se coupent en formant un angle droit (90°).\n• PARALLÈLES : aucun point commun, ou confondues.\n  → La distance entre elles est constante.\n• Deux droites perpendiculaires à une même droite sont parallèles entre elles.\n• Si deux droites sont parallèles, toute perpendiculaire à l'une est perpendiculaire à l'autre.\n\n• MÉDIATRICE de [AB] : la droite qui passe par le milieu de [AB]\n  et qui est perpendiculaire à [AB].\n  → Sa propriété : tout point de la médiatrice est à égale distance de A et de B.\n• BISSECTRICE d'un angle : la droite qui passe par le sommet\n  et qui partage l'angle en deux angles égaux (ex. 60° → 30° et 30°).\n• Médiatrice et bissectrice se construisent à la règle et au compas.\n\nÀ retenir : médiatrice = milieu + perpendiculaire ; bissectrice = sommet + deux angles égaux.",
        "tip": "Médiatrice = milieu + perpendiculaire. Bissectrice = sommet + deux angles égaux."
      },
      {
        "type": "qcm",
        "natureId": "bases",
        "prompt": "Que désigne [AB] ?",
        "options": [
          "La droite passant par A et B",
          "Le segment d'extrémités A et B",
          "La distance entre A et B"
        ],
        "answer": 1,
        "hint": "Crochets des deux côtés : limité.",
        "explanationRight": "Exact ! [AB] est le segment, limité par ses deux extrémités.",
        "explanationWrong": "(AB) est la droite et AB la distance. [AB] est le segment.",
        "testTip": "(AB) droite, [AB] segment, AB distance."
      },
      {
        "type": "qcm",
        "natureId": "constructions",
        "prompt": "La médiatrice du segment [AB] est la droite qui passe par...",
        "options": [
          "Le sommet A, perpendiculaire à [AB]",
          "Le milieu de [AB], perpendiculaire à [AB]",
          "Le milieu de [AB], parallèle à [AB]"
        ],
        "answer": 1,
        "hint": "Deux conditions : milieu et perpendiculaire.",
        "explanationRight": "Exact ! Milieu de [AB] et perpendiculaire à [AB].",
        "explanationWrong": "Il faut le milieu de [AB] et la perpendicularité à [AB].",
        "testTip": "Médiatrice : milieu + ⊥."
      },
      {
        "type": "qcm",
        "natureId": "constructions",
        "prompt": "Le point M est sur la médiatrice de [AB]. Que peut-on affirmer ?",
        "options": [
          "MA = MB",
          "M est le milieu de [AB]",
          "(AM) est perpendiculaire à [AB]"
        ],
        "answer": 0,
        "hint": "C'est la propriété de la médiatrice.",
        "explanationRight": "Exact ! Tout point de la médiatrice est à égale distance des extrémités.",
        "explanationWrong": "Le milieu est un seul point de la médiatrice. La propriété donne MA = MB.",
        "testTip": "M sur la médiatrice : MA = MB."
      },
      {
        "type": "clickword",
        "natureId": "bases",
        "prompt": "Clique sur la notation de la demi-droite d'extrémité A :",
        "tokens": [
          "(AB)",
          "[AB]",
          "[AB)",
          "AB"
        ],
        "correctIndex": 2,
        "hint": "Un crochet, une parenthèse.",
        "explanationRight": "Bien vu ! [AB) : extrémité A, elle passe par B.",
        "explanationWrong": "(AB) droite, [AB] segment, AB distance. La demi-droite s'écrit [AB).",
        "testTip": "[AB) : demi-droite."
      },
      {
        "type": "duel",
        "natureId": "constructions",
        "word": "bissectrice",
        "sentenceA": "La droite (d) passe par le sommet O et partage l'angle AOB en deux angles de 30°.",
        "sentenceB": "La droite (d) passe par le milieu de [AB] et est perpendiculaire à [AB].",
        "prompt": "Dans quelle phrase (d) est-elle la bissectrice de l'angle AOB ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Sommet et deux angles égaux.",
        "explanationRight": "Exact ! Sommet O et deux angles égaux de 30° : c'est la bissectrice. La phrase B décrit une médiatrice.",
        "explanationWrong": "La phrase B décrit la médiatrice de [AB]. La bissectrice passe par le sommet et partage l'angle en deux angles égaux, phrase A.",
        "testTip": "Bissectrice : sommet + angles égaux."
      },
      {
        "type": "qcm",
        "natureId": "bases",
        "prompt": "Les droites d et d' sont toutes les deux perpendiculaires à la droite (AB). Alors d et d' sont...",
        "options": [
          "Perpendiculaires entre elles",
          "Parallèles entre elles",
          "Confondues avec (AB)"
        ],
        "answer": 1,
        "hint": "C'est une propriété du cours.",
        "explanationRight": "Exact ! Deux droites perpendiculaires à une même droite sont parallèles.",
        "explanationWrong": "Propriété : deux droites perpendiculaires à une même droite sont parallèles entre elles.",
        "testTip": "⊥ à une même droite : parallèles."
      },
      {
        "type": "ardoise",
        "natureId": "constructions",
        "title": "Exercice sur ardoise — Constructions de base",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) la définition de la médiatrice de [AB] ; 2) sa propriété pour un point situé dessus ; 3) la définition de la bissectrice d'un angle.",
        "checklist": [
            "1. Médiatrice de [AB] : par le milieu de [AB], perpendiculaire à [AB]",
            "2. Propriété : tout point de la médiatrice est à égale distance de A et de B",
            "3. Bissectrice : par le sommet, partage l'angle en deux angles égaux"
          ],
        "tip": "Écris les 3 points dans l'ordre, sans regarder le mémo, puis coche-les un par un."
      }
    ]
  },
  {
    "id": 2,
    "title": "Droites remarquables et centres",
    "subtitle": "Médianes, hauteurs, médiatrices, bissectrices : qui donne quel centre ?",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Les quatre droites remarquables du triangle",
        "image2": "hauteurs-orthocentre.svg",
        "imageAlt2": "Hauteurs d'un triangle et orthocentre H",
        "image": "medianes-gravite.svg",
        "imageAlt": "Médianes d'un triangle et centre de gravité G",
        "body": "Rappel du premier partiel : quatre droites remarquables dans un triangle, et quatre centres à ne pas mélanger.\n\n• MÉDIANE : du sommet au milieu du côté opposé.\n  → Les trois médianes se coupent au CENTRE DE GRAVITÉ.\n  → Il est situé sur chaque médiane aux 2/3 depuis le sommet\n    (ex. médiane de 9 cm → 6 cm depuis le sommet).\n\n• HAUTEUR : du sommet, perpendiculaire au côté opposé.\n  → Les trois hauteurs se coupent à l'ORTHOCENTRE.\n  → Deux hauteurs suffisent pour le trouver :\n    la droite du troisième sommet à l'orthocentre est la troisième hauteur.\n\n• MÉDIATRICES des trois côtés :\n  → Elles se coupent au CENTRE DU CERCLE CIRCONSCRIT.\n  → Ce centre est à égale distance des trois sommets.\n\n• BISSECTRICES des trois angles :\n  → Elles se coupent au CENTRE DU CERCLE INSCRIT.\n\nÀ retenir : médianes → gravité ; hauteurs → orthocentre ; médiatrices → circonscrit ; bissectrices → inscrit.",
        "tip": "Médianes → gravité. Hauteurs → orthocentre. Médiatrices → circonscrit. Bissectrices → inscrit."
      },
      {
        "type": "qcm",
        "natureId": "droites_remarquables",
        "prompt": "Dans un triangle, les trois hauteurs se coupent en un point appelé...",
        "options": [
          "Le centre de gravité",
          "L'orthocentre",
          "Le centre du cercle inscrit"
        ],
        "answer": 1,
        "hint": "Hauteurs, orthocentre : même famille.",
        "explanationRight": "Exact ! L'intersection des hauteurs est l'orthocentre.",
        "explanationWrong": "Gravité pour les médianes, inscrit pour les bissectrices. Les hauteurs donnent l'orthocentre.",
        "testTip": "Hauteurs → orthocentre."
      },
      {
        "type": "qcm",
        "natureId": "droites_remarquables",
        "prompt": "Le centre du cercle circonscrit d'un triangle est l'intersection...",
        "options": [
          "Des médianes",
          "Des bissectrices",
          "Des médiatrices"
        ],
        "answer": 2,
        "hint": "À égale distance des trois sommets.",
        "explanationRight": "Exact ! Les médiatrices se coupent au centre du cercle circonscrit.",
        "explanationWrong": "Médianes : gravité. Bissectrices : inscrit. Médiatrices : circonscrit.",
        "testTip": "Médiatrices → circonscrit."
      },
      {
        "type": "axes",
        "natureId": "droites_remarquables",
        "sentence": "Un triangle ABC et ses droites remarquables.",
        "prompt": "Pour chaque droite, aboutit-elle au milieu du côté opposé ?",
        "axes": [
          {
            "label": "Médiane issue de A",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Hauteur issue de A",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Médiatrice de [BC]",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Médiane et médiatrice passent par le milieu, pas la hauteur en général.",
        "explanationRight": "Parfait ! Médiane et médiatrice passent par le milieu de [BC] ; la hauteur y est perpendiculaire, sans passer forcément par le milieu.",
        "explanationWrong": "La hauteur est perpendiculaire au côté opposé, elle ne passe pas forcément par son milieu.",
        "testTip": "Milieu : médiane et médiatrice."
      },
      {
        "type": "qcm",
        "natureId": "droites_remarquables",
        "prompt": "La médiane [AA'] d'un triangle mesure 9 cm. Le centre de gravité G est sur [AA']. Combien vaut AG ?",
        "image": "medianes-gravite.svg",
        "imageAlt": "Médianes d'un triangle et centre de gravité G",
        "options": [
          "3 cm",
          "4,5 cm",
          "6 cm"
        ],
        "answer": 2,
        "hint": "Aux 2/3 depuis le sommet.",
        "explanationRight": "Exact ! AG = 2/3 × 9 = 6 cm. Il reste 3 cm jusqu'au milieu.",
        "explanationWrong": "Le centre de gravité est aux 2/3 de la médiane depuis le sommet : 2/3 × 9 = 6 cm.",
        "testTip": "Gravité : 2/3 depuis le sommet."
      },
      {
        "type": "duel",
        "natureId": "droites_remarquables",
        "word": "hauteur",
        "sentenceA": "Dans le triangle ABC, (BE) est perpendiculaire à [AC] et passe par B.",
        "sentenceB": "Dans le triangle ABC, (BE) passe par B et par le milieu de [AC].",
        "prompt": "Dans quelle phrase (BE) est-elle la hauteur issue de B ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Perpendiculaire au côté opposé.",
        "explanationRight": "Exact ! Hauteur : sommet et perpendiculaire au côté opposé. La phrase B décrit une médiane.",
        "explanationWrong": "La phrase B décrit la médiane issue de B. La hauteur est perpendiculaire au côté opposé, phrase A.",
        "testTip": "Hauteur : ⊥ au côté opposé."
      },
      {
        "type": "qcm",
        "natureId": "droites_remarquables",
        "prompt": "Les bissectrices des trois angles d'un triangle se coupent...",
        "options": [
          "Au centre du cercle inscrit",
          "À l'orthocentre",
          "Au centre de gravité"
        ],
        "answer": 0,
        "hint": "Inscrit, comme l'angle est partagé de l'intérieur.",
        "explanationRight": "Exact ! Les bissectrices donnent le centre du cercle inscrit.",
        "explanationWrong": "Orthocentre : hauteurs. Gravité : médianes. Bissectrices : centre du cercle inscrit.",
        "testTip": "Bissectrices → inscrit."
      },
      {
        "type": "ardoise",
        "natureId": "droites_remarquables",
        "title": "Exercice sur ardoise — Les quatre centres",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre, le centre que donne chaque droite : 1) les médianes ; 2) les hauteurs ; 3) les médiatrices ; 4) les bissectrices.",
        "checklist": [
            "1. Médianes → centre de gravité (aux 2/3 depuis le sommet)",
            "2. Hauteurs → orthocentre",
            "3. Médiatrices → centre du cercle circonscrit",
            "4. Bissectrices → centre du cercle inscrit"
          ],
        "tip": "Une ligne par droite, dans l'ordre de la consigne : 4 lignes, 4 centres."
      }
    ]
  },
  {
    "id": 3,
    "title": "Triangles isocèle et équilatéral",
    "subtitle": "Angles à la base, droites confondues, angles de 60°",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Isocèle et équilatéral",
        "image2": "triangle-equilateral.svg",
        "imageAlt2": "Triangle équilatéral ABC",
        "image": "triangle-isocele.svg",
        "imageAlt": "Triangle ABC isocèle en A",
        "body": "Rappel du premier partiel : dans un triangle isocèle, les côtés égaux donnent des angles égaux et des droites confondues.\n\n• ISOCÈLE EN A : AB = AC.\n  → Sommet principal : A. Base : [BC].\n  → Les angles à la base sont égaux : B̂ = Ĉ (ex. B̂ = 50° → Ĉ = 50°).\n  → Et réciproquement : si B̂ = Ĉ, le triangle est isocèle en A.\n\n• Dans un triangle isocèle en A, quatre droites sont CONFONDUES :\n  la hauteur issue de A, la médiane issue de A,\n  la bissectrice de Â et la médiatrice de [BC].\n  → C'est l'axe de symétrie du triangle.\n  → Réciproquement, si deux de ces droites sont confondues,\n    le triangle est isocèle en A.\n\n• ÉQUILATÉRAL : trois côtés de même longueur.\n  → Trois angles de 60°.\n  → Toutes les droites remarquables sont confondues, et les quatre centres aussi.\n  → Réciproquement, deux centres confondus suffisent pour conclure équilatéral.\n\nÀ retenir : isocèle en A → B̂ = Ĉ et droites confondues ; équilatéral → 60° partout.",
        "tip": "Isocèle en A : B̂ = Ĉ. Équilatéral : 60° partout."
      },
      {
        "type": "qcm",
        "natureId": "triangles_particuliers",
        "prompt": "Le triangle ABC est isocèle en A, avec B̂ = 50°. Combien vaut Ĉ ?",
        "image": "triangle-isocele.svg",
        "imageAlt": "Triangle ABC isocèle en A",
        "options": [
          "40°",
          "50°",
          "80°"
        ],
        "answer": 1,
        "hint": "Angles à la base égaux.",
        "explanationRight": "Exact ! Isocèle en A, donc B̂ = Ĉ = 50°.",
        "explanationWrong": "Les angles à la base [BC] sont égaux : Ĉ = B̂ = 50°.",
        "testTip": "Isocèle en A : B̂ = Ĉ."
      },
      {
        "type": "qcm",
        "natureId": "triangles_particuliers",
        "prompt": "Le triangle ABC est isocèle en A, avec Â = 40°. Combien vaut B̂ ?",
        "image": "triangle-isocele.svg",
        "imageAlt": "Triangle ABC isocèle en A",
        "options": [
          "40°",
          "70°",
          "140°"
        ],
        "answer": 1,
        "hint": "B̂ = Ĉ et la somme vaut 180°.",
        "explanationRight": "Exact ! B̂ = Ĉ = (180° − 40°) ÷ 2 = 70°.",
        "explanationWrong": "B̂ = Ĉ, donc 2 × B̂ = 180° − 40° = 140°, B̂ = 70°.",
        "testTip": "(180° − sommet) ÷ 2."
      },
      {
        "type": "clickword",
        "natureId": "triangles_particuliers",
        "prompt": "Clique sur la mesure de chaque angle d'un triangle équilatéral :",
        "image": "triangle-equilateral.svg",
        "imageAlt": "Triangle équilatéral ABC",
        "tokens": [
          "45°",
          "60°",
          "90°",
          "180°"
        ],
        "correctIndex": 1,
        "hint": "Trois angles égaux, somme 180°.",
        "explanationRight": "Bien vu ! 180° ÷ 3 = 60° par angle.",
        "explanationWrong": "Trois angles égaux de somme 180° : 60° chacun.",
        "testTip": "Équilatéral : 60°."
      },
      {
        "type": "duel",
        "natureId": "triangles_particuliers",
        "word": "isocèle",
        "sentenceA": "Dans le triangle ABC, AB = AC.",
        "sentenceB": "Dans le triangle ABC, AB = BC.",
        "prompt": "Dans quelle phrase le triangle ABC est-il isocèle en A ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Isocèle en A : les côtés égaux partent de A.",
        "explanationRight": "Exact ! AB = AC : isocèle en A. AB = BC donnerait isocèle en B.",
        "explanationWrong": "Isocèle en A signifie AB = AC, phrase A. La phrase B donne un triangle isocèle en B.",
        "testTip": "Isocèle en A : AB = AC."
      },
      {
        "type": "qcm",
        "natureId": "triangles_particuliers",
        "prompt": "Dans le triangle ABC isocèle en A, la hauteur issue de A est aussi...",
        "options": [
          "La médiatrice de [AB]",
          "La médiane issue de A et la bissectrice de Â",
          "La hauteur issue de B"
        ],
        "answer": 1,
        "hint": "Quatre droites confondues au sommet principal.",
        "explanationRight": "Exact ! Hauteur, médiane, bissectrice de Â et médiatrice de [BC] sont confondues.",
        "explanationWrong": "Au sommet principal, les quatre droites sont confondues : hauteur, médiane, bissectrice de Â, médiatrice de [BC].",
        "testTip": "Isocèle : 4 droites confondues."
      },
      {
        "type": "qcm",
        "natureId": "triangles_particuliers",
        "prompt": "Dans un triangle, l'orthocentre et le centre de gravité sont confondus. Le triangle est...",
        "options": [
          "Rectangle",
          "Isocèle seulement",
          "Équilatéral"
        ],
        "answer": 2,
        "hint": "Deux centres confondus, c'est la réciproque du cours.",
        "explanationRight": "Exact ! Deux des quatre centres confondus : le triangle est équilatéral.",
        "explanationWrong": "Réciproque du cours : deux centres confondus, triangle équilatéral.",
        "testTip": "2 centres confondus : équilatéral."
      },
      {
        "type": "ardoise",
        "natureId": "triangles_particuliers",
        "title": "Exercice sur ardoise — Isocèle et équilatéral",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) pour un triangle isocèle en A, les côtés égaux et les angles égaux ; 2) les quatre droites confondues dans ce triangle ; 3) pour un triangle équilatéral, les côtés, la mesure de chaque angle et ses centres.",
        "checklist": [
            "1. Isocèle en A : AB = AC et B̂ = Ĉ",
            "2. Hauteur et médiane issues de A, bissectrice de Â, médiatrice de [BC] : confondues",
            "3. Équilatéral : 3 côtés égaux, 3 angles de 60°, 4 centres confondus"
          ],
        "tip": "Trois points seulement : d'abord l'isocèle, ensuite l'équilatéral."
      }
    ]
  },
  {
    "id": 4,
    "title": "Rectangle, somme des angles, constructible",
    "subtitle": "Hypoténuse, 180°, inégalité triangulaire",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Rectangle, 180° et inégalité triangulaire",
        "image2": "somme-angles.svg",
        "imageAlt2": "Les trois angles d'un triangle",
        "image": "triangle-rectangle.svg",
        "imageAlt": "Triangle rectangle et milieu de l'hypoténuse",
        "body": "Rappel du premier partiel : trois réflexes sur les triangles — l'hypoténuse, les 180°, et quand un triangle est constructible.\n\n• RECTANGLE EN A : Â = 90°.\n  → L'HYPOTÉNUSE est le côté opposé à A, donc [BC].\n  → Le triangle est rectangle si et seulement si\n    le centre du cercle circonscrit est le milieu de l'hypoténuse.\n• Pythagore : BC² = AB² + AC².\n  (ex. AB = 3 cm et AC = 4 cm → BC² = 9 + 16 = 25, donc BC = 5 cm)\n\n• SOMME DES ANGLES : toujours 180° dans un triangle.\n  → Angle manquant = 180° moins les deux autres.\n  (ex. 58° et 39° → 180° − 58° − 39° = 83°)\n\n• INÉGALITÉ TRIANGULAIRE : AC ≤ AB + BC.\n  → Un triangle est constructible seulement si chaque côté\n    est strictement inférieur à la somme des deux autres.\n  → En cas d'égalité : les points sont alignés, pas de vrai triangle.\n  (ex. 2 cm, 3 cm, 10 cm : impossible, car 10 > 2 + 3)\n\nÀ retenir : rectangle en A → hypoténuse [BC] ; somme des angles → 180° ; constructible → chaque côté < somme des deux autres.",
        "tip": "Rectangle en A : hypoténuse [BC]. Somme : 180°. Constructible : chaque côté < somme des deux autres."
      },
      {
        "type": "qcm",
        "natureId": "somme_inegalite",
        "prompt": "Dans un triangle, deux angles mesurent 58° et 39°. Le troisième mesure...",
        "image": "somme-angles.svg",
        "imageAlt": "Les trois angles d'un triangle",
        "options": [
          "83°",
          "97°",
          "90°"
        ],
        "answer": 0,
        "hint": "180° moins les deux connus.",
        "explanationRight": "Exact ! 180° − 58° − 39° = 83°. Ce triangle ne peut donc pas être rectangle.",
        "explanationWrong": "180° − 58° − 39° = 83°, pas 90°.",
        "testTip": "Angle manquant : 180° − les deux autres."
      },
      {
        "type": "qcm",
        "natureId": "somme_inegalite",
        "prompt": "Un triangle de côtés 2 cm, 3 cm et 10 cm est-il constructible ?",
        "options": [
          "Oui",
          "Non, car 2 + 3 < 10",
          "Oui, car 10 > 3"
        ],
        "answer": 1,
        "hint": "Compare le plus grand côté à la somme des deux autres.",
        "explanationRight": "Exact ! 2 + 3 = 5 < 10 : inégalité triangulaire non respectée, non constructible.",
        "explanationWrong": "Il faut chaque côté < somme des deux autres. Ici 2 + 3 < 10 : impossible.",
        "testTip": "Plus grand côté < somme des deux autres."
      },
      {
        "type": "axes",
        "natureId": "somme_inegalite",
        "sentence": "Quatre triangles donnés par leurs côtés.",
        "prompt": "Chaque triangle est-il constructible ?",
        "axes": [
          {
            "label": "Côtés 5, 6, 7",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Côtés 2, 3, 10",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Côtés 4, 4, 9",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Côtés 6, 6, 6",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Le plus grand côté doit être inférieur à la somme des deux autres.",
        "explanationRight": "Parfait ! 5+6>7 et 6+6>6 : oui. 2+3<10 et 4+4<9 : non.",
        "explanationWrong": "Vérifie le plus grand côté : 7<11 oui, 10>5 non, 9>8 non, 6<12 oui.",
        "testTip": "Constructible : grand côté < somme des deux autres."
      },
      {
        "type": "qcm",
        "natureId": "triangle_rectangle",
        "prompt": "Le triangle ABC est rectangle en A. Son hypoténuse est...",
        "options": [
          "[AB]",
          "[AC]",
          "[BC]"
        ],
        "answer": 2,
        "hint": "Opposée à l'angle droit.",
        "explanationRight": "Exact ! L'hypoténuse est opposée à A : c'est [BC].",
        "explanationWrong": "L'hypoténuse est le côté opposé à l'angle droit, donc [BC].",
        "testTip": "Hypoténuse : opposée à l'angle droit."
      },
      {
        "type": "duel",
        "natureId": "triangle_rectangle",
        "word": "cercle circonscrit",
        "sentenceA": "Le centre du cercle circonscrit du triangle ABC est le milieu de [BC].",
        "sentenceB": "Le centre du cercle circonscrit du triangle ABC est le point A.",
        "prompt": "Dans quelle phrase le triangle ABC est-il rectangle en A ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Milieu de l'hypoténuse.",
        "explanationRight": "Exact ! Centre du cercle circonscrit au milieu de [BC] : rectangle en A, [BC] est l'hypoténuse.",
        "explanationWrong": "C'est la propriété du cours, dans les deux sens : rectangle en A si et seulement si le centre du cercle circonscrit est le milieu de [BC], phrase A.",
        "testTip": "Rectangle : centre circonscrit = milieu de l'hypoténuse."
      },
      {
        "type": "qcm",
        "natureId": "triangle_rectangle",
        "prompt": "Le triangle ABC est rectangle en A, AB = 3 cm, AC = 4 cm. Combien vaut BC ?",
        "options": [
          "5 cm",
          "7 cm",
          "12 cm"
        ],
        "answer": 0,
        "hint": "Pythagore : BC² = 3² + 4².",
        "explanationRight": "Exact ! BC² = 9 + 16 = 25, donc BC = 5 cm.",
        "explanationWrong": "Pythagore : BC² = AB² + AC² = 25, BC = 5 cm.",
        "testTip": "3-4-5 : le classique."
      },
      {
        "type": "ardoise",
        "natureId": "somme_inegalite",
        "title": "Exercice sur ardoise — Rectangle et constructible",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) ce qu'est l'hypoténuse d'un triangle rectangle en A ; 2) où est le centre de son cercle circonscrit ; 3) la somme des angles d'un triangle ; 4) la condition pour qu'un triangle soit constructible.",
        "checklist": [
            "1. Hypoténuse : côté opposé à l'angle droit (en A, c'est [BC])",
            "2. Centre du cercle circonscrit : milieu de l'hypoténuse",
            "3. Somme des angles d'un triangle : 180°",
            "4. Constructible : chaque côté < somme des deux autres"
          ],
        "tip": "Quatre points courts, dans l'ordre : hypoténuse, centre, 180°, constructible."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "bases",
    "sentence": "La droite (AB) et le segment [AB].",
    "target": "(AB)",
    "prompt": "Que désigne (AB) ?",
    "options": [
      "Un segment",
      "Une droite",
      "Une distance",
      "Une demi-droite"
    ],
    "answer": 1,
    "hint": "Parenthèses : infinie.",
    "expRight": "(AB) est la droite passant par A et B.",
    "expWrong": "(AB) droite, [AB] segment, AB distance.",
    "testTip": "(AB) droite, [AB] segment."
  },
  {
    "natureId": "constructions",
    "sentence": "La médiatrice du segment [AB].",
    "target": "médiatrice",
    "prompt": "La médiatrice de [AB] passe par...",
    "options": [
      "Le point A",
      "Le milieu de [AB], perpendiculairement à [AB]",
      "Le milieu de [AB], parallèlement à [AB]",
      "Le point B"
    ],
    "answer": 1,
    "hint": "Milieu + perpendiculaire.",
    "expRight": "Milieu de [AB] et perpendiculaire à [AB].",
    "expWrong": "Deux conditions : milieu et perpendicularité.",
    "testTip": "Médiatrice : milieu + ⊥."
  },
  {
    "natureId": "constructions",
    "sentence": "Le point M est sur la médiatrice de [AB].",
    "target": "M",
    "prompt": "Que vaut MA par rapport à MB ?",
    "options": [
      "MA < MB",
      "MA > MB",
      "MA = MB",
      "On ne peut pas savoir"
    ],
    "answer": 2,
    "hint": "Propriété de la médiatrice.",
    "expRight": "MA = MB : égale distance des extrémités.",
    "expWrong": "Tout point de la médiatrice est à égale distance de A et B.",
    "testTip": "M sur médiatrice : MA = MB."
  },
  {
    "natureId": "constructions",
    "sentence": "La bissectrice de l'angle Â, qui mesure 70°.",
    "target": "bissectrice",
    "prompt": "Chaque angle formé par la bissectrice mesure...",
    "options": [
      "70°",
      "35°",
      "140°",
      "20°"
    ],
    "answer": 1,
    "hint": "Partagée en deux angles égaux.",
    "expRight": "70° ÷ 2 = 35° de chaque côté.",
    "expWrong": "La bissectrice partage l'angle en deux angles égaux : 35°.",
    "testTip": "Bissectrice : moitié de l'angle."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Les hauteurs du triangle ABC.",
    "target": "hauteurs",
    "prompt": "Les trois hauteurs se coupent...",
    "options": [
      "Au centre de gravité",
      "À l'orthocentre",
      "Au centre du cercle inscrit",
      "Au milieu de [BC]"
    ],
    "answer": 1,
    "hint": "Hauteurs, orthocentre.",
    "expRight": "À l'orthocentre.",
    "expWrong": "Hauteurs → orthocentre, médianes → gravité.",
    "testTip": "Hauteurs → orthocentre."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Les médianes du triangle ABC.",
    "target": "médianes",
    "prompt": "Les trois médianes se coupent...",
    "options": [
      "À l'orthocentre",
      "Au centre du cercle circonscrit",
      "Au centre de gravité",
      "Au centre du cercle inscrit"
    ],
    "answer": 2,
    "hint": "Aux 2/3 depuis chaque sommet.",
    "expRight": "Au centre de gravité.",
    "expWrong": "Médianes → centre de gravité.",
    "testTip": "Médianes → gravité."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "La médiane [AA'] mesure 12 cm, G est le centre de gravité.",
    "image": "medianes-gravite.svg",
    "imageAlt": "Médianes d'un triangle et centre de gravité G",
    "target": "médiane",
    "prompt": "Combien vaut AG ?",
    "options": [
      "4 cm",
      "6 cm",
      "8 cm",
      "12 cm"
    ],
    "answer": 2,
    "hint": "2/3 depuis le sommet.",
    "expRight": "AG = 2/3 × 12 = 8 cm.",
    "expWrong": "Centre de gravité aux 2/3 de la médiane depuis le sommet.",
    "testTip": "2/3 de la médiane."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Les médiatrices des côtés du triangle ABC.",
    "target": "médiatrices",
    "prompt": "Elles se coupent...",
    "options": [
      "Au centre du cercle circonscrit",
      "À l'orthocentre",
      "Au centre de gravité",
      "Au sommet A"
    ],
    "answer": 0,
    "hint": "Égale distance des sommets.",
    "expRight": "Au centre du cercle circonscrit.",
    "expWrong": "Médiatrices → centre du cercle circonscrit.",
    "testTip": "Médiatrices → circonscrit."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Le triangle ABC est isocèle en A, B̂ = 65°.",
    "image": "triangle-isocele.svg",
    "imageAlt": "Triangle ABC isocèle en A",
    "target": "isocèle",
    "prompt": "Combien vaut Ĉ ?",
    "options": [
      "50°",
      "65°",
      "115°",
      "25°"
    ],
    "answer": 1,
    "hint": "Angles à la base égaux.",
    "expRight": "Ĉ = B̂ = 65°.",
    "expWrong": "Isocèle en A : B̂ = Ĉ.",
    "testTip": "Isocèle en A : B̂ = Ĉ."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Le triangle ABC est isocèle en A, Â = 50°.",
    "image": "triangle-isocele.svg",
    "imageAlt": "Triangle ABC isocèle en A",
    "target": "isocèle",
    "prompt": "Combien vaut B̂ ?",
    "options": [
      "50°",
      "65°",
      "130°",
      "25°"
    ],
    "answer": 1,
    "hint": "(180° − 50°) ÷ 2.",
    "expRight": "B̂ = (180° − 50°) ÷ 2 = 65°.",
    "expWrong": "B̂ = Ĉ et somme 180° : 65° chacun.",
    "testTip": "(180° − sommet) ÷ 2."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Un triangle équilatéral ABC.",
    "target": "équilatéral",
    "prompt": "Chaque angle du triangle mesure...",
    "options": [
      "45°",
      "60°",
      "90°",
      "120°"
    ],
    "answer": 1,
    "hint": "180° ÷ 3.",
    "expRight": "60° par angle.",
    "expWrong": "Trois angles égaux de somme 180° : 60°.",
    "testTip": "Équilatéral : 60°."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Le triangle ABC est isocèle en A.",
    "target": "isocèle",
    "prompt": "La hauteur issue de A est aussi...",
    "options": [
      "La médiatrice de [AB]",
      "La bissectrice de B̂",
      "La médiane issue de A",
      "La hauteur issue de B"
    ],
    "answer": 2,
    "hint": "Quatre droites confondues.",
    "expRight": "Hauteur, médiane, bissectrice de Â et médiatrice de [BC] sont confondues.",
    "expWrong": "Au sommet principal, les quatre droites sont confondues.",
    "testTip": "Isocèle : 4 droites confondues."
  },
  {
    "natureId": "triangle_rectangle",
    "sentence": "Le triangle ABC est rectangle en B.",
    "target": "rectangle",
    "prompt": "Son hypoténuse est...",
    "options": [
      "[AB]",
      "[BC]",
      "[AC]",
      "[BA]"
    ],
    "answer": 2,
    "hint": "Opposée à l'angle droit en B.",
    "expRight": "[AC], opposée à B.",
    "expWrong": "L'hypoténuse est opposée à l'angle droit.",
    "testTip": "Hypoténuse : opposée à l'angle droit."
  },
  {
    "natureId": "triangle_rectangle",
    "sentence": "Le triangle ABC est rectangle en A, d'hypoténuse [BC].",
    "target": "hypoténuse",
    "prompt": "Le centre de son cercle circonscrit est...",
    "options": [
      "Le point A",
      "Le milieu de [BC]",
      "Le milieu de [AB]",
      "Le point B"
    ],
    "answer": 1,
    "hint": "Milieu de l'hypoténuse.",
    "expRight": "Le milieu de [BC].",
    "expWrong": "Rectangle si et seulement si centre circonscrit = milieu de l'hypoténuse.",
    "testTip": "Centre circonscrit : milieu de l'hypoténuse."
  },
  {
    "natureId": "somme_inegalite",
    "sentence": "Un triangle d'angles 90°, 35° et un angle inconnu.",
    "image": "somme-angles.svg",
    "imageAlt": "Les trois angles d'un triangle",
    "target": "90°",
    "prompt": "L'angle inconnu mesure...",
    "options": [
      "45°",
      "55°",
      "65°",
      "35°"
    ],
    "answer": 1,
    "hint": "180° − 90° − 35°.",
    "expRight": "180° − 125° = 55°.",
    "expWrong": "Somme des angles : 180°.",
    "testTip": "180° − les deux connus."
  },
  {
    "natureId": "somme_inegalite",
    "sentence": "Un triangle de côtés 3 cm, 4 cm et 9 cm.",
    "target": "9 cm",
    "prompt": "Ce triangle est-il constructible ?",
    "options": [
      "Oui",
      "Non, car 3 + 4 < 9",
      "Oui, car 9 > 4",
      "Non, car 3 + 9 < 4"
    ],
    "answer": 1,
    "hint": "Plus grand côté contre somme des deux autres.",
    "expRight": "3 + 4 = 7 < 9 : non constructible.",
    "expWrong": "Inégalité triangulaire non respectée.",
    "testTip": "Grand côté < somme des deux autres."
  },
  {
    "natureId": "somme_inegalite",
    "sentence": "Un triangle de côtés 6 cm, 8 cm et 10 cm.",
    "target": "10 cm",
    "prompt": "Ce triangle est-il constructible ?",
    "options": [
      "Non, car 6 + 8 < 10",
      "Oui, car 6 + 8 > 10",
      "Non, car 10 > 8",
      "Oui, car 10 = 6 + 4"
    ],
    "answer": 1,
    "hint": "6 + 8 = 14.",
    "expRight": "6 + 8 = 14 > 10 : constructible.",
    "expWrong": "Chaque côté < somme des deux autres.",
    "testTip": "Grand côté < somme des deux autres."
  },
  {
    "natureId": "bases",
    "sentence": "Les droites d et d' sont perpendiculaires à la même droite (AB).",
    "target": "perpendiculaires",
    "prompt": "Les droites d et d' sont...",
    "options": [
      "Perpendiculaires entre elles",
      "Parallèles entre elles",
      "Confondues",
      "Sécantes en A"
    ],
    "answer": 1,
    "hint": "Propriété du cours.",
    "expRight": "Parallèles entre elles.",
    "expWrong": "Deux droites perpendiculaires à une même droite sont parallèles.",
    "testTip": "⊥ à une même droite : parallèles."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Les bissectrices des angles du triangle ABC.",
    "target": "bissectrices",
    "prompt": "Elles se coupent...",
    "options": [
      "À l'orthocentre",
      "Au centre de gravité",
      "Au centre du cercle inscrit",
      "Au centre du cercle circonscrit"
    ],
    "answer": 2,
    "hint": "Inscrit.",
    "expRight": "Au centre du cercle inscrit.",
    "expWrong": "Bissectrices → centre du cercle inscrit.",
    "testTip": "Bissectrices → inscrit."
  },
  {
    "natureId": "triangle_rectangle",
    "sentence": "Triangle rectangle de côtés 6 cm, 8 cm et hypoténuse inconnue.",
    "target": "hypoténuse",
    "prompt": "L'hypoténuse mesure...",
    "options": [
      "10 cm",
      "14 cm",
      "48 cm",
      "7 cm"
    ],
    "answer": 0,
    "hint": "Pythagore : 36 + 64.",
    "expRight": "6² + 8² = 100, hypoténuse = 10 cm.",
    "expWrong": "Pythagore : carré de l'hypoténuse = somme des carrés.",
    "testTip": "6-8-10."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "constructions",
    "sentence": "M est à égale distance de A et de B, MA = MB.",
    "target": "MA = MB",
    "prompt": "Le point M appartient...",
    "options": [
      "À la bissectrice de Â",
      "À la médiatrice de [AB]",
      "À la droite (AB) seulement",
      "Au segment [AB]"
    ],
    "answer": 1,
    "hint": "Égale distance des extrémités.",
    "expRight": "À la médiatrice de [AB].",
    "expWrong": "Points à égale distance de A et B : la médiatrice.",
    "testTip": "MA = MB : médiatrice."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Dans le triangle ABC, (BE) ⊥ [AC] et (CF) ⊥ [AB], elles se coupent en H.",
    "target": "H",
    "prompt": "Le point H est...",
    "options": [
      "Le centre de gravité",
      "L'orthocentre",
      "Le centre du cercle inscrit",
      "Le milieu de [BC]"
    ],
    "answer": 1,
    "hint": "Intersection de deux hauteurs.",
    "expRight": "L'orthocentre : intersection des hauteurs.",
    "expWrong": "Deux hauteurs suffisent pour trouver l'orthocentre.",
    "testTip": "2 hauteurs : orthocentre."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "H est l'orthocentre du triangle ABC, (AH) coupe [BC] en M.",
    "target": "orthocentre",
    "prompt": "La droite (AM) est...",
    "options": [
      "La médiane issue de A",
      "La hauteur issue de A",
      "La médiatrice de [BC]",
      "La bissectrice de Â"
    ],
    "answer": 1,
    "hint": "Sommet et orthocentre.",
    "expRight": "La troisième hauteur, perpendiculaire à [BC].",
    "expWrong": "La droite du sommet à l'orthocentre est la hauteur issue de ce sommet.",
    "testTip": "Sommet + orthocentre : hauteur."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Triangle équilatéral ABC, O centre du cercle circonscrit, OB = 6 cm.",
    "target": "équilatéral",
    "prompt": "Combien vaut OA ?",
    "options": [
      "3 cm",
      "6 cm",
      "9 cm",
      "12 cm"
    ],
    "answer": 1,
    "hint": "O à égale distance des sommets.",
    "expRight": "OA = OB = 6 cm.",
    "expWrong": "Centre du cercle circonscrit : égale distance des trois sommets.",
    "testTip": "Circonscrit : OA = OB = OC."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Triangle équilatéral ABC, (OB) est une médiatrice, O centre du cercle circonscrit.",
    "target": "médiatrice",
    "prompt": "L'angle OBA mesure...",
    "options": [
      "60°",
      "30°",
      "45°",
      "90°"
    ],
    "answer": 1,
    "hint": "Médiatrice aussi bissectrice ici.",
    "expRight": "(OB) bissectrice de B̂ = 60°, donc OBA = 30°.",
    "expWrong": "Dans un équilatéral, médiatrices et bissectrices sont confondues.",
    "testTip": "Équilatéral : tout est confondu."
  },
  {
    "natureId": "somme_inegalite",
    "sentence": "Trois angles de 45°, 50° et 65° autour d'un point d'une droite.",
    "target": "45°",
    "prompt": "Les points sont-ils alignés ?",
    "options": [
      "Oui, somme 180°",
      "Non, somme 160°",
      "Oui, somme 160°",
      "Non, somme 90°"
    ],
    "answer": 1,
    "hint": "45 + 50 + 65.",
    "expRight": "45° + 50° + 65° = 160° ≠ 180° : pas alignés.",
    "expWrong": "Pour un alignement, il faudrait 180°.",
    "testTip": "Alignement : 180°."
  },
  {
    "natureId": "triangle_rectangle",
    "sentence": "Le centre du cercle circonscrit du triangle ABC est le milieu de [AC].",
    "target": "milieu de [AC]",
    "prompt": "Le triangle ABC est rectangle en...",
    "options": [
      "A",
      "B",
      "C",
      "Il n'est pas rectangle"
    ],
    "answer": 1,
    "hint": "[AC] serait l'hypoténuse.",
    "expRight": "Rectangle en B, hypoténuse [AC].",
    "expWrong": "Centre circonscrit au milieu de [AC] : [AC] hypoténuse, angle droit en B.",
    "testTip": "Milieu de l'hypoténuse."
  },
  {
    "natureId": "bases",
    "sentence": "La distance du point A à la droite d.",
    "target": "distance",
    "prompt": "Elle se mesure...",
    "options": [
      "Le long de d",
      "Perpendiculairement à d",
      "En oblique vers un point quelconque de d",
      "Parallèlement à d"
    ],
    "answer": 1,
    "hint": "Pied de la perpendiculaire.",
    "expRight": "Perpendiculairement à d, jusqu'au pied de la perpendiculaire.",
    "expWrong": "Distance point-droite : mesurée perpendiculairement.",
    "testTip": "Distance : perpendiculaire."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Dans le triangle ABC, deux droites remarquables issues de A sont confondues.",
    "target": "confondues",
    "prompt": "Le triangle ABC est...",
    "options": [
      "Équilatéral",
      "Isocèle en A",
      "Rectangle en A",
      "Quelconque"
    ],
    "answer": 1,
    "hint": "Réciproque du cours.",
    "expRight": "Isocèle en A.",
    "expWrong": "Deux des quatre droites confondues : isocèle en A.",
    "testTip": "2 droites confondues : isocèle."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "La médiane [AA'] mesure 9 cm, G centre de gravité sur [AA'].",
    "image": "medianes-gravite.svg",
    "imageAlt": "Médianes d'un triangle et centre de gravité G",
    "target": "médiane",
    "prompt": "Combien vaut GA' ?",
    "options": [
      "6 cm",
      "3 cm",
      "4,5 cm",
      "9 cm"
    ],
    "answer": 1,
    "hint": "Le tiers restant.",
    "expRight": "AG = 6 cm, donc GA' = 9 − 6 = 3 cm.",
    "expWrong": "Gravité aux 2/3 depuis le sommet, 1/3 vers le milieu.",
    "testTip": "2/3 + 1/3."
  },
  {
    "natureId": "somme_inegalite",
    "sentence": "Un triangle rectangle dont les angles aigus mesurent 58° et 39°.",
    "target": "58°",
    "prompt": "Ce triangle est-il constructible ?",
    "options": [
      "Oui",
      "Non, car 58 + 39 + 90 ≠ 180",
      "Oui, car 58 + 39 = 97",
      "Non, car 58 > 39"
    ],
    "answer": 1,
    "hint": "Somme des angles.",
    "expRight": "58° + 39° + 90° = 187° ≠ 180° : impossible.",
    "expWrong": "La somme des angles doit valoir 180°.",
    "testTip": "Somme : 180°."
  },
  {
    "natureId": "constructions",
    "sentence": "Construction de la médiatrice de [AB] au compas.",
    "target": "compas",
    "prompt": "On trace des arcs de cercle centrés en...",
    "options": [
      "A seulement",
      "B seulement",
      "A et B, avec le même écartement",
      "Le milieu de [AB]"
    ],
    "answer": 2,
    "hint": "Points à égale distance de A et B.",
    "expRight": "En A et en B, même écartement : les intersections sont sur la médiatrice.",
    "expWrong": "Arcs de même rayon centrés en A et B.",
    "testTip": "Médiatrice au compas : arcs en A et B."
  },
  {
    "natureId": "triangle_rectangle",
    "sentence": "Triangle ABC rectangle en A, B̂ = 35°.",
    "image": "somme-angles.svg",
    "imageAlt": "Les trois angles d'un triangle",
    "target": "rectangle",
    "prompt": "Combien vaut Ĉ ?",
    "options": [
      "35°",
      "55°",
      "90°",
      "145°"
    ],
    "answer": 1,
    "hint": "Angles aigus complémentaires.",
    "expRight": "Ĉ = 180° − 90° − 35° = 55°.",
    "expWrong": "B̂ + Ĉ = 90° dans un triangle rectangle.",
    "testTip": "Aigus complémentaires : 90°."
  },
  {
    "natureId": "bases",
    "sentence": "Deux droites parallèles d et d'.",
    "target": "parallèles",
    "prompt": "La distance d'un point de d à d' est...",
    "options": [
      "Nulle",
      "Constante",
      "Toujours croissante",
      "Égale à 90°"
    ],
    "answer": 1,
    "hint": "Propriété du cours.",
    "expRight": "Constante, quel que soit le point choisi.",
    "expWrong": "Entre deux parallèles, la distance est constante.",
    "testTip": "Parallèles : distance constante."
  },
  {
    "natureId": "triangles_particuliers",
    "sentence": "Triangle ABC isocèle en A, H orthocentre sur l'axe de symétrie.",
    "target": "orthocentre",
    "prompt": "Le triangle BHC est...",
    "options": [
      "Équilatéral",
      "Isocèle en H",
      "Rectangle en H",
      "Quelconque"
    ],
    "answer": 1,
    "hint": "H sur la médiatrice de [BC].",
    "expRight": "HB = HC car H est sur la médiatrice de [BC] : isocèle en H.",
    "expWrong": "Point de la médiatrice : égale distance de B et C.",
    "testTip": "Médiatrice : HB = HC."
  },
  {
    "natureId": "droites_remarquables",
    "sentence": "Dans un triangle, orthocentre et centre du cercle inscrit sont confondus.",
    "target": "confondus",
    "prompt": "Le triangle est...",
    "options": [
      "Rectangle",
      "Isocèle seulement",
      "Équilatéral",
      "Quelconque"
    ],
    "answer": 2,
    "hint": "Deux centres confondus.",
    "expRight": "Équilatéral.",
    "expWrong": "Deux des quatre centres confondus : équilatéral.",
    "testTip": "2 centres confondus : équilatéral."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "polygones",
    "image": "polygone-diagonales.svg",
    "imageAlt": "Pentagone ABCDE et ses diagonales",
    "name": "Polygones",
    "shortName": "Polygones",
    "category": "type",
    "summary": "Surface délimitée par une ligne brisée fermée ; autant de côtés que d'angles ; somme des angles (n − 2) × 180°.",
    "pitfalls": "Quadrilatère : 4 côtés, somme des angles 360°, pas 180°.",
    "items": [
      {
        "title": "Polygone",
        "desc": "Surface délimitée par une ligne brisée fermée",
        "words": "côtés et sommets",
        "example": "Autant de côtés que d'angles."
      },
      {
        "title": "Diagonale",
        "desc": "Segment reliant deux sommets non consécutifs",
        "words": "[AC] dans ABCD",
        "example": "[AB] est un côté, pas une diagonale."
      },
      {
        "title": "Somme des angles",
        "desc": "(n − 2) × 180° pour n côtés",
        "words": "quadrilatère : 360°",
        "example": "Triangle : 180°, pentagone : 540°."
      },
      {
        "title": "Régulier",
        "desc": "Convexe, inscriptible dans un cercle, côtés égaux",
        "words": "carré, hexagone régulier",
        "example": "Triangle équilatéral aussi."
      },
      {
        "title": "Convexe / concave",
        "desc": "Convexe : d'un même côté de chaque droite support",
        "words": "concave : sinon",
        "example": "Un angle rentrant signe le concave."
      },
      {
        "title": "Noms",
        "desc": "5 pentagone, 6 hexagone, 7 heptagone, 8 octogone",
        "words": "9 nonagone, 10 décagone",
        "example": "12 dodécagone."
      }
    ]
  },
  {
    "id": "parallelogramme",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "name": "Le parallélogramme",
    "shortName": "Parallélogramme",
    "category": "type",
    "summary": "Côtés parallèles deux à deux, côtés opposés de même longueur, diagonales qui se coupent en leur milieu.",
    "pitfalls": "Deux côtés parallèles ne suffisent pas : il faut les deux paires de côtés opposés parallèles.",
    "items": [
      {
        "title": "Définition",
        "desc": "Quadrilatère dont les côtés sont parallèles deux à deux",
        "words": "(AB) // (CD), (BC) // (AD)",
        "example": "Les deux paires, pas une seule."
      },
      {
        "title": "Côtés opposés",
        "desc": "Même longueur deux à deux",
        "words": "AB = CD, BC = AD",
        "example": "Conséquence du parallélisme."
      },
      {
        "title": "Diagonales",
        "desc": "Elles se coupent en leur milieu",
        "words": "même milieu pour [AC] et [BD]",
        "example": "C'est aussi un critère de reconnaissance."
      },
      {
        "title": "Angles",
        "desc": "Opposés égaux, consécutifs supplémentaires",
        "words": "Â + B̂ = 180°",
        "example": "Supplémentaires : somme 180°."
      },
      {
        "title": "Reconnaître",
        "desc": "Diagonales de même milieu : parallélogramme",
        "words": "critère suffisant",
        "example": "Un point commun des diagonales ne suffit pas."
      }
    ]
  },
  {
    "id": "losange",
    "image": "losange.svg",
    "imageAlt": "Losange ABCD et ses diagonales",
    "name": "Le losange",
    "shortName": "Losange",
    "category": "type",
    "summary": "Parallélogramme à deux côtés adjacents égaux : quatre côtés égaux, diagonales perpendiculaires qui se coupent en leur milieu.",
    "pitfalls": "Diagonales perpendiculaires seules : pas forcément un losange. Il faut aussi le même milieu.",
    "items": [
      {
        "title": "Définition",
        "desc": "Parallélogramme ayant deux côtés adjacents de même longueur",
        "words": "quatre côtés égaux",
        "example": "C'est un parallélogramme particulier."
      },
      {
        "title": "Diagonales",
        "desc": "Se coupent en leur milieu et sont perpendiculaires",
        "words": "[AC] ⊥ [BD]",
        "example": "Les deux propriétés ensemble."
      },
      {
        "title": "Reconnaître",
        "desc": "Diagonales de même milieu et perpendiculaires : losange",
        "words": "critère caractéristique",
        "example": "Perpendiculaires seules ne suffisent pas."
      },
      {
        "title": "Quatre côtés égaux",
        "desc": "Les côtés consécutifs ont même longueur : losange",
        "words": "critère caractéristique",
        "example": "Deux côtés égaux ne suffisent pas."
      },
      {
        "title": "Angles",
        "desc": "Opposés égaux, consécutifs supplémentaires",
        "words": "comme tout parallélogramme",
        "example": "Diagonales : axes de symétrie."
      }
    ]
  },
  {
    "id": "rectangle_carre",
    "image": "carre.svg",
    "imageAlt": "Carré ABCD et ses diagonales",
    "name": "Rectangle, carré et trapèze",
    "shortName": "Rectangle, carré",
    "category": "forme",
    "summary": "Rectangle : parallélogramme à angle droit, diagonales égales. Carré : rectangle et losange. Trapèze : deux côtés parallèles.",
    "pitfalls": "Diagonales de même longueur seules : pas forcément un rectangle, le trapèze isocèle est un contre-exemple.",
    "items": [
      {
        "title": "Rectangle",
        "desc": "Parallélogramme ayant un angle droit, quatre angles droits",
        "words": "diagonales de même longueur",
        "example": "Elles se coupent aussi en leur milieu."
      },
      {
        "title": "Reconnaître rectangle",
        "desc": "Parallélogramme à diagonales égales : rectangle",
        "words": "il faut d'abord le parallélogramme",
        "example": "Diagonales égales seules : insuffisant."
      },
      {
        "title": "Carré",
        "desc": "À la fois rectangle et losange",
        "words": "diagonales : milieu, ⊥, égales",
        "example": "Quatre côtés égaux, quatre angles droits."
      },
      {
        "title": "Carré reconnu",
        "desc": "Rectangle à deux côtés consécutifs égaux : carré",
        "words": "critère du cours",
        "example": "Losange à angle droit aussi."
      },
      {
        "title": "Trapèze",
        "desc": "Quadrilatère convexe ayant deux côtés parallèles",
        "words": "grande base, petite base",
        "example": "Aucune propriété générale des diagonales."
      },
      {
        "title": "Trapèze isocèle",
        "desc": "Diagonales de même longueur, sans être un rectangle",
        "words": "le contre-exemple à connaître",
        "example": "Il piège le critère des diagonales égales."
      }
    ]
  },
  {
    "id": "reconnaitre",
    "name": "Reconnaître et démontrer",
    "shortName": "Reconnaître",
    "category": "forme",
    "summary": "Une propriété caractéristique est nécessaire et suffisante. Une mesure sur un dessin n'est pas une démonstration ; un contre-exemple suffit à réfuter.",
    "pitfalls": "Vrai pour la figure ne veut pas dire suffisant pour la reconnaître : diagonales ⊥ ne font pas un losange.",
    "items": [
      {
        "title": "Caractéristique",
        "desc": "Nécessaire et suffisante pour reconnaître la figure",
        "words": "même milieu + ⊥ : losange",
        "example": "Les deux sens doivent marcher."
      },
      {
        "title": "Contre-exemple",
        "desc": "Un seul suffit à montrer qu'une propriété est fausse",
        "words": "trapèze isocèle contre rectangle",
        "example": "Outil de réfutation."
      },
      {
        "title": "Mesure ≠ preuve",
        "desc": "Construction, observation, mesure : pas une démonstration",
        "words": "il faut une propriété",
        "example": "On démontre avec les propriétés du cours."
      },
      {
        "title": "Programme de construction",
        "desc": "Décrire les objets à tracer, dans l'ordre chronologique",
        "words": "nommer les points utiles",
        "example": "Pas de « à gauche », « en haut » sur la feuille."
      },
      {
        "title": "Reproduire une figure",
        "desc": "Analyser les propriétés, construire, traits de construction, comparer",
        "words": "parallèles, perpendiculaires, mesures",
        "example": "Valider avec le modèle."
      }
    ]
  },
  {
    "id": "angles_cercle",
    "image": "angle-centre-inscrit.svg",
    "imageAlt": "Angle au centre et angle inscrit sur un même arc",
    "name": "Angles au centre, inscrits et tangente",
    "shortName": "Angles et cercle",
    "category": "forme",
    "summary": "Angle au centre : double de l'angle inscrit interceptant le même arc. Angles inscrits sur le même arc : égaux. Tangente ⊥ rayon.",
    "pitfalls": "Angle au centre = double de l'inscrit, pas l'inverse : l'inscrit vaut la moitié du centre.",
    "items": [
      {
        "title": "Angle",
        "desc": "Mesure de l'écartement, de l'ouverture du secteur",
        "words": "en degrés",
        "example": "Saillant < 180°, rentrant > 180°."
      },
      {
        "title": "Angle au centre",
        "desc": "Sommet au centre du cercle",
        "words": "petit arc et grand arc",
        "example": "Saillant ou rentrant selon l'arc."
      },
      {
        "title": "Angle inscrit",
        "desc": "Sommet sur le cercle, côtés coupant le cercle",
        "words": "arc intercepté à l'intérieur",
        "example": "Même arc : même mesure."
      },
      {
        "title": "Théorème",
        "desc": "Centre = double de l'inscrit sur le même arc",
        "words": "inscrit = 1/2 × centre",
        "example": "Le sens du double est le piège."
      },
      {
        "title": "Tangente",
        "desc": "Perpendiculaire au rayon au point de contact",
        "words": "tangente ⊥ [OA]",
        "example": "A sur le cercle, O centre."
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "parallélogramme : une paire",
    "caseA": "Une paire de côtés parallèles : trapèze possible",
    "caseB": "Deux paires de côtés opposés parallèles : parallélogramme"
  },
  {
    "word": "diagonales qui se coupent",
    "caseA": "Un point commun : toujours vrai, ne prouve rien",
    "caseB": "Même milieu : parallélogramme"
  },
  {
    "word": "diagonales perpendiculaires",
    "caseA": "Perpendiculaires seules : pas forcément losange",
    "caseB": "Même milieu + perpendiculaires : losange"
  },
  {
    "word": "diagonales égales",
    "caseA": "Égales seules : trapèze isocèle possible",
    "caseB": "Parallélogramme + diagonales égales : rectangle"
  },
  {
    "word": "losange / rectangle",
    "caseA": "Losange : diagonales ⊥, même milieu",
    "caseB": "Rectangle : diagonales égales, même milieu"
  },
  {
    "word": "carré",
    "caseA": "Rectangle + losange à la fois",
    "caseB": "Diagonales : même milieu, perpendiculaires et égales"
  },
  {
    "word": "centre / inscrit",
    "caseA": "Angle au centre = double de l'inscrit",
    "caseB": "Angle inscrit = moitié de l'angle au centre"
  },
  {
    "word": "mesurer / démontrer",
    "caseA": "Mesurer sur le dessin : pas une preuve",
    "caseB": "Un contre-exemple suffit à réfuter"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Polygones",
    "subtitle": "Définition, diagonales, somme des angles, noms",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Les polygones",
        "image": "polygone-diagonales.svg",
        "imageAlt": "Pentagone ABCDE et ses diagonales",
        "body": "Nouveau parcours, les quadrilatères et les angles : on commence par les polygones en général, avant les quadrilatères particuliers.\n\n• POLYGONE : surface délimitée par une ligne brisée fermée.\n  → Les segments sont les CÔTÉS.\n  → Leurs extrémités communes sont les SOMMETS.\n  → Autant de côtés que d'angles.\n• DIAGONALE : segment reliant deux sommets NON consécutifs.\n  (ex. dans le pentagone ABCDE, [AC] est une diagonale, [AB] est un côté)\n\n• SOMME DES ANGLES : (n − 2) × 180° pour n côtés.\n  → Triangle : 180°.\n  → Quadrilatère : 360°.\n  → Pentagone : 540°.\n\n• RÉGULIER : convexe, inscriptible dans un cercle,\n  et tous les côtés de même longueur.\n  Exemples : carré, hexagone régulier, triangle équilatéral.\n• CONVEXE : le polygone est d'un même côté\n  de toutes les droites supports de ses côtés.\n  → Sinon, il est CONCAVE.\n\n• Noms : 5 pentagone, 6 hexagone, 7 heptagone, 8 octogone,\n  9 nonagone, 10 décagone, 12 dodécagone.\n\nÀ retenir : somme des angles = (n − 2) × 180° ; pour un quadrilatère, 360°.",
        "tip": "Somme des angles : (n − 2) × 180°. Quadrilatère : 360°."
      },
      {
        "type": "qcm",
        "natureId": "polygones",
        "prompt": "La somme des angles d'un quadrilatère vaut...",
        "options": [
          "180°",
          "270°",
          "360°"
        ],
        "answer": 2,
        "hint": "(4 − 2) × 180°.",
        "explanationRight": "Exact ! (4 − 2) × 180° = 360°.",
        "explanationWrong": "(n − 2) × 180° avec n = 4 donne 360°.",
        "testTip": "Quadrilatère : 360°."
      },
      {
        "type": "qcm",
        "natureId": "polygones",
        "prompt": "Dans le quadrilatère ABCD, une diagonale est...",
        "options": [
          "[AB]",
          "[AC]",
          "[BC]"
        ],
        "answer": 1,
        "hint": "Sommets non consécutifs.",
        "explanationRight": "Exact ! [AC] relie deux sommets non consécutifs. [AB] et [BC] sont des côtés.",
        "explanationWrong": "Une diagonale relie deux sommets non consécutifs : [AC] ou [BD].",
        "testTip": "Diagonale : sommets non consécutifs."
      },
      {
        "type": "clickword",
        "natureId": "polygones",
        "prompt": "Clique sur le nom du polygone à 8 côtés :",
        "tokens": [
          "Heptagone",
          "Octogone",
          "Nonagone",
          "Décagone"
        ],
        "correctIndex": 1,
        "hint": "Octo, comme huit.",
        "explanationRight": "Bien vu ! 8 côtés : octogone. 7 heptagone, 9 nonagone, 10 décagone.",
        "explanationWrong": "8 côtés : octogone.",
        "testTip": "8 octogone, 10 décagone."
      },
      {
        "type": "qcm",
        "natureId": "polygones",
        "prompt": "La somme des angles d'un pentagone vaut...",
        "image": "polygone-diagonales.svg",
        "imageAlt": "Pentagone ABCDE et ses diagonales",
        "options": [
          "360°",
          "540°",
          "720°"
        ],
        "answer": 1,
        "hint": "(5 − 2) × 180°.",
        "explanationRight": "Exact ! 3 × 180° = 540°.",
        "explanationWrong": "(5 − 2) × 180° = 540°.",
        "testTip": "(n − 2) × 180°."
      },
      {
        "type": "duel",
        "natureId": "polygones",
        "word": "régulier",
        "sentenceA": "Un hexagone convexe, inscriptible dans un cercle, dont les six côtés ont même longueur.",
        "sentenceB": "Un hexagone dont les six côtés ont même longueur, avec un angle rentrant.",
        "prompt": "Dans quelle phrase l'hexagone est-il régulier ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Convexe, inscriptible, côtés égaux.",
        "explanationRight": "Exact ! Régulier : convexe, inscriptible dans un cercle, côtés égaux. Un angle rentrant le rend concave.",
        "explanationWrong": "La phrase B décrit un polygone concave, donc pas régulier. Il faut convexe, inscriptible et côtés égaux, phrase A.",
        "testTip": "Régulier : convexe + inscriptible + côtés égaux."
      },
      {
        "type": "qcm",
        "natureId": "polygones",
        "prompt": "Un polygone concave, c'est un polygone...",
        "options": [
          "Dont tous les côtés sont égaux",
          "Qu'une droite support d'un côté ne laisse pas d'un même côté",
          "Inscriptible dans un cercle"
        ],
        "answer": 1,
        "hint": "Le contraire de convexe.",
        "explanationRight": "Exact ! Au moins une droite support d'un côté ne laisse pas tout le polygone du même côté.",
        "explanationWrong": "Convexe : d'un même côté de toutes les droites supports. Sinon, concave.",
        "testTip": "Concave : pas convexe."
      },
      {
        "type": "ardoise",
        "natureId": "polygones",
        "title": "Exercice sur ardoise — Polygones",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) la formule de la somme des angles d'un polygone à n côtés ; 2) cette somme pour un triangle, un quadrilatère, puis un pentagone ; 3) la définition d'une diagonale.",
        "checklist": [
            "1. Formule : (n − 2) × 180°",
            "2. Triangle : 180° ; quadrilatère : 360° ; pentagone : 540°",
            "3. Diagonale : segment reliant deux sommets non consécutifs"
          ],
        "tip": "Commence par la formule, puis les trois valeurs : 180°, 360°, 540°."
      }
    ]
  },
  {
    "id": 2,
    "title": "Le parallélogramme",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "subtitle": "Côtés parallèles deux à deux, diagonales de même milieu",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Le parallélogramme",
        "body": "Nouveau : le parallélogramme, la figure de base des quadrilatères particuliers qui suivent.\n\n• DÉFINITION : quadrilatère dont les côtés sont PARALLÈLES DEUX À DEUX.\n  → (AB) // (CD) et (BC) // (AD).\n  → Une seule paire de côtés parallèles ne suffit pas :\n    ce serait un trapèze.\n\n• Côtés opposés de même longueur : AB = CD et BC = AD.\n  (ex. AB = 7 cm → CD = 7 cm)\n\n• DIAGONALES : elles se coupent EN LEUR MILIEU.\n  → Réciproquement, si les diagonales d'un quadrilatère\n    ont le même milieu, c'est un parallélogramme.\n\n• Angles opposés égaux.\n• Angles consécutifs SUPPLÉMENTAIRES : Â + B̂ = 180°.\n  (ex. Â = 110° → B̂ = 70°)\n\nÀ retenir : parallélogramme = côtés parallèles deux à deux, diagonales de même milieu.",
        "tip": "Parallélogramme : côtés // deux à deux, diagonales de même milieu."
      },
      {
        "type": "qcm",
        "natureId": "parallelogramme",
        "prompt": "ABCD a deux côtés [AB] et [CD] parallèles. ABCD est-il forcément un parallélogramme ?",
        "options": [
          "Oui",
          "Non, il faut les deux paires de côtés opposés parallèles",
          "Oui, si AB = CD"
        ],
        "answer": 1,
        "hint": "C'est le piège classique.",
        "explanationRight": "Exact ! Une seule paire parallèle donne un trapèze. Il faut les deux paires.",
        "explanationWrong": "Il faut les deux paires de côtés opposés parallèles pour un parallélogramme.",
        "testTip": "Deux paires //, pas une."
      },
      {
        "type": "qcm",
        "natureId": "parallelogramme",
        "prompt": "Les diagonales d'un parallélogramme...",
        "options": [
          "Sont perpendiculaires",
          "Se coupent en leur milieu",
          "Ont la même longueur"
        ],
        "answer": 1,
        "hint": "Ni perpendiculaires ni égales en général.",
        "explanationRight": "Exact ! Elles se coupent en leur milieu. Perpendiculaires : losange. Égales : rectangle.",
        "explanationWrong": "Parallélogramme : diagonales de même milieu, sans plus en général.",
        "testTip": "Parallélogramme : même milieu."
      },
      {
        "type": "axes",
        "natureId": "parallelogramme",
        "sentence": "Le parallélogramme ABCD, diagonales [AC] et [BD] de milieu O.",
        "prompt": "Chaque affirmation est-elle vraie pour tout parallélogramme ?",
        "image": "parallelogramme.svg",
        "imageAlt": "Parallélogramme ABCD et ses diagonales",
        "axes": [
          {
            "label": "AB = CD",
            "options": [
              "Vraie",
              "Fausse"
            ],
            "answer": 0
          },
          {
            "label": "Diagonales perpendiculaires",
            "options": [
              "Vraie",
              "Fausse"
            ],
            "answer": 1
          },
          {
            "label": "Â + B̂ = 180°",
            "options": [
              "Vraie",
              "Fausse"
            ],
            "answer": 0
          },
          {
            "label": "Diagonales de même longueur",
            "options": [
              "Vraie",
              "Fausse"
            ],
            "answer": 1
          }
        ],
        "hint": "Côtés opposés égaux et angles consécutifs supplémentaires : oui. Le reste, c'est losange et rectangle.",
        "explanationRight": "Parfait ! Côtés opposés égaux et angles consécutifs supplémentaires sont vrais. Diagonales ⊥ : losange. Diagonales égales : rectangle.",
        "explanationWrong": "Vrais pour tout parallélogramme : côtés opposés égaux, angles consécutifs supplémentaires, diagonales de même milieu.",
        "testTip": "Parallélogramme : côtés opposés, même milieu."
      },
      {
        "type": "qcm",
        "natureId": "parallelogramme",
        "prompt": "ABCD est un parallélogramme, Â = 110°. Combien vaut B̂ ?",
        "image": "parallelogramme.svg",
        "imageAlt": "Parallélogramme ABCD et ses diagonales",
        "options": [
          "110°",
          "70°",
          "90°"
        ],
        "answer": 1,
        "hint": "Angles consécutifs supplémentaires.",
        "explanationRight": "Exact ! B̂ = 180° − 110° = 70°. L'angle opposé Ĉ vaut 110°.",
        "explanationWrong": "Consécutifs supplémentaires : B̂ = 180° − 110° = 70°.",
        "testTip": "Consécutifs : somme 180°."
      },
      {
        "type": "duel",
        "natureId": "parallelogramme",
        "word": "diagonales",
        "sentenceA": "Les diagonales [AC] et [BD] du quadrilatère ABCD ont le même milieu.",
        "sentenceB": "Les diagonales [AC] et [BD] du quadrilatère ABCD ont un point commun.",
        "prompt": "Dans quelle phrase peut-on affirmer que ABCD est un parallélogramme ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Même milieu, pas juste un point commun.",
        "explanationRight": "Exact ! Même milieu : parallélogramme. Un point commun, toutes les diagonales en ont un.",
        "explanationWrong": "Un point commun ne prouve rien. Le critère, c'est le même milieu, phrase A.",
        "testTip": "Même milieu : parallélogramme."
      },
      {
        "type": "qcm",
        "natureId": "parallelogramme",
        "prompt": "ABCD est un parallélogramme, AB = 7 cm et BC = 4 cm. Combien vaut CD ?",
        "image": "parallelogramme.svg",
        "imageAlt": "Parallélogramme ABCD et ses diagonales",
        "options": [
          "4 cm",
          "7 cm",
          "11 cm"
        ],
        "answer": 1,
        "hint": "Côtés opposés de même longueur.",
        "explanationRight": "Exact ! CD est opposé à AB : CD = 7 cm.",
        "explanationWrong": "Côtés opposés égaux : CD = AB = 7 cm.",
        "testTip": "Opposés égaux."
      },
      {
        "type": "ardoise",
        "natureId": "parallelogramme",
        "title": "Exercice sur ardoise — Parallélogramme",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) la définition du parallélogramme et ses côtés opposés ; 2) la propriété de ses diagonales ; 3) ses angles opposés et ses angles consécutifs.",
        "checklist": [
            "1. Côtés parallèles deux à deux ; côtés opposés de même longueur",
            "2. Diagonales qui se coupent en leur milieu",
            "3. Angles opposés égaux ; angles consécutifs supplémentaires (somme 180°)"
          ],
        "tip": "Trois points : côtés, diagonales, angles. Dans cet ordre."
      }
    ]
  },
  {
    "id": 3,
    "title": "Le losange",
    "image": "losange.svg",
    "imageAlt": "Losange ABCD et ses diagonales",
    "subtitle": "Quatre côtés égaux, diagonales perpendiculaires de même milieu",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Le losange",
        "body": "Nouveau : le losange, un parallélogramme particulier dont les quatre côtés sont égaux.\n\n• DÉFINITION : parallélogramme ayant deux côtés ADJACENTS\n  de même longueur.\n  → Ses QUATRE côtés ont donc la même longueur.\n\n• DIAGONALES : elles se coupent en leur milieu\n  ET elles sont PERPENDICULAIRES.\n  (au croisement, l'angle vaut 90°)\n\n• RECONNAÎTRE un losange, deux façons :\n  → Diagonales de même milieu et perpendiculaires → losange.\n  → Quatre côtés de même longueur → losange.\n\n• Pièges, ce qui ne suffit pas :\n  → Diagonales perpendiculaires SEULES : pas forcément un losange.\n  → Deux côtés consécutifs égaux : pas suffisant non plus.\n  → Diagonales de même milieu seules : parallélogramme, pas forcément losange.\n\nÀ retenir : losange = 4 côtés égaux ; diagonales perpendiculaires ET de même milieu, les deux ensemble.",
        "tip": "Losange : 4 côtés égaux, diagonales ⊥ de même milieu."
      },
      {
        "type": "qcm",
        "natureId": "losange",
        "prompt": "MNPQ est un quadrilatère dont les diagonales sont perpendiculaires. MNPQ est-il forcément un losange ?",
        "options": [
          "Oui",
          "Non, il faut aussi qu'elles aient le même milieu",
          "Oui, si les diagonales sont égales"
        ],
        "answer": 1,
        "hint": "C'est le piège du cours.",
        "explanationRight": "Exact ! Perpendiculaires seules ne suffisent pas. Même milieu + perpendiculaires : losange.",
        "explanationWrong": "La propriété est vraie pour un losange mais ne suffit pas à le caractériser.",
        "testTip": "⊥ + même milieu : losange."
      },
      {
        "type": "qcm",
        "natureId": "losange",
        "prompt": "ABCD est un losange de diagonales [AC] et [BD] qui se coupent en O. L'angle AOB mesure...",
        "options": [
          "45°",
          "90°",
          "180°"
        ],
        "answer": 1,
        "hint": "Diagonales perpendiculaires.",
        "explanationRight": "Exact ! Diagonales perpendiculaires : AOB = 90°.",
        "explanationWrong": "Les diagonales d'un losange sont perpendiculaires : 90°.",
        "testTip": "Losange : diagonales ⊥."
      },
      {
        "type": "axes",
        "natureId": "losange",
        "sentence": "Quatre quadrilatères décrits par leurs diagonales ou leurs côtés.",
        "prompt": "Chaque propriété suffit-elle à affirmer que c'est un losange ?",
        "axes": [
          {
            "label": "Diagonales perpendiculaires",
            "options": [
              "Suffit",
              "Ne suffit pas"
            ],
            "answer": 1
          },
          {
            "label": "Quatre côtés de même longueur",
            "options": [
              "Suffit",
              "Ne suffit pas"
            ],
            "answer": 0
          },
          {
            "label": "Diagonales de même milieu",
            "options": [
              "Suffit",
              "Ne suffit pas"
            ],
            "answer": 1
          },
          {
            "label": "Diagonales de même milieu et perpendiculaires",
            "options": [
              "Suffit",
              "Ne suffit pas"
            ],
            "answer": 0
          }
        ],
        "hint": "Caractéristique : nécessaire et suffisante.",
        "explanationRight": "Parfait ! Quatre côtés égaux, ou même milieu + ⊥ : losange. ⊥ seules ou même milieu seul : insuffisant.",
        "explanationWrong": "Même milieu seul : parallélogramme. ⊥ seules : insuffisant. Les deux ensemble, ou quatre côtés égaux : losange.",
        "testTip": "Caractéristique : les deux sens."
      },
      {
        "type": "qcm",
        "natureId": "losange",
        "prompt": "ABCD est un losange, l'angle BAC mesure 35°. Combien vaut l'angle ACB ?",
        "image": "losange.svg",
        "imageAlt": "Losange ABCD et ses diagonales",
        "options": [
          "35°",
          "55°",
          "110°"
        ],
        "answer": 0,
        "hint": "Le triangle ABC est isocèle en B.",
        "explanationRight": "Exact ! AB = BC, triangle ABC isocèle en B, angles à la base égaux : ACB = 35°.",
        "explanationWrong": "AB = BC donc ABC isocèle en B, BAC = ACB = 35°.",
        "testTip": "Losange : triangles isocèles."
      },
      {
        "type": "qcm",
        "natureId": "losange",
        "prompt": "ABCD est un losange, l'angle ABC mesure 110°. Combien vaut l'angle BAD ?",
        "image": "losange.svg",
        "imageAlt": "Losange ABCD et ses diagonales",
        "options": [
          "110°",
          "70°",
          "90°"
        ],
        "answer": 1,
        "hint": "Angles consécutifs supplémentaires.",
        "explanationRight": "Exact ! BAD = 180° − 110° = 70°, comme dans tout parallélogramme.",
        "explanationWrong": "Un losange est un parallélogramme : angles consécutifs supplémentaires, 70°.",
        "testTip": "Consécutifs : 180°."
      },
      {
        "type": "duel",
        "natureId": "losange",
        "word": "diagonales",
        "sentenceA": "Les diagonales du quadrilatère ABCD ont le même milieu et sont perpendiculaires.",
        "sentenceB": "Les diagonales du quadrilatère ABCD ont le même milieu et la même longueur.",
        "prompt": "Dans quelle phrase ABCD est-il un losange ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Perpendiculaires : losange. Égales : rectangle.",
        "explanationRight": "Exact ! Même milieu + perpendiculaires : losange. Même milieu + égales : rectangle.",
        "explanationWrong": "La phrase B décrit un rectangle. Losange : même milieu et perpendiculaires, phrase A.",
        "testTip": "Losange ⊥, rectangle égales."
      },
      {
        "type": "ardoise",
        "natureId": "losange",
        "title": "Exercice sur ardoise — Losange",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) la définition du losange et ce qu'elle donne pour ses quatre côtés ; 2) la propriété de ses diagonales ; 3) deux critères qui suffisent pour reconnaître un losange.",
        "checklist": [
            "1. Parallélogramme à deux côtés adjacents égaux : 4 côtés égaux",
            "2. Diagonales : même milieu et perpendiculaires",
            "3. Critères : 4 côtés égaux, ou diagonales de même milieu et ⊥"
          ],
        "tip": "Attention au point 3 : il faut deux critères qui suffisent, pas un piège."
      }
    ]
  },
  {
    "id": 4,
    "title": "Rectangle, carré et trapèze",
    "subtitle": "Diagonales égales, rectangle et losange, deux côtés parallèles",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Rectangle, carré, trapèze",
        "image2": "trapeze.svg",
        "imageAlt2": "Trapèze ABCD",
        "image": "rectangle.svg",
        "imageAlt": "Rectangle ABCD et ses diagonales",
        "body": "Nouveau : rectangle, carré et trapèze — ce sont surtout leurs diagonales qui les distinguent.\n\n• RECTANGLE : parallélogramme ayant un angle droit.\n  → Il a donc quatre angles droits.\n  → C'est un parallélogramme particulier.\n  → Diagonales de même milieu ET de même longueur.\n• RECONNAÎTRE : un PARALLÉLOGRAMME à diagonales égales est un rectangle.\n  → Piège : des diagonales égales seules ne suffisent pas.\n    Le TRAPÈZE ISOCÈLE a des diagonales égales sans être un rectangle.\n\n• CARRÉ : à la fois rectangle et losange.\n  → Diagonales de même milieu, perpendiculaires et de même longueur.\n  → Un rectangle à deux côtés consécutifs égaux est un carré.\n\n• TRAPÈZE : quadrilatère convexe ayant deux côtés parallèles.\n  → Ce sont la grande base et la petite base.\n  → Aucune propriété générale des diagonales.\n\nÀ retenir : rectangle → diagonales égales ; carré → rectangle + losange ; trapèze → deux côtés parallèles.",
        "tip": "Rectangle : diagonales égales. Carré : rectangle + losange. Trapèze : deux côtés //."
      },
      {
        "type": "qcm",
        "natureId": "rectangle_carre",
        "prompt": "Un quadrilatère dont les diagonales ont même longueur est-il forcément un rectangle ?",
        "options": [
          "Oui",
          "Non, un trapèze isocèle aussi a des diagonales égales",
          "Oui, si ses angles sont droits"
        ],
        "answer": 1,
        "hint": "Le contre-exemple du cours.",
        "explanationRight": "Exact ! Le trapèze isocèle a des diagonales égales sans être un rectangle. Il faut d'abord un parallélogramme.",
        "explanationWrong": "Contre-exemple : le trapèze isocèle. Parallélogramme + diagonales égales : rectangle.",
        "testTip": "Diagonales égales ≠ rectangle."
      },
      {
        "type": "qcm",
        "natureId": "rectangle_carre",
        "prompt": "Un rectangle est...",
        "options": [
          "Un trapèze particulier",
          "Un parallélogramme particulier",
          "Un losange particulier"
        ],
        "answer": 1,
        "hint": "Parallélogramme à angle droit.",
        "explanationRight": "Exact ! Un rectangle est un parallélogramme qui possède quatre angles droits.",
        "explanationWrong": "Définition : parallélogramme ayant un angle droit.",
        "testTip": "Rectangle : parallélogramme particulier."
      },
      {
        "type": "axes",
        "natureId": "rectangle_carre",
        "sentence": "Propriétés comparées du losange, du rectangle et du carré.",
        "prompt": "Pour chaque figure, ses diagonales sont-elles perpendiculaires ?",
        "axes": [
          {
            "label": "Losange",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Rectangle non carré",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Carré",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Le carré hérite du losange.",
        "explanationRight": "Parfait ! Losange et carré : diagonales ⊥. Rectangle non carré : diagonales égales, pas perpendiculaires en général.",
        "explanationWrong": "Carré = rectangle + losange : diagonales égales ET perpendiculaires.",
        "testTip": "Carré : égales et ⊥."
      },
      {
        "type": "qcm",
        "natureId": "rectangle_carre",
        "prompt": "Un rectangle dont deux côtés consécutifs ont la même longueur est...",
        "options": [
          "Un losange seulement",
          "Un carré",
          "Un trapèze"
        ],
        "answer": 1,
        "hint": "Quatre angles droits et quatre côtés égaux.",
        "explanationRight": "Exact ! Rectangle + côtés égaux : propriétés du rectangle et du losange, c'est un carré.",
        "explanationWrong": "Quatre angles droits et quatre côtés égaux : carré.",
        "testTip": "Rectangle + côtés égaux : carré."
      },
      {
        "type": "duel",
        "natureId": "rectangle_carre",
        "word": "diagonales",
        "sentenceA": "ABCD est un parallélogramme dont les diagonales ont la même longueur.",
        "sentenceB": "ABCD est un quadrilatère dont les diagonales ont la même longueur.",
        "prompt": "Dans quelle phrase peut-on affirmer que ABCD est un rectangle ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Il faut le parallélogramme d'abord.",
        "explanationRight": "Exact ! Parallélogramme + diagonales égales : rectangle. Sans parallélogramme, trapèze isocèle possible.",
        "explanationWrong": "La phrase B peut décrire un trapèze isocèle. Il faut un parallélogramme à diagonales égales, phrase A.",
        "testTip": "Parallélogramme + diagonales égales : rectangle."
      },
      {
        "type": "qcm",
        "natureId": "rectangle_carre",
        "prompt": "Un trapèze est un quadrilatère convexe qui a...",
        "options": [
          "Quatre côtés égaux",
          "Deux côtés parallèles",
          "Quatre angles droits"
        ],
        "answer": 1,
        "hint": "Grande base et petite base.",
        "explanationRight": "Exact ! Deux côtés parallèles : la grande base et la petite base.",
        "explanationWrong": "Définition du trapèze : deux côtés parallèles.",
        "testTip": "Trapèze : deux côtés //."
      },
      {
        "type": "ardoise",
        "natureId": "rectangle_carre",
        "title": "Exercice sur ardoise — Rectangle, carré, trapèze",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) les diagonales du rectangle ; 2) les diagonales du carré ; 3) le contre-exemple qui montre que des diagonales égales ne suffisent pas pour un rectangle ; 4) la définition du trapèze.",
        "checklist": [
            "1. Rectangle : diagonales de même milieu et de même longueur",
            "2. Carré : diagonales de même milieu, perpendiculaires et de même longueur",
            "3. Contre-exemple : le trapèze isocèle a des diagonales égales sans être un rectangle",
            "4. Trapèze : quadrilatère convexe ayant deux côtés parallèles"
          ],
        "tip": "Quatre points : rectangle, carré, contre-exemple, trapèze."
      }
    ]
  },
  {
    "id": 5,
    "title": "Reconnaître et démontrer",
    "image": "carre.svg",
    "imageAlt": "Carré ABCD et ses diagonales",
    "subtitle": "Propriétés caractéristiques, contre-exemples, programmes de construction",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Reconnaître et démontrer",
        "body": "Nouveau : reconnaître une figure et démontrer — ici, c'est le raisonnement qui compte, pas une figure de plus.\n\n• Une propriété CARACTÉRISTIQUE permet de reconnaître une figure :\n  elle est à la fois NÉCESSAIRE et SUFFISANTE.\n  → Les deux à la fois, pas une seule des deux.\n\n• Une construction, une observation, une MESURE sur un dessin\n  n'est pas une démonstration.\n• À l'inverse, UN SEUL CONTRE-EXEMPLE suffit\n  à montrer qu'une propriété est fausse.\n\n• PROGRAMME DE CONSTRUCTION :\n  → Décrire les objets géométriques à tracer, dans un ordre chronologique.\n  → Nommer les points utiles.\n  → Ne pas se placer dans le concret de la feuille :\n    pas de « à gauche », pas de « en haut ».\n\n• REPRODUIRE une figure :\n  → Analyser ses propriétés (parallèles, perpendiculaires, mesures).\n  → Construire avec les instruments demandés.\n  → Laisser les traits de construction.\n  → Comparer au modèle.\n\nÀ retenir : caractéristique = nécessaire et suffisante ; mesurer n'est pas démontrer ; un contre-exemple suffit à réfuter.",
        "tip": "Caractéristique : nécessaire et suffisante. Mesurer n'est pas démontrer."
      },
      {
        "type": "qcm",
        "natureId": "reconnaitre",
        "prompt": "Une propriété caractéristique d'une figure est une propriété...",
        "options": [
          "Vraie pour la figure, sans plus",
          "Nécessaire et suffisante pour la reconnaître",
          "Mesurée sur le dessin"
        ],
        "answer": 1,
        "hint": "Les deux sens doivent marcher.",
        "explanationRight": "Exact ! Nécessaire et suffisante : elle permet de reconnaître la figure.",
        "explanationWrong": "Vraie mais insuffisante, comme les diagonales ⊥ pour le losange, ce n'est pas caractéristique.",
        "testTip": "Caractéristique : nécessaire + suffisante."
      },
      {
        "type": "qcm",
        "natureId": "reconnaitre",
        "prompt": "Pour montrer qu'une propriété est fausse, il suffit...",
        "options": [
          "De mesurer sur plusieurs dessins",
          "D'un seul contre-exemple",
          "De la vérifier sur un exemple"
        ],
        "answer": 1,
        "hint": "Un seul cas contraire suffit.",
        "explanationRight": "Exact ! Un seul contre-exemple suffit à réfuter une propriété.",
        "explanationWrong": "Mesurer ou vérifier un exemple ne démontre rien. Un contre-exemple réfute.",
        "testTip": "Contre-exemple : réfutation."
      },
      {
        "type": "clickword",
        "natureId": "reconnaitre",
        "prompt": "Clique sur ce qui n'est pas une démonstration :",
        "tokens": [
          "Utiliser une propriété du cours",
          "Mesurer un angle sur le dessin",
          "Donner un contre-exemple",
          "Citer une définition"
        ],
        "correctIndex": 1,
        "hint": "Observation et mesure : pas une preuve.",
        "explanationRight": "Bien vu ! Une mesure sur un dessin n'est pas une démonstration.",
        "explanationWrong": "Construction, observation, mesure : aucune n'est une démonstration.",
        "testTip": "Mesurer ≠ démontrer."
      },
      {
        "type": "axes",
        "natureId": "reconnaitre",
        "sentence": "Quatre propriétés de quadrilatères.",
        "prompt": "Chaque propriété est-elle caractéristique de la figure annoncée ?",
        "axes": [
          {
            "label": "Diagonales ⊥ : losange",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Diagonales même milieu + ⊥ : losange",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Diagonales égales : rectangle",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Parallélogramme + diagonales égales : rectangle",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Les pièges sont les propriétés vraies mais insuffisantes.",
        "explanationRight": "Parfait ! Même milieu + ⊥ caractérise le losange ; parallélogramme + diagonales égales caractérise le rectangle. Les deux autres sont insuffisantes.",
        "explanationWrong": "Diagonales ⊥ seules et diagonales égales seules sont vraies mais pas suffisantes.",
        "testTip": "Insuffisant ≠ caractéristique."
      },
      {
        "type": "duel",
        "natureId": "reconnaitre",
        "word": "programme de construction",
        "sentenceA": "Trace le segment [AB] de 6 cm, puis le cercle de centre A passant par B.",
        "sentenceB": "Trace un segment en haut à gauche de la feuille, puis un cercle autour.",
        "prompt": "Dans quelle phrase le programme de construction est-il correctement rédigé ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Objets nommés, ordre chronologique, pas de position sur la feuille.",
        "explanationRight": "Exact ! Objets géométriques nommés, ordre chronologique. « En haut à gauche » est à éviter.",
        "explanationWrong": "On ne se place pas dans le concret de la feuille. Programme correct : phrase A.",
        "testTip": "Programme : objets nommés, ordre chronologique."
      },
      {
        "type": "qcm",
        "natureId": "reconnaitre",
        "prompt": "Pour reproduire une figure plane, la première étape est...",
        "options": [
          "Comparer au modèle",
          "Analyser ses propriétés géométriques",
          "Effacer les traits de construction"
        ],
        "answer": 1,
        "hint": "Parallèles, perpendiculaires, mesures.",
        "explanationRight": "Exact ! Analyser d'abord : parallèles, perpendiculaires, liens entre mesures. Puis construire, garder les traits, comparer.",
        "explanationWrong": "Méthode : analyser, construire, traits de construction visibles, comparer au modèle.",
        "testTip": "Analyser, construire, comparer."
      },
      {
        "type": "ardoise",
        "natureId": "reconnaitre",
        "title": "Exercice sur ardoise — Démontrer",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) ce qu'est une propriété caractéristique ; 2) ce qui suffit pour montrer qu'une propriété est fausse ; 3) ce qui n'est pas une démonstration.",
        "checklist": [
            "1. Caractéristique : nécessaire et suffisante",
            "2. Un seul contre-exemple suffit à réfuter",
            "3. Construction, observation, mesure : pas une démonstration"
          ],
        "tip": "Trois idées courtes, une par point de la consigne."
      }
    ]
  },
  {
    "id": 6,
    "title": "Angles au centre et inscrits",
    "subtitle": "Le double, le même arc, la tangente, bilan quadrilatères",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Angles et cercle",
        "image2": "tangente.svg",
        "imageAlt2": "Tangente à un cercle en A",
        "image": "angle-centre-inscrit.svg",
        "imageAlt": "Angle au centre et angle inscrit sur un même arc",
        "body": "Nouveau, les angles : sur un même arc, l'angle au centre vaut le double de l'angle inscrit.\n\n• ANGLE : mesure de l'écartement, de l'ouverture du secteur, en degrés.\n  → Saillant : moins de 180°.\n  → Rentrant : plus de 180°.\n\n• ANGLE AU CENTRE : sommet au centre O du cercle.\n  → Ses côtés coupent le cercle en deux points,\n    qui déterminent un petit arc et un grand arc.\n• ANGLE INSCRIT : sommet SUR le cercle,\n  côtés coupant le cercle en deux points.\n  → L'arc intercepté est à l'intérieur de l'angle.\n\n• THÉORÈME : un angle au centre mesure le DOUBLE\n  d'un angle inscrit interceptant le même arc.\n  (ex. angle au centre de 80° → angle inscrit de 40°)\n• Tous les angles inscrits interceptant le même arc\n  ont la même mesure.\n\n• TANGENTE : perpendiculaire au rayon au point de contact.\n\nÀ retenir : angle au centre = double de l'angle inscrit sur le même arc ; tangente ⊥ rayon.",
        "tip": "Centre = double de l'inscrit. Tangente ⊥ rayon."
      },
      {
        "type": "qcm",
        "natureId": "angles_cercle",
        "prompt": "Un angle inscrit intercepte un arc, l'angle au centre sur le même arc mesure 80°. L'angle inscrit mesure...",
        "image": "angle-centre-inscrit.svg",
        "imageAlt": "Angle au centre et angle inscrit sur un même arc",
        "options": [
          "160°",
          "40°",
          "80°"
        ],
        "answer": 1,
        "hint": "L'inscrit vaut la moitié du centre.",
        "explanationRight": "Exact ! Inscrit = 1/2 × 80° = 40°.",
        "explanationWrong": "L'angle au centre est le double de l'inscrit : l'inscrit vaut 40°.",
        "testTip": "Inscrit = moitié du centre."
      },
      {
        "type": "qcm",
        "natureId": "angles_cercle",
        "prompt": "Deux angles inscrits interceptent le même arc. Leurs mesures sont...",
        "image": "angle-centre-inscrit.svg",
        "imageAlt": "Angle au centre et angle inscrit sur un même arc",
        "options": [
          "Égales",
          "L'une le double de l'autre",
          "Supplémentaires"
        ],
        "answer": 0,
        "hint": "Même arc, même mesure.",
        "explanationRight": "Exact ! Tous les angles inscrits interceptant le même arc ont la même mesure.",
        "explanationWrong": "C'est le théorème du cours : même arc, angles inscrits égaux.",
        "testTip": "Même arc : inscrits égaux."
      },
      {
        "type": "clickword",
        "natureId": "angles_cercle",
        "prompt": "Clique sur le sommet d'un angle inscrit :",
        "image": "angle-centre-inscrit.svg",
        "imageAlt": "Angle au centre et angle inscrit sur un même arc",
        "tokens": [
          "Le centre du cercle",
          "Un point du cercle",
          "Un point extérieur au cercle",
          "Le milieu d'un rayon"
        ],
        "correctIndex": 1,
        "hint": "Inscrit : sur le cercle.",
        "explanationRight": "Bien vu ! Sommet sur le cercle pour l'inscrit, au centre pour l'angle au centre.",
        "explanationWrong": "Angle inscrit : sommet sur le cercle. Angle au centre : sommet au centre.",
        "testTip": "Inscrit : sommet sur le cercle."
      },
      {
        "type": "qcm",
        "natureId": "angles_cercle",
        "prompt": "La tangente au cercle en A, de centre O, est...",
        "options": [
          "Parallèle au rayon [OA]",
          "Perpendiculaire au rayon [OA]",
          "Égale au rayon [OA]"
        ],
        "answer": 1,
        "hint": "Au point de contact.",
        "explanationRight": "Exact ! La tangente est perpendiculaire au rayon en son point de contact.",
        "explanationWrong": "Tangente ⊥ rayon [OA].",
        "testTip": "Tangente ⊥ rayon."
      },
      {
        "type": "duel",
        "natureId": "angles_cercle",
        "word": "angle au centre",
        "sentenceA": "L'angle AOB, de sommet O centre du cercle, intercepte l'arc AB.",
        "sentenceB": "L'angle ASB, de sommet S sur le cercle, intercepte l'arc AB.",
        "prompt": "Dans quelle phrase l'angle est-il un angle au centre ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Sommet au centre.",
        "explanationRight": "Exact ! Sommet O, centre du cercle : angle au centre, double de l'inscrit ASB.",
        "explanationWrong": "La phrase B décrit un angle inscrit, sommet sur le cercle. Angle au centre : phrase A.",
        "testTip": "Centre : sommet au centre."
      },
      {
        "type": "qcm",
        "natureId": "angles_cercle",
        "prompt": "Un angle au centre rentrant mesure...",
        "options": [
          "Moins de 90°",
          "Entre 90° et 180°",
          "Plus de 180°"
        ],
        "answer": 2,
        "hint": "Associé au grand arc.",
        "explanationRight": "Exact ! Rentrant : plus de 180°, associé au grand arc. Saillant : moins de 180°.",
        "explanationWrong": "Saillant < 180° (petit arc), rentrant > 180° (grand arc).",
        "testTip": "Rentrant > 180°."
      },
      {
        "type": "ardoise",
        "natureId": "angles_cercle",
        "title": "Exercice sur ardoise — Angles et cercle, bilan",
        "prompt": "Sur ton ardoise, écris de mémoire, dans l'ordre : 1) le théorème de l'angle au centre et de l'angle inscrit sur le même arc ; 2) ce que valent deux angles inscrits sur le même arc ; 3) la propriété de la tangente au cercle ; 4) la différence entre angle saillant et angle rentrant.",
        "checklist": [
            "1. Angle au centre = double de l'angle inscrit sur le même arc",
            "2. Angles inscrits sur le même arc : égaux",
            "3. Tangente perpendiculaire au rayon au point de contact",
            "4. Saillant : moins de 180° ; rentrant : plus de 180°"
          ],
        "tip": "Quatre points sur les angles de cette étape, dans l'ordre de la consigne."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "polygones",
    "sentence": "Un quadrilatère ABCD.",
    "target": "quadrilatère",
    "prompt": "La somme de ses quatre angles vaut...",
    "options": [
      "180°",
      "270°",
      "360°",
      "540°"
    ],
    "answer": 2,
    "hint": "(4 − 2) × 180°.",
    "expRight": "360°.",
    "expWrong": "(n − 2) × 180° avec n = 4 : 360°.",
    "testTip": "Quadrilatère : 360°."
  },
  {
    "natureId": "polygones",
    "sentence": "Un hexagone régulier.",
    "target": "hexagone",
    "prompt": "La somme de ses angles vaut...",
    "options": [
      "540°",
      "720°",
      "900°",
      "360°"
    ],
    "answer": 1,
    "hint": "(6 − 2) × 180°.",
    "expRight": "4 × 180° = 720°.",
    "expWrong": "(6 − 2) × 180° = 720°.",
    "testTip": "(n − 2) × 180°."
  },
  {
    "natureId": "polygones",
    "sentence": "Le polygone à 10 côtés.",
    "target": "10 côtés",
    "prompt": "Il s'appelle...",
    "options": [
      "Octogone",
      "Nonagone",
      "Décagone",
      "Dodécagone"
    ],
    "answer": 2,
    "hint": "Déca, dix.",
    "expRight": "Décagone.",
    "expWrong": "8 octogone, 9 nonagone, 10 décagone, 12 dodécagone.",
    "testTip": "10 décagone."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "ABCD est un parallélogramme, Â = 75°.",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "target": "parallélogramme",
    "prompt": "Combien vaut Ĉ, opposé à Â ?",
    "options": [
      "105°",
      "75°",
      "90°",
      "15°"
    ],
    "answer": 1,
    "hint": "Angles opposés égaux.",
    "expRight": "Ĉ = Â = 75°.",
    "expWrong": "Angles opposés égaux, consécutifs supplémentaires.",
    "testTip": "Opposés égaux."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "ABCD est un parallélogramme, Â = 75°.",
    "target": "parallélogramme",
    "prompt": "Combien vaut B̂, consécutif à Â ?",
    "options": [
      "75°",
      "105°",
      "90°",
      "180°"
    ],
    "answer": 1,
    "hint": "Supplémentaires.",
    "expRight": "B̂ = 180° − 75° = 105°.",
    "expWrong": "Angles consécutifs supplémentaires.",
    "testTip": "Consécutifs : 180°."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "Les diagonales de ABCD ont le même milieu.",
    "target": "même milieu",
    "prompt": "ABCD est forcément...",
    "options": [
      "Un losange",
      "Un rectangle",
      "Un parallélogramme",
      "Un trapèze"
    ],
    "answer": 2,
    "hint": "Critère de reconnaissance.",
    "expRight": "Un parallélogramme.",
    "expWrong": "Diagonales de même milieu : parallélogramme, sans plus.",
    "testTip": "Même milieu : parallélogramme."
  },
  {
    "natureId": "losange",
    "sentence": "ABCD est un losange.",
    "target": "losange",
    "prompt": "Ses diagonales sont...",
    "options": [
      "Égales et de même milieu",
      "Perpendiculaires et de même milieu",
      "Parallèles",
      "Égales et perpendiculaires"
    ],
    "answer": 1,
    "hint": "Losange : ⊥.",
    "expRight": "Perpendiculaires et de même milieu.",
    "expWrong": "Losange : même milieu + perpendiculaires.",
    "testTip": "Losange : ⊥ + même milieu."
  },
  {
    "natureId": "losange",
    "sentence": "Un quadrilatère à quatre côtés de même longueur.",
    "target": "quatre côtés",
    "prompt": "C'est forcément...",
    "options": [
      "Un carré",
      "Un losange",
      "Un rectangle",
      "Un trapèze"
    ],
    "answer": 1,
    "hint": "Critère caractéristique.",
    "expRight": "Un losange, pas forcément un carré.",
    "expWrong": "Quatre côtés égaux : losange. Il manque les angles droits pour le carré.",
    "testTip": "4 côtés égaux : losange."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "ABCD est un rectangle.",
    "target": "rectangle",
    "prompt": "Ses diagonales sont...",
    "options": [
      "Perpendiculaires",
      "De même longueur et de même milieu",
      "Parallèles aux côtés",
      "De longueurs différentes"
    ],
    "answer": 1,
    "hint": "Rectangle : égales.",
    "expRight": "De même longueur et de même milieu.",
    "expWrong": "Rectangle : diagonales égales, même milieu.",
    "testTip": "Rectangle : égales + même milieu."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "ABCD est un carré.",
    "target": "carré",
    "prompt": "Ses diagonales sont...",
    "options": [
      "Égales seulement",
      "Perpendiculaires seulement",
      "Égales, perpendiculaires, de même milieu",
      "Parallèles"
    ],
    "answer": 2,
    "hint": "Rectangle + losange.",
    "expRight": "Égales, perpendiculaires et de même milieu.",
    "expWrong": "Carré : propriétés du rectangle et du losange.",
    "testTip": "Carré : les trois."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "Un trapèze ABCD, bases [AB] et [CD].",
    "target": "trapèze",
    "prompt": "Les côtés [AB] et [CD] sont...",
    "options": [
      "Perpendiculaires",
      "Parallèles",
      "Égaux",
      "Confondus"
    ],
    "answer": 1,
    "hint": "Deux côtés parallèles.",
    "expRight": "Parallèles : grande et petite bases.",
    "expWrong": "Trapèze : deux côtés parallèles.",
    "testTip": "Trapèze : deux côtés //."
  },
  {
    "natureId": "reconnaitre",
    "sentence": "Diagonales perpendiculaires, sans autre information.",
    "target": "perpendiculaires",
    "prompt": "Peut-on affirmer que le quadrilatère est un losange ?",
    "options": [
      "Oui",
      "Non, il faut aussi le même milieu",
      "Oui, si elles sont égales",
      "Non, c'est un rectangle"
    ],
    "answer": 1,
    "hint": "Propriété vraie mais insuffisante.",
    "expRight": "Non : il faut aussi le même milieu.",
    "expWrong": "Perpendiculaires seules ne caractérisent pas le losange.",
    "testTip": "⊥ + même milieu : losange."
  },
  {
    "natureId": "reconnaitre",
    "sentence": "Diagonales de même longueur, sans autre information.",
    "target": "même longueur",
    "prompt": "Peut-on affirmer que le quadrilatère est un rectangle ?",
    "options": [
      "Oui",
      "Non, un trapèze isocèle est un contre-exemple",
      "Oui, si elles se coupent",
      "Non, c'est un losange"
    ],
    "answer": 1,
    "hint": "Le contre-exemple du cours.",
    "expRight": "Non : trapèze isocèle possible.",
    "expWrong": "Il faut un parallélogramme à diagonales égales.",
    "testTip": "Diagonales égales ≠ rectangle."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "Angle au centre de 100°, angle inscrit sur le même arc.",
    "image": "angle-centre-inscrit.svg",
    "imageAlt": "Angle au centre et angle inscrit sur un même arc",
    "target": "Angle au centre",
    "prompt": "L'angle inscrit mesure...",
    "options": [
      "200°",
      "50°",
      "100°",
      "80°"
    ],
    "answer": 1,
    "hint": "Moitié du centre.",
    "expRight": "50°.",
    "expWrong": "Inscrit = moitié de l'angle au centre.",
    "testTip": "Inscrit = 1/2 × centre."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "Angle inscrit de 35°, angle au centre sur le même arc.",
    "image": "angle-centre-inscrit.svg",
    "imageAlt": "Angle au centre et angle inscrit sur un même arc",
    "target": "Angle inscrit",
    "prompt": "L'angle au centre mesure...",
    "options": [
      "35°",
      "70°",
      "17,5°",
      "145°"
    ],
    "answer": 1,
    "hint": "Double de l'inscrit.",
    "expRight": "70°.",
    "expWrong": "Angle au centre = double de l'inscrit.",
    "testTip": "Centre = double de l'inscrit."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "La tangente au cercle en A, centre O.",
    "target": "tangente",
    "prompt": "Elle est perpendiculaire...",
    "options": [
      "À la droite (AB)",
      "Au rayon [OA]",
      "À elle-même",
      "Au diamètre seulement"
    ],
    "answer": 1,
    "hint": "Point de contact.",
    "expRight": "Au rayon [OA].",
    "expWrong": "Tangente ⊥ rayon au point de contact.",
    "testTip": "Tangente ⊥ rayon."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "ABCD parallélogramme, AB = 9 cm, AD = 5 cm.",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "target": "parallélogramme",
    "prompt": "Combien vaut BC ?",
    "options": [
      "9 cm",
      "5 cm",
      "14 cm",
      "4 cm"
    ],
    "answer": 1,
    "hint": "Opposé à AD.",
    "expRight": "BC = AD = 5 cm.",
    "expWrong": "Côtés opposés de même longueur.",
    "testTip": "Opposés égaux."
  },
  {
    "natureId": "losange",
    "sentence": "Losange ABCD, angle BAC = 35°, diagonales en O.",
    "image": "losange.svg",
    "imageAlt": "Losange ABCD et ses diagonales",
    "target": "Losange",
    "prompt": "L'angle ABO mesure...",
    "options": [
      "35°",
      "55°",
      "90°",
      "70°"
    ],
    "answer": 1,
    "hint": "Triangle AOB rectangle en O.",
    "expRight": "180° − 90° − 35° = 55°.",
    "expWrong": "Diagonales perpendiculaires : AOB = 90°, BAO = 35°.",
    "testTip": "Triangle rectangle : angles aigus complémentaires."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "Un rectangle de côtés consécutifs 5 cm et 5 cm.",
    "target": "rectangle",
    "prompt": "C'est...",
    "options": [
      "Un losange seulement",
      "Un carré",
      "Un trapèze",
      "Un parallélogramme quelconque"
    ],
    "answer": 1,
    "hint": "Côtés consécutifs égaux.",
    "expRight": "Un carré.",
    "expWrong": "Rectangle à deux côtés consécutifs égaux : carré.",
    "testTip": "Rectangle + côtés égaux : carré."
  },
  {
    "natureId": "polygones",
    "sentence": "Dans le pentagone ABCDE, le segment [AC].",
    "target": "pentagone",
    "prompt": "[AC] est...",
    "options": [
      "Un côté",
      "Une diagonale",
      "Un rayon",
      "Une médiane"
    ],
    "answer": 1,
    "hint": "Sommets non consécutifs.",
    "expRight": "Une diagonale.",
    "expWrong": "Diagonale : sommets non consécutifs.",
    "testTip": "Diagonale : non consécutifs."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "losange",
    "sentence": "Losange ABCD, BAC = 35°.",
    "image": "losange.svg",
    "imageAlt": "Losange ABCD et ses diagonales",
    "target": "Losange",
    "prompt": "L'angle BAD mesure...",
    "options": [
      "35°",
      "70°",
      "110°",
      "90°"
    ],
    "answer": 1,
    "hint": "Diagonale, axe de symétrie.",
    "expRight": "BAD = 2 × 35° = 70°.",
    "expWrong": "La diagonale [AC] partage l'angle en deux angles égaux ici, BAD = 70°.",
    "testTip": "Losange : BAD = 2 × BAC."
  },
  {
    "natureId": "losange",
    "sentence": "Losange ABCD, ABC = 110°.",
    "target": "Losange",
    "prompt": "Le triangle ABD est isocèle en A, ses angles à la base mesurent...",
    "options": [
      "110°",
      "55°",
      "70°",
      "35°"
    ],
    "answer": 1,
    "hint": "BAD = 70°, puis (180 − 70) ÷ 2.",
    "expRight": "(180° − 70°) ÷ 2 = 55°.",
    "expWrong": "AB = AD, BAD = 70°, angles à la base 55°.",
    "testTip": "Isocèle : (180 − sommet) ÷ 2."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "ABCD parallélogramme, cercle de centre A passant par D, E sur [AB] avec AE = AD.",
    "target": "parallélogramme",
    "prompt": "Le quadrilatère AEFD, avec (EF) // (BC) et F sur [DC], est...",
    "options": [
      "Un rectangle",
      "Un losange",
      "Un trapèze",
      "Un carré"
    ],
    "answer": 1,
    "hint": "Parallélogramme à côtés adjacents égaux.",
    "expRight": "Un losange : parallélogramme avec AE = AD.",
    "expWrong": "Parallélogramme à deux côtés adjacents égaux : losange.",
    "testTip": "Parallélogramme + côtés adjacents égaux : losange."
  },
  {
    "natureId": "reconnaitre",
    "sentence": "Deux cercles de centres A et B se coupent en E et F.",
    "target": "cercles",
    "prompt": "La droite (EF) est...",
    "options": [
      "Parallèle à [AB]",
      "Perpendiculaire à [AB]",
      "Égale à [AB]",
      "La bissectrice de Â"
    ],
    "answer": 1,
    "hint": "E et F à égale distance de A et B.",
    "expRight": "Perpendiculaire à [AB] : (EF) est la médiatrice de [AB].",
    "expWrong": "E et F sont sur la médiatrice de [AB].",
    "testTip": "Égale distance : médiatrice."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "Deux angles inscrits ASB et ARB interceptent le même arc AB.",
    "target": "même arc",
    "prompt": "On a...",
    "options": [
      "ASB = 2 × ARB",
      "ASB = ARB",
      "ASB + ARB = 180°",
      "ASB = 90°"
    ],
    "answer": 1,
    "hint": "Même arc, même mesure.",
    "expRight": "ASB = ARB.",
    "expWrong": "Angles inscrits sur le même arc : égaux.",
    "testTip": "Même arc : inscrits égaux."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "Angle au centre saillant de 120°, grand arc associé.",
    "target": "saillant",
    "prompt": "L'angle au centre rentrant sur le grand arc mesure...",
    "options": [
      "120°",
      "240°",
      "60°",
      "180°"
    ],
    "answer": 1,
    "hint": "Tour complet 360°.",
    "expRight": "360° − 120° = 240°.",
    "expWrong": "Saillant + rentrant = 360°.",
    "testTip": "Petit arc + grand arc : 360°."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "Quadrilatère à diagonales de même milieu et perpendiculaires.",
    "target": "perpendiculaires",
    "prompt": "C'est...",
    "options": [
      "Un rectangle",
      "Un losange",
      "Un trapèze",
      "Un carré forcément"
    ],
    "answer": 1,
    "hint": "Critère du losange.",
    "expRight": "Un losange, pas forcément un carré.",
    "expWrong": "Même milieu + ⊥ : losange.",
    "testTip": "Même milieu + ⊥ : losange."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "Parallélogramme à diagonales de même longueur.",
    "target": "même longueur",
    "prompt": "C'est...",
    "options": [
      "Un losange",
      "Un rectangle",
      "Un trapèze",
      "Un carré forcément"
    ],
    "answer": 1,
    "hint": "Critère du rectangle.",
    "expRight": "Un rectangle, pas forcément un carré.",
    "expWrong": "Parallélogramme + diagonales égales : rectangle.",
    "testTip": "Parallélogramme + égales : rectangle."
  },
  {
    "natureId": "polygones",
    "sentence": "Somme des angles d'un octogone.",
    "target": "octogone",
    "prompt": "Elle vaut...",
    "options": [
      "900°",
      "1080°",
      "720°",
      "1440°"
    ],
    "answer": 1,
    "hint": "(8 − 2) × 180°.",
    "expRight": "6 × 180° = 1080°.",
    "expWrong": "(8 − 2) × 180° = 1080°.",
    "testTip": "(n − 2) × 180°."
  },
  {
    "natureId": "polygones",
    "sentence": "Un polygone régulier du cours, avec le carré et l'hexagone régulier.",
    "target": "régulier",
    "prompt": "Le troisième exemple du cours est...",
    "options": [
      "Le rectangle",
      "Le triangle équilatéral",
      "Le trapèze",
      "Le losange quelconque"
    ],
    "answer": 1,
    "hint": "Convexe, inscriptible, côtés égaux.",
    "expRight": "Le triangle équilatéral.",
    "expWrong": "Exemples du cours : carré, hexagone régulier, triangle équilatéral.",
    "testTip": "Réguliers : carré, hexagone, équilatéral."
  },
  {
    "natureId": "reconnaitre",
    "sentence": "« Les diagonales sont orthogonales » pour reconnaître un losange.",
    "target": "orthogonales",
    "prompt": "Cette propriété est...",
    "options": [
      "Caractéristique",
      "Vraie mais insuffisante",
      "Fausse pour un losange",
      "Suffisante sans le même milieu"
    ],
    "answer": 1,
    "hint": "Nécessaire, pas suffisante.",
    "expRight": "Vraie pour un losange, mais insuffisante.",
    "expWrong": "Il faut aussi le même milieu.",
    "testTip": "Vraie ≠ suffisante."
  },
  {
    "natureId": "reconnaitre",
    "sentence": "Programme de construction d'un octogone régulier.",
    "target": "octogone",
    "prompt": "Un bon point de départ, d'après le cours, est...",
    "options": [
      "Deux diamètres perpendiculaires, puis les bissectrices",
      "Un trapèze",
      "Deux côtés parallèles",
      "Un angle de 35°"
    ],
    "answer": 0,
    "hint": "Diamètres ⊥ puis bissectrices.",
    "expRight": "Deux diamètres perpendiculaires, puis les bissectrices des angles.",
    "expWrong": "Construction du cours pour l'octogone régulier.",
    "testTip": "Octogone : diamètres ⊥ + bissectrices."
  },
  {
    "natureId": "parallelogramme",
    "sentence": "ABCD parallélogramme, diagonales de milieu O, OA = 4 cm.",
    "image": "parallelogramme.svg",
    "imageAlt": "Parallélogramme ABCD et ses diagonales",
    "target": "parallélogramme",
    "prompt": "Combien vaut AC ?",
    "options": [
      "4 cm",
      "8 cm",
      "2 cm",
      "16 cm"
    ],
    "answer": 1,
    "hint": "O milieu de [AC].",
    "expRight": "AC = 2 × OA = 8 cm.",
    "expWrong": "Les diagonales se coupent en leur milieu.",
    "testTip": "Milieu : double."
  },
  {
    "natureId": "losange",
    "sentence": "Deux côtés consécutifs d'un quadrilatère ont même longueur.",
    "target": "consécutifs",
    "prompt": "Peut-on affirmer que c'est un losange ?",
    "options": [
      "Oui",
      "Non, il faut les quatre côtés égaux",
      "Oui, si un angle est droit",
      "Non, c'est un rectangle"
    ],
    "answer": 1,
    "hint": "Deux côtés ne suffisent pas.",
    "expRight": "Non : il faut les quatre côtés de même longueur.",
    "expWrong": "Deux côtés consécutifs égaux ne caractérisent pas le losange.",
    "testTip": "4 côtés égaux : losange."
  },
  {
    "natureId": "angles_cercle",
    "sentence": "Angle inscrit interceptant un demi-cercle, angle au centre plat de 180°.",
    "image": "angle-centre-inscrit.svg",
    "imageAlt": "Angle au centre et angle inscrit sur un même arc",
    "target": "demi-cercle",
    "prompt": "L'angle inscrit mesure...",
    "options": [
      "180°",
      "90°",
      "45°",
      "360°"
    ],
    "answer": 1,
    "hint": "Moitié de 180°.",
    "expRight": "90° : le triangle est rectangle.",
    "expWrong": "Inscrit = moitié de l'angle au centre : 90°.",
    "testTip": "Inscrit = 1/2 × centre."
  },
  {
    "natureId": "rectangle_carre",
    "sentence": "Trapèze isocèle, diagonales de même longueur.",
    "target": "Trapèze isocèle",
    "prompt": "Il sert de contre-exemple à l'affirmation...",
    "options": [
      "Diagonales égales donc losange",
      "Diagonales égales donc rectangle",
      "Diagonales ⊥ donc losange",
      "Côtés égaux donc carré"
    ],
    "answer": 1,
    "hint": "Le contre-exemple du cours.",
    "expRight": "Diagonales égales donc rectangle : faux, trapèze isocèle.",
    "expWrong": "Un contre-exemple suffit à réfuter.",
    "testTip": "Trapèze isocèle : contre-exemple."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function QuestionImage({ image, imageAlt }) {
  if (!image) return null;
  return (
    <div className="flex justify-center">
      <img
        src={`${import.meta.env.BASE_URL}images/${image}`}
        alt={imageAlt || ''}
        loading="lazy"
        className="max-w-full max-h-72 sm:max-h-80 w-auto rounded-2xl border border-[#E7E5E0] object-contain"
      />
    </div>
  );
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('parallélogramme') || n.includes('parallelogramme')) return 'parallelogramme';
  if (n.includes('losange')) return 'losange';
  if (n.includes('rectangle') || n.includes('carré') || n.includes('carre') || n.includes('trapèze')) return 'rectangle_carre';
  if (n.includes('polygone')) return 'polygones';
  if (n.includes('reconna') || n.includes('démontr') || n.includes('demonstr')) return 'reconnaitre';
  if (n.includes('angle') || n.includes('cercle') || n.includes('tangente')) return 'angles_cercle';
  if (n.includes('médiatrice') || n.includes('bissectrice') || n.includes('construction')) return 'constructions';
  if (n.includes('remarquable') || n.includes('médiane') || n.includes('hauteur') || n.includes('centre')) return 'droites_remarquables';
  if (n.includes('isocèle') || n.includes('équilatéral') || n.includes('particulier')) return 'triangles_particuliers';
  if (n.includes('rectangle')) return 'triangle_rectangle';
  if (n.includes('somme') || n.includes('inégalité')) return 'somme_inegalite';
  if (n.includes('base') || n.includes('notation')) return 'bases';
  return topic === 'phrases' ? 'parallelogramme' : 'bases';
}



const LEGACY_STORAGE_KEY = 'geomaitre_zen_v3';
const STORAGE_KEY = 'geomaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'geomaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `TRIANGLES ET DROITES REMARQUABLES (cours de géométrie plane, ISFEC Bretagne — règles exactes) :
- Notations : droite (AB), segment [AB], demi-droite [AB), longueur AB ; droites parallèles //, perpendiculaires ⊥.
- Médiatrice d'un segment : perpendiculaire en son milieu, ensemble des points équidistants des extrémités. Bissectrice : partage l'angle en deux angles égaux, points équidistants des côtés.
- Droites remarquables : médianes et centre de gravité aux 2/3, hauteurs et orthocentre, médiatrices et centre du cercle circonscrit, bissectrices et centre du cercle inscrit.
- Triangles particuliers : isocèle (angles à la base égaux), équilatéral (60°), rectangle (hypoténuse, milieu de l'hypoténuse, Pythagore). Somme des angles 180°, inégalité triangulaire.
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence", et "prompt" doit demander la notion précise, courte. Figures décrites en texte, notation Unicode (Â, °, //, ⊥), jamais de LaTeX.`;

  const phrasesSpec = `QUADRILATÈRES ET ANGLES (cours de géométrie plane — règles exactes) :
- Polygones : diagonale, somme des angles (n − 2) × 180°, polygone régulier, convexe/concave.
- Parallélogramme : côtés opposés parallèles deux à deux, côtés opposés égaux, diagonales de même milieu, angles opposés égaux, angles consécutifs supplémentaires.
- Losange : quatre côtés égaux, diagonales perpendiculaires de même milieu. Rectangle : diagonales égales. Carré : rectangle et losange. Trapèze : une paire de côtés parallèles.
- Reconnaître et démontrer : propriétés caractéristiques, contre-exemple, une mesure ne démontre pas.
- Angles au centre et inscrits : l'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc ; tangente perpendiculaire au rayon au point de contact.
- Pour les questions quadrilatères, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" de classement !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Côtés opposés","options":["Parallèles deux à deux","Une seule paire parallèle"],"answer":0},
    {"label":"Diagonales","options":["De même milieu","Perpendiculaires"],"answer":0}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois, options adaptées à la figure analysée !).
- Pour les questions "axes", mets "target": "" (chaîne vide) et la figure décrite dans "sentence". Notation Unicode (Â, °, //, ⊥), jamais de LaTeX.`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LES TRIANGLES ET DROITES REMARQUABLES.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LES QUADRILATÈRES ET ANGLES (dont 4 questions de type "axes" de classement et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur les triangles et droites remarquables + EXACTEMENT 10 questions sur les quadrilatères et angles (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant de mathématiques expert en géométrie plane. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question de calcul ou de mesure, propose 4 valeurs différentes et demande laquelle est correcte. Évite les cas ambigus : choisis un exemple sans ambiguïté, figure décrite clairement en texte.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur le système orthographique), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'grapheme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Fais un schéma rapide au brouillon.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Un schéma clair évite la plupart des pièges.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Fais un schéma rapide au brouillon.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Refais le schéma et vérifie chaque propriété.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Triangles et droites remarquables',
    subtitle: 'Rappels : médiatrices, centres, triangles particuliers.',
  },
  {
    id: 'phrases',
    title: 'Quadrilatères et angles',
    subtitle: 'Parallélogramme, losange, rectangle, carré, trapèze et angles.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Triangles, quadrilatères et angles mélangés.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Triangles et droites remarquables' : 'Quadrilatères et angles';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                GéoMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Triangles</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Quadrilatères</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Triangles et droites remarquables' : 'Parcours : Quadrilatères et angles'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Rappels : droites remarquables, centres, triangles particuliers.'
                        : 'Quadrilatères, propriétés des diagonales, angles au centre et inscrits.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Triangles' : 'Quadrilatères'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Quadrilatères et angles',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <QuestionImage image={card.image} imageAlt={card.imageAlt} />
              <QuestionImage image={card.image2} imageAlt={card.imageAlt2} />
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Parallélogramme', right: 'diagonales de même milieu' },
  { id: '2', left: 'Losange', right: 'diagonales perpendiculaires' },
  { id: '3', left: 'Rectangle', right: 'diagonales égales' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  <QuestionImage image={sheet.image} imageAlt={sheet.imageAlt} />
                  {sheet.items.map((item, idx) => {
                    const rowKey = `${sheet.id}_${idx}`;
                    const isHidden = hideMode && !revealed[rowKey];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleRow(rowKey)}
                        className={`p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 ${hideMode ? 'cursor-pointer hover:border-indigo-300' : ''}`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-sm text-[#1C1917]">{item.title}</span>
                          <span className="text-xs text-stone-500">{item.desc}</span>
                        </div>
                        {isHidden ? (
                          <div className="mt-2 text-xs text-indigo-600 font-medium">
                            Clique pour révéler la règle et l'exemple...
                          </div>
                        ) : (
                          <div className="mt-2 space-y-1">
                            <div className="text-xs font-mono text-stone-700 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7E5E0]/70">
                              {item.words}
                            </div>
                            <div className="text-xs text-stone-600 italic">Ex : {item.example}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à ton cours de géométrie ({topic === 'natures' ? 'Triangles et droites remarquables' : 'Quadrilatères et angles'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Triangles et droites remarquables', 'text-indigo-600', 'variable')}
          {renderGroup('Triangles particuliers et angles', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div>
                <strong className="text-[#1C1917]">Parallélogramme</strong> : côtés opposés parallèles deux à deux.
              </div>
              <div>
                <strong className="text-[#1C1917]">Losange</strong> : quatre côtés égaux. <strong className="text-[#1C1917]">Rectangle</strong> : quatre angles droits, diagonales égales.
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {PHRASES_COUPLES_OVERVIEW.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs font-medium text-[#1C1917]"
                >
                  <span className="text-right">{c.left}</span>
                  <span className="text-indigo-500 font-bold">↔</span>
                  <span className="text-left">{c.right}</span>
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 text-xs font-medium text-indigo-950">
                <span className="font-semibold">Carré</span>
                <span className="text-indigo-500">·</span>
                <span className="text-stone-600">rectangle et losange à la fois</span>
              </div>
            </div>
          </div>
          {renderGroup('I. Polygones et parallélogrammes', 'text-indigo-600', 'type')}
          {renderGroup('II. Reconnaître, démontrer et angles', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Triangles)'
            : 'Mémo des pièges classiques (Quadrilatères)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables sur les triangles' : 'Les pièges incontournables sur les quadrilatères'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'médiane ou médiatrice, centre de gravité ou orthocentre...'
                  : 'une paire parallèle ne suffit pas, diagonales égales ou perpendiculaires...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Quadrilatères' : 'Triangles'}
                  </span>
                </div>
              )}
              <QuestionImage image={q.image} imageAlt={q.imageAlt} />
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice de géométrie (triangles, quadrilatères, angles), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice de géométrie (triangles, quadrilatères, angles), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de géométrie calme, précis, concis et bienveillant intégré dans la plateforme "GéoMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser la géométrie pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Médiatrice : perpendiculaire au segment en son milieu, points équidistants des extrémités. Bissectrice : partage l'angle en deux, points équidistants des côtés.
- Centres : gravité (médianes, aux 2/3), orthocentre (hauteurs), cercle circonscrit (médiatrices), cercle inscrit (bissectrices).
- Triangles : isocèle, équilatéral 60°, rectangle et Pythagore, somme des angles 180°, inégalité triangulaire.
- Quadrilatères : parallélogramme, losange, rectangle, carré, trapèze ; diagonales de même milieu, égales ou perpendiculaires selon la figure.
- Polygones : somme des angles (n − 2) × 180°. Angle au centre = double de l'angle inscrit sur le même arc. Tangente ⊥ rayon.
- Démontrer : propriétés caractéristiques, contre-exemple, une mesure ne démontre pas. Notation Unicode, jamais de LaTeX.
- Chapitre actif : ${topic === 'natures' ? 'Triangles et droites remarquables' : 'Quadrilatères et angles'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Médiatrice, Losange, Angle inscrit...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant géométrie</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur le système orthographique (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
