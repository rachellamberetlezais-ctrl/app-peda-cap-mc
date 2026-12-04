window.LESSON = {
  "code": "A1S6M1",
  "title": "Aires et devis de carrelage",
  "objectives": [
    "Calculer les aires d’un rectangle, d’un carré et d’un disque.",
    "Convertir les unités de surface et composer ou retrancher des aires.",
    "Prévoir les chutes et chiffrer une commande de cartons entiers."
  ],
  "prerequisites": "Périmètres ; conversions de longueurs ; opérations et pourcentages.",
  "badges": [
    "Architecte des surfaces",
    "Devis maîtrisé",
    "Expert des aménagements"
  ],
  "discovery": [
    {
      "title": "Carrelage de la zone d’eau à Sainte-Clotilde",
      "context": "Le salon « L’Atelier Kréol » rénove sa zone des bacs. Le projet retient un carrelage antidérapant. Deux surfaces sans recouvrement sont à additionner : zone A rectangulaire, 4,20 m × 2,50 m ; zone B en disque de rayon 1,20 m (diamètre 2,40 m). Un carton couvre 1,44 m² et coûte 32,50 € TTC. Prévoir 10 % de chutes. Quelle quantité commander et à quel prix ?",
      "questions": [
        {
          "label": "1 · Dimensions et unités des deux zones",
          "type": "choice",
          "options": [
            "Rectangle : 4,20 m × 2,50 m ; disque : R = 1,20 m",
            "Rectangle : 4,20 m² × 2,50 m² ; disque : R = 2,40 m"
          ],
          "answer": 0
        },
        {
          "label": "2 · Aire de la zone A",
          "type": "number",
          "answer": 10.5,
          "unit": "m²"
        },
        {
          "label": "3 · Aire du disque, au centième",
          "type": "number",
          "answer": 4.52,
          "unit": "m²",
          "round": 2
        },
        {
          "label": "4 · Aire nette, au centième",
          "type": "number",
          "answer": 15.02,
          "unit": "m²",
          "round": 2
        },
        {
          "label": "5 · Surface de commande avec 10 %, au centième",
          "type": "number",
          "answer": 16.53,
          "unit": "m²",
          "round": 2,
          "alternatives": [
            16.52
          ],
          "trainerExplanation": "Sans arrondis intermédiaires : (4,20 × 2,50 + 3,1416 × 1,20²) × 1,10 = 16,5262944 m², soit 16,53 m². En reprenant l’aire nette affichée : 15,02 × 1,10 = 16,522 m², soit 16,52 m². Les deux démarches cohérentes sont acceptées."
        },
        {
          "label": "6a · Quotient de cartons, au centième",
          "type": "number",
          "answer": 11.48,
          "unit": "cartons",
          "round": 2,
          "alternatives": [
            11.47
          ],
          "trainerExplanation": "Quotient au centième : 11,48 avec la précision complète (ou avec 16,53 m²) ; 11,47 avec 16,52 m². Il faut 12 cartons dans les deux cas."
        },
        {
          "label": "6b · Nombre minimal de cartons entiers",
          "type": "number",
          "answer": 12,
          "unit": "cartons"
        },
        {
          "label": "7a · Montant de la commande",
          "type": "number",
          "answer": 390,
          "unit": "€ TTC"
        },
        {
          "label": "7b · Rédige ta conclusion pour la gérante",
          "type": "manual"
        }
      ],
      "figure": "area-discovery",
      "guidance": [
        {
          "title": "Les deux surfaces",
          "text": "Additionner deux zones distinctes, sans compter deux fois une même surface. Utiliser π ≈ 3,1416.",
          "formula": "Zone A : A = L × l ; L = 4,20 m ; l = 2,50 m\nZone B : A = π × R² ; R = 1,20 m ; D = 2R"
        },
        {
          "title": "Majoration et commande",
          "text": "Deux démarches sont acceptées : conserver les valeurs non arrondies pour la suite, ou reprendre l’aire nette arrondie à la question précédente. Garde une méthode cohérente. Seul le nombre de cartons s’arrondit à l’entier supérieur.",
          "formula": "A nette = A rectangle + A disque\nA commande = A nette × 1,10\nN théorique = A commande / 1,44\nCoût = N entier × 32,50 €"
        }
      ]
    }
  ],
  "course": [
    [
      "Aire et unités",
      "Une aire mesure une surface, en m², dm², cm² ou mm². Ne pas la confondre avec un périmètre, qui mesure un contour."
    ],
    [
      "Conversions d’aires",
      "Chaque changement d’unité d’aire vaut un facteur 100 : 1 m² = 100 dm² = 10 000 cm² = 1 000 000 mm² ; 1 cm² = 100 mm² = 0,0001 m²."
    ],
    [
      "Rectangle et carré",
      "Rectangle : A = L × l. Carré : A = c². Convertir les longueurs dans la même unité avant le produit."
    ],
    [
      "Disque et demi-disque",
      "Disque : A = π × R² = π × (D/2)². Demi-disque : A = π × R² / 2. Ici π ≈ 3,1416."
    ],
    [
      "Triangle et trapèze",
      "Triangle : A = b × h / 2, avec la hauteur perpendiculaire à la base. Trapèze : A = (B + b) × h / 2."
    ],
    [
      "Surface composée",
      "Additionner des parties sans recouvrement ; retrancher les ouvertures ou zones non revêtues. Le schéma indique les dimensions, sans remplacer le calcul."
    ],
    [
      "Pertes et cartons",
      "Surface de commande = surface nette × (1 + taux/100). Nombre de cartons = surface de commande / surface d’un carton, arrondi à l’entier supérieur. Coût = nombre entier × prix d’un carton."
    ],
    [
      "Arrondis et tableur",
      "Conserver les valeurs non arrondies dans les calculs intermédiaires ; afficher le résultat au centième lorsque demandé. ARRONDI.SUP(quotient;0) ou PLAFOND(quotient;1) fournit un entier supérieur positif."
    ]
  ],
  "levels": [
    [
      {
        "title": "1.1 · Conversions d’aires",
        "context": "Complète les cinq conversions.",
        "questions": [
          {
            "label": "a · 3,5 m² en dm²",
            "type": "number",
            "answer": 350,
            "unit": "dm²"
          },
          {
            "label": "b · 25 000 cm² en m²",
            "type": "number",
            "answer": 2.5,
            "unit": "m²"
          },
          {
            "label": "c · 4,8 m² en cm²",
            "type": "number",
            "answer": 48000,
            "unit": "cm²"
          },
          {
            "label": "d · 800 dm² en m²",
            "type": "number",
            "answer": 8,
            "unit": "m²"
          },
          {
            "label": "e · 150 cm² en mm²",
            "type": "number",
            "answer": 15000,
            "unit": "mm²"
          }
        ]
      },
      {
        "title": "1.2 · Miroirs rectangulaires",
        "context": "A = L × l. Pour le grand miroir, convertis les centimètres en mètres.",
        "questions": [
          {
            "label": "a · Miroir de 1,40 m × 0,80 m",
            "type": "number",
            "answer": 1.12,
            "unit": "m²"
          },
          {
            "label": "b · Miroir de 2,00 m × 0,65 m",
            "type": "number",
            "answer": 1.3,
            "unit": "m²"
          },
          {
            "label": "c · Grand miroir de 320 cm × 150 cm",
            "type": "number",
            "answer": 4.8,
            "unit": "m²"
          }
        ]
      },
      {
        "title": "1.3 · Tapis carré sous fauteuil",
        "context": "Le tapis de protection a un côté de 1,50 m.",
        "questions": [
          {
            "label": "1 · Formule de l’aire",
            "type": "choice",
            "options": [
              "A = 4c",
              "A = c²",
              "A = 2c"
            ],
            "answer": 1
          },
          {
            "label": "2 · Aire du tapis",
            "type": "number",
            "answer": 2.25,
            "unit": "m²"
          }
        ]
      },
      {
        "title": "1.4 · Miroir circulaire",
        "context": "Rayon R = 0,50 m. Utilise π ≈ 3,1416.",
        "questions": [
          {
            "label": "1 · Formule du disque",
            "type": "choice",
            "options": [
              "A = πR²",
              "A = 2πR",
              "A = πD"
            ],
            "answer": 0
          },
          {
            "label": "2 · Aire au centième",
            "type": "number",
            "answer": 0.79,
            "unit": "m²",
            "round": 2
          }
        ]
      },
      {
        "title": "1.5 · Dalles autour d’un bac",
        "context": "La surface rectangulaire mesure 1,60 m × 0,90 m. Les dalles carrées ont un côté de 30 cm, soit 0,09 m² par dalle. Calcul de surface sans perte de découpe supplémentaire.",
        "questions": [
          {
            "label": "1 · Surface de l’emprise",
            "type": "number",
            "answer": 1.44,
            "unit": "m²"
          },
          {
            "label": "2 · Nombre de dalles par le rapport des aires",
            "type": "number",
            "answer": 16,
            "unit": "dalles"
          }
        ]
      }
    ],
    [
      {
        "title": "2.1 · Rénovation à Saint-Denis",
        "context": "Salon : 8,50 m × 5,20 m. Réserve et toilettes : carré de côté 2,20 m à exclure. Pose et revêtement : 28,00 €/m² net.",
        "questions": [
          {
            "label": "1 · Surface totale",
            "type": "number",
            "answer": 44.2,
            "unit": "m²"
          },
          {
            "label": "2 · Surface à exclure",
            "type": "number",
            "answer": 4.84,
            "unit": "m²"
          },
          {
            "label": "3 · Surface clientèle nette",
            "type": "number",
            "answer": 39.36,
            "unit": "m²"
          },
          {
            "label": "4 · Coût de la rénovation",
            "type": "number",
            "answer": 1102.08,
            "unit": "€"
          }
        ]
      },
      {
        "title": "2.2 · Accès demi-circulaire",
        "context": "Rectangle de 3,60 m × 2,00 m prolongé sans recouvrement par un demi-disque de diamètre 2,00 m, donc de rayon 1,00 m. π ≈ 3,1416. Chaque paquet couvre 1,20 m².",
        "questions": [
          {
            "label": "1 · Aire du rectangle",
            "type": "number",
            "answer": 7.2,
            "unit": "m²"
          },
          {
            "label": "2 · Aire du demi-disque au centième",
            "type": "number",
            "answer": 1.57,
            "unit": "m²",
            "round": 2
          },
          {
            "label": "3 · Aire totale au centième",
            "type": "number",
            "answer": 8.77,
            "unit": "m²",
            "round": 2
          },
          {
            "label": "4 · Nombre entier de paquets",
            "type": "number",
            "answer": 8,
            "unit": "paquets"
          }
        ]
      },
      {
        "title": "2.3 · Crédence en mosaïque",
        "context": "Crédence : longueur 4,50 m, hauteur 0,80 m. Une trappe de 40 cm × 30 cm ne sera pas carrelée.",
        "questions": [
          {
            "label": "1 · Surface brute du mur",
            "type": "number",
            "answer": 3.6,
            "unit": "m²"
          },
          {
            "label": "2 · Surface de la trappe",
            "type": "number",
            "answer": 0.12,
            "unit": "m²"
          },
          {
            "label": "3 · Surface nette de mosaïque",
            "type": "number",
            "answer": 3.48,
            "unit": "m²"
          }
        ]
      },
      {
        "title": "2.4 · Deux formats de carreaux",
        "context": "Surface nette : 12 m². Format A : carrés de 20 cm, soit 0,04 m². Format B : carrés de 60 cm, soit 0,36 m². On compare ici les aires, sans plan de découpe.",
        "questions": [
          {
            "label": "1a · Quotient de carreaux A",
            "type": "number",
            "answer": 300,
            "unit": "carreaux"
          },
          {
            "label": "1b · Quotient théorique B, au centième",
            "type": "number",
            "answer": 33.33,
            "unit": "carreaux",
            "round": 2
          },
          {
            "label": "1c · Entier supérieur pour B",
            "type": "number",
            "answer": 34,
            "unit": "carreaux"
          },
          {
            "label": "2 · Explique l’intérêt d’un nombre réduit de joints pour l’entretien, et les autres critères à vérifier",
            "type": "manual"
          }
        ]
      }
    ],
    [
      {
        "title": "3.1 · Comparer deux devis",
        "context": "Surface réelle : 18,50 m². Réunion Carrelage : matériaux 24,00 + 6,50 €/m² sur la surface majorée de 10 %, puis forfait pose 350 €. Océan Sol Pro : forfait global 48,00 €/m² sur la surface réelle ; la provision de matériaux est comprise dans ce forfait.",
        "questions": [
          {
            "label": "1 · Surface de matériaux avec 10 %",
            "type": "number",
            "answer": 20.35,
            "unit": "m²"
          },
          {
            "label": "2 · Devis Réunion Carrelage",
            "type": "number",
            "answer": 970.68,
            "unit": "€",
            "round": 2
          },
          {
            "label": "3 · Devis Océan Sol Pro",
            "type": "number",
            "answer": 888,
            "unit": "€"
          },
          {
            "label": "4a · Entreprise la plus économique",
            "type": "choice",
            "options": [
              "Réunion Carrelage",
              "Océan Sol Pro"
            ],
            "answer": 1
          },
          {
            "label": "4b · Économie réalisée",
            "type": "number",
            "answer": 82.68,
            "unit": "€",
            "round": 2
          }
        ]
      },
      {
        "title": "3.2 · Podium composé",
        "context": "Trapèze rectangle de bases B = 4,00 m et b = 2,50 m, hauteur h = 2,00 m. Demi-disque accolé sans recouvrement sur la petite base : D = 2,50 m, R = 1,25 m. A trapèze = (B + b) × h / 2. π ≈ 3,1416. Prévoir 12 % de chutes. Conserve les valeurs non arrondies pour la suite.",
        "questions": [
          {
            "label": "1 · Aire du trapèze",
            "type": "number",
            "answer": 6.5,
            "unit": "m²"
          },
          {
            "label": "2 · Demi-disque au centième",
            "type": "number",
            "answer": 2.45,
            "unit": "m²",
            "round": 2
          },
          {
            "label": "3 · Aire totale au centième",
            "type": "number",
            "answer": 8.95,
            "unit": "m²",
            "round": 2
          },
          {
            "label": "4 · Commande avec 12 %, au centième",
            "type": "number",
            "answer": 10.03,
            "unit": "m²",
            "round": 2
          }
        ]
      },
      {
        "title": "3.3 · Tableur du devis",
        "context": "B1 : longueur (m) ; B2 : largeur (m) ; B3 : aire nette ; B4 : pertes en % (ex. 10) ; B5 : aire de commande ; B6 : surface d’un carton ; B7 : nombre entier de cartons.",
        "questions": [
          {
            "label": "1 · Écris la formule de B3",
            "type": "manual"
          },
          {
            "label": "2 · Écris la formule de B5",
            "type": "manual"
          },
          {
            "label": "3 · Écris la formule de B7 avec PLAFOND ou ARRONDI.SUP",
            "type": "manual"
          }
        ]
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation · Métré et devis de la zone d’eau",
    "context": "15–20 minutes · /8 points. Rectangle : L = 3,80 m, l = 2,40 m ; découpe circulaire intérieure non carrelée : R = 0,50 m. π ≈ 3,1416. Prévoir 10 % de chutes. Carton de 1,25 m² à 26,00 € TTC. Conserve les valeurs non arrondies pour les calculs suivants ; affiche au centième lorsque demandé.",
    "questions": [
      {
        "label": "1 · Relève les dimensions",
        "type": "choice",
        "options": [
          "L = 3,80 m ; l = 2,40 m ; R = 0,50 m",
          "L = 3,80 m² ; l = 2,40 m² ; R = 1 m"
        ],
        "answer": 0,
        "points": 1
      },
      {
        "label": "2 · Aire brute du rectangle",
        "type": "number",
        "answer": 9.12,
        "unit": "m²",
        "points": 2
      },
      {
        "label": "3 · Aire de la découpe, au centième",
        "type": "number",
        "answer": 0.79,
        "unit": "m²",
        "round": 2,
        "points": 1.5
      },
      {
        "label": "4 · Aire nette, au centième",
        "type": "number",
        "answer": 8.33,
        "unit": "m²",
        "round": 2,
        "points": 1.5
      },
      {
        "label": "5 · Surface avec 10 %, au centième",
        "type": "number",
        "answer": 9.17,
        "unit": "m²",
        "round": 2,
        "points": 1
      },
      {
        "label": "6a · Nombre minimal de cartons entiers",
        "type": "number",
        "answer": 8,
        "unit": "cartons",
        "points": 0.5
      },
      {
        "label": "6b · Coût total",
        "type": "number",
        "answer": 208,
        "unit": "€ TTC",
        "points": 0.5
      },
      {
        "label": "6c · Rédige ta conclusion professionnelle",
        "type": "manual",
        "points": 0
      }
    ]
  }
};
