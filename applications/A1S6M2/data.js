window.LESSON = {
  "code": "A1S6M2",
  "title": "Volumes et capacité de stockage",
  "objectives": [
    "Calculer le volume d’un pavé droit et d’un cube.",
    "Convertir les unités de volume et de capacité.",
    "Estimer un stockage en distinguant volume théorique, taux de remplissage et rangement géométrique."
  ],
  "prerequisites": "Aire du rectangle et du carré ; unités de longueur ; opérations.",
  "badges": [
    "Volumes maîtrisés",
    "Stock optimisé",
    "Expert du cubage"
  ],
  "discovery": [
    {
      "title": "Stocker les serviettes à Sainte-Clotilde",
      "context": "Au salon « Tendance Kréol », le bac principal a pour dimensions intérieures 60 cm × 40 cm × 35 cm. Le bac cubique d’appoint a une arête de 30 cm. Une serviette pliée occupe en moyenne 2 100 cm³ (2,1 L). Il faut stocker 35 serviettes. Le modèle réserve 15 % du bac principal et permet donc d’en exploiter 85 %. Ce taux est une hypothèse de calcul, pas une norme de conservation du linge.",
      "questions": [
        {
          "label": "1 · Dimensions et unités",
          "type": "choice",
          "options": [
            "Pavé : 60 × 40 × 35 cm ; cube : c = 30 cm",
            "Pavé : 60 × 40 cm² ; cube : c = 30 L"
          ],
          "answer": 0
        },
        {
          "label": "2 · Volume du bac principal",
          "type": "number",
          "answer": 84000,
          "unit": "cm³"
        },
        {
          "label": "3a · Volume du bac principal en dm³",
          "type": "number",
          "answer": 84,
          "unit": "dm³"
        },
        {
          "label": "3b · Volume du bac principal en litres",
          "type": "number",
          "answer": 84,
          "unit": "L"
        },
        {
          "label": "4a · Volume du cube",
          "type": "number",
          "answer": 27000,
          "unit": "cm³"
        },
        {
          "label": "4b · Volume du cube en litres",
          "type": "number",
          "answer": 27,
          "unit": "L"
        },
        {
          "label": "5 · Volume de 35 serviettes",
          "type": "number",
          "answer": 73500,
          "unit": "cm³"
        },
        {
          "label": "6a · Volume exploitable du bac à 85 %",
          "type": "number",
          "answer": 71400,
          "unit": "cm³"
        },
        {
          "label": "6b · Nombre entier de serviettes selon le modèle",
          "type": "number",
          "answer": 34,
          "unit": "serviettes"
        },
        {
          "label": "7a · Le bac principal suffit-il pour les 35 serviettes ?",
          "type": "choice",
          "options": [
            "Oui",
            "Non"
          ],
          "answer": 1
        },
        {
          "label": "7b · Conseille la gérante sur l’utilisation du bac d’appoint",
          "type": "manual"
        }
      ],
      "figure": "volume-discovery",
      "guidance": [
        {
          "title": "Calculer les volumes",
          "text": "Les dimensions sont intérieures et exprimées dans la même unité.",
          "formula": "Pavé droit : V = L × l × h\nCube : V = c³\nBac principal : 60 cm × 40 cm × 35 cm\nBac d’appoint : c = 30 cm"
        },
        {
          "title": "Convertir et comparer",
          "text": "Comparer des volumes dans une même unité. Le calcul par volume donne une capacité théorique ; la forme et l’empilement peuvent la réduire.",
          "formula": "1 dm³ = 1 000 cm³ = 1 L\nV de 35 serviettes = 35 × 2 100 cm³\nV exploitable = V bac × 0,85\nCapacité entière = partie entière de V exploitable / 2 100"
        }
      ]
    }
  ],
  "course": [
    [
      "Volume d’un solide",
      "Le volume mesure un espace occupé ou une contenance intérieure. Le pavé droit a trois dimensions : longueur, largeur et hauteur. L’unité SI est le mètre cube (m³)."
    ],
    [
      "Pavé droit et cube",
      "Pavé droit : V = L × l × h = aire de la base × hauteur. Cube : V = c³. Les trois longueurs doivent être dans la même unité."
    ],
    [
      "Conversions de volumes",
      "Un changement d’unité cubique vaut un facteur 1 000. 1 m³ = 1 000 dm³ = 1 000 000 cm³. 1 dm³ = 1 000 cm³."
    ],
    [
      "Volumes et capacités",
      "1 m³ = 1 000 L ; 1 dm³ = 1 L = 1 000 mL ; 1 cm³ = 1 mL = 0,001 L = 0,1 cL. Pour les capacités : 1 L = 10 dL = 100 cL = 1 000 mL."
    ],
    [
      "Remplissage et entiers",
      "Volume exploitable = volume intérieur × taux/100. Nombre théorique entier = partie entière du volume exploitable / volume unitaire. Pour ranger des objets entiers, arrondir vers le bas."
    ],
    [
      "Limite du rapport des volumes",
      "Le quotient des volumes est une estimation ou une borne supérieure. Il ne garantit pas que les objets entrent : vérifier leurs dimensions et leur disposition. Un volume de liquide en flacon ne donne pas l’encombrement extérieur du flacon."
    ],
    [
      "Rangement par rangées",
      "Dans une orientation fixée, multiplier les trois parties entières : ENT(L/a) × ENT(l/b) × ENT(h/c). Ce résultat décrit ce rangement précis ; ce n’est pas forcément l’optimum de toutes les rotations."
    ],
    [
      "Hauteur inverse et tableur",
      "Aire de base B = L × l, puis h = V/B. Pour des volumes positifs, ENT(quotient) ou ARRONDI.INF(quotient;0) donne l’entier inférieur. Les taux de remplissage du dossier sont des hypothèses pédagogiques."
    ]
  ],
  "levels": [
    [
      {
        "title": "1.1 · Volume et capacité",
        "context": "Complète toutes les équivalences.",
        "questions": [
          {
            "label": "a · 4 dm³ en L",
            "type": "number",
            "answer": 4,
            "unit": "L"
          },
          {
            "label": "b1 · 2 500 cm³ en dm³",
            "type": "number",
            "answer": 2.5,
            "unit": "dm³"
          },
          {
            "label": "b2 · 2 500 cm³ en L",
            "type": "number",
            "answer": 2.5,
            "unit": "L"
          },
          {
            "label": "c1 · 15 L en dm³",
            "type": "number",
            "answer": 15,
            "unit": "dm³"
          },
          {
            "label": "c2 · 15 L en cm³",
            "type": "number",
            "answer": 15000,
            "unit": "cm³"
          },
          {
            "label": "d1 · 0,8 m³ en dm³",
            "type": "number",
            "answer": 800,
            "unit": "dm³"
          },
          {
            "label": "d2 · 0,8 m³ en L",
            "type": "number",
            "answer": 800,
            "unit": "L"
          },
          {
            "label": "e1 · 450 mL en cm³",
            "type": "number",
            "answer": 450,
            "unit": "cm³"
          },
          {
            "label": "e2 · 450 mL en cL",
            "type": "number",
            "answer": 45,
            "unit": "cL"
          }
        ]
      },
      {
        "title": "1.2 · Boîtes en pavés droits",
        "context": "Utilise V = L × l × h.",
        "questions": [
          {
            "label": "a · Bigoudis : 20 × 15 × 10 cm",
            "type": "number",
            "answer": 3000,
            "unit": "cm³"
          },
          {
            "label": "b1 · Carton : 40 × 30 × 25 cm",
            "type": "number",
            "answer": 30000,
            "unit": "cm³"
          },
          {
            "label": "b2 · Même carton en litres",
            "type": "number",
            "answer": 30,
            "unit": "L"
          },
          {
            "label": "c · Coffret : 30 × 20 × 5 cm",
            "type": "number",
            "answer": 3000,
            "unit": "cm³"
          }
        ]
      },
      {
        "title": "1.3 · Bacs cubiques",
        "context": "Utilise V = c³.",
        "questions": [
          {
            "label": "a · Arête 10 cm",
            "type": "number",
            "answer": 1000,
            "unit": "cm³"
          },
          {
            "label": "b · Arête 25 cm",
            "type": "number",
            "answer": 15625,
            "unit": "cm³"
          },
          {
            "label": "c1 · Arête 40 cm",
            "type": "number",
            "answer": 64000,
            "unit": "cm³"
          },
          {
            "label": "c2 · Même cube en dm³",
            "type": "number",
            "answer": 64,
            "unit": "dm³"
          }
        ]
      },
      {
        "title": "1.4 · Contenance d’un bac de trempage",
        "context": "Dimensions intérieures : 30 cm × 20 cm × 15 cm. Le calcul porte sur la contenance, sans consigne de préparation ni d’utilisation d’un désinfectant.",
        "questions": [
          {
            "label": "1 · Volume total",
            "type": "number",
            "answer": 9000,
            "unit": "cm³"
          },
          {
            "label": "2 · Contenance",
            "type": "number",
            "answer": 9,
            "unit": "L"
          },
          {
            "label": "3 · Volume à mi-hauteur",
            "type": "number",
            "answer": 4.5,
            "unit": "L"
          }
        ]
      },
      {
        "title": "1.5 · Boîtes de gants",
        "context": "Carton : 24 000 cm³. Une boîte occupe 1 200 cm³. Calculer la capacité théorique par le rapport des volumes ; les dimensions ne sont pas fournies pour vérifier l’agencement.",
        "questions": [
          {
            "label": "Nombre maximal théorique par volume",
            "type": "number",
            "answer": 20,
            "unit": "boîtes"
          }
        ]
      }
    ],
    [
      {
        "title": "2.1 · Casiers de réserve",
        "context": "4 casiers identiques de 50 × 40 × 30 cm intérieurs. Chaque carton de serviettes mesure 25 × 20 × 15 cm et occupe 7 500 cm³.",
        "questions": [
          {
            "label": "1a · Un casier",
            "type": "number",
            "answer": 60000,
            "unit": "cm³"
          },
          {
            "label": "1b · Un casier en litres",
            "type": "number",
            "answer": 60,
            "unit": "L"
          },
          {
            "label": "2a · Quatre casiers en litres",
            "type": "number",
            "answer": 240,
            "unit": "L"
          },
          {
            "label": "2b · Quatre casiers en m³",
            "type": "number",
            "answer": 0.24,
            "unit": "m³"
          },
          {
            "label": "3 · Cartons dans un casier avec un rangement 2 × 2 × 2",
            "type": "number",
            "answer": 8,
            "unit": "cartons"
          }
        ]
      },
      {
        "title": "2.2 · Réservoir de rinçage",
        "context": "Réservoir rectangulaire : 80 × 50 × 45 cm de hauteur utile. Chaque premier rinçage apporte en moyenne 6 L. Le modèle porte sur la capacité de stockage, sans définir un usage des eaux récupérées.",
        "questions": [
          {
            "label": "1a · Volume",
            "type": "number",
            "answer": 180000,
            "unit": "cm³"
          },
          {
            "label": "1b · Volume en dm³",
            "type": "number",
            "answer": 180,
            "unit": "dm³"
          },
          {
            "label": "1c · Capacité",
            "type": "number",
            "answer": 180,
            "unit": "L"
          },
          {
            "label": "3 · Rinçages complets avant remplissage",
            "type": "number",
            "answer": 30,
            "unit": "rinçages"
          }
        ]
      },
      {
        "title": "2.3 · Hauteur manquante",
        "context": "Bac à peignoirs de base 40 × 25 cm. Contenance voulue : 35 L = 35 000 cm³. B = L × l puis h = V/B.",
        "questions": [
          {
            "label": "1 · Aire de base",
            "type": "number",
            "answer": 1000,
            "unit": "cm²"
          },
          {
            "label": "2 · Hauteur nécessaire",
            "type": "number",
            "answer": 35,
            "unit": "cm"
          },
          {
            "label": "3 · Volume de vérification",
            "type": "number",
            "answer": 35000,
            "unit": "cm³"
          }
        ]
      },
      {
        "title": "2.4 · Comparer deux bacs",
        "context": "A : cube d’arête 35 cm. B : pavé droit 50 × 30 × 28 cm. Même prix. Pour A, donne les litres exacts à trois décimales.",
        "questions": [
          {
            "label": "1a · Volume A",
            "type": "number",
            "answer": 42875,
            "unit": "cm³"
          },
          {
            "label": "1b · Volume A en litres",
            "type": "number",
            "answer": 42.875,
            "unit": "L"
          },
          {
            "label": "2a · Volume B",
            "type": "number",
            "answer": 42000,
            "unit": "cm³"
          },
          {
            "label": "2b · Volume B en litres",
            "type": "number",
            "answer": 42,
            "unit": "L"
          },
          {
            "label": "3 · Plus grand volume intérieur",
            "type": "choice",
            "options": [
              "A : cube",
              "B : pavé droit"
            ],
            "answer": 0
          }
        ]
      }
    ],
    [
      {
        "title": "3.1 · Armoire et rangées de serviettes",
        "context": "60 prestations × 2 serviettes = 120 serviettes. Une serviette modélisée en pavé : 20 × 10 × 8 cm = 1 600 cm³. Armoire : 3 étagères utiles de 90 × 50 × 35 cm. Hypothèse pratique : 75 % de volume exploitable. Pour la question 4, étudier séparément un rangement géométrique idéal fixé : 20 cm en longueur, 10 cm en profondeur, 8 cm en hauteur.",
        "questions": [
          {
            "label": "1a · Volume total des 3 étagères",
            "type": "number",
            "answer": 472500,
            "unit": "cm³"
          },
          {
            "label": "1b · Volume total en litres",
            "type": "number",
            "answer": 472.5,
            "unit": "L"
          },
          {
            "label": "2 · Volume théorique de 120 serviettes",
            "type": "number",
            "answer": 192000,
            "unit": "cm³"
          },
          {
            "label": "3a · Volume exploitable à 75 %",
            "type": "number",
            "answer": 354375,
            "unit": "cm³"
          },
          {
            "label": "3b · Le critère de volume à 75 % est-il satisfait ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "4a · Nombre par rangée en longueur",
            "type": "number",
            "answer": 4,
            "unit": "serviettes"
          },
          {
            "label": "4b · Nombre en profondeur",
            "type": "number",
            "answer": 5,
            "unit": "serviettes"
          },
          {
            "label": "4c · Nombre de couches",
            "type": "number",
            "answer": 4,
            "unit": "couches"
          },
          {
            "label": "4d · Capacité géométrique idéale par étagère",
            "type": "number",
            "answer": 80,
            "unit": "serviettes"
          },
          {
            "label": "4e · Pourquoi les 80 places idéales ne remplacent-elles pas automatiquement la limite pratique de 75 % ?",
            "type": "manual"
          }
        ]
      },
      {
        "title": "3.2 · Meuble composé",
        "context": "Partie basse : 60 × 40 × 25 cm. Partie haute distincte : 40 × 30 × 15 cm. Les volumes s’additionnent sans recouvrement. Pour les flacons : on assimile seulement 400 mL à 400 cm³, en négligeant l’emballage et les vides ; le résultat est une borne théorique et pas une capacité réelle garantie.",
        "questions": [
          {
            "label": "1a · Volume bas",
            "type": "number",
            "answer": 60000,
            "unit": "cm³"
          },
          {
            "label": "1b · Volume bas en litres",
            "type": "number",
            "answer": 60,
            "unit": "L"
          },
          {
            "label": "2a · Volume haut",
            "type": "number",
            "answer": 18000,
            "unit": "cm³"
          },
          {
            "label": "2b · Volume haut en litres",
            "type": "number",
            "answer": 18,
            "unit": "L"
          },
          {
            "label": "3 · Volume total",
            "type": "number",
            "answer": 78,
            "unit": "L"
          },
          {
            "label": "4 · Quotient maximal théorique de flacons de 400 mL",
            "type": "number",
            "answer": 150,
            "unit": "flacons"
          }
        ]
      },
      {
        "title": "3.3 · Tableur de cubage",
        "context": "B1 : L en cm ; B2 : largeur en cm ; B3 : h en cm ; B4 : volume en cm³ ; B5 : litres ; B6 : volume d’un article en cm³ ; B7 : capacité entière théorique.",
        "questions": [
          {
            "label": "1 · Écris la formule de B4",
            "type": "manual"
          },
          {
            "label": "2 · Écris la formule de B5",
            "type": "manual"
          },
          {
            "label": "3 · Écris la formule de B7 avec ENT ou ARRONDI.INF",
            "type": "manual"
          }
        ]
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation · Bac de stockage de serviettes",
    "context": "15–20 minutes · /8 points. Bac en pavé droit : dimensions intérieures L = 70 cm, l = 45 cm, h = 40 cm. Une serviette occupe en moyenne 2 500 cm³. Le modèle pratique exploite 80 % du volume. Les capacités obtenues restent des estimations selon les hypothèses de volume du dossier.",
    "questions": [
      {
        "label": "1 · Dimensions et formule",
        "type": "choice",
        "options": [
          "70 cm × 45 cm × 40 cm ; V = L × l × h",
          "70 cm × 45 cm × 40 cm ; V = 2(L + l + h)",
          "70 cm² × 45 cm² × 40 cm² ; V = L × l × h"
        ],
        "answer": 0,
        "points": 1.5
      },
      {
        "label": "2 · Volume intérieur total",
        "type": "number",
        "answer": 126000,
        "unit": "cm³",
        "points": 2
      },
      {
        "label": "3a · Volume en dm³",
        "type": "number",
        "answer": 126,
        "unit": "dm³",
        "points": 0.75
      },
      {
        "label": "3b · Capacité en litres",
        "type": "number",
        "answer": 126,
        "unit": "L",
        "points": 0.75
      },
      {
        "label": "4a · Quotient théorique",
        "type": "number",
        "answer": 50.4,
        "unit": "serviettes",
        "points": 1
      },
      {
        "label": "4b · Nombre entier maximal théorique",
        "type": "number",
        "answer": 50,
        "unit": "serviettes",
        "points": 1
      },
      {
        "label": "5a · Nombre conseillé à 80 % du volume",
        "type": "number",
        "answer": 40,
        "unit": "serviettes",
        "points": 0.5
      },
      {
        "label": "5b · Rédige ta conclusion pour l’équipe du salon",
        "type": "manual",
        "points": 0.5
      }
    ]
  }
};
