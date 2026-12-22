/* ========================================
     QUESTION TYPES
     -Fill
     { question:
          "Les protéases pancréatiques actives dégradent les {{polypeptides|polypeptide}} en {{peptides|peptide}} dans l'{{intestin grêle}}.",
        type: "fill-blank" },
     -Text
     { question: "Je suis un groupe de cellules ayant une forme et une fonction commune.",
       correctAnswer: "Tissu",
       type: "text" }
     -Text-multiple
     { question: "Nommez les 4 couches du tube digestif",
       correctAnswer: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
       type: "text-multiple" }
     -Radio
     { question: "Je suis le tissu de revêtement, j’absorbe, je secrète et j’offre une protection physique.",
       choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
       correctAnswer: "Épithélial",
       type: "radio" }
     -Checkboxes
     { question: "Which are signs of dysphagia?",
       choices: ["Coughing while eating","Wet voice after swallowing","Increased appetite","Difficulty swallowing"],
       correctAnswer: [0, 1, 3],
       type: "checkboxes" }
     -Dragdrop      
     { question: "Match the defense mechanisms.",
       type: "dragdrop",
       pairs: [{
            prompt: "Redirecting emotions",
            answer: "Displacement"
            },
          {
            prompt: "Attributing feelings to others",
            answer: "Projection"
          }
        ]
      }
  ======================================== */

/* ========================================
       QUESTION BANK
    ======================================== */

