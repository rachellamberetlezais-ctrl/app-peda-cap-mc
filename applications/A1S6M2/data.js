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
      "context": "Au salon « Tendance Kréol », à Sainte-Clotilde, la gérante souhaite ranger 35 serviettes propres et pliées dans des bacs de stockage. Elle te demande de vérifier si le bac principal suffit et, si nécessaire, de proposer une utilisation du bac d’appoint.\n\nLe bac principal a la forme d’un pavé droit. Ses dimensions intérieures sont : longueur 60 cm, largeur 40 cm et hauteur 35 cm. Le bac d’appoint est un cube dont chaque arête mesure 30 cm. Une serviette pliée occupe en moyenne 2 100 cm³, soit 2,1 L.\n\nPour cet exercice, on considère que seuls 85 % du volume du bac principal peuvent être utilisés : les 15 % restants sont laissés libres. Il s’agit d’une hypothèse de calcul et non d’une règle professionnelle de conservation du linge.\n\nCalcule les volumes des bacs, puis compare le volume nécessaire aux 35 serviettes avec le volume réellement exploitable du bac principal. Le calcul par volume reste une estimation : il faudra aussi vérifier la forme des serviettes et leur disposition.",
      "questions": [
        {
          "label": "1 · Dimensions et unités",
          "type": "choice",
          "options": [
            "Pavé : 60 × 40 × 35 cm ; cube : c = 30 cm",
            "Pavé : 60 × 40 cm² ; cube : c = 30 L"
          ],
          "answer": 0,
          "instruction": "Choisis la proposition qui reprend correctement les dimensions des deux bacs. Vérifie que les dimensions d’un solide sont bien des longueurs exprimées en centimètres."
        },
        {
          "label": "2 · Volume du bac principal",
          "type": "number",
          "answer": 84000,
          "unit": "cm³",
          "instruction": "Calcule le volume intérieur du bac principal en multipliant sa longueur, sa largeur et sa hauteur. Saisis ton résultat en cm³."
        },
        {
          "label": "3a · Volume du bac principal en dm³",
          "type": "number",
          "answer": 84,
          "unit": "dm³",
          "instruction": "Reprends le volume du bac principal obtenu à la question 2 et convertis-le en dm³. Utilise l’équivalence 1 dm³ = 1 000 cm³."
        },
        {
          "label": "3b · Volume du bac principal en litres",
          "type": "number",
          "answer": 84,
          "unit": "L",
          "instruction": "Exprime maintenant la contenance du bac principal en litres. Appuie-toi sur le résultat en dm³ et sur l’équivalence 1 dm³ = 1 L."
        },
        {
          "label": "4a · Volume du cube",
          "type": "number",
          "answer": 27000,
          "unit": "cm³",
          "instruction": "Calcule le volume du bac d’appoint cubique à partir de son arête de 30 cm. Donne le résultat en cm³."
        },
        {
          "label": "4b · Volume du cube en litres",
          "type": "number",
          "answer": 27,
          "unit": "L",
          "instruction": "Convertis le volume du bac d’appoint en litres. Utilise le résultat de la question 4a."
        },
        {
          "label": "5 · Volume de 35 serviettes",
          "type": "number",
          "answer": 73500,
          "unit": "cm³",
          "instruction": "Chaque serviette occupe 2 100 cm³. Calcule le volume nécessaire pour ranger les 35 serviettes. Donne le résultat en cm³."
        },
        {
          "label": "6a · Volume exploitable du bac à 85 %",
          "type": "number",
          "answer": 71400,
          "unit": "cm³",
          "instruction": "Calcule 85 % du volume intérieur du bac principal. Ce résultat représente le volume disponible pour les serviettes dans le modèle de l’exercice. Exprime-le en cm³."
        },
        {
          "label": "6b · Nombre entier de serviettes selon le modèle",
          "type": "number",
          "answer": 34,
          "unit": "serviettes",
          "instruction": "Divise le volume exploitable obtenu en 6a par le volume d’une serviette. Indique combien de serviettes entières le bac principal peut contenir selon ce calcul. Si le quotient n’est pas entier, garde l’entier inférieur."
        },
        {
          "label": "7a · Le bac principal suffit-il pour les 35 serviettes ?",
          "type": "choice",
          "options": [
            "Oui",
            "Non"
          ],
          "answer": 1,
          "instruction": "Compare la capacité trouvée en 6b avec les 35 serviettes à ranger. Sélectionne « Oui » si le bac principal peut toutes les recevoir selon le modèle, ou « Non » dans le cas contraire."
        },
        {
          "label": "7b · Conseille la gérante sur l’utilisation du bac d’appoint",
          "type": "manual",
          "instruction": "Rédige un conseil à la gérante : indique si le bac principal suffit, puis explique comment le bac d’appoint peut être utilisé pour les serviettes restantes. Appuie ta proposition sur tes calculs et rappelle qu’il faut vérifier le rangement réel."
        }
      ],
      "figure": "volume-discovery",
      "guidance": [
        {
          "title": "Calculer les volumes",
          "text": "Pour calculer une contenance, utilise les dimensions intérieures du bac. Avant de multiplier les trois longueurs, vérifie qu’elles sont toutes exprimées dans la même unité.",
          "formula": "Pavé droit : V = L × l × h\nCube : V = c³\nBac principal : 60 cm × 40 cm × 35 cm\nBac d’appoint : c = 30 cm"
        },
        {
          "title": "Convertir et comparer",
          "text": "Avant une comparaison, exprime les deux volumes dans la même unité. Pour passer d’un volume disponible à un nombre de serviettes, divise par le volume d’une serviette, puis garde uniquement le nombre entier de serviettes qui peuvent entrer. La forme des objets et leur empilement doivent aussi être vérifiés.",
          "formula": "1 dm³ = 1 000 cm³ = 1 L\nVolume nécessaire = nombre de serviettes × volume d’une serviette\nV exploitable = V du bac × 85 / 100\nNombre de serviettes = partie entière du quotient (V exploitable / 2 100)"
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
        "context": "Les contenances des bacs et des produits du salon peuvent être indiquées dans des unités différentes. Pour les comparer, il faut savoir passer des unités de volume (m³, dm³, cm³) aux unités de capacité (L, cL, mL).\n\nPour chaque question, conserve la même quantité et exprime-la dans l’unité demandée. Saisis uniquement la valeur numérique : l’unité figure à côté du champ de réponse.",
        "questions": [
          {
            "label": "a · 4 dm³ en L",
            "type": "number",
            "answer": 4,
            "unit": "L",
            "instruction": "Convertis 4 dm³ en litres."
          },
          {
            "label": "b1 · 2 500 cm³ en dm³",
            "type": "number",
            "answer": 2.5,
            "unit": "dm³",
            "instruction": "Convertis 2 500 cm³ en dm³."
          },
          {
            "label": "b2 · 2 500 cm³ en L",
            "type": "number",
            "answer": 2.5,
            "unit": "L",
            "instruction": "Exprime également 2 500 cm³ en litres."
          },
          {
            "label": "c1 · 15 L en dm³",
            "type": "number",
            "answer": 15,
            "unit": "dm³",
            "instruction": "Convertis 15 L en dm³."
          },
          {
            "label": "c2 · 15 L en cm³",
            "type": "number",
            "answer": 15000,
            "unit": "cm³",
            "instruction": "Exprime ces mêmes 15 L en cm³."
          },
          {
            "label": "d1 · 0,8 m³ en dm³",
            "type": "number",
            "answer": 800,
            "unit": "dm³",
            "instruction": "Convertis 0,8 m³ en dm³."
          },
          {
            "label": "d2 · 0,8 m³ en L",
            "type": "number",
            "answer": 800,
            "unit": "L",
            "instruction": "Exprime également 0,8 m³ en litres."
          },
          {
            "label": "e1 · 450 mL en cm³",
            "type": "number",
            "answer": 450,
            "unit": "cm³",
            "instruction": "Convertis 450 mL en cm³."
          },
          {
            "label": "e2 · 450 mL en cL",
            "type": "number",
            "answer": 45,
            "unit": "cL",
            "instruction": "Exprime ces mêmes 450 mL en centilitres."
          }
        ]
      },
      {
        "title": "1.2 · Boîtes en pavés droits",
        "context": "L’équipe du salon souhaite connaître le volume de trois emballages assimilés à des pavés droits : une boîte de bigoudis de 20 cm de longueur, 15 cm de largeur et 10 cm de hauteur ; un carton d’oxydants de 40 cm × 30 cm × 25 cm ; un coffret de ciseaux et de rasoirs de 30 cm × 20 cm × 5 cm.\n\nPour chaque objet, utilise V = L × l × h. Les dimensions sont toutes en centimètres : le produit donne donc un volume en cm³. Pour le carton d’oxydants, une conversion en litres est aussi demandée.",
        "questions": [
          {
            "label": "a · Bigoudis : 20 × 15 × 10 cm",
            "type": "number",
            "answer": 3000,
            "unit": "cm³",
            "instruction": "Calcule le volume de la boîte de bigoudis de 20 cm × 15 cm × 10 cm. Exprime le résultat en cm³."
          },
          {
            "label": "b1 · Carton : 40 × 30 × 25 cm",
            "type": "number",
            "answer": 30000,
            "unit": "cm³",
            "instruction": "Calcule le volume du carton d’oxydants de 40 cm × 30 cm × 25 cm. Exprime le résultat en cm³."
          },
          {
            "label": "b2 · Même carton en litres",
            "type": "number",
            "answer": 30,
            "unit": "L",
            "instruction": "Convertis en litres le volume du carton d’oxydants obtenu à la question b1."
          },
          {
            "label": "c · Coffret : 30 × 20 × 5 cm",
            "type": "number",
            "answer": 3000,
            "unit": "cm³",
            "instruction": "Calcule le volume du coffret de ciseaux et de rasoirs de 30 cm × 20 cm × 5 cm. Exprime le résultat en cm³."
          }
        ]
      },
      {
        "title": "1.3 · Bacs cubiques",
        "context": "Le salon compare trois modèles de bacs cubiques pour organiser son rangement. Dans un cube, la longueur, la largeur et la hauteur sont égales : cette longueur commune s’appelle l’arête, notée c.\n\nLes trois modèles ont des arêtes de 10 cm, 25 cm et 40 cm. Calcule leur volume avec V = c × c × c = c³. Pour le troisième modèle, exprime aussi le résultat en dm³.",
        "questions": [
          {
            "label": "a · Arête 10 cm",
            "type": "number",
            "answer": 1000,
            "unit": "cm³",
            "instruction": "Calcule le volume du bac cubique dont l’arête mesure 10 cm. Exprime le résultat en cm³."
          },
          {
            "label": "b · Arête 25 cm",
            "type": "number",
            "answer": 15625,
            "unit": "cm³",
            "instruction": "Calcule le volume du bac cubique dont l’arête mesure 25 cm. Exprime le résultat en cm³."
          },
          {
            "label": "c1 · Arête 40 cm",
            "type": "number",
            "answer": 64000,
            "unit": "cm³",
            "instruction": "Calcule le volume du bac cubique dont l’arête mesure 40 cm. Exprime le résultat en cm³."
          },
          {
            "label": "c2 · Même cube en dm³",
            "type": "number",
            "answer": 64,
            "unit": "dm³",
            "instruction": "Convertis en dm³ le volume du bac d’arête 40 cm obtenu à la question c1."
          }
        ]
      },
      {
        "title": "1.4 · Contenance d’un bac de trempage",
        "context": "Le salon dispose d’un bac de trempage en forme de pavé droit. Ses dimensions intérieures sont : longueur 30 cm, largeur 20 cm et hauteur 15 cm. L’équipe souhaite connaître sa contenance totale et le volume correspondant à un remplissage jusqu’à la moitié de sa hauteur.\n\nCalcule d’abord le volume intérieur, puis convertis-le en litres. La base du bac étant constante, un remplissage à mi-hauteur correspond à la moitié du volume total. L’exercice porte uniquement sur la contenance du bac ; il ne donne pas de protocole de préparation ou d’utilisation d’un désinfectant.",
        "questions": [
          {
            "label": "1 · Volume total",
            "type": "number",
            "answer": 9000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur total du bac de 30 cm × 20 cm × 15 cm. Donne le résultat en cm³."
          },
          {
            "label": "2 · Contenance",
            "type": "number",
            "answer": 9,
            "unit": "L",
            "instruction": "Convertis le volume intérieur total en litres pour connaître la contenance du bac."
          },
          {
            "label": "3 · Volume à mi-hauteur",
            "type": "number",
            "answer": 4.5,
            "unit": "L",
            "instruction": "Détermine le volume de liquide contenu dans le bac lorsqu’il est rempli jusqu’à la moitié de sa hauteur. Exprime le résultat en litres."
          }
        ]
      },
      {
        "title": "1.5 · Boîtes de gants",
        "context": "Le salon reçoit des boîtes de gants et souhaite estimer combien peuvent être placées dans un carton de livraison. Le carton offre un volume de 24 000 cm³ et chaque boîte occupe 1 200 cm³.\n\nDivise le volume du carton par celui d’une boîte pour obtenir une capacité théorique. Les dimensions des boîtes et du carton ne sont pas fournies : ce calcul ne permet donc pas de garantir qu’elles s’agenceront réellement sans espace perdu.",
        "questions": [
          {
            "label": "Nombre maximal théorique par volume",
            "type": "number",
            "answer": 20,
            "unit": "boîtes",
            "instruction": "Calcule le nombre maximal théorique de boîtes de gants d’après le rapport des volumes. Indique un nombre entier de boîtes."
          }
        ]
      }
    ],
    [
      {
        "title": "2.1 · Casiers de réserve",
        "context": "Pour organiser sa réserve, le salon utilise quatre casiers identiques. Chaque casier a pour dimensions intérieures : longueur 50 cm, largeur 40 cm et hauteur 30 cm. Les cartons de serviettes à ranger mesurent chacun 25 cm × 20 cm × 15 cm, soit un volume de 7 500 cm³.\n\nCalcule la contenance d’un casier, puis celle des quatre casiers réunis. Vérifie ensuite le nombre de cartons pouvant entrer dans un casier avec l’orientation suivante : 25 cm dans la longueur, 20 cm dans la largeur et 15 cm dans la hauteur.",
        "questions": [
          {
            "label": "1a · Un casier",
            "type": "number",
            "answer": 60000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur d’un seul casier de 50 cm × 40 cm × 30 cm. Donne le résultat en cm³."
          },
          {
            "label": "1b · Un casier en litres",
            "type": "number",
            "answer": 60,
            "unit": "L",
            "instruction": "Convertis en litres le volume d’un casier obtenu à la question 1a."
          },
          {
            "label": "2a · Quatre casiers en litres",
            "type": "number",
            "answer": 240,
            "unit": "L",
            "instruction": "Calcule la contenance totale des quatre casiers identiques. Exprime le résultat en litres."
          },
          {
            "label": "2b · Quatre casiers en m³",
            "type": "number",
            "answer": 0.24,
            "unit": "m³",
            "instruction": "Convertis en m³ la contenance totale des quatre casiers."
          },
          {
            "label": "3 · Cartons dans un casier avec un rangement 2 × 2 × 2",
            "type": "number",
            "answer": 8,
            "unit": "cartons",
            "instruction": "Dans l’orientation indiquée, on peut placer 2 cartons en longueur, 2 en largeur et 2 en hauteur. Calcule le nombre total de cartons dans un seul casier."
          }
        ]
      },
      {
        "title": "2.2 · Réservoir de rinçage",
        "context": "Dans une démarche d’économie de ressources, le salon étudie la capacité d’un réservoir destiné à recueillir les eaux d’un premier rinçage. Ce réservoir est assimilé à un pavé droit : longueur intérieure 80 cm, largeur intérieure 50 cm et hauteur utile 45 cm. Il est vide au départ. Chaque premier rinçage y apporte en moyenne 6 L d’eau.\n\nCalcule la capacité du réservoir, puis le nombre de rinçages complets dont il peut recevoir l’eau sans déborder. On suppose que le réservoir n’est pas vidé entre les rinçages. L’exercice étudie uniquement un volume de stockage et ne définit pas une réutilisation de cette eau.",
        "questions": [
          {
            "label": "1a · Volume",
            "type": "number",
            "answer": 180000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur utilisable du réservoir de 80 cm × 50 cm × 45 cm. Donne le résultat en cm³."
          },
          {
            "label": "1b · Volume en dm³",
            "type": "number",
            "answer": 180,
            "unit": "dm³",
            "instruction": "Convertis le volume du réservoir en dm³."
          },
          {
            "label": "1c · Capacité",
            "type": "number",
            "answer": 180,
            "unit": "L",
            "instruction": "Exprime la capacité du réservoir en litres à partir du résultat précédent."
          },
          {
            "label": "3 · Rinçages complets avant remplissage",
            "type": "number",
            "answer": 30,
            "unit": "rinçages",
            "instruction": "Chaque rinçage apporte 6 L. Calcule combien de rinçages complets le réservoir peut recevoir sans déborder. Si nécessaire, garde l’entier inférieur."
          }
        ]
      },
      {
        "title": "2.3 · Hauteur manquante",
        "context": "Une coiffeuse souhaite fabriquer un bac sur mesure pour ranger des peignoirs pliés. La base intérieure du bac est un rectangle de longueur 40 cm et de largeur 25 cm. Elle veut obtenir une contenance de 35 L, soit 35 000 cm³, mais ne connaît pas la hauteur à prévoir.\n\nCalcule d’abord l’aire de la base B = L × l. Utilise ensuite la relation V = B × h pour trouver h = V / B. Termine par une vérification du volume à partir des trois dimensions.",
        "questions": [
          {
            "label": "1 · Aire de base",
            "type": "number",
            "answer": 1000,
            "unit": "cm²",
            "instruction": "Calcule l’aire de la base rectangulaire du bac, de 40 cm × 25 cm. Attention : une aire s’exprime ici en cm²."
          },
          {
            "label": "2 · Hauteur nécessaire",
            "type": "number",
            "answer": 35,
            "unit": "cm",
            "instruction": "Divise le volume souhaité, 35 000 cm³, par l’aire de la base trouvée à la question 1. Indique la hauteur intérieure nécessaire, en cm."
          },
          {
            "label": "3 · Volume de vérification",
            "type": "number",
            "answer": 35000,
            "unit": "cm³",
            "instruction": "Vérifie ta hauteur en recalculant le volume du bac avec V = L × l × h. Exprime le résultat en cm³."
          }
        ]
      },
      {
        "title": "2.4 · Comparer deux bacs",
        "context": "La gérante hésite entre deux bacs vendus au même prix. Le modèle A est un cube dont l’arête intérieure mesure 35 cm. Le modèle B est un pavé droit de dimensions intérieures 50 cm de longueur, 30 cm de largeur et 28 cm de hauteur.\n\nCalcule le volume de chaque modèle en cm³, puis convertis-le en litres pour les comparer. Pour le modèle A, conserve les trois chiffres après la virgule : ils font partie de la valeur exacte. Le choix demandé porte uniquement sur le volume intérieur, pas sur l’encombrement au sol ni sur la facilité de rangement.",
        "questions": [
          {
            "label": "1a · Volume A",
            "type": "number",
            "answer": 42875,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur du modèle A, un cube d’arête 35 cm. Donne le résultat en cm³."
          },
          {
            "label": "1b · Volume A en litres",
            "type": "number",
            "answer": 42.875,
            "unit": "L",
            "instruction": "Convertis le volume du modèle A en litres. Donne la valeur exacte avec trois chiffres après la virgule."
          },
          {
            "label": "2a · Volume B",
            "type": "number",
            "answer": 42000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur du modèle B de 50 cm × 30 cm × 28 cm. Donne le résultat en cm³."
          },
          {
            "label": "2b · Volume B en litres",
            "type": "number",
            "answer": 42,
            "unit": "L",
            "instruction": "Convertis le volume du modèle B en litres."
          },
          {
            "label": "3 · Plus grand volume intérieur",
            "type": "choice",
            "options": [
              "A : cube",
              "B : pavé droit"
            ],
            "answer": 0,
            "instruction": "Compare les deux contenances exprimées en litres. Sélectionne le modèle qui offre le plus grand volume intérieur."
          }
        ]
      }
    ],
    [
      {
        "title": "3.1 · Armoire et rangées de serviettes",
        "context": "Un salon de coiffure à Saint-Gilles réalise en moyenne 60 prestations par jour. Chaque prestation nécessite 2 serviettes propres, soit un besoin quotidien de 120 serviettes. Pour les calculs, une serviette roulée et compressée est assimilée à un pavé droit de 20 cm × 10 cm × 8 cm ; elle occupe donc 1 600 cm³.\n\nL’armoire de buanderie comporte trois espaces de rangement identiques, un par étagère. Chacun offre une longueur utile de 90 cm, une profondeur de 50 cm et une hauteur de 35 cm.\n\nQuestions 1 à 3 : vérifie si le besoin quotidien peut être stocké en ne comptant que 75 % du volume total de l’armoire comme exploitable. Les 25 % restants représentent une réserve de place dans le modèle de l’exercice.\n\nQuestion 4 : étudie séparément un rangement géométrique idéal sur UNE étagère. Place les serviettes avec 20 cm dans la longueur, 10 cm dans la profondeur et 8 cm dans la hauteur. Ce second calcul décrit un agencement précis ; il ne remplace pas la contrainte pratique de 75 %.",
        "questions": [
          {
            "label": "1a · Volume total des 3 étagères",
            "type": "number",
            "answer": 472500,
            "unit": "cm³",
            "instruction": "Calcule le volume d’un espace de rangement de 90 cm × 50 cm × 35 cm, puis multiplie-le par 3 pour obtenir le volume total de l’armoire. Donne le résultat en cm³."
          },
          {
            "label": "1b · Volume total en litres",
            "type": "number",
            "answer": 472.5,
            "unit": "L",
            "instruction": "Convertis en litres le volume total des trois espaces de rangement."
          },
          {
            "label": "2 · Volume théorique de 120 serviettes",
            "type": "number",
            "answer": 192000,
            "unit": "cm³",
            "instruction": "Calcule le volume occupé par les 120 serviettes nécessaires pour une journée, à raison de 1 600 cm³ par serviette. Exprime le résultat en cm³."
          },
          {
            "label": "3a · Volume exploitable à 75 %",
            "type": "number",
            "answer": 354375,
            "unit": "cm³",
            "instruction": "Calcule 75 % du volume total de l’armoire obtenu à la question 1a. Ce résultat est le volume exploitable selon l’hypothèse pratique. Donne-le en cm³."
          },
          {
            "label": "3b · Le critère de volume à 75 % est-il satisfait ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0,
            "instruction": "Compare le volume nécessaire aux 120 serviettes avec le volume exploitable trouvé en 3a. Le volume disponible est-il suffisant selon ce critère ?"
          },
          {
            "label": "4a · Nombre par rangée en longueur",
            "type": "number",
            "answer": 4,
            "unit": "serviettes",
            "instruction": "Sur UNE étagère, détermine combien de serviettes entières de 20 cm peuvent être placées le long des 90 cm disponibles. Garde l’entier inférieur du quotient."
          },
          {
            "label": "4b · Nombre en profondeur",
            "type": "number",
            "answer": 5,
            "unit": "serviettes",
            "instruction": "Détermine combien de serviettes entières de 10 cm peuvent être placées dans les 50 cm de profondeur de cette même étagère."
          },
          {
            "label": "4c · Nombre de couches",
            "type": "number",
            "answer": 4,
            "unit": "couches",
            "instruction": "Détermine combien de couches complètes de 8 cm de hauteur peuvent être empilées dans les 35 cm disponibles. Garde l’entier inférieur du quotient."
          },
          {
            "label": "4d · Capacité géométrique idéale par étagère",
            "type": "number",
            "answer": 80,
            "unit": "serviettes",
            "instruction": "Multiplie les nombres obtenus en 4a, 4b et 4c pour calculer la capacité géométrique idéale d’UNE étagère dans cette orientation."
          },
          {
            "label": "4e · Pourquoi les 80 places idéales ne remplacent-elles pas automatiquement la limite pratique de 75 % ?",
            "type": "manual",
            "instruction": "Explique pourquoi le nombre de places géométriques obtenu en 4d ne suffit pas, à lui seul, à respecter la limite pratique de 75 %. Distingue la place nécessaire aux objets et la réserve de volume imposée par le modèle."
          }
        ]
      },
      {
        "title": "3.2 · Meuble composé",
        "context": "Le salon utilise un meuble de rangement composé de deux compartiments distincts qui ne se recouvrent pas. Le compartiment inférieur mesure intérieurement 60 cm de longueur, 40 cm de largeur et 25 cm de hauteur. Le compartiment supérieur mesure 40 cm × 30 cm × 15 cm.\n\nCalcule le volume de chaque compartiment, puis additionne les deux volumes pour obtenir la contenance totale du meuble.\n\nPour la question 4, utilise UNIQUEMENT le compartiment inférieur. On souhaite y estimer le nombre de flacons de 400 mL. Pour simplifier, on assimile le volume occupé par chaque flacon à 400 cm³, en négligeant l’emballage et les espaces entre les flacons. Le résultat est une capacité théorique : la contenance du liquide ne donne pas les dimensions extérieures du flacon.",
        "questions": [
          {
            "label": "1a · Volume bas",
            "type": "number",
            "answer": 60000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur du compartiment inférieur de 60 cm × 40 cm × 25 cm. Exprime le résultat en cm³."
          },
          {
            "label": "1b · Volume bas en litres",
            "type": "number",
            "answer": 60,
            "unit": "L",
            "instruction": "Convertis le volume du compartiment inférieur en litres."
          },
          {
            "label": "2a · Volume haut",
            "type": "number",
            "answer": 18000,
            "unit": "cm³",
            "instruction": "Calcule le volume intérieur du compartiment supérieur de 40 cm × 30 cm × 15 cm. Exprime le résultat en cm³."
          },
          {
            "label": "2b · Volume haut en litres",
            "type": "number",
            "answer": 18,
            "unit": "L",
            "instruction": "Convertis le volume du compartiment supérieur en litres."
          },
          {
            "label": "3 · Volume total",
            "type": "number",
            "answer": 78,
            "unit": "L",
            "instruction": "Additionne les contenances des deux compartiments pour obtenir le volume intérieur total du meuble. Donne le résultat en litres."
          },
          {
            "label": "4 · Quotient maximal théorique de flacons de 400 mL",
            "type": "number",
            "answer": 150,
            "unit": "flacons",
            "instruction": "Reprends seulement le volume du compartiment inférieur trouvé en 1a. Divise-le par 400 cm³ pour estimer le nombre maximal théorique de flacons de 400 mL. Indique un nombre entier de flacons."
          }
        ]
      },
      {
        "title": "3.3 · Tableur de cubage",
        "context": "Pour comparer plusieurs bacs de rangement, la gérante prépare une feuille de calcul. Elle souhaite que le tableur calcule automatiquement le volume d’un bac et estime le nombre d’articles qu’il peut contenir.\n\nOrganisation de la feuille :\nB1 : longueur intérieure du bac, en cm ;\nB2 : largeur intérieure, en cm ;\nB3 : hauteur intérieure, en cm ;\nB4 : volume intérieur calculé, en cm³ ;\nB5 : ce même volume converti en litres ;\nB6 : volume occupé par un article, en cm³ ;\nB7 : nombre entier théorique d’articles.\n\nÉcris des formules qui utilisent les références des cellules. Commence chaque formule par le signe =. Le quotient des volumes fournit une estimation ; il ne vérifie pas la disposition des articles.",
        "questions": [
          {
            "label": "1 · Écris la formule de B4",
            "type": "manual",
            "instruction": "Écris la formule à saisir en B4 pour calculer le volume du bac à partir des dimensions placées en B1, B2 et B3."
          },
          {
            "label": "2 · Écris la formule de B5",
            "type": "manual",
            "instruction": "Écris la formule à saisir en B5 pour convertir en litres le volume en cm³ calculé en B4."
          },
          {
            "label": "3 · Écris la formule de B7 avec ENT ou ARRONDI.INF",
            "type": "manual",
            "instruction": "Écris la formule à saisir en B7 pour diviser le volume du bac, en B4, par le volume d’un article, en B6, puis ne garder que l’entier inférieur. Utilise ENT ou ARRONDI.INF."
          }
        ]
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation · Bac de stockage de serviettes",
    "context": "Évaluation individuelle · Durée indicative : 15 à 20 minutes · Barème : 8 points.\n\nLa gérante souhaite vérifier combien de serviettes propres peuvent être rangées dans un nouveau bac. Ce bac a la forme d’un pavé droit. Ses dimensions intérieures sont : longueur L = 70 cm, largeur l = 45 cm et hauteur h = 40 cm. Une serviette pliée occupe en moyenne 2 500 cm³.\n\nCalcule d’abord la contenance totale du bac et sa capacité théorique en serviettes. Pour le conseil final à l’équipe, considère que seuls 80 % du volume intérieur sont exploitables. Les 20 % restants sont laissés libres dans le modèle de l’exercice.\n\nLes nombres obtenus sont des estimations fondées sur ces hypothèses. Le rangement réel dépend aussi de la forme et de la disposition des serviettes. Pour les questions numériques, saisis uniquement la valeur dans l’unité indiquée ; pour les capacités entières, ne compte pas une fraction de serviette.",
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
        "points": 1.5,
        "instruction": "Sélectionne la proposition qui associe les bonnes dimensions intérieures du bac et la formule permettant de calculer son volume."
      },
      {
        "label": "2 · Volume intérieur total",
        "type": "number",
        "answer": 126000,
        "unit": "cm³",
        "points": 2,
        "instruction": "Calcule le volume intérieur total du bac à partir de ses dimensions. Exprime ton résultat en cm³."
      },
      {
        "label": "3a · Volume en dm³",
        "type": "number",
        "answer": 126,
        "unit": "dm³",
        "points": 0.75,
        "instruction": "Convertis en dm³ le volume intérieur total obtenu à la question 2."
      },
      {
        "label": "3b · Capacité en litres",
        "type": "number",
        "answer": 126,
        "unit": "L",
        "points": 0.75,
        "instruction": "Exprime en litres la contenance totale du bac."
      },
      {
        "label": "4a · Quotient théorique",
        "type": "number",
        "answer": 50.4,
        "unit": "serviettes",
        "points": 1,
        "instruction": "Sans appliquer encore la limite de 80 %, calcule le quotient du volume intérieur total par le volume d’une serviette. Conserve ici le résultat décimal."
      },
      {
        "label": "4b · Nombre entier maximal théorique",
        "type": "number",
        "answer": 50,
        "unit": "serviettes",
        "points": 1,
        "instruction": "À partir du quotient obtenu en 4a, indique le nombre maximal de serviettes entières selon le volume théorique total."
      },
      {
        "label": "5a · Nombre conseillé à 80 % du volume",
        "type": "number",
        "answer": 40,
        "unit": "serviettes",
        "points": 0.5,
        "instruction": "Calcule le nombre entier de serviettes que l’on peut conseiller en utilisant seulement 80 % du volume intérieur du bac."
      },
      {
        "label": "5b · Rédige ta conclusion pour l’équipe du salon",
        "type": "manual",
        "points": 0.5,
        "instruction": "Rédige une conclusion pour l’équipe : indique le nombre de serviettes conseillé avec la limite de 80 %, distingue-le de la capacité théorique totale et précise une vérification à effectuer lors du rangement réel."
      }
    ]
  }
};