const quizBanks = {
     CU131: {
  subject: "Corps Humain (Exam final)",
  title: "Theme 13: Le metaboilisme des glucides, lipides et proteines",
  description: "Faites le test",
  questions: [
    { question:
          "Le <b>métabolisme</b> <i>est</i> l'ensemble des {{réactions|réaction}} {{chimiques|chimique}} qui se déroulent à l'intérieur de chaque {{cellule}} d'un être vivant et lui permettent notamment de se {{maintenir}} en {{vie}}, de se {{reproduire}}, de se {{développer}} et de répondre aux stimuli de son environnement.",
        type: "fill-blank" },
    {
      question: "Je suis l'ensemble des réactions biochimiques et enzymatiques par lesquelles un organisme vivant fabrique des molécules complexes à partir de molécules simples, en consommant de l'énergie. Qui suis-je?",
      correctAnswer: "anabolisme",
      type: "text"
    },
    {
      question: "Je suis l’ensemble des réactions biochimiques par lesquelles un organisme dégrade des molécules complexes pour en tirer de l’énergie (sous forme d’ATP ou de chaleur) et des briques de base. Qui suis-je?",
      correctAnswer: "catabolisme",
      type: "text"
    },
    {
      question: "Quels sont les fonctions des nutriments?",
      correctAnswer: ["Production d'ATP", "Unités constitutives", "Réserves de nutriments"],
      type: "text-multiple"
    },
    {
      question: "Je suis la période d'absorption et de traitement des nutriments qui suit un repas et 4 heures après. Qui suis-je?",
      correctAnswer: "état postprandial",
      type: "text"
    },
    {
      question: "Je suis la période pendant laquelle l'organisme est privé de nourriture (et parfois de boisson), généralement à partir d'environ 4 heures après le dernier repas",
      correctAnswer: "état de jeûne",
      type: "text"
    },
    {
      question: "La formule de la respiration cellulaire est {{C6H12O6}} + 6{{O2}} -> 6{{CO2}} + 30-32{{ATP}} + {{chaleur}} + 6{{H2O}}",
      type: "fill-blank"
    },
    {
      question: "Quels sont les fonctions des glucides?",
      correctAnswer: ["Source d'énergie immédiate", "Unités constitutives", "Faire des réserves"],
      type: "text-multiple"
    },
    {
      question: "Quels sont les fonctions des triglycérides?",
      correctAnswer: ["Source d'énergie", "Unités constitutives"],
      type: "text-multiple"
    },
    {
      question: "Quels sont les fonctions du cholesterol?",
      correctAnswer: ["Faire des stéroïdes", "Stabilise la membrane cellulaire"],
      type: "text-multiple"
    },
    {
      question: "Quels sont les fonctions des protéines?",
      correctAnswer: ["Structurer","Transporter","Réguler","Enzyme" || "Enzymes","Immunitée","Contracter"],
      type: "text-multiple"
    },
    {
      question: "Les vitamines jouent un rôle de {{coenzymes}}. Ils accélèrent la vitesse des {{réactions}} {{chimiques}}.",
      type: "fill-blank"
    },
    {
      question: "La désamination faite par les {{hépatocytes}} est la dégradation des {{acides aminés}} en résidus d’{{acides aminés}} et en {{groupements aminés|groupement aminés|groupement aminé}}. Ces derniers seront convertis en {{ammoniac}}, qui est très toxique, alors il est converti en {{urée}}. Par la suite, cette dernière sera excrétée par les {{reins}}.",
      type: "fill-blank"
    },
    {
      question: "La lipolyse est la dégradation de/d' {{triglycérides|triglycéride}} en {{glycérol}} et {{acides gras}}. Ceci est fait par les {{hépatocytes}} et les {{adipocytes}} en état {{de jeûne}}.",
      type: "fill-blank"
    },
    {
      question: "La glycogénolyse est la dégradation de/d' {{glycogène}} en {{glucides|glucide}}. Ceci est fait par les {{hépatocytes}} et les {{myocytes}} en état {{de jeûne}}.",
      type: "fill-blank"
    },
    {
      question: "La néoglucogenèse est la transformation de/d' {{glycérol}}, {{acides aminés|acide aminé}} ou {{acide lactique}} en {{glucides|glucide}}. Ceci est fait par les {{hépatocytes}} en état {{de jeûne}}.",
      type: "fill-blank"
    },
    {
      question: "La cétogenèse est la dégradation de/d' {{acides gras}} en excès en {{corps cétoniques}}. Ceci est fait par les {{hépatocytes}} en état {{de jeûne}}.",
      type: "fill-blank"
    },
    {
      question: "La protéolyse est la dégradation de/d' {{protéines|protéine}} en {{acides aminés|acide aminé}}. Ceci est fait par les {{toutes les cellules}} en état {{de jeûne}}.",
      type: "fill-blank"
    },
    {
      question: "La lipogenèse est la transformation de/d' {{acides aminés|acide aminé}} ou {{glucides|glucide}} en excès en {{glycérol}} et {{acides gras}} pour etre synthétisé en {{triglycérides|triglycéride}}. Ceci est fait par les {{hépatocytes}} et les {{adipocytes}}} en état {{postprandial}}.",
      type: "fill-blank"
    },
    {
      question: "La glycogenèse est la synthèse de/d' {{glucides|glucide}} en {{glycogène}}. Ceci est fait par les {{hépatocytes}} et les {{myocytes}}} en état {{postprandial}}.",
      type: "fill-blank"
    },
    {
      question: "La protéogenèse est la synthèse de/d' {{acides aminés|acide aminé}} en {{protéines|protéine}} par {{toutes les cellules}} en état en état {{postprandial}}.",
      type: "fill-blank"
    },
  ]
},
       CU141: {
  subject: "Corps Humain (Exam final)",
  title: "Theme 14: Le diabete",
  description: "Faites le test",
  questions: [
    {
      question: "Je suis le combustible utilisé en état postprandial pour la production d'ATP par la plupart des cellules.. Qui suis-je?",
      correctAnswer: "Glucide" || "glucides",
      type: "text"
    },
    {
      question: "Je suis le combustible utilisé en état de jeûne pour la production d'ATP par la plupart des cellules. Qui suis-je?",
      correctAnswer: ["Acides gras" || "Acide gras", "corps cétoniques", "corp cétonique"],
      type: "text-multiple"
    },
    {
      question: "Je suis le combustible utilisé en état postprandial pour la production d'ATP par les cellules nerveuses. Qui suis-je?",
      correctAnswer: ["Glucide" || "glucides","corps cétoniques", "corp cétonique"],
      type: "text-multiple"
    },
    {
      question: "Je suis l'hormone qui sera produite en état postprandial pour contrôler la glycémie. Qui suis-je?",
      correctAnswer: ["Glucagon"],
      type: "text"
    },
    {
      question: "Je suis l'hormone qui sera produite en état de jeûne pour contrôler la glycémie. Qui suis-je?",
      correctAnswer: ["Insuline"],
      type: "text"
    },
    {
      question: "Je suis le type de cellule qui produit l'hormone en état postprandial. Qui suis-je?",
      correctAnswer: ["Cellules alpha","Cellule alpha"],
      type: "text"
    },
    {
      question: "Je suis l'hormone qui sera produite en état de jeûne pour contrôler la glycémie. Qui suis-je?",
      correctAnswer: ["Cellules bêta","Cellule bêta"],
      type: "text"
    },
    {
      question: "La présence d'insuline dans le sang en état postprandial declénche la {{lipogenèse}}, {{glycogenèse}} et la {{sythèse des protéines}}. Cette présence inhibe la {{lipolyse}}, {{glycogénolyse}}, {{néoglucogenèse}}, {{protéolyse}} et {{cétogenèse}}.",
      type: "fill-blank"
    },
    {
      question: "La présence de glucagon dans le sang en état postprandial inhibe la {{lipolyse}}, {{glycogénolyse}}, {{néoglucogenèse}}, {{protéolyse}} et {{cétogenèse}}.",
      type: "fill-blank"
    },
    {
    question: "L'insuline augmente le nombre de transporteurs {{GLUT}} à la surface des cellules ({{myocytes}}) et des cellules ({{adipocytes}}). L'insuline se fixe à son {{récepteur}} situé sur la {{membrane plasmique|membrane}} de la cellule. Cette fixation déclenche une cascade de réactions {{intracellulaires}}. Les {{vésicules intracellulaires|vésicules}} contenant les transporteurs GLUT4 se déplacent vers la {{membrane plasmique}}. Ces vésicules fusionnent avec ceci par {{exocytose}}. Les transporteurs GLUT4 s'insèrent alors dans la {{membrane plasmique}}. L'entrée du {{glucose}} dans la cellule augmente par {{diffusion facilitée}}, ce qui contribue à {{diminuer|abaisser|réduire}} la glycémie.",
    type: "fill-blank"
},
    {
    question: "Régulation de la glycémie en état postprandia.",
    type: "fill-blank",
    table: {
        headers: ["Éléments de la boucle", "Régulation hormonale "],
        rows: [
            ["Stimulus", "Ingestion d’aliments " ],["Déséquilibre", "{{Glycemie augmente}}" ],["Récepteur", "{{Cellules bêta du pancréas}} détectent" ],["Message d’entrée ", "aucun" ],["Centre de régulation", "{{Cellules bêta du pancréas}} qui analysent et sécrètent" ],["Message de sortie", "{{Insuline}}" ],["Effecteurs + actions", "{{Glycogenèse}}, {{Lipogenèse}} et la {{Diffusion facilitée du glucose}} sont declenché." ],["Réponse", "{{glycémie baisse}}" ],
        ]
    }
},
    {
    question: "Régulation de la glycémie  en état de jeûne.",
    type: "fill-blank",
    table: {
        headers: ["Éléments de la boucle", "Régulation hormonale "],
        rows: [
            ["Stimulus", "Ne pas manger (+ de 4h)" ],["Déséquilibre", "{{Glycemie baisse}}" ],["Récepteur", "{{Cellules alpha du pancréas}} détectent" ],["Message d’entrée ", "aucun" ],["Centre de régulation", "{{Cellules alpha du pancréas}} qui analysent et sécrètent" ],["Message de sortie", "{{Glucagon}}" ],["Effecteurs + actions", "{{Lipolyse}}, {{Glycogenolyse}} et la {{ Néoglucogenèse}} sont declenché." ],["Réponse", "{{glycémie augmente}}" ],
        ]
    }
},
  ]},
  pdsp1: {
    subject: "Soins infirmiers - Labo",
    title: "PDSP 1",
    description: "Faites le test",
    questions: [
         
{
  question: "Un client atteint de dysphagie présente principalement des difficultés à contrôler les liquides lors de la déglutition. Quelle adaptation alimentaire est la plus appropriée selon son évaluation clinique?",
  choices: [
    "Réduire la quantité de liquide offerte sans modifier sa consistance.",
    "Épaissir les liquides selon le degré de consistance recommandé.",
    "Privilégier les liquides clairs plutôt que les liquides opaques.",
    "Modifier la texture des aliments solides sans adapter la consistance des liquides."
  ],
  correctAnswer: [1],
  type: "checkboxes"
},
{
  question: "Une cliente atteinte de dysphagie tolère les liquides, mais présente des difficultés à former et à avaler le bol alimentaire. Quelle adaptation de sa diète répond le plus directement à cette difficulté?",
  choices: [
    "Réduire la taille des portions tout en conservant la texture habituelle des aliments.",
    "Épaissir systématiquement les liquides sans modifier les aliments solides.",
    "Augmenter la fréquence des repas en diminuant leur volume.",
    "Modifier la texture des aliments selon les capacités de déglutition de la cliente."
  ],
  correctAnswer: [3],
  type: "checkboxes"
},

      {
        question:
          "Je permet de comprendre comment les systèmes musculaire, squelettique et nerveux travaillent ensemble pour maintenir l'équilibre, la posture et l'alignement corporel.",
        correctAnswer: ["Biomécanique"],
        type: "text",
      },
      {
        question:
          "Je suis la force mécanique exercée parallèlement à la peau et causée par la force gravitationnelle descendante (pression) et la résistance (friction) entre la personne et une surface.",
        correctAnswer: ["Cisaillement"],
        type: "text",
      },
      {
        question:
          "Je suis la force mécanique exercée lorsque deux surfaces se déplacent l'une par rapport à l'autre.",
        correctAnswer: ["Friction"],
        type: "text",
      },
      {
        question:
          "Je suis  la disposition équilibrée des différentes parties du corps les unes par rapport aux autres, sur les plans vertical et horizontal.",
        correctAnswer: ["alignement corporel"],
        type: "text",
      },
      {
        question:
          "Lors de l'assistance à l'alimentation d'un client ayant subi un AVC, l'infirmière observe plusieurs manifestations. Lesquelles constituent des signes de dysphagie?",
        choices: [
          "Une voix rauque présente depuis le réveil et qui demeure inchangée pendant le repas.",
          "Une toux qui apparaît pendant la consommation des aliments.",
          "Une modification de la voix qui devient mouillée après la déglutition.",
          "Une mastication ralentie en raison d'une douleur dentaire localisée, sans difficulté à avaler.",
        ],
        correctAnswer: [1, 2],
        type: "checkboxes",
      },
      {
        question:
          "Lors de l'évaluation des capacités buccales d'une cliente atteinte d'une maladie neurologique, quelles observations peuvent indiquer une dysphagie?",
        choices: [
          "Des mouvements involontaires ou mal coordonnés de la langue et des lèvres.",
          "Une difficulté à comprendre les consignes verbales malgré une articulation normale.",
          "Une diminution de la perception du goût sans modification des mouvements buccaux.",
          "Un langage imprécis, lent et faible accompagné d'un manque de coordination.",
        ],
        correctAnswer: [0, 3],
        type: "checkboxes",
      },
      {
        question:
          "Un client affirme ne ressentir aucune douleur lorsqu'il mange. Malgré cette affirmation, quelles manifestations observées par l'infirmière peuvent indiquer une dysphagie?",
        choices: [
          "Une augmentation du temps de mastication des aliments plus résistants.",
          "Un ralentissement du processus de déglutition.",
          "Une diminution de l'appétit sans difficulté à avaler.",
          "Des régurgitations après avoir avalé des aliments.",
        ],
        correctAnswer: [1, 3],
        type: "checkboxes",
      },
      {
        question:
          "Une cliente présente des difficultés alimentaires sans épisode apparent d'étouffement. Quelles observations cliniques permettent néanmoins de soupçonner une dysphagie?",
        choices: [
          "Une anomalie du réflexe de vomissement.",
          "Une sécheresse buccale isolée sans difficulté de déglutition.",
          "Une voix qui devient mouillée durant ou immédiatement après la déglutition.",
          "Une diminution du volume de la voix en fin de journée, sans changement associé aux repas.",
        ],
        correctAnswer: [0, 2],
        type: "checkboxes",
      },

      {
        question:
          "Un client présente une autonomie partielle des membres supérieurs, mais possède une force suffisante dans les membres inférieurs. Lors de son repositionnement vers la tête du lit, quelles interventions permettent de diminuer la friction tout en favorisant sa participation?",
        choices: [
          "Lui demander de plier les genoux afin qu'il puisse participer au déplacement.",
          "Lui demander de maintenir les jambes allongées afin de répartir son poids sur le matelas.",
          "Lui demander d'écarter les bras sur le matelas afin d'augmenter sa stabilité.",
          "Lui croiser les bras sur la poitrine s'il est incapable de tenir les ridelles.",
        ],
        correctAnswer: [0, 3],
        type: "checkboxes",
      },
      {
        question:
          "Une cliente dépendante présente une faiblesse musculaire importante et tolère difficilement la position horizontale. Quelles interventions permettent de diminuer la friction lors de son repositionnement?",
        choices: [
          "Abaisser complètement la tête du lit malgré l'inconfort de la cliente afin de faciliter le déplacement.",
          "Utiliser un piqué pour faciliter le déplacement de la cliente plutôt que de la tirer directement sur le drap.",
          "Abaisser la tête du lit autant que la cliente peut le tolérer.",
          "Maintenir la tête du lit dans sa position initiale, puisque l'utilisation d'un piqué rend son inclinaison sans importance.",
        ],
        correctAnswer: [1, 2],
        type: "checkboxes",
      },
      {
        question:
          "Deux membres du personnel soignant repositionnent un client capable de soulever sa tête et de participer partiellement au déplacement. Quelles interventions respectent les principes visant à diminuer la friction?",
        choices: [
          "Demander au client de soulever sa tête seulement après le début du déplacement.",
          "Synchroniser les mouvements des soignants avec ceux du client lors du déplacement.",
          "Demander au client de soulever sa tête au moment du déplacement, selon ses capacités.",
          "Effectuer le déplacement en deux mouvements décalés afin de répartir l'effort physique entre les soignants.",
        ],
        correctAnswer: [1, 2],
        type: "checkboxes",
      },
      {
        question:
          "Un client présentant une mobilité réduite est installé dans son fauteuil. Il est capable de se déplacer avec une marchette, mais nécessite parfois l'assistance du personnel. Quelles interventions favorisent son autonomie tout en prévenant les chutes?",
        choices: [
          "Placer la marchette à proximité de la porte pour dégager l'espace autour du fauteuil.",
          "Placer la marchette à portée de main du client.",
          "Laisser la cloche d'appel sur la table de chevet, même si le client doit se lever pour l'atteindre.",
          "S'assurer que les moyens de communication sont accessibles sans que le client ait à se déplacer.",
        ],
        correctAnswer: [1, 3],
        type: "checkboxes",
      },
      {
        question:
          "Une cliente âgée présente une diminution de l'acuité visuelle et une légère instabilité à la marche. Avant de l'accompagner vers la salle de bain, quelles interventions l'infirmière doit-elle effectuer?",
        choices: [
          "S'assurer que la cliente porte ses lunettes, même si le trajet lui est familier.",
          "Privilégier des pantoufles ouvertes à l'arrière pour faciliter les mouvements des pieds.",
          "Vérifier que les chaussures sont bien ajustées, stables et antidérapantes.",
          "Retirer les lunettes de la cliente si elle est accompagnée physiquement pendant le déplacement.",
        ],
        correctAnswer: [0, 2],
        type: "checkboxes",
      },
      {
        question:
          "Lors de sa tournée de nuit, l'infirmière constate qu'un client se lève régulièrement pour uriner. Quelles modifications de son environnement permettent de réduire le risque de chute?",
        choices: [
          "Maintenir la chambre dans l'obscurité et demander au client d'allumer la lumière après s'être levé.",
          "Regrouper le matériel de soins près du lit, même s'il empiète légèrement sur l'espace de circulation.",
          "Maintenir une luminosité suffisante pour permettre au client de repérer son trajet.",
          "Dégager complètement le trajet entre le lit et la salle de bain.",
        ],
        correctAnswer: [2, 3],
        type: "checkboxes",
      },
      {
        question:
          "Un client présentant un risque élevé de chute doit être transféré de son lit à son fauteuil roulant. Quelles interventions respectent les principes de prévention des chutes?",
        choices: [
          "Enclencher uniquement les freins du fauteuil roulant puisque le client quitte son lit.",
          "Enclencher les freins du lit et du fauteuil roulant avant le transfert.",
          "Appliquer systématiquement une contention dès qu'un risque élevé de chute est identifié.",
          "Respecter la prescription médicale concernant les ridelles et les mesures de contention lorsqu'elles sont indiquées.",
        ],
        correctAnswer: [1, 3],
        type: "checkboxes",
      },
      {
        question:
          "Dans le corridor d'une unité de soins, l'infirmière remarque plusieurs chariots de matériel ainsi qu'une petite accumulation d'eau près d'une chambre. Quelles interventions respectent les principes de prévention des chutes?",
        choices: [
          "Signaler immédiatement la zone humide, même si elle se trouve à l'écart du trajet habituel des clients.",
          "Répartir les chariots de chaque côté du corridor afin de mieux distribuer l'espace occupé.",
          "Disposer les chariots du même côté du corridor afin de maintenir un passage dégagé.",
          "Attendre le passage du personnel d'entretien avant de signaler la zone humide si aucun client ne circule.",
        ],
        correctAnswer: [0, 2],
        type: "checkboxes",
      },
      {
        question:
          "Lors d'une formation sur les méthodes de déplacement des clients, une infirmière explique l'importance de maîtriser les principes de la biomécanique. Quel énoncé décrit le plus précisément leur objectif préventif?",
        choices: [
          "Prévenir principalement les blessures musculosquelettiques du personnel soignant lors des déplacements nécessitant un effort physique important.",
          "Prévenir les blessures du client en compensant ses limitations physiques par les capacités du personnel soignant.",
          "Prévenir les blessures de l'infirmière, de ses collègues et des clients lors des déplacements.",
          "Réduire les efforts physiques du personnel soignant en privilégiant systématiquement les déplacements assistés.",
        ],
        correctAnswer: [2],
        type: "radio",
      },
      {
        question:
          "Un client ayant une mobilité réduite reçoit régulièrement l'aide de sa famille pour effectuer ses déplacements. Quelle intervention de l'infirmière correspond le mieux à son rôle d'enseignement des principes de la biomécanique?",
        choices: [
          "Enseigner les méthodes de déplacement sécuritaire aux membres de l'équipe soignante, au client et aux membres de sa famille.",
          "Enseigner les techniques de déplacement uniquement aux personnes qui fournissent une assistance physique au client.",
          "Enseigner les principes de la biomécanique au personnel soignant et limiter l'enseignement à la famille aux consignes de prévention des chutes.",
          "Enseigner au client et à sa famille les méthodes de déplacement seulement lorsque le client est suffisamment autonome pour les effectuer.",
        ],
        correctAnswer: [0],
        type: "radio",
      },
      {
        question:
          "Une cliente présente une mobilité réduite, mais affirme être capable de se lever seule. Avant de procéder à la réfection de son lit, quelles interventions l'infirmière doit-elle privilégier?",
        choices: [
          "Choisir une réfection de lit inoccupé en se fiant à l'autonomie rapportée par la cliente.",
          "Évaluer les capacités de mobilisation de la cliente afin de déterminer le type de réfection approprié.",
          "Fermer les rideaux uniquement si la réfection nécessite d'exposer une partie du corps de la cliente.",
          "Assurer l'intimité de la cliente, peu importe le type de réfection effectué.",
        ],
        correctAnswer: [1, 3],
        type: "checkboxes",
      },
      {
        question:
          "À la fin de la réfection d'un lit occupé, l'infirmière vérifie les conditions de confort et de sécurité du client. Quelles interventions sont appropriées?",
        choices: [
          "Vérifier que les draps sont propres, secs et exempts de plis, même si le client ne manifeste aucun inconfort.",
          "Maintenir le lit à la hauteur du pubis de l'infirmière si d'autres soins sont prévus prochainement.",
          "Abaisser le lit, vérifier les freins, évaluer la nécessité des ridelles et placer la cloche d'appel à portée du client.",
          "Tolérer quelques plis dans les draps s'ils ne se trouvent pas directement sous les proéminences osseuses du client.",
        ],
        correctAnswer: [0, 2],
        type: "checkboxes",
      },

      {
        question:
          "Lors de la réfection d'un lit occupé, l'infirmière constate que les draps sont souillés par de l'urine. Quelles interventions respectent les principes d'asepsie médicale?",
        choices: [
          "Retirer les draps sans gants en manipulant uniquement les parties sèches.",
          "Porter des gants lors de la manipulation de la lingerie souillée.",
          "Procéder immédiatement au changement de la literie.",
          "Attendre les prochains soins d'hygiène si la personne ne ressent aucun inconfort.",
        ],
        correctAnswer: [1, 2],
        type: "checkboxes",
      },
      {
        question:
          "L'infirmière prépare le matériel nécessaire à la réfection du lit d'un client. Quelles pratiques permettent de limiter les risques de contamination de la literie propre?",
        choices: [
          "Apporter uniquement la quantité de lingerie nécessaire à la réfection du lit.",
          "Prévoir suffisamment de lingerie supplémentaire pour les prochaines réfections.",
          "Déposer la literie propre sur une surface propre dans l'environnement du client.",
          "Déposer temporairement la literie propre sur les draps souillés avant de les retirer.",
        ],
        correctAnswer: [0, 2],
        type: "checkboxes",
      },
      {
        question:
          "Lors du retrait de la literie souillée, quelles interventions permettent de limiter la dispersion des microorganismes et la contamination de l'uniforme?",
        choices: [
          "Secouer légèrement les draps afin de faciliter leur pliage.",
          "Maintenir les draps contre son uniforme en orientant les surfaces souillées vers l'intérieur.",
          "Manipuler les draps sans les secouer, même lorsqu'ils sont visiblement propres.",
          "Maintenir la lingerie souillée à distance de son uniforme pendant toute la manipulation.",
        ],
        correctAnswer: [2, 3],
        type: "checkboxes",
      },
      {
        question:
          "Pendant la réfection d'un lit, l'infirmière constate que le panier à linge souillé se trouve à l'extérieur de la chambre. Quelles interventions respectent les principes d'asepsie?",
        choices: [
          "Déposer temporairement les draps souillés au sol, en orientant la surface contaminée vers l'intérieur.",
          "S'assurer que le panier à linge est accessible avant de retirer la literie souillée.",
          "Secouer les draps au-dessus du panier afin de faciliter leur dépôt.",
          "Transporter la lingerie souillée directement jusqu'au panier en la maintenant éloignée de son uniforme.",
        ],
        correctAnswer: [1, 3],
        type: "checkboxes",
      },
    ],
  },

EC1: {
  subject: "Soins infirmiers - Labo",
  title: "Examen clinique #1",
  description: "Faites le test",
  questions: [
    {
      question: "Définissez le PQRSTU.",
      correctAnswer: [
        "Provoquer",
        "Pallier",
        "Qualité",
        "Quantité",
        "Région",
        "Irradiation",
        "Signes et symptômes" || "Signe et symptôme",
        "Temps" || "durée",
        "Understanding"
      ],
      type: "text-multiple"
    },
    {
      question: "Définissez l'AMPLE.",
      correctAnswer: [
        "Allergie",
        "Médicament",
        "Passé médical",
        "Last meal",
        "Événement" || "Environnement"
      ],
      type: "text-multiple"
    },

    // FACTEURS INFLUENÇANT LA TEMPÉRATURE

    {
      question: "Quels groupes d'âge sont mentionnés dans les facteurs influençant la température corporelle?",
      choices: [
        "Les nouveau-nés",
        "Les enfants d'âge scolaire",
        "Les adolescents",
        "Les personnes âgées"
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs liés aux variations biologiques influencent la température corporelle selon le cours?",
      choices: [
        "La fréquence des repas",
        "Les variations hormonales liées à la ménopause",
        "Le rythme circadien",
        "La fréquence des mictions"
      ],
      correctAnswer: [1, 2],
      type: "checkboxes"
    },

{
  question: "Quels facteurs liés aux activités et au milieu de vie influencent la température corporelle selon le cours?",
  choices: [
    "L'exercice physique",
    "La fréquence des repas",
    " La durée des périodes de repos",
    "L'environnement"
  ],
  correctAnswer: [0, 3],
  type: "checkboxes"
},


    // TEMPÉRATURE CHEZ LES PERSONNES ÂGÉES

    {
      question: "Quel facteur diminue la production de chaleur au repos chez la personne âgée?",
      choices: [
        "La diminution des fonctions des glandes sudoripares",
        "La diminution du contrôle vasomoteur",
        "Le ralentissement du métabolisme basal",
        "L'augmentation du métabolisme basal"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    
{
  question: "Quel changement lié au vieillissement influence la température corporelle selon les notions du cours?",
  choices: [
    "La diminution des fonctions des glandes sudoripares",
    "L'accélération du métabolisme basal",
    "L'amélioration du processus de contrôle vasomoteur",
    "L'augmentation de l'activité des glandes sudoripares"
  ],
  correctAnswer: 0,
  type: "radio"
},

    {
      question: "Quel changement lié au vieillissement affecte le contrôle du débit sanguin cutané?",
      choices: [
        "Le ralentissement du métabolisme basal",
        "La diminution des fonctions des glandes sudoripares",
        "L'amélioration du contrôle vasomoteur",
        "La diminution du processus de contrôle vasomoteur"
      ],
      correctAnswer: 3,
      type: "radio"
    },

    // FACTEURS INFLUENÇANT LE POULS

    {
      question: "Quels facteurs peuvent augmenter la fréquence du pouls?",
      choices: [
        "Une augmentation de la température corporelle",
        "Une hémorragie",
        "Un médicament qui ralentit la fréquence cardiaque",
        "La diminution de l'activité physique après un effort",
        "L'exercice physique"
      ],
      correctAnswer: [0, 1, 4],
      type: "checkboxes"
    },
    {
      question: "Quelles situations peuvent entraîner une augmentation temporaire du pouls?",
      choices: [
        "Le retour au repos après un exercice",
        "Une douleur ou une anxiété",
        "La diminution de l'anxiété après un stress",
        "Le passage de la position couchée à la position debout",
        "La prise d'un médicament qui ralentit le pouls"
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quels éléments sont des facteurs influençant le pouls selon les notes de cours?",
      choices: [
        "Les troubles respiratoires",
        "L'amplitude du pouls",
        "Les médicaments",
        "Le site de palpation du pouls",
        "Les émotions"
      ],
      correctAnswer: [0, 2, 4],
      type: "checkboxes"
    },

    // FACTEURS INFLUENÇANT LA RESPIRATION

    {
      question: "Quels facteurs liés à l'activité et aux émotions peuvent augmenter la fréquence respiratoire?",
      choices: [
        "L'exercice physique",
        "Le retour au repos après un effort",
        "Une douleur aiguë",
        "La diminution de l'anxiété",
        "Une anxiété importante"
      ],
      correctAnswer: [0, 2, 4],
      type: "checkboxes"
    },
    {
      question: "Quels éléments sont des facteurs influençant la respiration selon le cours?",
      choices: [
        "Le tabagisme",
        "La symétrie des mouvements thoraciques observés",
        "Le rythme respiratoire observé",
        "La position du corps",
        "L'amplitude respiratoire mesurée"
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs liés à l'état de santé et aux traitements influencent la respiration selon le cours?",
      choices: [
        "La fonction hématologique",
        "Les médicaments",
        "Le site de prise de la température",
        "La durée du comptage des respirations",
        "Les blessures neurologiques"
      ],
      correctAnswer: [0, 1, 4],
      type: "checkboxes"
    },

    // FACTEURS INFLUENÇANT LA PRESSION ARTÉRIELLE

    {
      question: "Quels facteurs liés aux caractéristiques de la personne influencent la pression artérielle selon le cours?",
      choices: [
        "Le groupe sanguin",
        "L'âge",
        "La ménopause",
        "La latéralité (droitier ou gaucher)",
        "L'obésité"
      ],
      correctAnswer: [1, 2, 4],
      type: "checkboxes"
    },
    {
      question: "Quelles situations peuvent augmenter temporairement la pression artérielle?",
      choices: [
        "Le stress, les émotions et la douleur aiguë",
        "La diminution du stress après une période d'anxiété",
        "La diminution de la douleur après un traitement efficace",
        "Le tabagisme (consommation de nicotine)",
        "Le retour au repos après un effort physique"
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Quels énoncés sur les médicaments et l'exercice physique sont exacts?",
      choices: [
        "Un exercice physique entraîne toujours une diminution immédiate de la pression systolique.",
        "L'exercice physique régulier peut diminuer la pression artérielle au repos.",
        "Certains médicaments peuvent augmenter la pression artérielle.",
        "Tous les médicaments diminuent la pression artérielle.",
        "L'exercice physique peut augmenter temporairement la pression systolique."
      ],
      correctAnswer: [1, 2, 4],
      type: "checkboxes"
    },

    // SIGNES ET SYMPTÔMES DE L'HYPOTHERMIE

    {
      question: "Quel changement des signes vitaux est caractéristique d'une hypothermie modérée à sévère?",
      choices: [
        "Fréquence cardiaque basse et fréquence respiratoire élevée",
        "Fréquence cardiaque élevée et fréquence respiratoire basse",
        "Fréquence cardiaque basse et fréquence respiratoire basse",
        "Fréquence cardiaque élevée et fréquence respiratoire élevée"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Quel changement de l'état de conscience est associé à l'hypothermie modérée à sévère?",
      choices: [
        "Une diminution de l'état de conscience",
        "Une augmentation de l'état d'éveil",
        "Une vigilance conservée malgré un ralentissement des mouvements",
        "Une vigilance accrue accompagnée d'une agitation"
      ],
      correctAnswer: 0,
      type: "radio"
    },

    // INTERVENTIONS POUR DIMINUER L'HYPERTHERMIE

    {
      question: "Quelles interventions concernant la literie contribuent à diminuer l'hyperthermie?",
      choices: [
        "Conserver la literie humide pour favoriser le refroidissement.",
        "Ne couvrir la personne qu'avec un drap, sauf en présence de frissons.",
        "Ajouter une couverture même en l'absence de frissons.",
        "S'assurer que la literie est sèche et la changer au besoin.",
        "Changer la literie seulement lorsque la température revient à la normale."
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quelles méthodes physiques de refroidissement sont enseignées dans le cours?",
      choices: [
        "Donner un bain à l'eau tiède lorsque cette intervention est appropriée.",
        "Donner un bain à l'eau chaude.",
        "Appliquer des sacs de glace directement sur la peau.",
        "Appliquer des sacs de glace recouverts de serviettes uniquement aux mains et aux pieds.",
        "Appliquer des sacs de glace recouverts de serviettes aux aisselles et aux aines, si indiqué."
      ],
      correctAnswer: [0, 4],
      type: "checkboxes"
    },
    {
      question: "Quelles interventions liées à l'hydratation et à la circulation d'air contribuent à diminuer l'hyperthermie?",
      choices: [
        "Limiter la consommation de liquide malgré la diaphorèse.",
        "Utiliser un ventilateur pour augmenter la circulation d'air, lorsque approprié.",
        "Augmenter la température de la pièce.",
        "Inciter la personne à boire au moins deux litres de liquide par jour, si son état clinique le permet et en l'absence de restriction liquidienne.",
        "Éviter la circulation d'air même en l'absence de frissons."
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },

    // CONSEILS POUR L'HYPOTENSION ORTHOSTATIQUE

    {
      question: "Quels conseils donner à une personne souffrant d'hypotension orthostatique?",
      choices: [
        "Limiter les apports liquidiens à deux litres par jour, même en cas de pertes liquidiennes.",
        "Si les épisodes surviennent surtout après les repas, limiter les portions et éviter les repas copieux.",
        "Privilégier les bains chauds.",
        "S'hydrater adéquatement : boire au moins deux litres de liquide par jour ou plus en cas de pertes liquidiennes, sauf en présence d'une restriction liquidienne prescrite.",
        "Éviter la forte chaleur et la consommation d'alcool."
      ],
      correctAnswer: [1, 3, 4],
      type: "checkboxes"
    },
    {
      question: "Quels conseils respecter avant de se lever en cas d'hypotension orthostatique?",
      choices: [
        "Faire une pause sur le bord du lit et remuer les jambes et les pieds avant de se lever.",
        "Rester assis et garder les jambes et les pieds immobiles avant de se lever.",
        "Faire les exercices de flexion-extension des chevilles uniquement après s'être levé.",
        "Faire des exercices de flexion-extension des chevilles et d'ouverture-fermeture des mains en position assise avant de se lever.",
        "Passer directement de la position couchée à la position debout, puis faire une pause."
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Quels conseils concernant le repos, la mobilité et les bas de contention aident à prévenir l'hypotension orthostatique?",
      choices: [
        "Dormir ou se reposer à plat plutôt qu'en position semi-assise.",
        "Dormir ou se reposer en position semi-assise.",
        "Porter des bas de contention adaptés à sa situation après avoir consulté un professionnel de la santé.",
        "Privilégier une station debout prolongée et immobile.",
        "Éviter la station debout prolongée et l'alitement prolongé."
      ],
      correctAnswer: [1, 2, 4],
      type: "checkboxes"
    }
  ]
},
pdsp2: {
    subject: "Soins infirmiers - Labo",
    title: "PDSP 2",
    description: "Faites le test",
    questions: [
      
{
  question: "Lequel des éléments suivants constitue un facteur de risque extrinsèque des lésions de pression?",
  choices: [
    "La diminution de l'élasticité cutanée",
    "L'altération de la sensibilité cutanée",
    "Le cisaillement",
    "La diminution de la perfusion tissulaire"
  ],
  correctAnswer: 2,
  type: "radio"
},
{
  question: "Lequel des facteurs de risque des lésions de pression est considéré comme extrinsèque?",
  choices: [
    "La friction",
    "La fragilité cutanée",
    "La diminution de la masse musculaire",
    "L'altération de la circulation sanguine"
  ],
  correctAnswer: 0,
  type: "radio"
},
{
  question: "Parmi les facteurs suivants, lequel est un facteur de risque extrinsèque des lésions de pression?",
  choices: [
    "La déshydratation",
    "La diminution de l'épaisseur de la peau",
    "La dénutrition",
    "L'humidité"
  ],
  correctAnswer: 3,
  type: "radio"
},

{
  question: "Lequel des éléments suivants constitue un facteur de risque intrinsèque des lésions de pression?",
  choices: [
    "La friction répétée de la peau",
    "La perturbation des stimulus sensoriels",
    "L'exposition prolongée à l'humidité",
    "Le cisaillement des tissus"
  ],
  correctAnswer: 1,
  type: "radio"
},
{
  question: "Lequel des facteurs de risque des lésions de pression est considéré comme intrinsèque?",
  choices: [
    "La pression prolongée sur les tissus",
    "Le frottement de la peau contre la literie",
    "L'accumulation d'humidité à la surface de la peau",
    "La perturbation de la fonction motrice"
  ],
  correctAnswer: 3,
  type: "radio"
},
{
  question: "Parmi les facteurs suivants, lequel constitue un facteur de risque intrinsèque des lésions de pression?",
  choices: [
    "L'altération du niveau de conscience",
    "Le déplacement des tissus sous l'effet du cisaillement",
    "La compression prolongée des tissus contre le matelas",
    "La macération cutanée causée par une exposition prolongée à l'humidité"
  ],
  correctAnswer: 0,
  type: "radio"
},
{
  question: "Nommez le stade de lésion de pression: Peau sans bris (intacte) qui présente une zone bien définie d'érythème qui ne blanchit pas à la pression du doigt, habituellement située sur une proéminence osseuse.",
  choices: [
    "Stade 1",
    "Stade 2",
    "Stade 3",
    "Stade 4",
    "Stade indeterminé"
  ],
  correctAnswer: 0,
  type: "radio"
},
      {
  question: "Nommez le stade de lésion de pression: Perte tissulaire partielle de l'épiderme et du derme qui a l'aspect d'une plaie superficielle dont le lit est rouge rosé et humide.",
  choices: [
    "Stade 1",
    "Stade 2",
    "Stade 3",
    "Stade 4",
    "Stade indeterminé"
  ],
  correctAnswer: 1,
  type: "radio"
},
      {
  question: "Nommez le stade de lésion de pression: Perte tissulaire complète. Le tissu sous-cutané peut être visible, mais non les os, les tendons et les muscles.",
  choices: [
    "Stade 1",
    "Stade 2",
    "Stade 3",
    "Stade 4",
    "Stade indeterminé"
  ],
  correctAnswer: 2,
  type: "radio"
},
      {
  question: "Nommez le stade de lésion de pression: Perte tissulaire complète qui expose ou atteint des structures internes telles que le fascia, le muscle, le tendon, le ligament, le cartilage ou l'os.",
  choices: [
    "Stade 1",
    "Stade 2",
    "Stade 3",
    "Stade 4",
    "Stade indeterminé"
  ],
  correctAnswer: 3,
  type: "radio"
},
      {
  question: "Nommez le stade de lésion de pression: Perte tissulaire complète dont la base est recouverte de tissus nécrotiques humides (jaunes, beiges, gris, ou bruns) ou secs (bruns ou noirs) dans le lit de la plaie.",
  choices: [
    "Stade 1",
    "Stade 2",
    "Stade 3",
    "Stade 4",
    "Stade indeterminé"
  ],
  correctAnswer: 4,
  type: "radio"
},
      
{
  question: "Quels énoncés respectent les principes directeurs encadrant l'utilisation des mesures de contrôle?",
  choices: [
    "Utiliser une mesure de contrôle dès qu'un risque pour la sécurité est prévisible, même s'il n'est pas imminent.",
    "Utiliser une mesure de contrôle uniquement comme mesure de sécurité dans un contexte de risque imminent.",
    "Utiliser une mesure de contrôle seulement en dernier recours.",
    "Utiliser une mesure de contrôle avant les mesures de remplacement lorsque son efficacité est jugée supérieure."
  ],
  correctAnswer: [1, 2],
  type: "checkboxes"
},
{
  question: "Quels principes directeurs doivent être respectés lors de l'utilisation des mesures de contrôle?",
  choices: [
    "Utiliser la mesure de contrôle la moins contraignante possible.",
    "Privilégier la mesure offrant le contrôle le plus efficace, même si une mesure moins contraignante est suffisante.",
    "Assurer le confort de la personne et exercer une supervision attentive.",
    "Assurer le confort de la personne et limiter la supervision aux moments où elle manifeste de l'inconfort."
  ],
  correctAnswer: [0, 2],
  type: "checkboxes"
},
{
  question: "Quels énoncés font partie des principes directeurs encadrant l'utilisation des mesures de contrôle?",
  choices: [
    "Confier exclusivement l'évaluation et le suivi des mesures de contrôle à l'équipe soignante.",
    "Respecter les protocoles de l'établissement.",
    "Respecter les procédures propres à l'unité de soins même lorsqu'elles diffèrent des protocoles de l'établissement.",
    "S'assurer que l'utilisation des mesures de contrôle est évaluée et suivie par le conseil d'administration de l'établissement."
  ],
  correctAnswer: [1, 3],
  type: "checkboxes"
},

{
  question: "Quels équipements permettent de réduire les risques liés aux chutes chez le client?",
  choices: [
    "Des pantoufles à semelles antidérapantes",
    "Des bas de contention",
    "Des protecteurs de hanches",
    "Des protecteurs de talons"
  ],
  correctAnswer: [0, 2],
  type: "checkboxes"
},
{
  question: "Quels équipements sont recommandés pour réduire les risques liés aux chutes selon les notions du cours?",
  choices: [
    "Un bracelet d'identification",
    "Un bracelet de télésurveillance",
    "Un coussin de positionnement",
    "Une pince à long manche"
  ],
  correctAnswer: [1, 3],
  type: "checkboxes"
},

{
  question: "Quels énoncés décrivent l'importance du positionnement chez un client?",
  choices: [
    "Éliminer la nécessité de mobiliser régulièrement le client.",
    "Éviter l'apparition des lésions de pression.",
    "Maintenir la force musculaire.",
    "Augmenter la force musculaire sans nécessiter d'activité physique."
  ],
  correctAnswer: [1, 2],
  type: "checkboxes"
},
{
  question: "Quels sont les bienfaits d'un positionnement adéquat chez un client?",
  choices: [
    "Augmenter l'amplitude pulmonaire.",
    "Maintenir une fréquence respiratoire constante, peu importe l'état du client.",
    "Compenser entièrement les effets de l'immobilité prolongée.",
    "Éviter certaines complications, notamment la pneumonie et la phlébite."
  ],
  correctAnswer: [0, 3],
  type: "checkboxes"
},

{
  question: "Quelles interventions l'infirmière doit-elle effectuer lors d'un changement de position?",
  choices: [
    "Choisir le positionnement le plus approprié selon l'état du client afin de prévenir les lésions de pression.",
    "Privilégier un positionnement standard selon le diagnostic, indépendamment de la condition actuelle du client.",
    "Maintenir l'alignement des épaules et des hanches sans tenir compte de la position des pieds.",
    "Assurer un bon alignement corporel des épaules, des hanches et des pieds, en utilisant un appareillage au besoin."
  ],
  correctAnswer: [0, 3],
  type: "checkboxes"
},
{
  question: "Quelles interventions l'infirmière doit-elle effectuer après avoir positionné un client?",
  choices: [
    "Déterminer le prochain changement de position uniquement selon l'horaire établi.",
    "Vérifier le degré de bien-être et de confort du client dans sa nouvelle position.",
    "Déterminer le moment du prochain changement de position selon l'état du client.",
    "Considérer le positionnement comme confortable dès que l'alignement corporel est respecté, sans consulter le client."
  ],
  correctAnswer: [1, 2],
  type: "checkboxes"
},
       { 
       question: "Nommez 4 saillies osseuses sujettes à une lésion de pression en décubitus dorsal sur le dos",
       correctAnswer: [
  "Os occipital" ||
  "Omoplate" ||
  "Apophyse épineuse" ||
  "Coude" ||
  "Crête iliaque" ||
  "Sacrum" ||
  "Ischion" ||
  "Tendon d'Achille" ||
  "Talon" ||
  "Plante du pied",  "Os occipital" ||
  "Omoplate" ||
  "Apophyse épineuse" ||
  "Coude" ||
  "Crête iliaque" ||
  "Sacrum" ||
  "Ischion" ||
  "Tendon d'Achille" ||
  "Talon" ||
  "Plante du pied",  "Os occipital" ||
  "Omoplate" ||
  "Apophyse épineuse" ||
  "Coude" ||
  "Crête iliaque" ||
  "Sacrum" ||
  "Ischion" ||
  "Tendon d'Achille" ||
  "Talon" ||
  "Plante du pied",  "Os occipital" ||
  "Omoplate" ||
  "Apophyse épineuse" ||
  "Coude" ||
  "Crête iliaque" ||
  "Sacrum" ||
  "Ischion" ||
  "Tendon d'Achille" ||
  "Talon" ||
  "Plante du pied"
],
       type: "text-multiple" 
       },
       { 
       question: "Nommez 4 saillies osseuses sujettes à une lésion de pression en Fowler assis à 90°",
       correctAnswer: [  "Omoplate" ||
  "Sacrum" ||
  "Ischion" ||
  "Genou postérieur" ||
  "Plante du pied",  "Omoplate" ||
  "Sacrum" ||
  "Ischion" ||
  "Genou postérieur" ||
  "Plante du pied",  "Omoplate" ||
  "Sacrum" ||
  "Ischion" ||
  "Genou postérieur" ||
  "Plante du pied",  "Omoplate" ||
  "Sacrum" ||
  "Ischion" ||
  "Genou postérieur" ||
  "Plante du pied"],
       type: "text-multiple" 
       },
      { 
       question: "Nommez 4 saillies osseuses sujettes à une lésion de pression en décubitus latéral sur le côté",
       correctAnswer: [  "Oreille" ||
  "Épaule" ||
  "Épine iliaque antérieure" ||
  "Trochanter" ||
  "Cuisse" ||
  "Genou interne" ||
  "Genou externe" ||
  "Jambe inférieure" ||
  "Malléole interne" ||
  "Malléole externe" ||
  "Bordure latérale du pied" ||
  "Genou postérieur",  "Oreille" ||
  "Épaule" ||
  "Épine iliaque antérieure" ||
  "Trochanter" ||
  "Cuisse" ||
  "Genou interne" ||
  "Genou externe" ||
  "Jambe inférieure" ||
  "Malléole interne" ||
  "Malléole externe" ||
  "Bordure latérale du pied" ||
  "Genou postérieur",  "Oreille" ||
  "Épaule" ||
  "Épine iliaque antérieure" ||
  "Trochanter" ||
  "Cuisse" ||
  "Genou interne" ||
  "Genou externe" ||
  "Jambe inférieure" ||
  "Malléole interne" ||
  "Malléole externe" ||
  "Bordure latérale du pied" ||
  "Genou postérieur",  "Oreille" ||
  "Épaule" ||
  "Épine iliaque antérieure" ||
  "Trochanter" ||
  "Cuisse" ||
  "Genou interne" ||
  "Genou externe" ||
  "Jambe inférieure" ||
  "Malléole interne" ||
  "Malléole externe" ||
  "Bordure latérale du pied" ||
  "Genou postérieur"],
       type: "text-multiple" 
       },
      
{
  question: "Quels éléments font partie des six facteurs de risque de lésions de pression étudiés dans le cours?",
  choices: [
    "La perfusion tissulaire",
    "La perception sensorielle",
    "L'élasticité cutanée",
    "L'humidité"
  ],
  correctAnswer: [1, 3],
  type: "checkboxes"
},
{
  question: "Parmi les éléments suivants, lesquels font partie des six facteurs de risque de lésions de pression étudiés?",
  choices: [
    "L'activité",
    "L'équilibre postural",
    "La mobilité",
    "La coordination musculaire"
  ],
  correctAnswer: [0, 2],
  type: "checkboxes"
},
{
  question: "Quels éléments correspondent aux six facteurs de risque de lésions de pression selon les notions du cours?",
  choices: [
    "L'intégrité cutanée",
    "La nutrition",
    "La circulation sanguine périphérique",
    "La friction et le cisaillement"
  ],
  correctAnswer: [1, 3],
  type: "checkboxes"
},
    ]},
     EC1etPDSP12Terminologie: {
    subject: "Soins infirmiers - Labo",
    title: "PDSP 1/2 et Examen clinique #1 -Terminologie",
    description: "Questions de terminologie",
    questions: [
      
{
    question: "Je permets de comprendre comment les systèmes musculaire, squelettique et nerveux travaillent ensemble pour maintenir l'équilibre, la posture et l'alignement corporel. Qui suis-je?",
    correctAnswer: ["Biomécanique", "La biomécanique"],
    type: "text"
}, {
    question: "Je suis la disposition équilibrée des différentes parties du corps les unes par rapport aux autres, sur les plans vertical et horizontal. Qui suis-je?",
    correctAnswer: ["Alignement corporel", "L'alignement corporel"],
    type: "text"
}, {
    question: "Je suis la force mécanique exercée parallèlement à la peau et causée par la force gravitationnelle descendante (pression) et la résistance (friction) entre la personne et une surface. Qui suis-je?",
    correctAnswer: ["Cisaillement", "Le cisaillement"],
    type: "text"
}, {
    question: "Je suis la force mécanique exercée lorsque deux surfaces se déplacent l'une par rapport à l'autre. Qui suis-je?",
    correctAnswer: ["Friction", "La friction"],
    type: "text"
}, {
    question: "Je suis une difficulté à avaler ou un trouble de la déglutition. Qui suis-je?",
    correctAnswer: ["Dysphagie", "La dysphagie"],
    type: "text"
}, {
    question: "Je suis la sensation de bouche sèche liée à une baisse ou à une absence de production de salive. Qui suis-je?",
    correctAnswer: ["Xérostomie", "La xérostomie"],
    type: "text"
},

{
    question: "Je suis un processus de défense qui vise à renforcer le système immunitaire en augmentant la température corporelle. Qui suis-je?",
    correctAnswer: ["Fièvre", "La fièvre", "Pyrexie", "La pyrexie"],
    type: "text"
}, {
    question: "Je suis une élévation anormale et incontrôlée de la température corporelle centrale au-delà de 38 °C. Qui suis-je?",
    correctAnswer: ["Hyperthermie", "L'hyperthermie"],
    type: "text"
}, {
    question: "Je corresponds à une température corporelle centrale inférieure à 35 °C. Qui suis-je?",
    correctAnswer: ["Hypothermie", "L'hypothermie"],
    type: "text"
}, {
    question: "Je corresponds à une fréquence cardiaque inférieure à 60 battements/min. Qui suis-je?",
    correctAnswer: ["Bradycardie", "La bradycardie"],
    type: "text"
}, {
    question: "Je corresponds à une fréquence cardiaque supérieure à 100 battements/min. Qui suis-je?",
    correctAnswer: ["Tachycardie", "La tachycardie"],
    type: "text"
}, {
    question: "Je suis une anomalie du rythme cardiaque caractérisée notamment par un rythme irrégulier. Qui suis-je?",
    correctAnswer: ["Arythmie", "L'arythmie", "Arythmie cardiaque"],
    type: "text"
}, {
    question: "Je corresponds à une fréquence respiratoire inférieure à 12 respirations/min. Qui suis-je?",
    correctAnswer: ["Bradypnée", "La bradypnée"],
    type: "text"
}, {
    question: "Je corresponds à une fréquence respiratoire supérieure à 20 respirations/min. Qui suis-je?",
    correctAnswer: ["Tachypnée", "La tachypnée"],
    type: "text"
}, {
    question: "Je suis une difficulté respiratoire qui survient lorsque la personne est en position allongée et qui est soulagée lorsqu'elle s'assoit ou se lève. Qui suis-je?",
    correctAnswer: ["Orthopnée", "L'orthopnée"],
    type: "text"
}, {
    question: "Je suis une sensation subjective et désagréable de difficulté ou de gêne à respirer. Qui suis-je?",
    correctAnswer: ["Dyspnée", "La dyspnée"],
    type: "text"
}, {
    question: "Je suis un arrêt momentané et de durée variable de la respiration. Qui suis-je?",
    correctAnswer: ["Apnée", "L'apnée"],
    type: "text"
}, {
    question: "Je suis une respiration normale sur les plans de la fréquence et de l'amplitude. Qui suis-je?",
    correctAnswer: ["Eupnée", "L'eupnée"],
    type: "text"
}, {
    question: "Je corresponds à une pression artérielle systolique inférieure à 100 mmHg ou à une pression artérielle diastolique inférieure à 60 mmHg. Qui suis-je?",
    correctAnswer: ["Hypotension", "L'hypotension", "Hypotension artérielle", "L'hypotension artérielle"],
    type: "text"
}, {
    question: "Je corresponds à une pression artérielle systolique supérieure à 139 mmHg ou à une pression artérielle diastolique supérieure à 89 mmHg. Qui suis-je?",
    correctAnswer: ["Hypertension", "L'hypertension", "Hypertension artérielle", "L'hypertension artérielle", "HTA"],
    type: "text"
}, {
    question: "Je suis une diminution de la pression artérielle systolique d'au moins 20 mmHg ou de la pression artérielle diastolique d'au moins 10 mmHg lors du passage de la position couchée à la position assise ou debout. Qui suis-je?",
    correctAnswer: ["Hypotension orthostatique", "L'hypotension orthostatique"],
    type: "text"
}, {
    question: "Que signifie l'acronyme PDSP?",
    correctAnswer: [
        "Principes pour le déplacement sécuritaire de personnes",
        "Les principes pour le déplacement sécuritaire de personnes"
    ],
    type: "text"
},
    ]
  },
      preventionInfections2N: {
  subject: "Soins infirmiers - Labo",
  title: "Prévention et contrôle des infections - Microorganismes",
  description: "Connaître les réservoirs, les portes de sortie, les modes de transmission, les portes d'entrée, les facteurs de risque, les équipements et les sites de culture.",
  questions: [
    {
    question: "Complétez le tableau sur le ERV",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système Urinaire/digestif|Système Urinaire ou digestif}}", "{{Urine/selles|Urine ou selles}}" , "{{Contact direct et indirect}}", "{{Bouche,anus et méat urinaire}}", "{{Gants et blouse}}", "{{Rectal|Rectale}}"],
        ]
    }
},
    {
    question: "Complétez le tableau sur le SARM (plaie)",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Plaie}}", "{{Écoulement de la plaie}}" , "{{Contact direct et indirect}}", "{{Nez,bouche et plaie}}", "{{Gants et blouse}}", "{{PLaie}}"],
        ]
    }
},{
    question: "Complétez le tableau sur le SARM (Système respiratoire)",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système respiratoire}}", "{{Écoulement nasal, toux ou expectoration}}" , "{{Contact direct et indirect et gouttelettes}}", "{{Nez,bouche et plaie}}", "{{Gants, blouse et masque}}", "{{nasal}}"],
        ]
    }
},
    {
    question: "Complétez le tableau sur le BGNMR",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture","Facteur de risque"],
        rows: [
            ["{{Système digestif}}", "{{Selles}}" , "{{Contact direct et indirect}}", "{{Bouche et anus}}", "{{Gants et blouse}}", "{{rectal|rectale}}", "{{Hospitalisation dans les 12 derniers mois}}"],
        ]
    }
},
    {
    question: "Complétez le tableau sur le C. difficile",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture","Facteur de risque"],
        rows: [
            ["{{Système digestif}}", "{{Selles}}" , "{{Contact direct et indirect}}", "{{Bouche et anus}}", "{{Gants et blouse}}", "{{rectal|rectale}}", "{{Antibiotique|Antibiotiques}}"],
        ]
    }
},{
    question: "Complétez le tableau sur le H1N1 (virus) Influenza",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système respiratoire}}", "{{Écoulement nasal, toux ou expectoration}}" , "{{Contact direct et indirect et gouttelettes}}", "{{Nez et bouche}}", "{{Gants, blouse et masque}}", "{{nasal}}"],
        ]
    }
},{
    question: "Complétez le tableau sur le COVID-19",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système respiratoire}}", "{{Écoulement nasal, toux ou expectoration}}" , "{{Contact direct et indirect et gouttelettes}}", "{{Nez et bouche}}", "{{Gants, blouse, masque et protection oculaire}}", "{{nasal}}"],
        ]
    }
},
    {
    question: "Complétez le tableau sur la Tuberculose",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système respiratoire}}", "{{Écoulement nasal, toux ou expectoration}}" , "{{Aérien}}", "{{Nez et bouche}}", "{{masque n95}}", "{{nasal}}"],
        ]
    }
},{
    question: "Complétez le tableau sur le Gastro-Entérite",
    type: "fill-blank",
    table: {
        headers: ["Resérvoir", "porte de sortie", "mode de transmission", "porte d'entrée", "équipements", "site de culture"],
        rows: [
            ["{{Système digestif}}", "{{Selles et vomissement}}" , "{{Contact direct et indirect et gouttelettes}}", "{{Bouche et anus}}", "{{Gants, blouse et masque}}", "{{rectal|rectale}}"],
        ]
    }
}
  ]
},
     
     preventionInfections1: {
  subject: "Soins infirmiers - Labo",
  title: "Prévention et contrôle des infections - Terminologie",
  description: "Identifier les termes associés à la prévention et au contrôle des infections à partir de leurs définitions.",
  questions: [
                {
      question: "Que veux dire BGNMR",
      correctAnswer: [
        "bacilles à Gram négatif multirésistants", "bacilles Gram négatif multirésistants"
      ],
      type: "text"
    },
           {
      question: "Que veux dire MPOC",
      correctAnswer: [
        "maladie pulmonaire obstructive chronique",
      ],
      type: "text"
    },
    {
      question: "Que veux dire C. difficile",
      correctAnswer: [
        "Clostridium difficile",
      ],
      type: "text"
    },
    {
      question: "Que veux dire ERV",
      correctAnswer: [
        "Entérocoque résistant à la vancomycine",
      ],
      type: "text"
    },
    {
      question: "Que veux dire SARM",
      correctAnswer: [
        "Staphylocoque aureus résistant à la méthiciline",
      ],
      type: "text"
    },
    {
      question: "Je fais partie de l'un des quatre grands types suivants : bactéries, virus, mycètes et parasites. Je suis susceptible de provoquer une infection. Qui suis-je?",
      correctAnswer: [
        "Agent pathogène",
        "Agent infectieux",
        "Agent pathogène infectieux"
      ],
      type: "text"
    },
    {
      question: "Substance chimique applicable sur les tissus vivants qui tue les microbes ou les empêche de se développer ou de se multiplier. À distinguer des désinfectants utilisés sur les objets et les surfaces.",
      correctAnswer: [
        "Antiseptique",
        "Un antiseptique"
      ],
      type: "text"
    },
    {
      question: "Absence de microorganismes pathogènes.",
      correctAnswer: [
        "Asepsie",
        "L'asepsie"
      ],
      type: "text"
    },
    {
      question: "Regroupement de deux ou plusieurs bénéficiaires colonisés ou infectés par le même microorganisme, qui sont isolés physiquement des autres bénéficiaires non colonisés ou non infectés par ce microorganisme.",
      correctAnswer: [
        "Cohorte",
        "Une cohorte"
      ],
      type: "text"
    },
    {
      question: "Présence de microorganismes dans ou sur un hôte, qui se développent et se multiplient sans envahir les tissus ni altérer les cellules.",
      correctAnswer: [
        "Colonisation",
        "La colonisation"
      ],
      type: "text"
    },
    {
      question: "Présence d'agents infectieux sur les surfaces extérieures du corps, sur ou dans les vêtements, la literie, les instruments médicaux, les objets inanimés, l'eau ou les aliments. Ce terme s'applique aux objets comme aux êtres vivants.",
      correctAnswer: [
        "Contamination",
        "La contamination"
      ],
      type: "text"
    },
    {
      question: "Destruction de la plupart des microbes pathogènes par des procédés mécaniques, physiques ou chimiques.",
      correctAnswer: [
        "Désinfection",
        "La désinfection"
      ],
      type: "text"
    },
    {
      question: "Terme désignant les microorganismes qui résident normalement dans le corps et qui n'entraînent pas de maladie.",
      correctAnswer: [
        "Flore",
        "La flore",
        "Flore normale",
        "Flore microbienne",
        "Microbiote"
      ],
      type: "text"
    },
    {
      question: "Personne qui souffre d'immunodéficience, c'est-à-dire d'une incapacité à produire une réponse immunologique adéquate en présence d'un antigène ou d'un agent.",
      correctAnswer: [
        "Immunosupprimé",
        "Immunosupprimée",
        "Immunodéprimé",
        "Immunodéprimée",
        "Personne immunosupprimée",
        "Personne immunodéprimée"
      ],
      type: "text"
    },
    {
      question: "Situation dans laquelle des agents pathogènes se multiplient dans un organisme. Lorsqu'ils occasionnent des manifestations cliniques, elle est dite symptomatique.",
      correctAnswer: [
        "Infection",
        "L'infection"
      ],
      type: "text"
    },
    {
      question: "Infection acquise à l'hôpital ou dans un autre établissement de santé.",
      correctAnswer: [
        "Infection nosocomiale",
        "Une infection nosocomiale"
      ],
      type: "text"
    },
    {
      question: "Procédure consistant à séparer les personnes infectées de celles qui ne le sont pas pendant la période de contagiosité d'une maladie donnée.",
      correctAnswer: [
        "Isolement",
        "L'isolement"
      ],
      type: "text"
    },
    {
      question: "Ensemble des signes et des symptômes présentés par une personne.",
      correctAnswer: [
        "Manifestations cliniques",
        "Les manifestations cliniques"
      ],
      type: "text"
    },
    {
      question: "Entité microscopique appartenant notamment aux bactéries, aux champignons microscopiques, aux virus ou à certains protozoaires. Ce terme tend à remplacer celui de microbe.",
      correctAnswer: [
        "Microorganisme",
        "Micro-organisme",
        "Microorganismes",
        "Micro-organismes"
      ],
      type: "text"
    },
    {
      question: "Mot provenant de « micro », qui signifie petit, et de « bios », qui signifie vie. Il possède le même sens que le terme microorganisme.",
      correctAnswer: [
        "Microbe",
        "Un microbe"
      ],
      type: "text"
    },
    {
      question: "Quel est le sigle de la prévention et du contrôle des infections?",
      correctAnswer: [
        "PCI",
        "P.C.I."
      ],
      type: "text"
    },
    {
      question: "Personne colonisée par un microorganisme donné dans une ou plusieurs localisations, dont la culture est positive, mais qui ne présente aucun signe ni symptôme d'infection.",
      correctAnswer: [
        "Porteur",
        "Porteuse",
        "Porteur sain",
        "Porteuse saine",
        "Porteur asymptomatique",
        "Porteuse asymptomatique"
      ],
      type: "text"
    },
    {
      question: "Interventions visant à réduire le risque de transmission de microorganismes entre les bénéficiaires et les travailleurs de la santé.",
      correctAnswer: [
        "Précautions",
        "Les précautions"
      ],
      type: "text"
    },
    {
      question: "Phénomène par lequel des microbes deviennent insensibles à l'action de médicaments destinés à les combattre, notamment les antibiotiques.",
      correctAnswer: [
        "Résistance",
        "La résistance",
        "Résistance microbienne",
        "Résistance aux antimicrobiens",
        "Résistance aux antibiotiques",
        "Antibiorésistance"
      ],
      type: "text"
    },
    {
      question: "Donnée objective qui peut être observée ou mesurée, comme un œdème ou un pouls à 100 battements par minute.",
      correctAnswer: [
        "Signe",
        "Un signe",
        "Signe clinique"
      ],
      type: "text"
    },
    {
      question: "Degré de résistance personnelle à une infection.",
      correctAnswer: [
        "Susceptibilité",
        "La susceptibilité"
      ],
      type: "text"
    },
    {
      question: "Donnée subjective ressentie et rapportée par le bénéficiaire, comme la douleur.",
      correctAnswer: [
        "Symptôme",
        "Symptômes",
        "Un symptôme"
      ],
      type: "text"
    }
  ]
},
     soinsInfirmiersEC21: {
    subject: "Soins infirmiers - Labo",
    title: "Examen clinique #2 - Pouls 1",
    description: "Localisez les pouls",
    questions: [
      {
        question: "Nommez le A",
        correctAnswer: ["Pouls temporale","Temporale"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le B",
        correctAnswer: ["Pouls carotidienne","Carotidienne"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le C",
        correctAnswer: ["Pouls apicale","Apicale"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le D",
        correctAnswer: ["Pouls brachiale","Brachiale"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le E",
        correctAnswer: ["Pouls radiale","Radiale"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le F",
        correctAnswer: ["Pouls ulnaire","Ulnaire"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le G",
        correctAnswer: ["Pouls fémorale","Fémorale"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le H",
        correctAnswer: ["Pouls tibiale postérieure","Tibiale postérieure"],
        type: "text",
        image: "/images/pouls.png"
      },      {
        question: "Nommez le I",
        correctAnswer: ["Pouls pédieuse","Pédieuse"],
        type: "text",
        image: "/images/pouls.png"
      },{
        question: "Nommez le J",
        correctAnswer: ["Pouls poplitée","Poplitée"],
        type: "text",
        image: "/images/pouls.png"
      },
      
    ],
  },
    soinsInfirmiersEC22: {
    subject: "Soins infirmiers - Labo",
    title: "Examen clinique #2 - Pouls 2",
    description: "Questions qui suis-je sur l'utilite des pouls.",
    questions: [
      {
        question: "Permet de prendre le pouls de l'enfant ; facile d'accès.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[0],
        type: "radio",
      },      {
        question: "Permet de prendre le pouls d'une personne en état de choc physiologique ou en arrêt cardiaque; facile d'accès.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[1],
        type: "radio",
      },      {
        question: "Permet d'entendre le pouls facilement au stéthoscope. Il est plus précis, surtout lorsque le rythme est irrégulier.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[2],
        type: "radio",
      },      {
        question: "Pouls entendu lorsqu'on mesure la P.A. Permet d'évaluer l'état de la circulation dans l'avant-bras. Utile chez le nourrisson et le jeune enfant.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[3],
        type: "radio",
      },      {
        question: "Sert normalement à prendre le pouls périphérique et à évaluer l'état circulatoire de la main; facile d'accès.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[4],
        type: "radio",
      },      {
        question: "Sert à évaluer l'état de la circulation dans le bras; permet également d'effectuer le test d'Allen modifié pour évaluer l'efficacité de la circulation collatérale avant d'installer un cathéter dans l'artère radiale.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[5],
        type: "radio",
      },      {
        question: "Permet de prendre le pouls pendant un choc physiologique ou un arrêt cardiaque lorsque les autres pouls ne peuvent être palpés; permet également d'évaluer la circulation dans les jambes.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[6],
        type: "radio",
      },      {
        question: "Sert à évaluer l'état de la circulation du membre inférieur.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[7],
        type: "radio",
      },      {
        question: "Permet d'évaluer l'état de la circulation dans le pied et le tiers inférieur de la jambe.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[8],
        type: "radio",
      },{
        question: "Permet d'évaluer l'état de la circulation dans le pied.",
        choices: ["Temporale", "Carotidienne", "Apicale", "Brachiale", "Radiale", "Ulnaire", "Fémorale", "Poplitée", "Tibiale postérieure", "Pédieuse"],
        correctAnswer:[9],
        type: "radio",
      },
    ],
  },
     soinsInfirmiersEC23: {
    subject: "Soins infirmiers - Labo",
    title: "Examen clinique #2",
    description: "Questions générales sur l'examen clinique.",
    questions: [
         {
    question: "Complétez le tableau sur les régions de l'abdomen.",
    type: "fill-blank",
    table: {
        headers: ["", "", ""],
        rows: [
            ["{{Hypocondre droit}}", "{{Épigastre}}" , "{{Hypocondre gauche}}"],
          ["{{Flanc droit}}", "{{Région périombilicale}}" , "{{Flanc gauche}}"],
          ["{{Région illiaque droite}}", "{{Hypogastre}}" , "{{Région illiaque gauche}}"],
            
        ]
    }
},
         {
    question: "Complétez le tableau sur l'IMC (kg/m²).",
    type: "fill-blank",
    table: {
        headers: ["IMC (kg/m²)", "Catégorie"],
        rows: [
            ["Inférieur à 18,5", "{{Poids insuffisant|Maigreur}}"],
            ["18,5 à 24,9", "{{Poids normal}}"],
            ["25,0 à 29,9", "{{Embonpoint|Surpoids}}"],
            ["30,0 à 34,9", "{{Obésité Classe I|Obésité Classe 1|Obésité I|Obésité 1}}"],
            ["35,0 à 39,9", "{{Obésité Classe II|Obésité Classe 2|Obésité II|Obésité 2}}"],
            ["40,0 et plus", "{{Obésité Classe III|Obésité Classe 3|Obésité III|Obésité 3}}"]
        ]
    }
},
      {
        question:
          "Quel est le bruit normal lors d’une auscultation pulmonaire?",
        correctAnswer: "Murmure vésiculaire",
        type: "text",
      },
      {
        question:
          "Quels sont les bruits anormaux lors d’une auscultation pulmonaire?",
        correctAnswer: ["Ronchis", "Crépitants", "Sibilants"],
        type: "text-multiple",
      },
      {
        question:
          "Quelle face faut-il commencer l'auscultation pulmonaire?",
        correctAnswer: ["Face postérieure", "Postérieure"],
        type: "text",
      },
      {
        question:
          "Quelles sont les étapes de l'évaluation abdominale?",
        correctAnswer: ["Inspection", "Auscultation", "Percussion" , "Palpation"],
        type: "text-multiple",
      },
            {
        question:
          "Quel est le bruit normal lors d’une auscultation abdominale?",
        correctAnswer: ["Gargouillis", "Borborygmes"],
        type: "text",
      },
      {
        question:
          "Quelle est la fréquence normale de bruits abdominaux?",
        correctAnswer: ["5 à 35 fois/min", "5 à 35"],
        type: "text",
      },
      {
        question:
          "Après combien de temps que l'absence de bruits intestinaux est confirmée?",
        correctAnswer: ["2 minutes", "2 min"],
        type: "text",
      },
      {
        question:
          "Quels sont les bruits normaux lors d’une percussion abdominale?",
        correctAnswer: ["Tympanisme", "Matité"],
        type: "text-multiple",
      },
      {
        question: "Quel est la forme de cet abdomen?",
        correctAnswer: ["Plat"],
        type: "text",
        image: "/images/abdo1.png",
      },
      {
        question: "Quel est la forme de cet abdomen?",
        correctAnswer: ["Concave","Scaphoïde"],
        type: "text",
        image: "/images/abdo2.png",
      },
      {
        question: "Quel est la forme de cet abdomen?",
        correctAnswer: ["Convexe", "Rond"],
        type: "text",
        image: "/images/abdo3.png",
      },
      {
        question: "Quel est la forme de cet abdomen?",
        correctAnswer: ["Protubérant"],
        type: "text",
        image: "/images/abdo4.png",
      },
      {
        question: "Nommez les risques d'un IMC/tour de taille élevé",
        correctAnswer: ["Maladie cardiovasculaire","Diabète","Hypertension arterielle","Certains formes de cancer" || "cancer"],
        type: "text-multiple",
      },
      {
            question: "Dans quelles situations une évaluation pulmonaire est-elle indiquée?",
            choices: [
                "Lors de la prise des signes vitaux de routine",
                "Lors d'une diminution isolée de l'amplitude articulaire",
                "Lors d'une complication respiratoire postopératoire",
                "Lors de l'apparition d'une rougeur localisée au talon"
            ],
            correctAnswer: [0, 2],
            type: "checkboxes"
        }, {
            question: "Une infirmière effectue sa tournée auprès de plusieurs patients. Quelles observations justifient une évaluation pulmonaire?",
            choices: [
                "Un patient présente une douleur au genou lors de la mobilisation",
                "Un patient présente une toux persistante depuis ce matin",
                "Un patient présente une diminution de l'acuité visuelle",
                "Un patient devient essoufflé lors d'un déplacement habituellement bien toléré"
            ],
            correctAnswer: [1, 3],
            type: "checkboxes"
        }, {
            question: "Quels changements dans l'état clinique d'un patient nécessitent une évaluation pulmonaire rapide?",
            choices: [
                "L'apparition d'une coloration bleutée des lèvres",
                "L'apparition d'une difficulté respiratoire après un épisode d'étouffement",
                "L'apparition d'une ecchymose localisée au site d'une injection",
                "L'apparition d'une douleur localisée au poignet lors de sa mobilisation"
            ],
            correctAnswer: [0, 1],
            type: "checkboxes"
        },

        // ÉVALUATION ABDOMINALE

        {
            question: "Lors de la collecte de données, quelles situations justifient une évaluation abdominale?",
            choices: [
                "Un patient présente une diminution de la force musculaire à la main droite",
                "Un patient présente une absence de selles inhabituelle depuis plusieurs jours",
                "Un patient revient d'une intervention chirurgicale abdominale",
                "Un patient présente une rougeur persistante au niveau du sacrum"
            ],
            correctAnswer: [1, 2],
            type: "checkboxes"
        }, {
            question: "Quelles manifestations rapportées par un patient nécessitent une évaluation abdominale?",
            choices: [
                "Une sensation de brûlure localisée au site d'une injection",
                "Des douleurs intermittentes au ventre accompagnées de crampes",
                "Une sensation de picotement aux extrémités des doigts",
                "Des nausées persistantes depuis le dernier repas"
            ],
            correctAnswer: [1, 3],
            type: "checkboxes"
        }, {
            question: "Une infirmière constate des changements dans l'état de santé de plusieurs patients. Lesquels justifient une évaluation abdominale?",
            choices: [
                "Un patient présente plusieurs épisodes de vomissements depuis son réveil",
                "Un patient présente un œdème localisé à la cheville après une entorse",
                "Un patient présente une augmentation inhabituelle de la fréquence de ses selles, qui sont liquides",
                "Un patient présente une diminution de la sensibilité cutanée au niveau de l'avant-bras"
            ],
            correctAnswer: [0, 2],
            type: "checkboxes"
        }
    ],
  },
     SS2: {
  subject: "Soins infirmiers",
  title: "Système de santé",
  description: "Faites le test",
  questions: [
    {
  question: "Que veux dire CISSS",
  correctAnswer: ["centres intégrés de santé et de services sociaux"],
  type: "text"
    },
    {
  question: "Que veux dire CIUSSS",
  correctAnswer: ["centres intégrés universitaires de santé et de services sociaux"],
  type: "text"
    },
    {
  question: "Que veux dire CLSC",
  correctAnswer: ["Centres locaux de services communautaires"],
  type: "text"
    },
    {
  question: "Que veux dire CHSLD",
  correctAnswer: ["Centres d'hébergement et de soins de longue durée"],
  type: "text"
    },
    {
  question: "Que veux dire CH",
  correctAnswer: ["Centres hospitaliers"],
  type: "text"
    },
    {
    question: "Pour assurer la protection du public, l'infirmière doit posséder les {{connaissances}} et les {{compétences}} nécessaires à une {{pratique professionnelle}} prudente et diligente reconnue par un {{permis d'exercice}}.",
    type: "fill-blank"
    },
    {
  question: "Quel palier du système de santé alloue les budgets, prend les grandes décisions en matière de santé Québec et emplois de tous les gens qui travaillent au Québec?",
  correctAnswer: ["Centrale"],
  type: "text"
    },
    {
  question: "Quel palier du système de santé donne les services a sa population? (CISSS et CIUSSS)",
  correctAnswer: ["Locale"],
  type: "text"
    },
    {
  question: "Quels sont les 4 domaines d'activités de l'infirmière",
  correctAnswer: ["Clinique", "Gestion", "Enseignement", "Recherche"],
  type: "text-multiple"
    },
  ]},
      PI:{
    subject: "Soins infirmiers",
  title: "Système de santé",
  description: "Faites le test",
  questions: [
    {
  question: "Qui est responsable d’établir les normes de soins, les règles et les règlements?",
  correctAnswer: ["OIIQ"],
  type: "text"
    },
    {
  question: "Quel est le type de profession où il faut être membre professionnel pour porter le titre, mais on a pas d'activités qui est réservé à notre profession. ex:psychologue, travailleur social, ergothérapeute,etc.",
  correctAnswer: ["Profession à titre réservé"],
  type: "text"
    },
    {
  question: "Quel est le type de profession où on doit absolument être membre d’un ordre professionnel pour exercer les actes réservés qui sont prévus par la loi. ex:médecin, avocat, notaire, ingénieur, etc.",
  correctAnswer: ["Profession à exercice exclusif"],
  type: "text"
    },
    {
  question: "Quels sont les champs d'exercise infirmier?",
  correctAnswer: ["Déterminer et assurer le plan de soins et de traitements infirmiers","Évaluer l'état de santé", "Prodiguer des soins"],
  type: "text-multiple"
    },
    {
  question: "Quels sont les rôles de l'infirmier?",
  correctAnswer: ["Soignante","Éducatrice", "Coordonnatrice", "Collaboratrice"],
  type: "text-multiple"
    },
  ]
  },
     
     pharmacocinetique1: {
  subject: "Soins infirmiers",
  title: "Pharmacocinétique - Test 1",
  description: "Niveau facile : reconnaissance des définitions et des étapes du modèle LADME.",
  questions: [
    {
      question: "Qu'est-ce que la pharmacocinétique?",
      choices: [
        "L'étude des effets thérapeutiques des médicaments",
        "L'étude du devenir du médicament dans l'organisme",
        "L'étude des mécanismes d'action des médicaments",
        "L'étude des effets indésirables des médicaments"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Quelles sont les cinq étapes de la pharmacocinétique?",
      choices: [
        "Absorption, libération, distribution, métabolisme et excrétion",
        "Libération, distribution, absorption, métabolisme et excrétion",
        "Libération, absorption, métabolisme, distribution et excrétion",
        "Libération, absorption, distribution, métabolisme et excrétion"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Qu'est-ce que la libération?",
      choices: [
        "La libération du principe actif de sa forme pharmaceutique",
        "Le passage du médicament dans la circulation sanguine",
        "La transformation chimique du médicament",
        "La répartition du médicament dans les tissus"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Qu'est-ce que l'absorption?",
      choices: [
        "La dissolution du principe actif",
        "La transformation du médicament en métabolites",
        "Le passage du médicament de son site d'administration vers la circulation sanguine",
        "La répartition du médicament dans les organes"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Qu'est-ce que la distribution?",
      choices: [
        "La transformation chimique du médicament",
        "La répartition du médicament dans les tissus et les organes",
        "La libération du principe actif",
        "L'élimination du médicament dans les urines"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Qu'est-ce que le métabolisme?",
      choices: [
        "La dissolution du principe actif",
        "Le passage du médicament dans le sang",
        "La répartition du médicament dans les tissus",
        "La transformation chimique du médicament par l'organisme"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Qu'est-ce que l'excrétion?",
      choices: [
        "L'élimination du médicament ou de ses métabolites hors de l'organisme",
        "La transformation du médicament par les enzymes",
        "La liaison du médicament aux protéines plasmatiques",
        "Le passage du médicament vers la circulation sanguine"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Quels sont les principaux organes responsables du métabolisme et de l'excrétion de nombreux médicaments, respectivement?",
      choices: [
        "Les reins et le foie",
        "L'estomac et les intestins",
        "Le foie et les reins",
        "Les poumons et le pancréas"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Associez chaque étape de la pharmacocinétique à sa définition.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Libération du principe actif de sa forme pharmaceutique",
          answer: "Libération"
        },
        {
          prompt: "Passage du médicament de son site d'administration vers la circulation sanguine",
          answer: "Absorption"
        },
        {
          prompt: "Répartition du médicament dans les tissus et les organes",
          answer: "Distribution"
        },
        {
          prompt: "Transformation chimique du médicament",
          answer: "Métabolisme"
        },
        {
          prompt: "Élimination du médicament ou de ses métabolites hors de l'organisme",
          answer: "Excrétion"
        }
      ]
    },
    {
      question: "Associez chaque principe pharmacocinétique à sa définition.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Fraction de la dose administrée qui atteint la circulation systémique sous forme inchangée",
          answer: "Biodisponibilité"
        },
        {
          prompt: "Temps nécessaire pour que la concentration plasmatique du médicament diminue de moitié",
          answer: "Demi-vie"
        },
        {
          prompt: "Métabolisation du médicament par le foie avant son arrivée dans la circulation systémique",
          answer: "Effet de premier passage hépatique"
        },
        {
          prompt: "Concentration plasmatique maximale atteinte par le médicament",
          answer: "Pic de concentration"
        }
      ]
    }
  ]
},
     pharmacocinetique2: {
  subject: "Soins infirmiers",
  title: "Pharmacocinétique - Test 2",
  description: "Niveau intermédiaire : mémorisation, mécanismes et facteurs d'influence.",
  questions: [
    {
      question: "La pharmacocinétique est l'étude du {{devenir}} du {{médicament}} dans l'{{organisme|corps}}.",
      type: "fill-blank"
    },
    {
      question: "Nommez les cinq étapes de la pharmacocinétique.",
      correctAnswer: [
        "Libération",
        "Absorption",
        "Distribution",
        "Métabolisme",
        "Excrétion"
      ],
      type: "text-multiple"
    },
    {
      question: "Quels processus peuvent intervenir lors de la libération du principe actif d'un comprimé classique?",
      choices: [
        "La désintégration du comprimé",
        "La filtration glomérulaire",
        "La dissolution du principe actif",
        "La liaison aux protéines plasmatiques"
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs peuvent influencer la libération du principe actif d'un médicament?",
      choices: [
        "La fonction rénale",
        "La forme pharmaceutique",
        "La concentration d'albumine dans le sang",
        "L'enrobage du comprimé"
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs peuvent influencer l'absorption d'un médicament administré par voie orale?",
      choices: [
        "La présence d'aliments dans le tube digestif",
        "La motilité gastro-intestinale",
        "La filtration glomérulaire",
        "La liaison du médicament aux protéines plasmatiques après son absorption"
      ],
      correctAnswer: [0, 1],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs influencent principalement la distribution d'un médicament?",
      choices: [
        "L'enrobage du comprimé",
        "La dissolution du principe actif dans l'estomac",
        "La vascularisation des tissus",
        "La liaison aux protéines plasmatiques"
      ],
      correctAnswer: [2, 3],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs peuvent influencer le métabolisme hépatique d'un médicament?",
      choices: [
        "La fonction hépatique",
        "La couleur du comprimé",
        "L'activité des enzymes hépatiques",
        "La quantité de comprimés dans le contenant"
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Quels facteurs peuvent influencer directement l'excrétion rénale d'un médicament?",
      choices: [
        "L'enrobage du comprimé",
        "La filtration glomérulaire",
        "La désintégration du comprimé",
        "La perfusion rénale"
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quels énoncés concernant la biodisponibilité sont exacts?",
      choices: [
        "Elle est de 100 % lors d'une administration intraveineuse.",
        "Elle est toujours de 100 % lors d'une administration orale.",
        "Elle représente le temps nécessaire pour diminuer la concentration du médicament de moitié.",
        "Elle peut être diminuée par l'effet de premier passage hépatique."
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Associez chaque situation à sa conséquence pharmacocinétique possible.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Présence d'un enrobage conçu pour retarder la mise à disposition du principe actif",
          answer: "Retard de la libération"
        },
        {
          prompt: "Ralentissement de la vidange gastrique",
          answer: "Retard de l'absorption intestinale"
        },
        {
          prompt: "Diminution du débit sanguin vers un tissu",
          answer: "Ralentissement de la distribution vers ce tissu"
        },
        {
          prompt: "Diminution de l'activité des enzymes responsables de la biotransformation",
          answer: "Ralentissement du métabolisme"
        },
        {
          prompt: "Diminution de la filtration glomérulaire",
          answer: "Diminution possible de l'excrétion rénale"
        },
        {
          prompt: "Métabolisation importante avant l'arrivée dans la circulation systémique",
          answer: "Diminution de la biodisponibilité"
        }
      ]
    }
  ]
},
     ordonnance1: {
  subject: "Soins infirmiers",
  title: "Ordonnance et étiquette - Test 1",
  description: "Niveau facile : terminologie et abréviations.",
  questions: [
    {
      question: "Que signifie l'abréviation PO dans une ordonnance?",
      choices: [
        "Par voie intraveineuse",
        "Par voie orale",
        "Par voie sous-cutanée",
        "Par voie intramusculaire"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Que signifie l'abréviation PRN?",
      choices: [
        "Avant les repas",
        "Au coucher",
        "Tous les jours",
        "Au besoin"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Que signifie l'abréviation BID?",
      choices: [
        "Deux fois par jour",
        "Une fois par jour",
        "Trois fois par jour",
        "Toutes les deux heures"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Que signifie l'abréviation TID?",
      choices: [
        "Toutes les trois heures",
        "Deux fois par jour",
        "Trois fois par jour",
        "Quatre fois par jour"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Que signifie l'abréviation QID?",
      choices: [
        "Toutes les quatre heures",
        "Quatre fois par jour",
        "Une fois par jour",
        "Toutes les 24 heures"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Que signifie le terme STAT dans une ordonnance?",
      choices: [
        "Au besoin",
        "Au coucher",
        "Avant les repas",
        "Immédiatement"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Sur une étiquette de médicament, que représente la mention 500 mg/comprimé?",
      choices: [
        "La quantité de médicament contenue dans chaque comprimé",
        "Le nombre de comprimés dans le contenant",
        "La dose quotidienne maximale",
        "La fréquence d'administration"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Sur une étiquette pharmaceutique, que signifie DIN?",
      choices: [
        "Dose infirmière normalisée",
        "Durée initiale nécessaire",
        "Numéro d'identification du médicament",
        "Dose intraveineuse nominale"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Associez chaque abréviation à sa voie d'administration.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "PO",
          answer: "Orale"
        },
        {
          prompt: "IV",
          answer: "Intraveineuse"
        },
        {
          prompt: "IM",
          answer: "Intramusculaire"
        },
        {
          prompt: "SC",
          answer: "Sous-cutanée"
        },
        {
          prompt: "SL",
          answer: "Sublinguale"
        },
        {
          prompt: "PR",
          answer: "Rectale"
        }
      ]
    },
    {
      question: "Associez chaque élément d'une ordonnance à sa signification.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Quantité de médicament à administrer",
          answer: "Dose"
        },
        {
          prompt: "Nombre de fois où le médicament doit être administré",
          answer: "Fréquence"
        },
        {
          prompt: "Chemin par lequel le médicament est administré",
          answer: "Voie d'administration"
        },
        {
          prompt: "Période pendant laquelle le traitement doit être suivi",
          answer: "Durée"
        },
        {
          prompt: "Raison pour laquelle le médicament est administré",
          answer: "Indication"
        }
      ]
    }
  ]
},
     ordonnance2: {
  subject: "Soins infirmiers",
  title: "Ordonnance et étiquette - Test 2",
  description: "Niveau intermédiaire : décodage et interprétation.",
  questions: [
    {
      question: "Associez chaque abréviation à sa signification.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "BID",
          answer: "Deux fois par jour"
        },
        {
          prompt: "TID",
          answer: "Trois fois par jour"
        },
        {
          prompt: "QID",
          answer: "Quatre fois par jour"
        },
        {
          prompt: "PRN",
          answer: "Au besoin"
        },
        {
          prompt: "STAT",
          answer: "Immédiatement"
        },
        {
          prompt: "q4h",
          answer: "Toutes les quatre heures"
        },
        {
          prompt: "q6h",
          answer: "Toutes les six heures"
        },
        {
          prompt: "q8h",
          answer: "Toutes les huit heures"
        },
        {
          prompt: "q12h",
          answer: "Toutes les douze heures"
        }
      ]
    },
    {
      question: "Ordonnance : Acétaminophène 500 mg PO q6h PRN si douleur. Quels énoncés sont exacts?",
      choices: [
        "La dose prescrite est de 500 mg.",
        "Le médicament doit être administré par voie intraveineuse.",
        "Le médicament peut être administré au besoin pour soulager la douleur, en respectant un intervalle de six heures.",
        "Le médicament doit obligatoirement être administré toutes les six heures."
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Ordonnance : Amoxicilline 500 mg PO TID pendant 7 jours. Quels énoncés sont exacts?",
      choices: [
        "Le médicament doit être administré deux fois par jour.",
        "La dose prescrite est de 500 mg par administration.",
        "La durée du traitement est de trois jours.",
        "Le médicament doit être administré par voie orale."
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quels renseignements permettent de vérifier la validité et l'identification d'une ordonnance?",
      choices: [
        "L'identification de la personne",
        "Le numéro de chambre uniquement",
        "La couleur du contenant du médicament",
        "L'identification du prescripteur autorisé"
      ],
      correctAnswer: [0, 3],
      type: "checkboxes"
    },
    {
      question: "Quels renseignements permettent de vérifier la traçabilité et la péremption d'un médicament?",
      choices: [
        "Le numéro de chambre du patient",
        "Le numéro de lot",
        "La date de péremption",
        "Le nom de l'infirmière responsable"
      ],
      correctAnswer: [1, 2],
      type: "checkboxes"
    },
    {
      question: "Étiquette : Acétaminophène 325 mg/comprimé, contenant de 100 comprimés. Quels énoncés sont exacts?",
      choices: [
        "Chaque comprimé contient 325 mg d'acétaminophène.",
        "La dose prescrite au patient est nécessairement de 325 mg.",
        "Le contenant renferme 100 comprimés.",
        "Chaque comprimé contient 100 mg d'acétaminophène."
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Ordonnance : Furosémide 20 mg PO BID. Le nom du médicament est {{furosémide}}, la dose est de {{20 mg|20mg}}, la voie d'administration est {{orale|PO}} et la fréquence est de {{deux fois par jour|2 fois par jour}}.",
      type: "fill-blank"
    },
    {
      question: "Ordonnance : Amoxicilline 250 mg PO q8h pendant 10 jours. La dose est de {{250 mg|250mg}}, l'intervalle entre les administrations est de {{8 heures|8 h|8h}} et la durée du traitement est de {{10 jours|dix jours}}.",
      type: "fill-blank"
    },
    {
      question: "Étiquette : Tylenol — Acétaminophène 500 mg/comprimé. Le nom commercial est {{Tylenol}}, le nom générique est {{acétaminophène}} et la teneur est de {{500 mg|500mg}} par comprimé.",
      type: "fill-blank"
    },
    {
      question: "Ordonnance : Acétaminophène 500 mg PO q6h PRN si douleur. Quelle est l'indication justifiant l'administration du médicament?",
      correctAnswer: [
        "Douleur",
        "La douleur",
        "Présence de douleur",
        "Soulagement de la douleur"
      ],
      type: "text"
    }
  ]
},
     
demarcheSoins1: {
  subject: "Soins infirmiers",
  title: "Démarche de soins - Test 1",
  description: "Niveau facile : reconnaissance des étapes et des concepts.",
  questions: [
    {
      question: "Qu'est-ce que la démarche de soins selon McGill?",
      choices: [
        "Un processus de diagnostic médical",
        "Un processus systématique, dynamique et collaboratif visant à promouvoir la santé",
        "Une méthode de classification des maladies",
        "Un ensemble de traitements prescrits par le médecin"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Quel est l'objectif principal de la démarche de soins selon McGill?",
      choices: [
        "Éliminer tous les problèmes de santé",
        "Prendre les décisions à la place de la personne",
        "Assurer uniquement le confort physique",
        "Promouvoir la santé et développer le potentiel de la personne et de sa famille"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Quelle est la première étape de la démarche de soins?",
      choices: [
        "Collecte de données",
        "Planification",
        "Intervention",
        "Analyse et interprétation"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "À quelle étape l'infirmière détermine-t-elle les besoins, les problèmes et les forces de la personne?",
      choices: [
        "Collecte de données",
        "Évaluation",
        "Analyse et interprétation",
        "Intervention"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "À quelle étape l'infirmière établit-elle les objectifs de soins?",
      choices: [
        "Évaluation",
        "Planification",
        "Collecte de données",
        "Intervention"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "À quelle étape l'infirmière met-elle en œuvre les soins planifiés?",
      choices: [
        "Planification",
        "Analyse et interprétation",
        "Collecte de données",
        "Intervention"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "À quelle étape l'infirmière vérifie-t-elle l'atteinte des objectifs de soins?",
      choices: [
        "Évaluation",
        "Planification",
        "Intervention",
        "Collecte de données"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Avec qui l'infirmière établit-elle les objectifs de soins selon McGill?",
      choices: [
        "Uniquement avec le médecin",
        "Uniquement avec les autres infirmières",
        "Avec la personne et sa famille",
        "Elle les établit seule"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Associez chaque étape de la démarche de soins à sa fonction.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Recueillir les renseignements concernant la personne et sa famille",
          answer: "Collecte de données"
        },
        {
          prompt: "Déterminer les besoins, les problèmes et les forces",
          answer: "Analyse et interprétation"
        },
        {
          prompt: "Établir les objectifs et choisir les interventions",
          answer: "Planification"
        },
        {
          prompt: "Mettre en œuvre les soins planifiés",
          answer: "Intervention"
        },
        {
          prompt: "Vérifier l'atteinte des objectifs",
          answer: "Évaluation"
        }
      ]
    },
    {
      question: "Associez chaque dimension de la collecte de données à sa définition.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "État de santé, manifestations et perception de la santé",
          answer: "Situation de santé"
        },
        {
          prompt: "Conséquences de la situation de santé sur la vie quotidienne",
          answer: "Impacts"
        },
        {
          prompt: "Efforts et stratégies pour faire face à la situation",
          answer: "Coping"
        },
        {
          prompt: "Milieu de vie, relations familiales et ressources disponibles",
          answer: "Contextes familial et environnemental"
        }
      ]
    }
  ]
},
     demarcheSoins2: {
  subject: "Soins infirmiers",
  title: "Démarche de soins - Test 2",
  description: "Niveau intermédiaire : compréhension et mémorisation.",
  questions: [
    {
      question: "La démarche de soins selon McGill est un processus {{systématique}}, {{dynamique}} et {{collaboratif}} qui vise à promouvoir la santé de la personne et de sa famille.",
      type: "fill-blank"
    },
    {
      question: "Quels éléments caractérisent la démarche de soins selon McGill?",
      choices: [
        "La mobilisation des forces et des ressources de la personne",
        "La détermination des objectifs uniquement par l'infirmière",
        "La collaboration avec la personne et sa famille",
        "Une attention exclusivement portée aux problèmes de santé"
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Quelles activités appartiennent à la collecte de données?",
      choices: [
        "Déterminer les interventions à réaliser",
        "Recueillir les manifestations de la maladie",
        "Vérifier l'atteinte des objectifs de soins",
        "Explorer les stratégies de coping de la personne"
      ],
      correctAnswer: [1, 3],
      type: "checkboxes"
    },
    {
      question: "Quelles activités appartiennent à l'analyse et à l'interprétation des données?",
      choices: [
        "Déterminer les besoins de la personne à partir des renseignements recueillis",
        "Identifier les facteurs qui facilitent ou entravent le coping",
        "Mettre en œuvre les interventions planifiées",
        "Mesurer les résultats obtenus après les interventions"
      ],
      correctAnswer: [0, 1],
      type: "checkboxes"
    },
    {
      question: "Quelles activités appartiennent à la planification des soins?",
      choices: [
        "Recueillir les antécédents de santé",
        "Vérifier les progrès réalisés après les interventions",
        "Établir des objectifs en collaboration avec la personne",
        "Choisir les interventions permettant d'atteindre les objectifs"
      ],
      correctAnswer: [2, 3],
      type: "checkboxes"
    },
    {
      question: "Quelles activités appartiennent à l'évaluation des résultats?",
      choices: [
        "Vérifier l'efficacité des interventions",
        "Déterminer les objectifs initiaux de soins",
        "Vérifier si les objectifs ont été atteints",
        "Effectuer l'enseignement initial à la personne"
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Associez chaque caractéristique de la démarche de soins à sa signification.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Suit des étapes structurées et organisées",
          answer: "Systématique"
        },
        {
          prompt: "Évolue selon les changements de la situation",
          answer: "Dynamique"
        },
        {
          prompt: "Repose sur un partenariat avec la personne et sa famille",
          answer: "Collaborative"
        },
        {
          prompt: "Est adaptée à la situation unique de la personne",
          answer: "Individualisée"
        },
        {
          prompt: "Favorise l'acquisition de connaissances et d'habiletés",
          answer: "Éducative"
        },
        {
          prompt: "Nécessite une réévaluation régulière",
          answer: "Continue"
        },
        {
          prompt: "Mobilise les capacités et les ressources existantes",
          answer: "Centrée sur les forces"
        }
      ]
    },
    {
      question: "Nommez les quatre dimensions à explorer lors de la collecte de données selon McGill.",
      correctAnswer: [
        "Situation de santé",
        "Impacts",
        "Coping",
        "Contextes familial et environnemental"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les cinq catégories de facteurs influençant le coping de la personne et de sa famille.",
      correctAnswer: [
        "Forces",
        "Croyances",
        "Motivation",
        "Readiness",
        "Défis"
      ],
      type: "text-multiple"
    },
    {
      question: "Complétez les étapes de la démarche de soins dans l'ordre : {{collecte de données}}, {{analyse et interprétation|analyse et interprétation des données}}, {{planification|planification des soins}}, {{intervention|exécution des interventions}} et {{évaluation|évaluation des résultats}}.",
      type: "fill-blank"
    }
  ]
},
mcgill1: {
  subject: "Soins infirmiers",
  title: "Modèle McGill - Test 1",
  description: "Niveau facile : reconnaissance des concepts.",
  questions: [
    {
      question: "Qu'est-ce qu'un modèle conceptuel?",
      choices: [
        "Un outil de diagnostic médical",
        "Un cadre de référence théorique qui guide la pratique infirmière",
        "Une méthode de classification des maladies",
        "Un ensemble de techniques de soins"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Dans quel paradigme professionnel s'inscrit le modèle McGill?",
      choices: [
        "La catégorisation",
        "La transformation",
        "L'intégration",
        "La spécialisation"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Quels sont les quatre concepts du métaparadigme professionnel?",
      choices: [
        "Personne, santé, environnement et soins",
        "Personne, maladie, traitement et autonomie",
        "Santé, coping, apprentissage et développement",
        "Personne, famille, forces et ressources"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Selon le modèle McGill, comment définit-on la santé?",
      choices: [
        "L'absence complète de maladie",
        "Le fonctionnement normal des organes",
        "La capacité de vivre sans assistance",
        "Un processus dynamique d'apprentissage et de développement"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Selon McGill, qui constitue l'unité de soins?",
      choices: [
        "La personne uniquement",
        "La personne et sa famille",
        "La famille uniquement",
        "L'équipe interprofessionnelle"
      ],
      correctAnswer: 1,
      type: "radio"
    },
    {
      question: "Qu'est-ce que le coping?",
      choices: [
        "L'ensemble des symptômes d'une maladie",
        "La capacité de diagnostiquer un problème",
        "Les efforts déployés pour faire face à une situation difficile",
        "L'élimination complète des stresseurs"
      ],
      correctAnswer: 2,
      type: "radio"
    },
    {
      question: "Quel est l'objectif principal des soins selon McGill?",
      choices: [
        "Promouvoir la santé et développer le potentiel de la personne et de sa famille",
        "Éliminer toute forme de dépendance",
        "Prendre les décisions à la place de la personne",
        "Se concentrer uniquement sur les problèmes physiques"
      ],
      correctAnswer: 0,
      type: "radio"
    },
    {
      question: "Sur quoi repose principalement la relation entre l'infirmière et la personne/famille?",
      choices: [
        "L'autorité",
        "La dépendance",
        "L'obéissance",
        "La collaboration"
      ],
      correctAnswer: 3,
      type: "radio"
    },
    {
      question: "Associez chaque notion à sa définition.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Cadre théorique qui guide la pratique infirmière",
          answer: "Modèle conceptuel"
        },
        {
          prompt: "Vision générale de la discipline infirmière",
          answer: "Paradigme professionnel"
        },
        {
          prompt: "Ensemble des quatre concepts fondamentaux de la discipline",
          answer: "Métaparadigme professionnel"
        }
      ]
    },
    {
      question: "Associez chaque dimension de la collecte de données à sa description.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Problèmes de santé, manifestations et perception de la santé",
          answer: "Situation de santé"
        },
        {
          prompt: "Conséquences de la situation sur la vie quotidienne",
          answer: "Impacts"
        },
        {
          prompt: "Stratégies utilisées pour faire face à la situation",
          answer: "Coping"
        },
        {
          prompt: "Relations familiales, milieu de vie et ressources disponibles",
          answer: "Contextes familial et environnemental"
        }
      ]
    }
  ]
},

mcgill2: {
  subject: "Soins infirmiers",
  title: "Modèle McGill - Test 2",
  description: "Niveau intermédiaire : mémorisation des concepts et des rôles.",
  questions: [
    {
      question: "Le modèle McGill s'inscrit dans le paradigme de l'{{intégration}}. L'infirmière agit principalement {{avec}} la personne plutôt qu'à sa place.",
      type: "fill-blank"
    },
    {
      question: "Quels énoncés correspondent au modèle McGill?",
      choices: [
        "La personne et sa famille possèdent des forces et des ressources.",
        "La santé correspond uniquement à l'absence de maladie.",
        "L'apprentissage favorise le développement de la santé.",
        "L'infirmière doit déterminer seule les objectifs de soins."
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Associez chaque concept du métaparadigme à sa définition selon McGill.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Unité de soins possédant des forces et un potentiel de développement",
          answer: "Personne"
        },
        {
          prompt: "Processus dynamique d'apprentissage et de développement",
          answer: "Santé"
        },
        {
          prompt: "Contexte dans lequel la personne évolue, interagit et apprend",
          answer: "Environnement"
        },
        {
          prompt: "Processus de collaboration favorisant la santé",
          answer: "Soins"
        }
      ]
    },
    {
      question: "Associez chaque rôle de l'infirmière à sa fonction.",
      type: "dragdrop",
      pairs: [
        {
          prompt: "Travaille en partenariat avec la personne et sa famille",
          answer: "Collaboratrice"
        },
        {
          prompt: "Facilite l'accès aux ressources et crée des conditions favorables à l'apprentissage",
          answer: "Facilitatrice"
        },
        {
          prompt: "Encourage et accompagne la personne dans l'atteinte de ses objectifs",
          answer: "Coach"
        },
        {
          prompt: "Utilise ses connaissances et son jugement clinique",
          answer: "Experte"
        },
        {
          prompt: "Démontre des comportements et des attitudes que la personne peut reproduire",
          answer: "Modèle de rôle"
        },
        {
          prompt: "Prodigue des soins répondant aux besoins de la personne",
          answer: "Soignante"
        }
      ]
    },
    {
      question: "Quels éléments font partie de la collecte de données selon McGill?",
      choices: [
        "Les stratégies d'adaptation de la personne",
        "Uniquement les manifestations physiques de la maladie",
        "Les conséquences de la situation de santé sur la famille",
        "Uniquement les interventions prescrites par le médecin"
      ],
      correctAnswer: [0, 2],
      type: "checkboxes"
    },
    {
      question: "Je représente les efforts cognitifs et comportementaux déployés par la personne pour faire face à une situation difficile. Qui suis-je?",
      correctAnswer: ["Coping", "Le coping"],
      type: "text"
    },
    {
      question: "Une infirmière demande à un patient ce qu'il fait habituellement lorsqu'il se sent anxieux. Quelle dimension de la collecte de données explore-t-elle?",
      correctAnswer: ["Coping", "Le coping"],
      type: "text"
    },
    {
      question: "Une infirmière demande à une patiente comment sa maladie affecte son sommeil, ses loisirs et ses activités quotidiennes. Quelle dimension explore-t-elle?",
      correctAnswer: ["Impacts", "Les impacts"],
      type: "text"
    }
  ]
},

mcgill3: {
  subject: "Soins infirmiers",
  title: "Modèle McGill - Test 3",
  description: "Niveau difficile : rappel actif et application clinique.",
  questions: [
    {
      question: "Nommez les quatre concepts du métaparadigme professionnel.",
      correctAnswer: [
        "Personne",
        "Santé",
        "Environnement",
        "Soins"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les trois grands paradigmes professionnels de la discipline infirmière.",
      correctAnswer: [
        "Catégorisation",
        "Intégration",
        "Transformation"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les six rôles de l'infirmière selon le modèle McGill.",
      correctAnswer: [
        "Collaboratrice",
        "Facilitatrice",
        "Coach",
        "Experte",
        "Modèle de rôle",
        "Soignante"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les quatre dimensions à explorer lors de la collecte de données selon McGill.",
      correctAnswer: [
        "Situation de santé",
        "Impacts",
        "Coping",
        "Contextes familial et environnemental"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les cinq catégories de facteurs influençant le coping de la personne et de sa famille.",
      correctAnswer: [
        "Forces",
        "Croyances",
        "Motivation",
        "Readiness",
        "Défis"
      ],
      type: "text-multiple"
    },
    {
      question: "Nommez les cinq étapes générales de la démarche de soins.",
      correctAnswer: [
        "Collecte de données",
        "Analyse et interprétation",
        "Planification",
        "Intervention",
        "Évaluation"
      ],
      type: "text-multiple"
    },
    {
      question: "Complétez les définitions. Le {{métaparadigme professionnel|métaparadigme}} représente les concepts fondamentaux de la discipline infirmière. Le {{paradigme professionnel|paradigme}} représente sa vision générale. Le {{modèle conceptuel}} constitue un cadre de référence théorique qui guide la pratique infirmière.",
      type: "fill-blank"
    },
    {
      question: "Identifiez les rôles de l'infirmière. Lorsqu'elle établit des objectifs conjointement avec la personne, elle agit comme {{collaboratrice}}. Lorsqu'elle mobilise les ressources nécessaires à l'apprentissage, elle agit comme {{facilitatrice}}. Lorsqu'elle encourage la personne à persévérer malgré ses difficultés, elle agit comme {{coach}}.",
      type: "fill-blank"
    },
    {
      question: "Identifiez les rôles de l'infirmière. Lorsqu'elle utilise son jugement clinique pour interpréter des manifestations, elle agit comme {{experte}}. Lorsqu'elle démontre un comportement que la personne peut reproduire, elle agit comme {{modèle de rôle}}. Lorsqu'elle prodigue des soins d'hygiène et de confort, elle agit comme {{soignante}}.",
      type: "fill-blank"
    },
    {
      question: "Une résidente en CHSLD vit difficilement la détérioration de l'état de santé de son mari. Identifiez les dimensions explorées par les questions suivantes. « Comment percevez-vous votre état de santé actuellement? » : {{situation de santé}}. « Quelles sont les conséquences de cette situation sur votre sommeil? » : {{impacts|impact}}. « Que faites-vous pour diminuer votre anxiété? » : {{coping}}. « Quelles personnes sont disponibles pour vous soutenir? » : {{contextes familial et environnemental|contexte familial et environnemental}}.",
      type: "fill-blank"
    }
  ]
},
  psychologieAdo1: {
    title: "Psychologie - Adolescence - Test 1",
    description: "Le développement physique et cognitif à l'adolescence.",
    questions: [
      // ========================================
      // TEXT (12 questions)
      // ========================================

      {
        question:
          "Je suis une période de transition développementale qui comporte des changements physiques, cognitifs, affectifs et sociaux.",
        correctAnswer: ["Adolescence", "L'adolescence"],
        type: "text",
      },
      {
        question:
          "Je suis une étape du développement physique au terme de laquelle l'individu devient apte à procréer.",
        correctAnswer: ["Puberté", "La puberté"],
        type: "text",
      },
      {
        question: "Quel système déclenche la puberté?",
        correctAnswer: ["Système endocrinien", "Le système endocrinien"],
        type: "text",
      },
      {
        question:
          "Je suis un trouble psychologique caractérisé par un refus de maintenir un poids corporel minimal normal pour l'âge et la taille ainsi que par une peur extrême de prendre du poids.",
        correctAnswer: ["Anorexie mentale", "Anorexie"],
        type: "text",
      },
      {
        question:
          "Je suis un trouble psychologique caractérisé par de brèves crises de frénésie alimentaire suivies de comportements compensatoires.",
        correctAnswer: ["Boulimie", "La boulimie"],
        type: "text",
      },
      {
        question:
          "Selon Piaget, quel stade du développement cognitif apparaît habituellement à l'adolescence?",
        correctAnswer: [
          "Pensée formelle",
          "Opérations formelles",
          "Stade de la pensée formelle",
          "Stade des opérations formelles",
        ],
        type: "text",
      },
      {
        question:
          "Je suis la capacité de raisonner sur des objets non tangibles, des expériences non vécues et des métaphores.",
        correctAnswer: ["Pensée abstraite", "La pensée abstraite"],
        type: "text",
      },
      {
        question:
          "Je suis la capacité de formuler des hypothèses pour expliquer des événements et d'envisager diverses solutions à un problème.",
        correctAnswer: [
          "Raisonnement hypothético-déductif",
          "Raisonnement hypothéticodéductif",
        ],
        type: "text",
      },
      {
        question:
          "Je consiste à entretenir des pensées négatives à propos d'un événement passé, ce qui peut provoquer de l'anxiété.",
        correctAnswer: ["Rumination", "La rumination"],
        type: "text",
      },
      {
        question: "Je consiste à s'évader par la pensée et l'imaginaire.",
        correctAnswer: ["Rêverie", "La rêverie"],
        type: "text",
      },
      {
        question:
          "Je suis une forme de pensée qui consiste à envisager des possibilités selon le principe « si... alors... ».",
        correctAnswer: ["Spéculation", "La spéculation"],
        type: "text",
      },
      {
        question:
          "Je suis la capacité d'explorer son monde intérieur et de s'autoanalyser afin de participer à son propre développement.",
        correctAnswer: ["Introspection", "L'introspection"],
        type: "text",
      },

      // ========================================
      // TEXT-MULTIPLE (5 questions)
      // ========================================

      {
        question:
          "Nommez les 4 dimensions du développement qui subissent des changements durant l'adolescence.",
        correctAnswer: ["Physique", "Cognitive", "Affective", "Sociale"],
        type: "text-multiple",
      },
      {
        question:
          "Nommez les 3 substances les plus populaires auprès des adolescents selon les notes de cours.",
        correctAnswer: ["Alcool", "Marijuana", "Tabac"],
        type: "text-multiple",
      },
      {
        question:
          "Nommez les 3 manifestations de la dépression chez les adolescents mentionnées dans les notes de cours, autres que la tristesse.",
        correctAnswer: [
          "Irritabilité",
          "Ennui",
          "Incapacité à ressentir du plaisir",
        ],
        type: "text-multiple",
      },
      {
        question:
          "Nommez les 2 principales causes de décès chez les adolescents selon les notes de cours.",
        correctAnswer: ["Accidents", "Suicide"],
        type: "text-multiple",
      },
    ],
  },
  psychologieAdo2: {
    title: "Psychologie - Adolescence - Test 2",
    description: "Le développement physique et cognitif à l'adolescence. (2)",
    questions: [
      // ========================================
      // RADIO (10 questions)
      // ========================================

      {
        question:
          "Quel facteur semble être lié au moment du déclenchement de la puberté chez les filles?",
        choices: [
          "Le niveau adipeux",
          "Le niveau de développement cognitif",
          "Le nombre d'années d'études",
          "Le développement moral",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quelles hormones sont liées à la poussée de croissance pubertaire?",
        choices: [
          "Les hormones thyroïdiennes uniquement",
          "Les hormones sexuelles uniquement",
          "Les hormones de croissance et sexuelles",
          "Les hormones de croissance uniquement",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Vers quel âge commence habituellement la poussée de croissance pubertaire chez les filles?",
        choices: ["7 ans", "10 ans", "12 ou 13 ans", "15 ans"],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Vers quel âge commence habituellement la poussée de croissance pubertaire chez les garçons?",
        choices: ["8 ans", "10 ans", "12 ou 13 ans", "16 ou 17 ans"],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Combien de temps dure approximativement la poussée de croissance pubertaire?",
        choices: ["6 mois", "1 an", "2 ans", "5 ans"],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Selon les notes de cours, quel groupe était davantage touché par le surplus de poids chez les adolescents québécois?",
        choices: [
          "Les filles",
          "Les garçons",
          "Les deux groupes dans la même proportion",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Selon les notes de cours, entre quels âges survient généralement le premier épisode dépressif chez la plupart des personnes qui souffrent de dépression?",
        choices: [
          "5 et 10 ans",
          "10 et 12 ans",
          "15 et 18 ans",
          "25 et 30 ans",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Dans le problème du pendule, un enfant tente diverses solutions sans établir de lien logique entre celles-ci. À quel stade se trouve-t-il?",
        choices: [
          "Stade sensorimoteur",
          "Stade préopératoire",
          "Stade des opérations concrètes",
          "Stade des opérations formelles",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Dans le problème du pendule, un enfant comprend que plusieurs facteurs peuvent avoir un effet, mais il est incapable de les tester systématiquement. À quel stade se trouve-t-il?",
        choices: [
          "Stade sensorimoteur",
          "Stade préopératoire",
          "Stade des opérations concrètes",
          "Stade des opérations formelles",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Dans le problème du pendule, un adolescent fait varier un seul facteur à la fois afin de comparer les effets de chacun. À quel stade se trouve-t-il?",
        choices: [
          "Stade sensorimoteur",
          "Stade préopératoire",
          "Stade des opérations concrètes",
          "Stade des opérations formelles",
        ],
        correctAnswer: 3,
        type: "radio",
      },

      // ========================================
      // CHECKBOXES (8 questions)
      // ========================================

      {
        question:
          "Quels sont les risques associés à un mode de vie sédentaire selon les notes de cours?",
        choices: [
          "Obésité",
          "Diabète de type 2",
          "Diminution du risque de maladies coronariennes",
          "Maladies coronariennes à l'âge adulte",
          "Cancer à l'âge adulte",
          "Amélioration de la santé physique",
        ],
        correctAnswer: [0, 1, 3, 4],
        type: "checkboxes",
      },
      {
        question:
          "Quels énoncés concernant la santé physique et mentale des adolescents sont vrais selon les notes de cours?",
        choices: [
          "Le manque de sommeil est répandu chez les adolescents.",
          "Le taux d'obésité et de surplus de poids a doublé entre 1981 et 2011 chez les adolescents québécois.",
          "La dépression se manifeste nécessairement par de la tristesse.",
          "Les garçons présentent un plus grand nombre de décès par suicide.",
          "Les filles font davantage de tentatives de suicide.",
          "Les filles étaient davantage touchées par le surplus de poids que les garçons.",
        ],
        correctAnswer: [0, 1, 3, 4],
        type: "checkboxes",
      },
      {
        question:
          "Quelles stratégies d'intervention sont appropriées pour accompagner les adolescents durant la puberté?",
        choices: [
          "Rassurer et soutenir les adolescents ayant un développement précoce ou tardif.",
          "Faire de la prévention et de l'éducation sexuelle.",
          "Donner davantage de responsabilités aux adolescents ayant un développement précoce.",
          "Apprendre aux adolescents à respecter les différences.",
          "Sensibiliser les adolescents à l'impact des médias.",
          "Encourager la comparaison avec des modèles physiques irréalistes.",
          "Encourager l'acceptation de soi.",
        ],
        correctAnswer: [0, 1, 3, 4, 6],
        type: "checkboxes",
      },
      {
        question:
          "Quels énoncés concernant le stade de la pensée formelle sont vrais?",
        choices: [
          "Tous les individus atteignent nécessairement ce stade.",
          "Il apparaît habituellement vers 11 ou 12 ans.",
          "Son acquisition est favorisée par le nombre d'années d'études.",
          "Il se développe lorsqu'il est utilisé.",
          "Il se limite au raisonnement sur des objets concrets.",
          "Son acquisition se fait progressivement.",
        ],
        correctAnswer: [1, 2, 3, 5],
        type: "checkboxes",
      },
      {
        question: "Quelles capacités sont associées à la pensée abstraite?",
        choices: [
          "Raisonner sur des objets non tangibles.",
          "Comprendre des métaphores.",
          "Raisonner sur des expériences non vécues.",
          "Se limiter uniquement aux expériences vécues.",
          "Envisager plusieurs solutions à un problème.",
          "Imaginer des mondes possibles en dehors du monde réel.",
        ],
        correctAnswer: [0, 1, 2, 4, 5],
        type: "checkboxes",
      },
      {
        question:
          "Quelles sont les répercussions des changements cognitifs sur le développement du langage à l'adolescence?",
        choices: [
          "Capacité de définir des concepts abstraits.",
          "Utilisation de termes exprimant des relations logiques.",
          "Diminution de la capacité à comprendre les métaphores.",
          "Compréhension des différents sens d'un mot.",
          "Capacité de tenir compte du point de vue de l'autre.",
          "Incapacité d'adapter son discours au niveau de connaissances de l'interlocuteur.",
        ],
        correctAnswer: [0, 1, 3, 4],
        type: "checkboxes",
      },
      {
        question:
          "Quelles sont les répercussions des changements cognitifs à l'adolescence?",
        choices: [
          "Intérêt pour les pensées et les besoins des autres.",
          "Intérêt pour les matières théoriques et les concepts abstraits.",
          "Capacité de se projeter dans le futur.",
          "Disparition complète de l'égocentrisme.",
          "Accès à l'introspection.",
          "Développement moral.",
          "Disparition de la capacité à imaginer différentes solutions.",
        ],
        correctAnswer: [0, 1, 2, 4, 5],
        type: "checkboxes",
      },
      {
        question:
          "Quelles stratégies d'intervention et de communication sont appropriées pour accompagner le développement cognitif de l'adolescent?",
        choices: [
          "Reconnaître l'importance du développement de la pensée critique.",
          "Critiquer l'adolescent devant ses amis.",
          "Comprendre que la pensée formelle s'acquiert progressivement.",
          "Encourager les discussions sur les principes plutôt que sur la décision.",
          "Prendre systématiquement les décisions à la place de l'adolescent.",
          "Soutenir l'adolescent dans ses prises de décision.",
          "L'aider à comprendre qu'une solution parfaite n'existe pas toujours.",
        ],
        correctAnswer: [0, 2, 3, 5, 6],
        type: "checkboxes",
      },

      // ========================================
      // FILL-BLANK (3 questions)
      // ========================================

      {
        question:
          "Selon Piaget, le stade de l'intelligence {{sensorimotrice|sensorimoteur}} se déroule de 0 à 2 ans, le stade de la pensée {{préopératoire}} de 2 à 7 ans, le stade de la pensée {{concrète|des opérations concrètes}} de 7 à 11 ou 12 ans et le stade de la pensée {{formelle|des opérations formelles}} de 11 ou 12 à 15 ans.",
        type: "fill-blank",
      },
      {
        question:
          "Un adolescent qui se croit à l'abri de tous les dangers présente une {{illusion d'invincibilité}}. Un adolescent qui croit avoir un destin privilégié et qui se sent unique présente des {{fabulations personnelles|fabulation personnelle}}. Un adolescent qui croit que les autres s'intéressent autant à ses actions que lui-même présente un {{auditoire imaginaire|conscience de soi excessive}}.",
        type: "fill-blank",
      },
      {
        question:
          "Un adolescent incapable de prendre une décision concernant une situation simple présente de l'{{indécision}}. Un adolescent qui prône certaines valeurs, mais qui agit à l'encontre de celles-ci présente une {{hypocrisie apparente}}. Un adolescent qui imagine un monde parfait, très différent du monde réel, fait preuve d'{{idéalisme}}. Un adolescent qui juge sévèrement les figures d'autorité exerce son {{esprit critique}}.",
        type: "fill-blank",
      },

      // ========================================
      // DRAGDROP (2 questions)
      // ========================================

      {
        question:
          "Associez chaque mise en situation à la manifestation de l'égocentrisme correspondante.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent conduit dangereusement parce qu'il croit qu'aucun accident ne peut lui arriver.",
            answer: "Illusion d'invincibilité",
          },
          {
            prompt:
              "Une adolescente croit qu'elle est destinée à accomplir quelque chose d'exceptionnel et que personne ne vit les mêmes émotions qu'elle.",
            answer: "Fabulations personnelles",
          },
          {
            prompt:
              "Un adolescent croit que tous ses camarades remarquent le bouton qu'il a sur le visage.",
            answer: "Auditoire imaginaire",
          },
          {
            prompt:
              "Une adolescente passe 30 minutes à essayer de choisir les vêtements qu'elle portera à l'école.",
            answer: "Indécision",
          },
          {
            prompt:
              "Un adolescent affirme que la protection de l'environnement est importante, mais jette ses déchets par terre.",
            answer: "Hypocrisie apparente",
          },
          {
            prompt:
              "Une adolescente imagine une société dans laquelle il n'existerait aucune injustice.",
            answer: "Idéalisme",
          },
          {
            prompt:
              "Un adolescent remet constamment en question les compétences et les décisions de ses parents.",
            answer: "Esprit critique",
          },
          {
            prompt:
              "Une adolescente profite de chaque occasion pour débattre et présenter différents points de vue.",
            answer: "Propension à la discussion et à l'argumentation",
          },
        ],
      },
      {
        question:
          "Associez chaque mise en situation au concept cognitif correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent repense constamment à une dispute passée, ce qui augmente son anxiété.",
            answer: "Rumination",
          },
          {
            prompt:
              "Une adolescente s'évade dans son imagination en rêvant à une vie différente.",
            answer: "Rêverie",
          },
          {
            prompt:
              "Un adolescent se demande ce qui arriverait s'il changeait de programme d'études.",
            answer: "Spéculation",
          },
          {
            prompt:
              "Une adolescente analyse ses émotions, ses motivations et ses comportements pour mieux se comprendre.",
            answer: "Introspection",
          },
          {
            prompt:
              "Un adolescent réfléchit aux concepts de liberté, de justice et d'égalité.",
            answer: "Pensée abstraite",
          },
          {
            prompt:
              "Une adolescente formule plusieurs hypothèses pour expliquer ses difficultés scolaires et les vérifie méthodiquement.",
            answer: "Raisonnement hypothético-déductif",
          },
          {
            prompt:
              "Un adolescent adapte ses habitudes d'étude afin d'atteindre son objectif professionnel.",
            answer: "Capacité de se projeter dans le futur",
          },
        ],
      },
    ],
  },

  psychoAdo21: {
    title: "Psychologie - Adolescence - Les pôles (Test 1)",
    description:
      "Questions théoriques et mises en situation sur le développement identitaire.",
    questions: [
      {
        question:
          "Quel est le pôle positif du développement identitaire à l'adolescence?",
        choices: [
          "La fidélité",
          "L'identité",
          "La confusion des rôles",
          "Le fanatisme",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Quel est le pôle négatif du développement identitaire à l'adolescence?",
        choices: [
          "La répudiation",
          "Le fanatisme",
          "La confusion des rôles",
          "L'identité",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quelle force adaptative résulte de l'intégration des deux pôles?",
        choices: ["La fidélité", "L'autonomie", "L'identité", "La répudiation"],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quelle est la mésadaptation associée au développement identitaire à l'adolescence?",
        choices: [
          "La confusion des rôles",
          "La répudiation",
          "La fidélité",
          "Le fanatisme",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quelle est l'inadaptation associée au développement identitaire à l'adolescence?",
        choices: [
          "Le fanatisme",
          "La répudiation",
          "La confusion des rôles",
          "La fidélité",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question: "Quelle caractéristique correspond au pôle positif?",
        choices: [
          "L'incapacité à faire des choix",
          "Le rejet des personnes différentes de soi",
          "La connaissance de ses croyances et de ses aspirations",
          "L'incapacité à changer d'opinion",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question: "Quelle caractéristique correspond au pôle négatif?",
        choices: [
          "La difficulté à s'engager",
          "La rigidité face à ses croyances",
          "La loyauté envers ses valeurs",
          "Le sentiment de supériorité",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question: "Quel est un aspect constructif du pôle négatif?",
        choices: [
          "L'incapacité à changer d'opinion",
          "Le rejet de l'altérité",
          "La rigidité identitaire",
          "La capacité à tolérer l'indécision",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quelle caractéristique représente le mieux l'intégration des deux pôles?",
        choices: [
          "Avoir une identité forte et rigide",
          "Avoir une identité forte, mais souple",
          "Avoir une identité définie uniquement par les autres",
          "Être incapable de s'engager",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question: "Quelle caractéristique est associée au fanatisme?",
        choices: [
          "La capacité à se remettre en question",
          "La tolérance de l'indécision",
          "L'intolérance envers les opinions différentes",
          "La difficulté à choisir une orientation professionnelle",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question: "Quelle caractéristique est associée à la répudiation?",
        choices: [
          "Le développement d'une identité négative",
          "La loyauté envers ses choix",
          "La capacité à se redéfinir",
          "La connaissance de ses aspirations",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Alexandre sait quelle profession il souhaite exercer et connaît ses valeurs et ses aspirations. Quel pôle cette situation illustre-t-elle principalement?",
        choices: [
          "Le fanatisme",
          "La répudiation",
          "La confusion des rôles",
          "L'identité",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Sarah est incapable de choisir une orientation professionnelle. Elle éprouve de la difficulté à s'engager et se laisse diriger par les événements. Quel concept cette situation illustre-t-elle?",
        choices: [
          "La fidélité",
          "La confusion des rôles",
          "Le fanatisme",
          "L'identité",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Thomas demeure loyal à ses valeurs, mais accepte que les autres aient des opinions différentes. Il est également capable de remettre ses croyances en question. Quel concept cette situation illustre-t-elle?",
        choices: [
          "La répudiation",
          "Le fanatisme",
          "La fidélité",
          "La confusion des rôles",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Emma considère que ses valeurs sont supérieures à celles des autres. Elle refuse de considérer tout point de vue différent du sien. Quel concept cette situation illustre-t-elle?",
        choices: [
          "Le fanatisme",
          "La fidélité",
          "La confusion des rôles",
          "La répudiation",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Samuel rejette les personnes qui possèdent une identité bien définie, car elles lui rappellent sa propre confusion identitaire. Quel concept cette situation illustre-t-elle?",
        choices: [
          "L'identité",
          "La fidélité",
          "Le fanatisme",
          "La répudiation",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Léa ne sait pas encore quelle profession choisir, mais elle accepte cette incertitude et demeure ouverte à la possibilité de modifier son parcours. Quel aspect cette situation illustre-t-elle?",
        choices: [
          "La mésadaptation",
          "Un aspect constructif du pôle négatif",
          "L'inadaptation",
          "La rigidité identitaire",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Olivier se définit principalement par ce qu'il ne veut pas être plutôt que par ses propres valeurs et aspirations. Quel concept cette situation illustre-t-elle?",
        choices: [
          "La fidélité",
          "L'identité",
          "La répudiation",
          "Le fanatisme",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Camille possède des convictions bien définies, mais refuse catégoriquement de changer d'opinion, même lorsqu'elle est confrontée à de nouveaux arguments. Quel concept cette situation illustre-t-elle?",
        choices: [
          "Le fanatisme",
          "La fidélité",
          "La confusion des rôles",
          "La répudiation",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Nathan éprouve un sentiment d'infériorité lié à sa confusion identitaire. Il repousse les autres, devient marginal et éprouve de la difficulté à établir des relations intimes et authentiques. Quel concept cette situation illustre-t-elle?",
        choices: [
          "La fidélité",
          "Le fanatisme",
          "L'identité",
          "La répudiation",
        ],
        correctAnswer: 3,
        type: "radio",
      },
    ],
  },

  psychoAdo22: {
    title: "Psychologie - Adolescence - Les pôles (Test 2)",
    description:
      "Associez les concepts, les caractéristiques et les mises en situation.",
    questions: [
      {
        question: "Associez chaque catégorie au concept correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt: "Pôle positif",
            answer: "Identité",
          },
          {
            prompt: "Pôle négatif",
            answer: "Confusion des rôles",
          },
          {
            prompt: "Intégration des deux pôles",
            answer: "Fidélité",
          },
          {
            prompt: "Mésadaptation",
            answer: "Fanatisme",
          },
          {
            prompt: "Inadaptation",
            answer: "Répudiation",
          },
        ],
      },
      {
        question: "Associez chaque caractéristique au concept correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Connaissance de ses rôles, de ses croyances et de ses aspirations.",
            answer: "Identité",
          },
          {
            prompt: "Incapacité à faire des choix et difficulté à s'engager.",
            answer: "Confusion des rôles",
          },
          {
            prompt: "Possession d'une identité forte, mais souple.",
            answer: "Fidélité",
          },
          {
            prompt:
              "Rigidité face à ses croyances et incapacité à changer d'opinion.",
            answer: "Fanatisme",
          },
          {
            prompt:
              "Développement d'une identité négative et rejet de l'altérité.",
            answer: "Répudiation",
          },
        ],
      },
      {
        question: "Associez chaque mise en situation au concept correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Je connais mes valeurs et j'ai choisi mon orientation professionnelle.",
            answer: "Identité",
          },
          {
            prompt:
              "Je ne sais pas ce que je veux et je laisse les événements déterminer mon avenir.",
            answer: "Confusion des rôles",
          },
          {
            prompt:
              "Je demeure loyal à mes valeurs, tout en étant capable de me remettre en question.",
            answer: "Fidélité",
          },
          {
            prompt:
              "Je considère que mes croyances sont supérieures à celles des autres.",
            answer: "Fanatisme",
          },
          {
            prompt:
              "Je me définis principalement par ce que je ne veux pas être.",
            answer: "Répudiation",
          },
        ],
      },
      {
        question: "Associez chaque manifestation au concept correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Avoir un sentiment d'appartenance à un groupe culturel et connaître ses aspirations.",
            answer: "Identité",
          },
          {
            prompt:
              "Éprouver de la difficulté à s'engager sur le plan professionnel ou idéologique.",
            answer: "Confusion des rôles",
          },
          {
            prompt:
              "Faire preuve d'ouverture d'esprit face à la différence tout en restant loyal à soi-même.",
            answer: "Fidélité",
          },
          {
            prompt: "Adopter une vision extrémiste et catégorique.",
            answer: "Fanatisme",
          },
          {
            prompt:
              "Éprouver des difficultés d'intégration sociale et être incapable d'établir des relations intimes et vraies.",
            answer: "Répudiation",
          },
        ],
      },
      {
        question:
          "Associez chaque mise en situation à la catégorie correspondante.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Juliette connaît ses idéaux, ses opinions et ses objectifs professionnels.",
            answer: "Pôle positif",
          },
          {
            prompt:
              "Antoine accepte de ne pas encore savoir ce qu'il veut faire dans la vie et demeure ouvert à différentes possibilités.",
            answer: "Aspect constructif du pôle négatif",
          },
          {
            prompt:
              "Sophie est fidèle à ses convictions, mais accepte de modifier certaines de ses opinions à la suite de nouvelles expériences.",
            answer: "Intégration des deux pôles",
          },
          {
            prompt:
              "Mathieu refuse d'écouter les opinions différentes des siennes et se considère comme supérieur aux autres.",
            answer: "Mésadaptation",
          },
          {
            prompt:
              "Gabriel repousse les personnes ayant une forte identité, puisqu'elles lui rappellent sa propre confusion identitaire.",
            answer: "Inadaptation",
          },
        ],
      },
    ],
  },

  psychoAdo23: {
    title:
      "Psychologie - Adolescence - Les états d'identité de Marcia (Test 1)",
    description:
      "Questions théoriques et mises en situation sur les quatre états d'identité de Marcia.",
    questions: [
      {
        question:
          "Selon Marcia, la formation de l'identité résulte de l'interaction entre quels deux éléments?",
        choices: [
          "L'autonomie et la fidélité",
          "Le questionnement et l'engagement",
          "L'estime de soi et la confiance",
          "La maturation et la socialisation",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité se caractérise par un faible questionnement et un faible engagement?",
        choices: [
          "Identité en moratoire",
          "Identité en réalisation",
          "Identité diffuse",
          "Identité surdéterminée",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité se caractérise par un faible questionnement et un engagement élevé?",
        choices: [
          "Identité surdéterminée",
          "Identité diffuse",
          "Identité en réalisation",
          "Identité en moratoire",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité se caractérise par un questionnement élevé et un faible engagement?",
        choices: [
          "Identité diffuse",
          "Identité surdéterminée",
          "Identité en réalisation",
          "Identité en moratoire",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité se caractérise par un questionnement élevé et un engagement élevé?",
        choices: [
          "Identité en moratoire",
          "Identité en réalisation",
          "Identité diffuse",
          "Identité surdéterminée",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à des relations superficielles, à une faible mobilisation et à une faible coopération?",
        choices: [
          "Identité en réalisation",
          "Identité en moratoire",
          "Identité diffuse",
          "Identité surdéterminée",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à un niveau élevé d'autoritarisme, à une pensée stéréotypée et à l'obéissance à l'autorité?",
        choices: [
          "Identité surdéterminée",
          "Identité diffuse",
          "Identité en moratoire",
          "Identité en réalisation",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à une réflexion intérieure active, à de l'anxiété et à une crainte de réussir?",
        choices: [
          "Identité surdéterminée",
          "Identité diffuse",
          "Identité en réalisation",
          "Identité en moratoire",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à l'autonomie, à l'ouverture d'esprit et à la capacité d'établir des relations intimes?",
        choices: [
          "Identité diffuse",
          "Identité en réalisation",
          "Identité surdéterminée",
          "Identité en moratoire",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à un faible sentiment de donner un sens à sa vie et à un faible développement du raisonnement moral?",
        choices: [
          "Identité en réalisation",
          "Identité en moratoire",
          "Identité diffuse",
          "Identité surdéterminée",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à des relations dépendantes, à un faible niveau d'anxiété et à un sentiment de confiance?",
        choices: [
          "Identité surdéterminée",
          "Identité diffuse",
          "Identité en moratoire",
          "Identité en réalisation",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à un bon développement du raisonnement moral et de l'estime de soi, ainsi qu'à une réflexion intérieure active?",
        choices: [
          "Identité diffuse",
          "Identité surdéterminée",
          "Identité en réalisation",
          "Identité en moratoire",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quel état d'identité est associé à un bon sens de l'humour, à une bonne estime de soi et à la capacité de bien fonctionner sous pression?",
        choices: [
          "Identité surdéterminée",
          "Identité en réalisation",
          "Identité diffuse",
          "Identité en moratoire",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Alexandre ne sait pas quelle profession il souhaite exercer. Il ne cherche pas à découvrir les différentes possibilités et ne se pose aucune question concernant son avenir. Quel est son état d'identité?",
        choices: [
          "Identité en moratoire",
          "Identité surdéterminée",
          "Identité diffuse",
          "Identité en réalisation",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Sarah décide de devenir médecin parce que ses parents souhaitent qu'elle exerce cette profession. Elle s'engage dans ses études sans avoir envisagé d'autres possibilités. Quel est son état d'identité?",
        choices: [
          "Identité surdéterminée",
          "Identité en réalisation",
          "Identité diffuse",
          "Identité en moratoire",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Thomas hésite entre plusieurs programmes d'études. Il participe à des journées portes ouvertes et rencontre des conseillers d'orientation, mais n'a pas encore pris de décision. Quel est son état d'identité?",
        choices: [
          "Identité diffuse",
          "Identité en réalisation",
          "Identité surdéterminée",
          "Identité en moratoire",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Emma a exploré plusieurs professions, évalué ses intérêts et réfléchi à ses valeurs. Après cette période de questionnement, elle décide de poursuivre des études en soins infirmiers. Quel est son état d'identité?",
        choices: [
          "Identité surdéterminée",
          "Identité en réalisation",
          "Identité en moratoire",
          "Identité diffuse",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Samuel adopte les valeurs de sa famille sans jamais les remettre en question. Il obéit facilement à l'autorité et possède une personnalité conventionnelle. Quel est son état d'identité?",
        choices: [
          "Identité diffuse",
          "Identité en moratoire",
          "Identité surdéterminée",
          "Identité en réalisation",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Léa remet activement en question ses croyances et ses valeurs. Elle envisage différentes possibilités, mais cette période de réflexion lui cause de l'anxiété puisqu'elle n'a pas encore pris d'engagement. Quel est son état d'identité?",
        choices: [
          "Identité en moratoire",
          "Identité diffuse",
          "Identité surdéterminée",
          "Identité en réalisation",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Olivier a pris des engagements après avoir exploré différentes possibilités. Il connaît ses forces et ses faiblesses, fait preuve d'autonomie et réfléchit avant de passer à l'action. Quel est son état d'identité?",
        choices: [
          "Identité diffuse",
          "Identité surdéterminée",
          "Identité en moratoire",
          "Identité en réalisation",
        ],
        correctAnswer: 3,
        type: "radio",
      },
    ],
  },

  psychoAdo24: {
    title:
      "Psychologie - Adolescence - Les états d'identité de Marcia (Test 2)",
    description:
      "Associez les états d'identité à leurs caractéristiques, à leurs impacts et aux mises en situation.",
    questions: [
      {
        question:
          "Associez chaque combinaison de questionnement et d'engagement à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt: "Questionnement faible et engagement faible.",
            answer: "Identité diffuse",
          },
          {
            prompt: "Questionnement faible et engagement élevé.",
            answer: "Identité surdéterminée",
          },
          {
            prompt: "Questionnement élevé et engagement faible.",
            answer: "Identité en moratoire",
          },
          {
            prompt: "Questionnement élevé et engagement élevé.",
            answer: "Identité en réalisation",
          },
        ],
      },
      {
        question:
          "Associez chaque description à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Ne s'engage pas, n'envisage pas les différentes possibilités et ne se pose pas de questions.",
            answer: "Identité diffuse",
          },
          {
            prompt:
              "Possède une personnalité conventionnelle et s'engage sans remettre ses choix en question.",
            answer: "Identité surdéterminée",
          },
          {
            prompt:
              "Envisage les différentes possibilités et est en voie de s'engager.",
            answer: "Identité en moratoire",
          },
          {
            prompt:
              "Prend un engagement à la suite d'une période de questionnement.",
            answer: "Identité en réalisation",
          },
        ],
      },
      {
        question:
          "Associez chaque ensemble d'impacts psychologiques à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Absence de sens à la vie, faible bien-être et faible développement du raisonnement moral.",
            answer: "Identité diffuse",
          },
          {
            prompt:
              "Faible niveau d'anxiété, bien-être élevé et sentiment de confiance.",
            answer: "Identité surdéterminée",
          },
          {
            prompt:
              "Anxiété, crainte de réussir et réflexion intérieure active.",
            answer: "Identité en moratoire",
          },
          {
            prompt:
              "Bonne estime de soi, bon sens de l'humour et capacité à bien fonctionner sous pression.",
            answer: "Identité en réalisation",
          },
        ],
      },
      {
        question:
          "Associez chaque ensemble de caractéristiques à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Relations superficielles, faible mobilisation et faible coopération.",
            answer: "Identité diffuse",
          },
          {
            prompt:
              "Relations dépendantes, autoritarisme, pensée stéréotypée et obéissance à l'autorité.",
            answer: "Identité surdéterminée",
          },
          {
            prompt:
              "Bon développement du raisonnement moral et de l'estime de soi, accompagné d'une réflexion intérieure active.",
            answer: "Identité en moratoire",
          },
          {
            prompt:
              "Autonomie, ouverture d'esprit et capacité d'établir des relations intimes.",
            answer: "Identité en réalisation",
          },
        ],
      },
      {
        question:
          "Associez chaque mise en situation à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Juliette n'a aucun projet professionnel. Elle ne cherche pas à connaître ses intérêts et ne réfléchit pas à son avenir.",
            answer: "Identité diffuse",
          },
          {
            prompt:
              "Antoine décide de reprendre l'entreprise familiale sans avoir envisagé d'autres professions. Il suit les attentes de ses parents.",
            answer: "Identité surdéterminée",
          },
          {
            prompt:
              "Sophie explore plusieurs programmes d'études, réfléchit à ses intérêts et remet ses choix en question. Elle n'a pas encore pris de décision.",
            answer: "Identité en moratoire",
          },
          {
            prompt:
              "Mathieu a exploré plusieurs possibilités professionnelles et réfléchi à ses valeurs avant de choisir une carrière qui lui convient.",
            answer: "Identité en réalisation",
          },
        ],
      },
    ],
  },

  psychoAdo25: {
    title: "Psychologie - Adolescence - Impacts de la maladie (Test 1)",
    description:
      "Questions théoriques et mises en situation sur les impacts de la maladie et les stratégies d'intervention.",
    questions: [
      // DÉVELOPPEMENT PUBERTAIRE

      {
        question:
          "Quel est un impact possible de la maladie sur le développement pubertaire de l'adolescent?",
        choices: [
          "Une augmentation de l'autonomie",
          "Un retard pubertaire et de croissance",
          "Une diminution du raisonnement moral",
          "Une augmentation de l'intellectualisation",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Pourquoi la maladie peut-elle accentuer les inquiétudes de l'adolescent concernant sa normalité physique?",
        choices: [
          "Elle augmente son sentiment d'invincibilité.",
          "Elle favorise son autonomie.",
          "Elle accentue l'écart entre son développement physique et celui de ses pairs.",
          "Elle améliore son image corporelle.",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Un adolescent malade éprouve de la difficulté à accepter son apparence physique et ressent un écart entre son moi idéal et la réalité de son corps. Quel aspect de son développement est principalement touché?",
        choices: [
          "Développement pubertaire",
          "Développement cognitif",
          "Développement social",
          "Développement moral",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Quel comportement peut être associé aux impacts de la maladie sur le développement sexuel de l'adolescent?",
        choices: [
          "Une augmentation du rendement scolaire",
          "Une plus grande capacité à se projeter dans l'avenir",
          "Une augmentation de l'autonomie professionnelle",
          "Des conduites de repli et d'évitement",
        ],
        correctAnswer: 3,
        type: "radio",
      },

      // DÉVELOPPEMENT COGNITIF

      {
        question:
          "Quel impact la maladie peut-elle avoir sur le niveau de scolarité de l'adolescent?",
        choices: [
          "Un niveau de scolarité supérieur à ce que son QI lui permettrait",
          "Un niveau de scolarité inférieur à ce que son QI lui permettrait",
          "Une augmentation systématique de son QI",
          "Une diminution systématique de son QI",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Un adolescent malade éprouve de la difficulté à imaginer son avenir et la place qu'il occupera dans la société. Quel aspect de son développement est principalement touché?",
        choices: [
          "Développement pubertaire",
          "Développement affectif",
          "Développement cognitif",
          "Développement sexuel",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Un adolescent croit que les complications de sa maladie ne peuvent pas lui arriver. Il ne respecte donc pas son traitement. Quel concept explique principalement son comportement?",
        choices: [
          "Sentiment d'invincibilité",
          "Intellectualisation",
          "Régression",
          "Retournement contre soi",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Un adolescent souhaite tout connaître sur sa maladie, ses symptômes, ses traitements et ses complications. Quel mécanisme cette situation illustre-t-elle?",
        choices: [
          "Déni",
          "Régression",
          "Retournement contre soi",
          "Intellectualisation",
        ],
        correctAnswer: 3,
        type: "radio",
      },

      // DÉVELOPPEMENT IDENTITAIRE

      {
        question:
          "Quel est un enjeu du développement identitaire chez l'adolescent malade?",
        choices: [
          "L'augmentation du sentiment d'invincibilité",
          "L'intégration d'une image de soi comprenant un corps malade",
          "La diminution du niveau de scolarité",
          "L'augmentation de la dépendance envers ses amis",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Une adolescente doit revoir son choix de carrière en raison des limitations imposées par sa maladie. Selon les catégories du cours, quel aspect de son développement est touché?",
        choices: [
          "Développement pubertaire",
          "Développement affectif",
          "Développement identitaire",
          "Développement social",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Un adolescent doit intégrer les conséquences de sa maladie dans ses projets de vie, notamment dans son projet de fonder une famille. Quel aspect de son développement est principalement concerné?",
        choices: [
          "Développement identitaire",
          "Développement pubertaire",
          "Développement cognitif",
          "Développement affectif",
        ],
        correctAnswer: 0,
        type: "radio",
      },

      // DÉVELOPPEMENT SOCIAL

      {
        question:
          "Pourquoi la maladie peut-elle favoriser l'isolement social chez l'adolescent?",
        choices: [
          "Elle augmente nécessairement son autonomie.",
          "Elle améliore sa capacité à établir des relations.",
          "Elle augmente son nombre d'activités avec ses pairs.",
          "Elle peut limiter sa participation aux activités sociales.",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Quel impact la dépendance envers les parents peut-elle avoir sur le développement social de l'adolescent malade?",
        choices: [
          "Elle favorise la distanciation avec les parents.",
          "Elle peut entraver l'établissement de relations sociales.",
          "Elle augmente nécessairement le nombre d'amis.",
          "Elle élimine le sentiment de rejet.",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Un adolescent malade présente un retard pubertaire qui accentue les différences physiques entre lui et ses pairs. Quelle conséquence sociale peut en découler?",
        choices: [
          "Une augmentation du sentiment d'appartenance",
          "Une amélioration systématique de ses relations",
          "Un repli sur soi ou un rejet par ses pairs",
          "Une diminution de la dépendance envers ses parents",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quelle préférence relationnelle peut être observée chez l'adolescent malade, selon la théorie du cours?",
        choices: [
          "Privilégier les relations avec un ou deux amis",
          "Privilégier exclusivement les grands groupes",
          "Établir uniquement des relations avec des adultes",
          "Rechercher constamment de nouvelles relations",
        ],
        correctAnswer: 0,
        type: "radio",
      },

      // DÉVELOPPEMENT AFFECTIF

      {
        question:
          "Un adolescent malade ne souhaite plus développer son autonomie et préfère que ses parents prennent en charge tous ses besoins. Quel mécanisme cette situation illustre-t-elle?",
        choices: [
          "Intellectualisation",
          "Déni",
          "Retournement contre soi",
          "Régression",
        ],
        correctAnswer: 3,
        type: "radio",
      },
      {
        question:
          "Une adolescente refuse de reconnaître la réalité de sa maladie malgré les informations fournies par son médecin. Quel mécanisme cette situation illustre-t-elle?",
        choices: [
          "Régression",
          "Déni",
          "Intellectualisation",
          "Retournement contre soi",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Un adolescent dirige sa colère et sa haine contre la partie malade de son corps. Quel mécanisme cette situation illustre-t-elle?",
        choices: [
          "Déni",
          "Régression",
          "Retournement contre soi",
          "Intellectualisation",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Quel pourcentage d'adolescents malades est associé au développement de troubles anxieux dans les notes de cours?",
        choices: ["20 %", "10 %", "40 %", "60 %"],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "Un adolescent doit progressivement accepter que sa maladie ne guérira pas. Quel enjeu affectif cette situation illustre-t-elle?",
        choices: [
          "Le sentiment d'invincibilité",
          "L'intégration sociale",
          "Le retard pubertaire",
          "Le deuil de la guérison",
        ],
        correctAnswer: 3,
        type: "radio",
      },

      // STRATÉGIES D'INTERVENTION ET DE COMMUNICATION

      {
        question:
          "Lors d'une intervention auprès d'un adolescent malade accompagné de ses parents, à qui l'infirmière devrait-elle s'adresser en premier?",
        choices: [
          "Aux parents",
          "À l'adolescent",
          "Au médecin traitant",
          "À l'ensemble de la famille sans distinction",
        ],
        correctAnswer: 1,
        type: "radio",
      },
      {
        question:
          "Quelle intervention favorise l'autonomie de l'adolescent malade?",
        choices: [
          "Demander aux parents de prendre toutes les décisions.",
          "Éviter de lui expliquer les soins qu'il reçoit.",
          "Le soutenir afin qu'il prenne en charge sa maladie et les soins qu'elle requiert.",
          "Limiter sa participation aux décisions concernant sa santé.",
        ],
        correctAnswer: 2,
        type: "radio",
      },
      {
        question:
          "Un adolescent exprime de la colère, du désespoir et de l'angoisse concernant sa maladie. Quelle intervention est la plus appropriée?",
        choices: [
          "L'écouter avec empathie et lui permettre d'exprimer ses émotions.",
          "Changer de sujet pour éviter les émotions négatives.",
          "Lui demander de cesser de penser à sa maladie.",
          "Minimiser ses inquiétudes pour le rassurer.",
        ],
        correctAnswer: 0,
        type: "radio",
      },
      {
        question:
          "L'infirmière remarque un changement de comportement chez un adolescent malade. Quelle intervention correspond à son rôle selon les notes de cours?",
        choices: [
          "Ignorer le changement de comportement.",
          "Attendre que les parents interviennent.",
          "Éviter de discuter de ses inquiétudes.",
          "Être attentive au changement et le référer au médecin traitant au besoin.",
        ],
        correctAnswer: 3,
        type: "radio",
      },
    ],
  },

  psychoAdo26: {
    title: "Psychologie - Adolescence - Impacts de la maladie (Test 2)",
    description:
      "Questions d'association sur les impacts de la maladie et les stratégies d'intervention.",
    questions: [
      // DÉVELOPPEMENT PUBERTAIRE

      {
        question:
          "Associez chaque mise en situation à l'impact de la maladie sur le développement pubertaire correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent constate que sa maturation physique est plus lente que celle de ses pairs.",
            answer: "Retard pubertaire et de croissance",
          },
          {
            prompt:
              "Une adolescente se demande si son développement physique est normal comparativement à celui des autres.",
            answer: "Inquiétude face à la normalité",
          },
          {
            prompt:
              "Un adolescent éprouve de la difficulté à accepter la différence entre son apparence souhaitée et son apparence réelle.",
            answer: "Écart entre le moi idéal et la réalité",
          },
          {
            prompt:
              "Une adolescente a l'impression de ne plus reconnaître son propre corps depuis l'apparition de sa maladie.",
            answer: "Sentiment que son corps lui devient étranger",
          },
          {
            prompt:
              "Un adolescent évite les situations liées à la sexualité en raison de ses inquiétudes.",
            answer: "Conduites de repli et d'évitement",
          },
        ],
      },

      // DÉVELOPPEMENT COGNITIF

      {
        question:
          "Associez chaque mise en situation à l'impact de la maladie sur le développement cognitif correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent présente un retard scolaire malgré des capacités intellectuelles qui lui permettraient d'atteindre un niveau supérieur.",
            answer: "Niveau de scolarité inférieur à son potentiel",
          },
          {
            prompt:
              "Une adolescente éprouve de la difficulté à imaginer sa vie adulte et sa place dans la société.",
            answer: "Difficulté à se projeter dans le futur",
          },
          {
            prompt:
              "Un adolescent croit qu'il ne subira aucune complication et ne respecte pas son traitement.",
            answer: "Sentiment d'invincibilité",
          },
          {
            prompt:
              "Une adolescente cherche à tout connaître sur sa maladie et ses traitements.",
            answer: "Intellectualisation",
          },
        ],
      },

      // DÉVELOPPEMENT IDENTITAIRE

      {
        question:
          "Associez chaque mise en situation à l'enjeu du développement identitaire correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent doit apprendre à se définir en tenant compte de la présence de sa maladie dans sa vie.",
            answer: "Intégration d'une image d'un corps malade",
          },
          {
            prompt:
              "Une adolescente doit revoir ses aspirations professionnelles en raison de ses limitations physiques.",
            answer: "Conséquences sur le choix de carrière",
          },
          {
            prompt:
              "Un adolescent s'interroge sur la possibilité d'avoir des enfants et de réaliser son projet familial.",
            answer: "Conséquences sur la capacité à fonder une famille",
          },
        ],
      },

      // DÉVELOPPEMENT SOCIAL

      {
        question:
          "Associez chaque mise en situation à l'impact de la maladie sur le développement social correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent participe à moins d'activités avec ses amis en raison de sa maladie.",
            answer: "Isolement social",
          },
          {
            prompt:
              "Une adolescente doit constamment être accompagnée par ses parents, ce qui complique ses relations avec ses pairs.",
            answer: "Dépendance envers les parents",
          },
          {
            prompt:
              "Un adolescent est exclu de son groupe d'amis en raison des différences physiques causées par sa maladie.",
            answer: "Rejet par les pairs",
          },
          {
            prompt:
              "Une adolescente préfère entretenir des relations avec seulement deux amis proches.",
            answer: "Préférence pour un ou deux amis",
          },
          {
            prompt:
              "Un adolescent a l'impression que les autres portent un regard négatif sur lui en raison de sa maladie.",
            answer: "Sentiment d'être jugé",
          },
          {
            prompt:
              "Une adolescente développe une maturité plus tôt que ses pairs à travers ses expériences liées à la maladie.",
            answer: "Maturité précoce",
          },
        ],
      },

      // DÉVELOPPEMENT AFFECTIF

      {
        question:
          "Associez chaque mise en situation à l'impact de la maladie sur le développement affectif correspondant.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent doit accepter progressivement qu'il ne retrouvera pas l'état de santé qu'il avait auparavant.",
            answer: "Deuil de la guérison",
          },
          {
            prompt:
              "Une adolescente ne souhaite plus être autonome et demande à ses parents de prendre en charge tous ses besoins.",
            answer: "Régression",
          },
          {
            prompt:
              "Un adolescent refuse de reconnaître la réalité de sa maladie.",
            answer: "Déni",
          },
          {
            prompt:
              "Une adolescente dirige sa haine contre la partie malade de son corps.",
            answer: "Retournement contre soi",
          },
          {
            prompt:
              "Un adolescent investit énormément de temps et d'énergie dans l'analyse et la compréhension de sa maladie.",
            answer: "Intellectualisation",
          },
        ],
      },

      // STRATÉGIES D'INTERVENTION ET DE COMMUNICATION

      {
        question:
          "Associez chaque mise en situation à la stratégie d'intervention et de communication la plus appropriée.",
        type: "dragdrop",
        pairs: [
          {
            prompt:
              "Un adolescent est accompagné de ses parents lors d'une consultation.",
            answer: "S'adresser d'abord à l'adolescent, puis aux parents.",
          },
          {
            prompt:
              "Une adolescente souhaite apprendre à gérer elle-même ses traitements.",
            answer:
              "Soutenir la prise en charge de sa maladie et de ses soins.",
          },
          {
            prompt:
              "Un adolescent souhaite discuter de ses inquiétudes en fin de soirée.",
            answer: "Saisir le moment présent et être à l'écoute.",
          },
          {
            prompt:
              "Une adolescente présente un changement de comportement préoccupant.",
            answer:
              "Être attentif au changement et la référer au médecin traitant au besoin.",
          },
          {
            prompt: "Un adolescent exprime de la colère et du désespoir.",
            answer:
              "Permettre l'expression des émotions et faire preuve d'empathie.",
          },
          {
            prompt:
              "Une adolescente demeure silencieuse après avoir discuté de sa maladie.",
            answer: "Respecter les périodes de silence.",
          },
          {
            prompt:
              "Un adolescent semble inquiet de l'évolution de sa maladie, mais n'aborde pas spontanément le sujet.",
            answer:
              "Lui poser des questions sur ses craintes et ses inquiétudes.",
          },
        ],
      },
    ],
  },

  corpsHumain181: {
    title: "Corps humain chapitre 8 - Test 1",
    description: "Premier test du chapitre 8",
    questions: [
      {
        question:
          "Je suis un groupe de cellules ayant une forme et une fonction commune.",
        correctAnswer: "Tissu",
        type: "text",
      },
      {
        question:
          "Je forme des replis qui s'insèrent entre les organes. Elle est formée de la couche séreuse",
        correctAnswer: "Péritoine",
        type: "text",
      },
      {
        question: "Nommez les 4 types de tissus",
        correctAnswer: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        type: "text-multiple",
      },
      {
        question: "Nommez les 6 fonctions du système digestif",
        correctAnswer: [
          "Ingestion",
          "Sécrétion",
          "Brassage et propulsion",
          "Digestion",
          "Absorption",
          "Défécation",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les 4 couches du tube digestif",
        correctAnswer: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        type: "text-multiple",
      },
    ],
  },
  corpsHumain182: {
    title: "Corps humain chapitre 8 - Test 2",
    description: "Deuxième test du chapitre 8",
    questions: [
      {
        question:
          "Je suis le tissu de revêtement, j’absorbe, je secrète et j’offre une protection physique.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Épithélial",
        type: "radio",
      },
      {
        question:
          "Je suis avasculaire et j’ai une bonne capacité de régénération.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Épithélial",
        type: "radio",
      },
      {
        question:
          "Mes fonctions sont de soutenir, de proteger, d’offrir une liaison entre les organes et de mettre en réserve.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Conjonctif",
        type: "radio",
      },
      {
        question:
          "Je suis le tissu le plus abondant et j’ai généralement bonne capacité de régénération.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Conjonctif",
        type: "radio",
      },
      {
        question:
          "Je produis de la chaleur, je génère le mouvement et je maintien la posture.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Musculaire",
        type: "radio",
      },
      {
        question:
          "Mes formes sont squelettiques, lisses et cardiaques. J’ai une faible capacité de régénération.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Musculaire",
        type: "radio",
      },
      {
        question:
          "Mes fonctions sont de recevoir les stimulus extérieurs, de les analyser et de transmettre une réponse.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Nerveux",
        type: "radio",
      },
      {
        question:
          "Je suis formé de neurones et de gliocytes. J’ai une faible/aucune capacité de régénération.",
        choices: ["Épithélial", "Conjonctif", "Musculaire", "Nerveux"],
        correctAnswer: "Nerveux",
        type: "radio",
      },
      {
        question: "Ma fonction est de sécréter et d’absorber.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Muqueuse",
        type: "radio",
      },
      {
        question: "Ma fonction est de fixer la muqueuse et la musculeuse.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Sous-muqueuse",
        type: "radio",
      },
      {
        question: "Je suis fait de tissus conjonctif et nerveux.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Sous-muqueuse",
        type: "radio",
      },
      {
        question:
          "Je contient les gros vaisseaux sanguins et lymphatiques et contrôle les sécrétions.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Sous-muqueuse",
        type: "radio",
      },
      {
        question: "Ma fonction est le mouvement.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Musculeuse",
        type: "radio",
      },
      {
        question: "Je suis fait de tissus musculaire et nerveux.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Musculeuse",
        type: "radio",
      },
      {
        question: "Je suis formé de deux couches sauf dans l’estomac.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Musculeuse",
        type: "radio",
      },
      {
        question: "Je fournis une barrière protectrice du tube digestif.",
        choices: ["Muqueuse", "Sous-muqueuse", "Musculeuse", "Séreuse"],
        correctAnswer: "Séreuse",
        type: "radio",
      },
      {
        question:
          "Je rattache l’intestin grêle à la paroi abdominale postérieure.",
        choices: ["Mésentère", "Péritoine viscéral", "Péritoine pariétal"],
        correctAnswer: "Mésentère",
        type: "radio",
      },
      {
        question: "Je tapisse l'extérieur des organes.",
        choices: ["Mésentère", "Péritoine viscéral", "Péritoine pariétal"],
        correctAnswer: "Péritoine viscéral",
        type: "radio",
      },
      {
        question: "Je tapisse la face interne des parois de l'abdomen.",
        choices: ["Mésentère", "Péritoine viscéral", "Péritoine pariétal"],
        correctAnswer: "Péritoine pariétal",
        type: "radio",
      },
    ],
  },
  corpsHumain191: {
    title: "Corps humain chapitre 9 - Test 1",
    description: "Premier test du chapitre 9",
    questions: [
      {
        question: "Je réduis les aliments en plus petites particules.",
        correctAnswer: "Digestion mécanique",
        type: "text",
      },
      {
        question: "Je dégrade les grosses molécules en plus petites molécules.",
        correctAnswer: "Digestion chimique",
        type: "text",
      },
      {
        question:
          "Je suis une protéine qui catalyse une réaction chimique (catabolisme et anabolisme).",
        correctAnswer: "Enzyme",
        type: "text",
      },
      {
        question:
          "J'augmente la vitesse d'une réaction chimique et je suis spécifique pour une à deux molécules.",
        correctAnswer: "Enzyme",
        type: "text",
      },
      {
        question:
          "Je suis un liquide sécrété par une glande ou une muqueuse, contenant souvent des enzymes et d'autres substances.",
        correctAnswer: "Suc",
        type: "text",
      },
      {
        question:
          "Je suis un organe ou un groupe de cellules qui produit et libère des substances à la surface du corps ou dans une cavité naturelle.",
        correctAnswer: "Glande exocrine",
        type: "text",
      },
      {
        question:
          "Je suis un organe ou un groupe de cellules qui produit des hormones et les rejette directement dans la circulation sanguine, sans l'intermédiaire de canaux.",
        correctAnswer: "Glande endocrine",
        type: "text",
      },
      {
        question: "Je suis la nourriture mastiquée et imprégnée de salive.",
        correctAnswer: "Bol alimentaire",
        type: "text",
      },
      {
        question:
          "Je suis un liquide épais composé de nourriture mastiquée et de suc gastrique.",
        correctAnswer: "Chyme",
        type: "text",
      },
      {
        question: "Nommez les 3 glandes salivaires majeures.",
        correctAnswer: [
          "Glande salivaire parotide" || "parotide",
          "Glande salivaire sublinguale" || "sublinguale",
          "Glande salivaire submandibulaire" || "submandibulaire",
        ],
        type: "text-multiple",
      },
      {
        question:
          "Nommez l'action de broyer, diviser et écraser les aliments solides dans la bouche.",
        correctAnswer: "Mastication",
        type: "text",
      },
      {
        question:
          "Nommez l'ensemble des contractions musculaires involontaires dans le système digestif faisant avancer la nourriture.",
        correctAnswer: "Péristaltisme",
        type: "text",
      },
      {
        question:
          "Je suis le pigment jaune provenant de la dégradation des érythrocytes.",
        correctAnswer: "Bilirubine",
        type: "text",
      },
      {
        question: "Je facilite l'absorption de la vitamine B12.",
        correctAnswer: "Facteur intrinsèque",
        type: "text",
      },
      {
        question:
          "Je suis la contraction répétée et stationnaire des parois de l’intestin grêle. Ces contractions fragmentent le contenu de l’intestin grêle, tout en le mélangeant aux différentes sécrétions digestives.",
        correctAnswer: "Segmentation",
        type: "text",
      },
    ],
  },
  corpsHumain192: {
    title: "Corps humain chapitre 9 - Test 2",
    description: "Deuxième test du chapitre 9",
    questions: [
      {
        question: "Décrire la composition de la salive. (4)",
        choices: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate/Ion bicarbonate",
          "Amylase salivaire",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Facteur intrinsèque",
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéases pancréatiques inactives",
          "Sels biliaires",
          "Bilirubine",
          "Cholestérol",
        ],
        correctAnswer: [0, 1, 2, 3],
        type: "checkboxes",
      },
      {
        question: "Décrire la composition du suc gastrique. (6)",
        choices: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate/Ion bicarbonate",
          "Amylase salivaire",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Facteur intrinsèque",
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéases pancréatiques inactives",
          "Sels biliaires",
          "Bilirubine",
          "Cholestérol",
        ],
        correctAnswer: [0, 1, 4, 5, 6, 7],
        type: "checkboxes",
      },
      {
        question: "Décrire la composition du suc intestinal. (5)",
        choices: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate/Ion bicarbonate",
          "Amylase salivaire",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Facteur intrinsèque",
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéases pancréatiques inactives",
          "Sels biliaires",
          "Bilirubine",
          "Cholestérol",
        ],
        correctAnswer: [8, 9, 10, 11, 12],
        type: "checkboxes",
      },
      {
        question: "Décrire la composition du suc pancréatique. (5)",
        choices: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate/Ion bicarbonate",
          "Amylase salivaire",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Facteur intrinsèque",
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéases pancréatiques inactives",
          "Sels biliaires",
          "Bilirubine",
          "Cholestérol",
        ],
        correctAnswer: [0, 2, 13, 14, 15],
        type: "checkboxes",
      },
      {
        question: "Décrire la composition de la bile. (5)",
        choices: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate/Ion bicarbonate",
          "Amylase salivaire",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Facteur intrinsèque",
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéases pancréatiques inactives",
          "Sels biliaires",
          "Bilirubine",
          "Cholestérol",
        ],
        correctAnswer: [0, 2, 16, 17, 18],
        type: "checkboxes",
      },
      {
        question: "Nommez les fonctions de l'estomac. (5)",
        choices: [
          "Digestion mécanique",
          "Digestion chimique",
          "Sécrétion",
          "Motilité",
          "Absorption",
          "Métabolisme",
          "Faire des réserves",
          "Traitement des substances toxiques",
          "Activation de la vitamine D",
          "Formation et stockage des fèces",
          "Défécation",
        ],
        correctAnswer: [0, 1, 2, 3, 4],
        type: "checkboxes",
      },
      {
        question: "Nommez les fonctions de l'intestin grêle. (5)",
        choices: [
          "Digestion mécanique",
          "Digestion chimique",
          "Sécrétion",
          "Motilité",
          "Absorption",
          "Métabolisme",
          "Faire des réserves",
          "Traitement des substances toxiques",
          "Activation de la vitamine D",
          "Formation et stockage des fèces",
          "Défécation",
        ],
        correctAnswer: [0, 1, 2, 3, 4],
        type: "checkboxes",
      },
      {
        question: "Nommez les fonctions du foie. (5)",
        choices: [
          "Digestion mécanique",
          "Digestion chimique",
          "Sécrétion",
          "Motilité",
          "Absorption",
          "Métabolisme",
          "Faire des réserves",
          "Traitement des substances toxiques",
          "Activation de la vitamine D",
          "Formation et stockage des fèces",
          "Défécation",
        ],
        correctAnswer: [2, 5, 6, 7, 8],
        type: "checkboxes",
      },
      {
        question: "Nommez les fonctions du gros intestin. (6)",
        choices: [
          "Digestion mécanique",
          "Digestion chimique",
          "Sécrétion",
          "Motilité",
          "Absorption",
          "Métabolisme",
          "Faire des réserves",
          "Traitement des substances toxiques",
          "Activation de la vitamine D",
          "Formation et stockage des fèces",
          "Défécation",
        ],
        correctAnswer: [2, 4, 1, 3, 9, 10],
        type: "checkboxes",
      },
      {
        question: "Je dissous la nourriture et nettoie la cavité orale.",
        choices: ["Eau", "Mucus", "Tampon bicarbonate (HCO₃⁻)"],
        correctAnswer: "Eau",
        type: "radio",
      },
      {
        question:
          "Je lubrifie pour faciliter le passage de la masse et protège contre l'acidité.",
        choices: ["Eau", "Mucus", "Tampon bicarbonate (HCO₃⁻)"],
        correctAnswer: "Mucus",
        type: "radio",
      },
      {
        question: "Je neutralise l'acidité des nutriments.",
        choices: ["Eau", "Mucus", "Tampon bicarbonate (HCO₃⁻)"],
        correctAnswer: "Tampon bicarbonate (HCO₃⁻)",
        type: "radio",
      },
    ],
  },
  corpsHumain194: {
    title: "Corps humain chapitre 9 - Test 2 (Avancé)",
    description: "deuxième test du chapitre 9 qui est un peu plus difficile.",
    questions: [
      {
        question: "Décrire la composition de la salive.",
        correctAnswer: [
          "Eau",
          "Mucus",
          "Tampon bicarbonate" || "Ion bicarbonate",
          "Amylase salivaire",
        ],
        type: "text-multiple",
      },
      {
        question: "Décrire la composition du suc gastrique.",
        correctAnswer: [
          "Eau",
          "HCl",
          "Pepsinogène",
          "Lipase gastrique",
          "Mucus",
          "Facteur intrinsèque",
        ],
        type: "text-multiple",
      },
      {
        question: "Décrire la composition du suc intestinal.",
        correctAnswer: [
          "Maltase",
          "Sucrase",
          "Lactase",
          "Peptidase",
          "Entérokinase",
        ],
        type: "text-multiple",
      },
      {
        question: "Décrire la composition du suc pancréatique.",
        correctAnswer: [
          "Eau",
          "Tampon bicarbonate" || "Ion bicarbonate",
          "Amylase pancréatique",
          "Lipase pancréatique",
          "Protéase pancréatique" || "Protéase pancréatique inactive",
        ],
        type: "text-multiple",
      },
      {
        question: "Décrire la composition de la bile.",
        correctAnswer: [
          "Sels biliaires",
          "Tampon bicarbonate" || "Ion bicarbonate",
          "Bilirubine",
          "Cholestérol",
          "Eau",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les fonctions de l'estomac.",
        correctAnswer: [
          "Sécrétion",
          "Digestion mécanique",
          "Digestion chimique",
          "Motilité",
          "Absorption",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les fonctions de l'intestin.",
        correctAnswer: [
          "Digestion mécanique",
          "Digestion chimique",
          "Sécrétion",
          "Motilité",
          "Absorption",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les fonctions du foie.",
        correctAnswer: [
          "Sécrétion",
          "Métabolisme",
          "Faire des réserves",
          "Traitement des substances toxiques",
          "Activation de la vitamine D",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les fonctions du gros intestin.",
        correctAnswer: [
          "Sécrétion",
          "Absorption",
          "Digestion chimique",
          "Motilité",
          "Formation et stockage des fèces",
          "Défécation",
        ],
        type: "text-multiple",
      },
    ],
  },
  corpsHumain193: {
    title: "Corps humain chapitre 9 - Test 3",
    description: "Troisième test du chapitre 9",
    questions: [
      {
        question: "Nommez le A.",
        correctAnswer: "Conduit hépatique droit",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le B.",
        correctAnswer: "Conduit cystique",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le C.",
        correctAnswer: "Vésicule biliaire",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le D.",
        correctAnswer: "Duodénum",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le E.",
        correctAnswer: "Ampoule hépatopancréatique",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le F.",
        correctAnswer: "Conduit hépatique gauche",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le G.",
        correctAnswer: "Conduit hépatique commun",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le H.",
        correctAnswer: "Conduit cholédoque",
        type: "text",
        image: "/images/chapitre9.png",
      },
      {
        question: "Nommez le I.",
        correctAnswer: "Conduit pancréatique",
        type: "text",
        image: "/images/chapitre9.png",
      },
    ],
  },
  corpsHumain195: {
    title: "Corps humain chapitre 9 - Test 4",
    description: "Quatrième test du chapitre 9",
    questions: [
      {
        question:
          "L'amylase salivaire dégrade l'{{amidon}} en {{maltose}} dans la {{bouche}}, le {{pharynx}} et l'{{œsophage|oesophage}}.",
        type: "fill-blank",
      },
      {
        question:
          "L'acide chlorhydrique (HCl) du suc gastrique active le {{pepsinogène|pepsinogene}} en {{pepsine}} dans l'{{estomac}}.",
        type: "fill-blank",
      },
      {
        question:
          "La pepsine du suc gastrique dégrade les {{protéines|protéines dénaturées}} en {{polypeptides}} dans l'{{estomac}}.",
        type: "fill-blank",
      },
      {
        question:
          "La lipase gastrique du suc gastrique digère les {{triglycérides}} dans l'{{estomac}}.",
        type: "fill-blank",
      },
      {
        question:
          "Le facteur intrinsèque du suc gastrique facilite l'absorption de la {{vitamine B12|B12}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "La maltase du suc intestinal dégrade le {{maltose}} en {{glucose}}-{{glucose}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "La sucrase du suc intestinal dégrade le {{sucrose}} en {{glucose}}-{{fructose}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "La lactase du suc intestinal dégrade le {{lactose}} en {{glucose}}-{{galactose}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "La peptidase du suc intestinal dégrade les {{peptides|peptide}} en {{acides aminés|acide aminé}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "L'entérokinase du suc intestinal active les {{protéases pancréatiques inactives|protéases pancréatiques}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "La lipase pancréatique du suc pancréatique dégrade les {{triglycérides}} en {{monoglycérides}} + {{2 acides gras|acides gras}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "L'amylase pancréatique dégrade l'{{amidon}} en {{maltose}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
      {
        question:
          "Les protéases pancréatiques actives dégradent les {{polypeptides|polypeptide}} en {{peptides|peptide}} dans l'{{intestin grêle}}.",
        type: "fill-blank",
      },
    ],
  },
  corpsHumain1101: {
    title: "Corps humain chapitre 10 - Test 1",
    description: "Premier test du chapitre 10",
    questions: [
      {
        question:
          "Je suis le passage des nutriments vers le sang ou la lymphe. Je me fait par les cellules épithéliales qui composent la muqueuse.",
        correctAnswer: "Absorption",
        type: "text",
      },
      {
        question:
          "Veine qui transporte du sang riche en nutriments nouvellement absorbés par les capillaires du tube digestif vers les capillaires du foie.",
        correctAnswer: "Veine porte hépatique",
        type: "text",
      },
      {
        question:
          "Vésicule de transport des lipides, formée d’une monocouche de phospholipides et de cholestérol avec protéines enchâssées.",
        correctAnswer: "Lipoprotéine",
        type: "text",
      },
      {
        question: "Nommez les organes où se fait l'absorption.",
        correctAnswer: ["Bouche", "Estomac", "Intestin grêle", "Gros intestin"],
        type: "text-multiple",
      },
      {
        question:
          "Nommez caractéristiques de la muqueuse au niveau de l'intestin grêle qui facilitent l'absorption.",
        correctAnswer: [
          "Plis circulaires" || "Pli circulaire",
          "Villiosités intestinales" || "Villiosité intestinale",
          "Microvillosités" || "Microvillosités",
        ],
        type: "text-multiple",
      },
      {
        question:
          "Nommez les 2 voies de circulation utilisées par les nutriments absorbés.",
        correctAnswer: [
          "Capillaire sanguin" ||
            "Capillaires sanguins" ||
            "Circulations sanguines" ||
            "Circulation sanguine",
          "Vaisseau chylifère" ||
            "Vaisseaux chylifères" ||
            "Circulation lymphatique" ||
            "Circulations lymphatiques",
        ],
        type: "text-multiple",
      },
      {
        question: "Nommez les 4 lipoprotéines.",
        correctAnswer: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "text-multiple",
      },
      {
        question:
          "Je suis un capillaire lymphatique spécialisé situé dans les villosités de l'intestin grêle, qui absorbe et transporte le chyle (la lymphe enrichie en lipides) vers la circulation lymphatique générale.",
        correctAnswer: "vaisseau chylifère" || "vaisseaux chylifères",
        type: "text",
      },
      {
        question:
          "Je suis un pigment jaune issu de la dégradation de l'hémoglobine des globules rouges.",
        correctAnswer: "Bilirubine",
        type: "text",
      },
      {
        question:
          "Je suis le pigment brun responsable de la couleur normale des selles, produit dans l'intestin lorsque les bactéries transforment la bilirubine issue de la bile.",
        correctAnswer: "Stercobiline",
        type: "text",
      },
    ],
  },
  corpsHumain1102: {
    title: "Corps humain chapitre 10 - Test 2",
    description: "Deuxième test du chapitre 10",
    questions: [
      {
        question:
          "Je suis le passage des nutriments vers le sang ou la lymphe. Je me fait par les cellules épithéliales qui composent la muqueuse.",
        correctAnswer: "Absorption",
        type: "text",
      },
      {
        question: "Qu'est-ce qui est absorbé dans la bouche?",
        choices: [
          "Eau",
          "Ions",
          "Acide gras à chaîne courtes",
          "Médicaments",
          "Alcool",
          "Acides gras à chaîne longues",
          "Monosaccharides",
          "Acides aminés",
          "Cholestérol",
          "Vitamines",
        ],
        correctAnswer: [3],
        type: "checkboxes",
      },
      {
        question: "Qu'est-ce qui est absorbé dans l'estomac?",
        choices: [
          "Eau",
          "Ions",
          "Acide gras à chaîne courtes",
          "Médicaments",
          "Alcool",
          "Acides gras à chaîne longues",
          "Monosaccharides",
          "Acides aminés",
          "Cholestérol",
          "Vitamines",
        ],
        correctAnswer: [0, 1, 2, 3, 4],
        type: "checkboxes",
      },
      {
        question: "Qu'est-ce qui est absorbé dans l'intestin grêle?",
        choices: [
          "Eau",
          "Ions",
          "Acide gras à chaîne courtes",
          "Médicaments",
          "Alcool",
          "Acides gras à chaîne longues",
          "Monosaccharides",
          "Acides aminés",
          "Cholestérol",
          "Vitamines",
        ],
        correctAnswer: [0, 1, 5, 6, 7, 8, 9],
        type: "checkboxes",
      },
      {
        question: "Qu'est-ce qui est absorbé dans le gros intestin?",
        choices: [
          "Eau",
          "Ions",
          "Acide gras à chaîne courtes",
          "Médicaments",
          "Alcool",
          "Acides gras à chaîne longues",
          "Monosaccharides",
          "Acides aminés",
          "Cholestérol",
          "Vitamines",
        ],
        correctAnswer: [0, 1, 9],
        type: "checkboxes",
      },
      {
        question:
          "Nommez les nutriments absorbés dans les capillaires sanguins (Circulation sanguines).",
        choices: [
          "Acides gras à chaînes courtes",
          "Acides aminés",
          "Monosaccharides",
          "Ions",
          "Eau",
          "Vitamines BC",
          "Vitamines ADEK",
          "Cholestérol",
          "Acides gras à chaines longues/Triglycérides",
        ],
        correctAnswer: [0, 1, 2, 3, 4, 5],
        type: "checkboxes",
      },
      {
        question:
          "Nommez les nutriments absorbés dans les vaisseaux chylifères (circulation lymphatique).",
        choices: [
          "Acides gras à chaînes courtes",
          "Acides aminés",
          "Monosaccharides",
          "Ions",
          "Eau",
          "Vitamines BC",
          "Vitamines ADEK",
          "Cholestérol",
          "Acides gras à chaines longues/Triglycérides",
        ],
        correctAnswer: [6, 7, 8],
        type: "checkboxes",
      },
      {
        question:
          "Je  transporte le TG à chaînes longues, vitamines adek et cholestérol des cellules épithéliales aux vaisseaux chylifères.",
        correctAnswer: "Chylomicron",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je suis produis par le foie et contiens cholestérol, TG et vitamine ADEK.",
        correctAnswer: "VLDL",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je transporte les triglycérides vers adipocytes et je devient un LDL",
        correctAnswer: "VLDL",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je suis favorisé par l’ingestion de gras saturés et trans et j'aumente le cholestérol sanguin",
        correctAnswer: [1, 2],
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "checkboxes",
      },
      {
        question:
          "J'apporte le cholestérol et vitamine ADEK aux cellules et mon excédent de cholestérol demeure dans le sang",
        correctAnswer: "LDL",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je suis produit par le foie et je ramène le cholestérol sanguin au foie",
        correctAnswer: "HDL",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je suis favorisé par l’ingestion de gras (poly)insaturés et je dimunue le cholestérol sanguin",
        correctAnswer: "HDL",
        choices: ["Chylomicron", "VLDL", "LDL", "HDL"],
        type: "radio",
      },
      {
        question:
          "Je suis la forme de bilirubine soluble dans l'eau produite par le foie avant d'être évacuée dans la bile puis dans l'intestin.",
        correctAnswer: "Bilirubine conjuguée" || "conjuguée",
        type: "text",
      },
      {
        question:
          "Je suis la forme de bilirubine insoluble dans l'eau produit lors de la dégradation de l'hémoglobine des globules rouges qui voyage dans le sang jusqu'au foie.",
        correctAnswer: "Bilirubine non conjuguée" || "non conjuguée",
        type: "text",
      },
    ],
  },
  corpsHumain1111: {
    title: "Corps humain chapitre 11 - Test 1",
    description:
      "Questions à réponse courte sur la régulation de la digestion.",
    questions: [
      {
        question:
          "Quelle phase de la digestion est déclenchée par la présence d'aliments appétissants ou la pensée à des aliments appétissants?",
        correctAnswer: ["Phase céphalique", "Céphalique"],
        type: "text",
      },
      {
        question:
          "Quelle phase de la digestion est déclenchée par l'arrivée du bol alimentaire dans l’estomac?",
        correctAnswer: ["Phase gastrique", "Gastrique"],
        type: "text",
      },
      {
        question:
          "Quelle phase de la digestion est déclenchée par l'arrivée du chyme dans le duodénum?",
        correctAnswer: ["Phase intestinale", "Intestinale"],
        type: "text",
      },
      {
        question: "Quel est le centre de régulation de la phase céphalique?",
        correctAnswer: "Tronc cérébral",
        type: "text",
      },
      {
        question:
          "Quel est le centre de régulation de la phase gastrique? (Régulation nerveuse)",
        correctAnswer: "Tronc cérébral et SNE",
        type: "text",
      },
      {
        question:
          "Quel est le centre de régulation de la phase intestinale? (Régulation nerveuse)",
        correctAnswer: "Tronc cérébral et SNE",
        type: "text",
      },
      {
        question:
          "Quel est le récepteur et le centre de régulation de la phase gastrique? (Régulation hormonale)",
        correctAnswer: ["Cellules G", "Cellule G"],
        type: "text",
      },
      {
        question:
          "Quels sont le récepteur et le centre de régulation de la phase intestinal? (Régulation hormonale)",
        correctAnswer: [
          "Cellules CCK" || "Cellule CCK",
          "Cellules S" || "Cellule S",
        ],
        type: "text-multiple",
      },
      {
        question:
          "Quel type de récepteur détecte l'étirement de la paroi de l'estomac?",
        correctAnswer: ["Mécanorécepteur", "Mécanorécepteurs"],
        type: "text",
      },
      {
        question:
          "Quel type de récepteur détecte les variations du pH gastrique?",
        correctAnswer: ["Chimiorécepteur", "Chimiorécepteurs"],
        type: "text",
      },
      {
        question: "Quelle(s) hormone(s) est sécrétée par les cellules G?",
        correctAnswer: "Gastrine",
        type: "text",
      },
      {
        question: "Quelle(s) hormone(s) est sécrétée par les cellules CCK?",
        correctAnswer: ["Cholécystokinine", "CCK"],
        type: "text",
      },
      {
        question: "Quelle(s) hormone(s) est sécrétée par les cellules S?",
        correctAnswer: ["Sécrétine", "S"],
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) augmente les contractions de la musculeuse gastrique",
        correctAnswer: "Gastrine",
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) augmente les sécrétions de la muqueuse gastrique",
        correctAnswer: "Gastrine",
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) contracte le spincter oesophagien inférieur?",
        correctAnswer: "Gastrine",
        type: "text",
      },
      {
        question: "Quelle(s) hormone(s) relâche le spincter pylorique?",
        correctAnswer: "Gastrine",
        type: "text",
      },
      {
        question: "Quelle(s) hormone(s) contracte la vésicule biliaire?",
        correctAnswer: ["Cholécystokinine", "CCK"],
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) relâche le sphincter de l'ampoule hépatopancréatique?",
        correctAnswer: ["Cholécystokinine", "CCK"],
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) augmente la sécrétion de bile par le foie?",
        correctAnswer: "Sécrétine",
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) dimunue les contractions de la musculeuse gastrique?",
        correctAnswer: [
          "Sécrétine et CCK",
          "Sécrétine CCK",
          "CCK et Sécrétine",
          "CCK Sécrétine",
        ],
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) diminue les sécrétions de la muqueuse gastrique?",
        correctAnswer: [
          "Sécrétine et CCK",
          "Sécrétine CCK",
          "CCK et Sécrétine",
          "CCK Sécrétine",
        ],
        type: "text",
      },
      {
        question:
          "Quelle(s) hormone(s) augmente la sécrétion de suc pancréatique?",
        correctAnswer: [
          "Sécrétine et CCK",
          "Sécrétine CCK",
          "CCK et Sécrétine",
          "CCK Sécrétine",
        ],
        type: "text",
      },
      {
        question: "Quelles sont les 3 effecteurs de la phase céphalique?",
        correctAnswer: [
          "Glandes salivaires",
          "Muqueuse gastrique",
          "Musculeuse gastrique",
        ],
        type: "text-multiple",
      },
      {
        question: "Quelles sont les 4 effecteurs de la phase gastrique?",
        correctAnswer: [
          "Sphincter pylorique",
          "Sphincter œsophagien inférieur",
          "Muqueuse gastrique",
          "Musculeuse gastrique",
        ],
        type: "text-multiple",
      },
      {
        question:
          "Quelles sont les 2 effecteurs de la phase intestinale en régulation nerveuse?",
        correctAnswer: ["Musculeuse gastrique", "Muqueuse gastrique"],
        type: "text-multiple",
      },
      {
        question:
          "Quelles sont les 2 effecteurs de la phase intestinale en régulation hormonale?",
        correctAnswer: [
          "Vésicule biliaire",
          "Sphincter de l’ampoule hépatopancréatique",
          "Foie",
          "Musculeuse gastrique",
          "Muqueuse gastrique",
          "Pancréas",
        ],
        type: "text-multiple",
      },
    ],
  },
};

// Automatically assign subjects to quiz banks

Object.entries(quizBanks).forEach(([id, bank]) => {
    const key = id.toLowerCase();

    if (key.startsWith("psycho")) {
        bank.subject = "Psychologie";
    } else if (key.startsWith("corpshumain")) {
        bank.subject = "Corps humain";
    } else {
        bank.subject = bank.subject || "Autres";
    }
});
