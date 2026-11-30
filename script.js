(() => {
    "use strict";

    /* ========================================
       SETTINGS
    ======================================== */

    const settings = {
        shuffleQuestions: true,
        shuffleAnswers: true,
        showReview: true,
        requireAnswer: true
    };


    /* ========================================
     QUESTION TYEPES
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
        
psychologieAdo1: {
    title: "Psychologie - Adolescence - Test 1",
    description: "Le développement physique et cognitif à l'adolescence.",
    questions: [

        // ========================================
        // TEXT (12 questions)
        // ========================================

        {
            question: "Je suis une période de transition développementale qui comporte des changements physiques, cognitifs, affectifs et sociaux.",
            correctAnswer: ["Adolescence", "L'adolescence"],
            type: "text"
        },
        {
            question: "Je suis une étape du développement physique au terme de laquelle l'individu devient apte à procréer.",
            correctAnswer: ["Puberté", "La puberté"],
            type: "text"
        },
        {
            question: "Quel système déclenche la puberté?",
            correctAnswer: ["Système endocrinien", "Le système endocrinien"],
            type: "text"
        },
        {
            question: "Je suis un trouble psychologique caractérisé par un refus de maintenir un poids corporel minimal normal pour l'âge et la taille ainsi que par une peur extrême de prendre du poids.",
            correctAnswer: ["Anorexie mentale", "Anorexie"],
            type: "text"
        },
        {
            question: "Je suis un trouble psychologique caractérisé par de brèves crises de frénésie alimentaire suivies de comportements compensatoires.",
            correctAnswer: ["Boulimie", "La boulimie"],
            type: "text"
        },
        {
            question: "Selon Piaget, quel stade du développement cognitif apparaît habituellement à l'adolescence?",
            correctAnswer: [
                "Pensée formelle",
                "Opérations formelles",
                "Stade de la pensée formelle",
                "Stade des opérations formelles"
            ],
            type: "text"
        },
        {
            question: "Je suis la capacité de raisonner sur des objets non tangibles, des expériences non vécues et des métaphores.",
            correctAnswer: ["Pensée abstraite", "La pensée abstraite"],
            type: "text"
        },
        {
            question: "Je suis la capacité de formuler des hypothèses pour expliquer des événements et d'envisager diverses solutions à un problème.",
            correctAnswer: [
                "Raisonnement hypothético-déductif",
                "Raisonnement hypothéticodéductif"
            ],
            type: "text"
        },
        {
            question: "Je consiste à entretenir des pensées négatives à propos d'un événement passé, ce qui peut provoquer de l'anxiété.",
            correctAnswer: ["Rumination", "La rumination"],
            type: "text"
        },
        {
            question: "Je consiste à s'évader par la pensée et l'imaginaire.",
            correctAnswer: ["Rêverie", "La rêverie"],
            type: "text"
        },
        {
            question: "Je suis une forme de pensée qui consiste à envisager des possibilités selon le principe « si... alors... ».",
            correctAnswer: ["Spéculation", "La spéculation"],
            type: "text"
        },
        {
            question: "Je suis la capacité d'explorer son monde intérieur et de s'autoanalyser afin de participer à son propre développement.",
            correctAnswer: ["Introspection", "L'introspection"],
            type: "text"
        },

        // ========================================
        // TEXT-MULTIPLE (5 questions)
        // ========================================

        {
            question: "Nommez les 4 dimensions du développement qui subissent des changements durant l'adolescence.",
            correctAnswer: [
                "Physique",
                "Cognitive",
                "Affective",
                "Sociale"
            ],
            type: "text-multiple"
        },
        {
            question: "Nommez les 3 substances les plus populaires auprès des adolescents selon les notes de cours.",
            correctAnswer: [
                "Alcool",
                "Marijuana",
                "Tabac"
            ],
            type: "text-multiple"
        },
        {
            question: "Nommez les 3 manifestations de la dépression chez les adolescents mentionnées dans les notes de cours, autres que la tristesse.",
            correctAnswer: [
                "Irritabilité",
                "Ennui",
                "Incapacité à ressentir du plaisir"
            ],
            type: "text-multiple"
        },
        {
            question: "Nommez les 2 principales causes de décès chez les adolescents selon les notes de cours.",
            correctAnswer: [
                "Accidents",
                "Suicide"
            ],
            type: "text-multiple"
        },
]
},
        psychologieAdo2: {
    title: "Psychologie - Adolescence - Test 2",
    description: "Le développement physique et cognitif à l'adolescence. (2)",
    questions: [
        // ========================================
        // RADIO (10 questions)
        // ========================================

        {
            question: "Quel facteur semble être lié au moment du déclenchement de la puberté chez les filles?",
            choices: [
                "Le niveau adipeux",
                "Le niveau de développement cognitif",
                "Le nombre d'années d'études",
                "Le développement moral"
            ],
            correctAnswer: 0,
            type: "radio"
        },
        {
            question: "Quelles hormones sont liées à la poussée de croissance pubertaire?",
            choices: [
                "Les hormones thyroïdiennes uniquement",
                "Les hormones sexuelles uniquement",
                "Les hormones de croissance et sexuelles",
                "Les hormones de croissance uniquement"
            ],
            correctAnswer: 2,
            type: "radio"
        },
        {
            question: "Vers quel âge commence habituellement la poussée de croissance pubertaire chez les filles?",
            choices: [
                "7 ans",
                "10 ans",
                "12 ou 13 ans",
                "15 ans"
            ],
            correctAnswer: 1,
            type: "radio"
        },
        {
            question: "Vers quel âge commence habituellement la poussée de croissance pubertaire chez les garçons?",
            choices: [
                "8 ans",
                "10 ans",
                "12 ou 13 ans",
                "16 ou 17 ans"
            ],
            correctAnswer: 2,
            type: "radio"
        },
        {
            question: "Combien de temps dure approximativement la poussée de croissance pubertaire?",
            choices: [
                "6 mois",
                "1 an",
                "2 ans",
                "5 ans"
            ],
            correctAnswer: 2,
            type: "radio"
        },
        {
            question: "Selon les notes de cours, quel groupe était davantage touché par le surplus de poids chez les adolescents québécois?",
            choices: [
                "Les filles",
                "Les garçons",
                "Les deux groupes dans la même proportion"
            ],
            correctAnswer: 1,
            type: "radio"
        },
        {
            question: "Selon les notes de cours, entre quels âges survient généralement le premier épisode dépressif chez la plupart des personnes qui souffrent de dépression?",
            choices: [
                "5 et 10 ans",
                "10 et 12 ans",
                "15 et 18 ans",
                "25 et 30 ans"
            ],
            correctAnswer: 2,
            type: "radio"
        },
        {
            question: "Dans le problème du pendule, un enfant tente diverses solutions sans établir de lien logique entre celles-ci. À quel stade se trouve-t-il?",
            choices: [
                "Stade sensorimoteur",
                "Stade préopératoire",
                "Stade des opérations concrètes",
                "Stade des opérations formelles"
            ],
            correctAnswer: 1,
            type: "radio"
        },
        {
            question: "Dans le problème du pendule, un enfant comprend que plusieurs facteurs peuvent avoir un effet, mais il est incapable de les tester systématiquement. À quel stade se trouve-t-il?",
            choices: [
                "Stade sensorimoteur",
                "Stade préopératoire",
                "Stade des opérations concrètes",
                "Stade des opérations formelles"
            ],
            correctAnswer: 2,
            type: "radio"
        },
        {
            question: "Dans le problème du pendule, un adolescent fait varier un seul facteur à la fois afin de comparer les effets de chacun. À quel stade se trouve-t-il?",
            choices: [
                "Stade sensorimoteur",
                "Stade préopératoire",
                "Stade des opérations concrètes",
                "Stade des opérations formelles"
            ],
            correctAnswer: 3,
            type: "radio"
        },

        // ========================================
        // CHECKBOXES (8 questions)
        // ========================================

        {
            question: "Quels sont les risques associés à un mode de vie sédentaire selon les notes de cours?",
            choices: [
                "Obésité",
                "Diabète de type 2",
                "Diminution du risque de maladies coronariennes",
                "Maladies coronariennes à l'âge adulte",
                "Cancer à l'âge adulte",
                "Amélioration de la santé physique"
            ],
            correctAnswer: [0, 1, 3, 4],
            type: "checkboxes"
        },
        {
            question: "Quels énoncés concernant la santé physique et mentale des adolescents sont vrais selon les notes de cours?",
            choices: [
                "Le manque de sommeil est répandu chez les adolescents.",
                "Le taux d'obésité et de surplus de poids a doublé entre 1981 et 2011 chez les adolescents québécois.",
                "La dépression se manifeste nécessairement par de la tristesse.",
                "Les garçons présentent un plus grand nombre de décès par suicide.",
                "Les filles font davantage de tentatives de suicide.",
                "Les filles étaient davantage touchées par le surplus de poids que les garçons."
            ],
            correctAnswer: [0, 1, 3, 4],
            type: "checkboxes"
        },
        {
            question: "Quelles stratégies d'intervention sont appropriées pour accompagner les adolescents durant la puberté?",
            choices: [
                "Rassurer et soutenir les adolescents ayant un développement précoce ou tardif.",
                "Faire de la prévention et de l'éducation sexuelle.",
                "Donner davantage de responsabilités aux adolescents ayant un développement précoce.",
                "Apprendre aux adolescents à respecter les différences.",
                "Sensibiliser les adolescents à l'impact des médias.",
                "Encourager la comparaison avec des modèles physiques irréalistes.",
                "Encourager l'acceptation de soi."
            ],
            correctAnswer: [0, 1, 3, 4, 6],
            type: "checkboxes"
        },
        {
            question: "Quels énoncés concernant le stade de la pensée formelle sont vrais?",
            choices: [
                "Tous les individus atteignent nécessairement ce stade.",
                "Il apparaît habituellement vers 11 ou 12 ans.",
                "Son acquisition est favorisée par le nombre d'années d'études.",
                "Il se développe lorsqu'il est utilisé.",
                "Il se limite au raisonnement sur des objets concrets.",
                "Son acquisition se fait progressivement."
            ],
            correctAnswer: [1, 2, 3, 5],
            type: "checkboxes"
        },
        {
            question: "Quelles capacités sont associées à la pensée abstraite?",
            choices: [
                "Raisonner sur des objets non tangibles.",
                "Comprendre des métaphores.",
                "Raisonner sur des expériences non vécues.",
                "Se limiter uniquement aux expériences vécues.",
                "Envisager plusieurs solutions à un problème.",
                "Imaginer des mondes possibles en dehors du monde réel."
            ],
            correctAnswer: [0, 1, 2, 4, 5],
            type: "checkboxes"
        },
        {
            question: "Quelles sont les répercussions des changements cognitifs sur le développement du langage à l'adolescence?",
            choices: [
                "Capacité de définir des concepts abstraits.",
                "Utilisation de termes exprimant des relations logiques.",
                "Diminution de la capacité à comprendre les métaphores.",
                "Compréhension des différents sens d'un mot.",
                "Capacité de tenir compte du point de vue de l'autre.",
                "Incapacité d'adapter son discours au niveau de connaissances de l'interlocuteur."
            ],
            correctAnswer: [0, 1, 3, 4],
            type: "checkboxes"
        },
        {
            question: "Quelles sont les répercussions des changements cognitifs à l'adolescence?",
            choices: [
                "Intérêt pour les pensées et les besoins des autres.",
                "Intérêt pour les matières théoriques et les concepts abstraits.",
                "Capacité de se projeter dans le futur.",
                "Disparition complète de l'égocentrisme.",
                "Accès à l'introspection.",
                "Développement moral.",
                "Disparition de la capacité à imaginer différentes solutions."
            ],
            correctAnswer: [0, 1, 2, 4, 5],
            type: "checkboxes"
        },
        {
            question: "Quelles stratégies d'intervention et de communication sont appropriées pour accompagner le développement cognitif de l'adolescent?",
            choices: [
                "Reconnaître l'importance du développement de la pensée critique.",
                "Critiquer l'adolescent devant ses amis.",
                "Comprendre que la pensée formelle s'acquiert progressivement.",
                "Encourager les discussions sur les principes plutôt que sur la décision.",
                "Prendre systématiquement les décisions à la place de l'adolescent.",
                "Soutenir l'adolescent dans ses prises de décision.",
                "L'aider à comprendre qu'une solution parfaite n'existe pas toujours."
            ],
            correctAnswer: [0, 2, 3, 5, 6],
            type: "checkboxes"
        },

        // ========================================
        // FILL-BLANK (3 questions)
        // ========================================

        {
            question: "Selon Piaget, le stade de l'intelligence {{sensorimotrice|sensorimoteur}} se déroule de 0 à 2 ans, le stade de la pensée {{préopératoire}} de 2 à 7 ans, le stade de la pensée {{concrète|des opérations concrètes}} de 7 à 11 ou 12 ans et le stade de la pensée {{formelle|des opérations formelles}} de 11 ou 12 à 15 ans.",
            type: "fill-blank"
        },
        {
            question: "Un adolescent qui se croit à l'abri de tous les dangers présente une {{illusion d'invincibilité}}. Un adolescent qui croit avoir un destin privilégié et qui se sent unique présente des {{fabulations personnelles|fabulation personnelle}}. Un adolescent qui croit que les autres s'intéressent autant à ses actions que lui-même présente un {{auditoire imaginaire|conscience de soi excessive}}.",
            type: "fill-blank"
        },
        {
            question: "Un adolescent incapable de prendre une décision concernant une situation simple présente de l'{{indécision}}. Un adolescent qui prône certaines valeurs, mais qui agit à l'encontre de celles-ci présente une {{hypocrisie apparente}}. Un adolescent qui imagine un monde parfait, très différent du monde réel, fait preuve d'{{idéalisme}}. Un adolescent qui juge sévèrement les figures d'autorité exerce son {{esprit critique}}.",
            type: "fill-blank"
        },

        // ========================================
        // DRAGDROP (2 questions)
        // ========================================

        {
            question: "Associez chaque mise en situation à la manifestation de l'égocentrisme correspondante.",
            type: "dragdrop",
            pairs: [
                {
                    prompt: "Un adolescent conduit dangereusement parce qu'il croit qu'aucun accident ne peut lui arriver.",
                    answer: "Illusion d'invincibilité"
                },
                {
                    prompt: "Une adolescente croit qu'elle est destinée à accomplir quelque chose d'exceptionnel et que personne ne vit les mêmes émotions qu'elle.",
                    answer: "Fabulations personnelles"
                },
                {
                    prompt: "Un adolescent croit que tous ses camarades remarquent le bouton qu'il a sur le visage.",
                    answer: "Auditoire imaginaire"
                },
                {
                    prompt: "Une adolescente passe 30 minutes à essayer de choisir les vêtements qu'elle portera à l'école.",
                    answer: "Indécision"
                },
                {
                    prompt: "Un adolescent affirme que la protection de l'environnement est importante, mais jette ses déchets par terre.",
                    answer: "Hypocrisie apparente"
                },
                {
                    prompt: "Une adolescente imagine une société dans laquelle il n'existerait aucune injustice.",
                    answer: "Idéalisme"
                },
                {
                    prompt: "Un adolescent remet constamment en question les compétences et les décisions de ses parents.",
                    answer: "Esprit critique"
                },
                {
                    prompt: "Une adolescente profite de chaque occasion pour débattre et présenter différents points de vue.",
                    answer: "Propension à la discussion et à l'argumentation"
                }
            ]
        },
        {
            question: "Associez chaque mise en situation au concept cognitif correspondant.",
            type: "dragdrop",
            pairs: [
                {
                    prompt: "Un adolescent repense constamment à une dispute passée, ce qui augmente son anxiété.",
                    answer: "Rumination"
                },
                {
                    prompt: "Une adolescente s'évade dans son imagination en rêvant à une vie différente.",
                    answer: "Rêverie"
                },
                {
                    prompt: "Un adolescent se demande ce qui arriverait s'il changeait de programme d'études.",
                    answer: "Spéculation"
                },
                {
                    prompt: "Une adolescente analyse ses émotions, ses motivations et ses comportements pour mieux se comprendre.",
                    answer: "Introspection"
                },
                {
                    prompt: "Un adolescent réfléchit aux concepts de liberté, de justice et d'égalité.",
                    answer: "Pensée abstraite"
                },
                {
                    prompt: "Une adolescente formule plusieurs hypothèses pour expliquer ses difficultés scolaires et les vérifie méthodiquement.",
                    answer: "Raisonnement hypothético-déductif"
                },
                {
                    prompt: "Un adolescent adapte ses habitudes d'étude afin d'atteindre son objectif professionnel.",
                    answer: "Capacité de se projeter dans le futur"
                }
            ]
        }

    ]
},
        
psychoAdo21: {
    title: "Psychologie - Adolescence - Les pôles (Test 1)",
    description: "Questions théoriques et mises en situation sur le développement identitaire.",
    questions: [{
        question: "Quel est le pôle positif du développement identitaire à l'adolescence?",
        choices: [
            "La fidélité",
            "L'identité",
            "La confusion des rôles",
            "Le fanatisme"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quel est le pôle négatif du développement identitaire à l'adolescence?",
        choices: [
            "La répudiation",
            "Le fanatisme",
            "La confusion des rôles",
            "L'identité"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quelle force adaptative résulte de l'intégration des deux pôles?",
        choices: [
            "La fidélité",
            "L'autonomie",
            "L'identité",
            "La répudiation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Quelle est la mésadaptation associée au développement identitaire à l'adolescence?",
        choices: [
            "La confusion des rôles",
            "La répudiation",
            "La fidélité",
            "Le fanatisme"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Quelle est l'inadaptation associée au développement identitaire à l'adolescence?",
        choices: [
            "Le fanatisme",
            "La répudiation",
            "La confusion des rôles",
            "La fidélité"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quelle caractéristique correspond au pôle positif?",
        choices: [
            "L'incapacité à faire des choix",
            "Le rejet des personnes différentes de soi",
            "La connaissance de ses croyances et de ses aspirations",
            "L'incapacité à changer d'opinion"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quelle caractéristique correspond au pôle négatif?",
        choices: [
            "La difficulté à s'engager",
            "La rigidité face à ses croyances",
            "La loyauté envers ses valeurs",
            "Le sentiment de supériorité"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Quel est un aspect constructif du pôle négatif?",
        choices: [
            "L'incapacité à changer d'opinion",
            "Le rejet de l'altérité",
            "La rigidité identitaire",
            "La capacité à tolérer l'indécision"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Quelle caractéristique représente le mieux l'intégration des deux pôles?",
        choices: [
            "Avoir une identité forte et rigide",
            "Avoir une identité forte, mais souple",
            "Avoir une identité définie uniquement par les autres",
            "Être incapable de s'engager"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quelle caractéristique est associée au fanatisme?",
        choices: [
            "La capacité à se remettre en question",
            "La tolérance de l'indécision",
            "L'intolérance envers les opinions différentes",
            "La difficulté à choisir une orientation professionnelle"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quelle caractéristique est associée à la répudiation?",
        choices: [
            "Le développement d'une identité négative",
            "La loyauté envers ses choix",
            "La capacité à se redéfinir",
            "La connaissance de ses aspirations"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Alexandre sait quelle profession il souhaite exercer et connaît ses valeurs et ses aspirations. Quel pôle cette situation illustre-t-elle principalement?",
        choices: [
            "Le fanatisme",
            "La répudiation",
            "La confusion des rôles",
            "L'identité"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Sarah est incapable de choisir une orientation professionnelle. Elle éprouve de la difficulté à s'engager et se laisse diriger par les événements. Quel concept cette situation illustre-t-elle?",
        choices: [
            "La fidélité",
            "La confusion des rôles",
            "Le fanatisme",
            "L'identité"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Thomas demeure loyal à ses valeurs, mais accepte que les autres aient des opinions différentes. Il est également capable de remettre ses croyances en question. Quel concept cette situation illustre-t-elle?",
        choices: [
            "La répudiation",
            "Le fanatisme",
            "La fidélité",
            "La confusion des rôles"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Emma considère que ses valeurs sont supérieures à celles des autres. Elle refuse de considérer tout point de vue différent du sien. Quel concept cette situation illustre-t-elle?",
        choices: [
            "Le fanatisme",
            "La fidélité",
            "La confusion des rôles",
            "La répudiation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Samuel rejette les personnes qui possèdent une identité bien définie, car elles lui rappellent sa propre confusion identitaire. Quel concept cette situation illustre-t-elle?",
        choices: [
            "L'identité",
            "La fidélité",
            "Le fanatisme",
            "La répudiation"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Léa ne sait pas encore quelle profession choisir, mais elle accepte cette incertitude et demeure ouverte à la possibilité de modifier son parcours. Quel aspect cette situation illustre-t-elle?",
        choices: [
            "La mésadaptation",
            "Un aspect constructif du pôle négatif",
            "L'inadaptation",
            "La rigidité identitaire"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Olivier se définit principalement par ce qu'il ne veut pas être plutôt que par ses propres valeurs et aspirations. Quel concept cette situation illustre-t-elle?",
        choices: [
            "La fidélité",
            "L'identité",
            "La répudiation",
            "Le fanatisme"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Camille possède des convictions bien définies, mais refuse catégoriquement de changer d'opinion, même lorsqu'elle est confrontée à de nouveaux arguments. Quel concept cette situation illustre-t-elle?",
        choices: [
            "Le fanatisme",
            "La fidélité",
            "La confusion des rôles",
            "La répudiation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Nathan éprouve un sentiment d'infériorité lié à sa confusion identitaire. Il repousse les autres, devient marginal et éprouve de la difficulté à établir des relations intimes et authentiques. Quel concept cette situation illustre-t-elle?",
        choices: [
            "La fidélité",
            "Le fanatisme",
            "L'identité",
            "La répudiation"
        ],
        correctAnswer: 3,
        type: "radio"
    }]
},

psychoAdo22: {
    title: "Psychologie - Adolescence - Les pôles (Test 2)",
    description: "Associez les concepts, les caractéristiques et les mises en situation.",
    questions: [{
        question: "Associez chaque catégorie au concept correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Pôle positif",
            answer: "Identité"
        }, {
            prompt: "Pôle négatif",
            answer: "Confusion des rôles"
        }, {
            prompt: "Intégration des deux pôles",
            answer: "Fidélité"
        }, {
            prompt: "Mésadaptation",
            answer: "Fanatisme"
        }, {
            prompt: "Inadaptation",
            answer: "Répudiation"
        }]
    }, {
        question: "Associez chaque caractéristique au concept correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Connaissance de ses rôles, de ses croyances et de ses aspirations.",
            answer: "Identité"
        }, {
            prompt: "Incapacité à faire des choix et difficulté à s'engager.",
            answer: "Confusion des rôles"
        }, {
            prompt: "Possession d'une identité forte, mais souple.",
            answer: "Fidélité"
        }, {
            prompt: "Rigidité face à ses croyances et incapacité à changer d'opinion.",
            answer: "Fanatisme"
        }, {
            prompt: "Développement d'une identité négative et rejet de l'altérité.",
            answer: "Répudiation"
        }]
    }, {
        question: "Associez chaque mise en situation au concept correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Je connais mes valeurs et j'ai choisi mon orientation professionnelle.",
            answer: "Identité"
        }, {
            prompt: "Je ne sais pas ce que je veux et je laisse les événements déterminer mon avenir.",
            answer: "Confusion des rôles"
        }, {
            prompt: "Je demeure loyal à mes valeurs, tout en étant capable de me remettre en question.",
            answer: "Fidélité"
        }, {
            prompt: "Je considère que mes croyances sont supérieures à celles des autres.",
            answer: "Fanatisme"
        }, {
            prompt: "Je me définis principalement par ce que je ne veux pas être.",
            answer: "Répudiation"
        }]
    }, {
        question: "Associez chaque manifestation au concept correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Avoir un sentiment d'appartenance à un groupe culturel et connaître ses aspirations.",
            answer: "Identité"
        }, {
            prompt: "Éprouver de la difficulté à s'engager sur le plan professionnel ou idéologique.",
            answer: "Confusion des rôles"
        }, {
            prompt: "Faire preuve d'ouverture d'esprit face à la différence tout en restant loyal à soi-même.",
            answer: "Fidélité"
        }, {
            prompt: "Adopter une vision extrémiste et catégorique.",
            answer: "Fanatisme"
        }, {
            prompt: "Éprouver des difficultés d'intégration sociale et être incapable d'établir des relations intimes et vraies.",
            answer: "Répudiation"
        }]
    }, {
        question: "Associez chaque mise en situation à la catégorie correspondante.",
        type: "dragdrop",
        pairs: [{
            prompt: "Juliette connaît ses idéaux, ses opinions et ses objectifs professionnels.",
            answer: "Pôle positif"
        }, {
            prompt: "Antoine accepte de ne pas encore savoir ce qu'il veut faire dans la vie et demeure ouvert à différentes possibilités.",
            answer: "Aspect constructif du pôle négatif"
        }, {
            prompt: "Sophie est fidèle à ses convictions, mais accepte de modifier certaines de ses opinions à la suite de nouvelles expériences.",
            answer: "Intégration des deux pôles"
        }, {
            prompt: "Mathieu refuse d'écouter les opinions différentes des siennes et se considère comme supérieur aux autres.",
            answer: "Mésadaptation"
        }, {
            prompt: "Gabriel repousse les personnes ayant une forte identité, puisqu'elles lui rappellent sa propre confusion identitaire.",
            answer: "Inadaptation"
        }]
    }]
},

psychoAdo23: {
    title: "Psychologie - Adolescence - Les états d'identité de Marcia (Test 1)",
    description: "Questions théoriques et mises en situation sur les quatre états d'identité de Marcia.",
    questions: [{
        question: "Selon Marcia, la formation de l'identité résulte de l'interaction entre quels deux éléments?",
        choices: [
            "L'autonomie et la fidélité",
            "Le questionnement et l'engagement",
            "L'estime de soi et la confiance",
            "La maturation et la socialisation"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quel état d'identité se caractérise par un faible questionnement et un faible engagement?",
        choices: [
            "Identité en moratoire",
            "Identité en réalisation",
            "Identité diffuse",
            "Identité surdéterminée"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quel état d'identité se caractérise par un faible questionnement et un engagement élevé?",
        choices: [
            "Identité surdéterminée",
            "Identité diffuse",
            "Identité en réalisation",
            "Identité en moratoire"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Quel état d'identité se caractérise par un questionnement élevé et un faible engagement?",
        choices: [
            "Identité diffuse",
            "Identité surdéterminée",
            "Identité en réalisation",
            "Identité en moratoire"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Quel état d'identité se caractérise par un questionnement élevé et un engagement élevé?",
        choices: [
            "Identité en moratoire",
            "Identité en réalisation",
            "Identité diffuse",
            "Identité surdéterminée"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à des relations superficielles, à une faible mobilisation et à une faible coopération?",
        choices: [
            "Identité en réalisation",
            "Identité en moratoire",
            "Identité diffuse",
            "Identité surdéterminée"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à un niveau élevé d'autoritarisme, à une pensée stéréotypée et à l'obéissance à l'autorité?",
        choices: [
            "Identité surdéterminée",
            "Identité diffuse",
            "Identité en moratoire",
            "Identité en réalisation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à une réflexion intérieure active, à de l'anxiété et à une crainte de réussir?",
        choices: [
            "Identité surdéterminée",
            "Identité diffuse",
            "Identité en réalisation",
            "Identité en moratoire"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à l'autonomie, à l'ouverture d'esprit et à la capacité d'établir des relations intimes?",
        choices: [
            "Identité diffuse",
            "Identité en réalisation",
            "Identité surdéterminée",
            "Identité en moratoire"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à un faible sentiment de donner un sens à sa vie et à un faible développement du raisonnement moral?",
        choices: [
            "Identité en réalisation",
            "Identité en moratoire",
            "Identité diffuse",
            "Identité surdéterminée"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à des relations dépendantes, à un faible niveau d'anxiété et à un sentiment de confiance?",
        choices: [
            "Identité surdéterminée",
            "Identité diffuse",
            "Identité en moratoire",
            "Identité en réalisation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à un bon développement du raisonnement moral et de l'estime de soi, ainsi qu'à une réflexion intérieure active?",
        choices: [
            "Identité diffuse",
            "Identité surdéterminée",
            "Identité en réalisation",
            "Identité en moratoire"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Quel état d'identité est associé à un bon sens de l'humour, à une bonne estime de soi et à la capacité de bien fonctionner sous pression?",
        choices: [
            "Identité surdéterminée",
            "Identité en réalisation",
            "Identité diffuse",
            "Identité en moratoire"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Alexandre ne sait pas quelle profession il souhaite exercer. Il ne cherche pas à découvrir les différentes possibilités et ne se pose aucune question concernant son avenir. Quel est son état d'identité?",
        choices: [
            "Identité en moratoire",
            "Identité surdéterminée",
            "Identité diffuse",
            "Identité en réalisation"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Sarah décide de devenir médecin parce que ses parents souhaitent qu'elle exerce cette profession. Elle s'engage dans ses études sans avoir envisagé d'autres possibilités. Quel est son état d'identité?",
        choices: [
            "Identité surdéterminée",
            "Identité en réalisation",
            "Identité diffuse",
            "Identité en moratoire"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Thomas hésite entre plusieurs programmes d'études. Il participe à des journées portes ouvertes et rencontre des conseillers d'orientation, mais n'a pas encore pris de décision. Quel est son état d'identité?",
        choices: [
            "Identité diffuse",
            "Identité en réalisation",
            "Identité surdéterminée",
            "Identité en moratoire"
        ],
        correctAnswer: 3,
        type: "radio"
    }, {
        question: "Emma a exploré plusieurs professions, évalué ses intérêts et réfléchi à ses valeurs. Après cette période de questionnement, elle décide de poursuivre des études en soins infirmiers. Quel est son état d'identité?",
        choices: [
            "Identité surdéterminée",
            "Identité en réalisation",
            "Identité en moratoire",
            "Identité diffuse"
        ],
        correctAnswer: 1,
        type: "radio"
    }, {
        question: "Samuel adopte les valeurs de sa famille sans jamais les remettre en question. Il obéit facilement à l'autorité et possède une personnalité conventionnelle. Quel est son état d'identité?",
        choices: [
            "Identité diffuse",
            "Identité en moratoire",
            "Identité surdéterminée",
            "Identité en réalisation"
        ],
        correctAnswer: 2,
        type: "radio"
    }, {
        question: "Léa remet activement en question ses croyances et ses valeurs. Elle envisage différentes possibilités, mais cette période de réflexion lui cause de l'anxiété puisqu'elle n'a pas encore pris d'engagement. Quel est son état d'identité?",
        choices: [
            "Identité en moratoire",
            "Identité diffuse",
            "Identité surdéterminée",
            "Identité en réalisation"
        ],
        correctAnswer: 0,
        type: "radio"
    }, {
        question: "Olivier a pris des engagements après avoir exploré différentes possibilités. Il connaît ses forces et ses faiblesses, fait preuve d'autonomie et réfléchit avant de passer à l'action. Quel est son état d'identité?",
        choices: [
            "Identité diffuse",
            "Identité surdéterminée",
            "Identité en moratoire",
            "Identité en réalisation"
        ],
        correctAnswer: 3,
        type: "radio"
    }]
},

psychoAdo24: {
    title: "Psychologie - Adolescence - Les états d'identité de Marcia (Test 2)",
    description: "Associez les états d'identité à leurs caractéristiques, à leurs impacts et aux mises en situation.",
    questions: [{
        question: "Associez chaque combinaison de questionnement et d'engagement à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Questionnement faible et engagement faible.",
            answer: "Identité diffuse"
        }, {
            prompt: "Questionnement faible et engagement élevé.",
            answer: "Identité surdéterminée"
        }, {
            prompt: "Questionnement élevé et engagement faible.",
            answer: "Identité en moratoire"
        }, {
            prompt: "Questionnement élevé et engagement élevé.",
            answer: "Identité en réalisation"
        }]
    }, {
        question: "Associez chaque description à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Ne s'engage pas, n'envisage pas les différentes possibilités et ne se pose pas de questions.",
            answer: "Identité diffuse"
        }, {
            prompt: "Possède une personnalité conventionnelle et s'engage sans remettre ses choix en question.",
            answer: "Identité surdéterminée"
        }, {
            prompt: "Envisage les différentes possibilités et est en voie de s'engager.",
            answer: "Identité en moratoire"
        }, {
            prompt: "Prend un engagement à la suite d'une période de questionnement.",
            answer: "Identité en réalisation"
        }]
    }, {
        question: "Associez chaque ensemble d'impacts psychologiques à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Absence de sens à la vie, faible bien-être et faible développement du raisonnement moral.",
            answer: "Identité diffuse"
        }, {
            prompt: "Faible niveau d'anxiété, bien-être élevé et sentiment de confiance.",
            answer: "Identité surdéterminée"
        }, {
            prompt: "Anxiété, crainte de réussir et réflexion intérieure active.",
            answer: "Identité en moratoire"
        }, {
            prompt: "Bonne estime de soi, bon sens de l'humour et capacité à bien fonctionner sous pression.",
            answer: "Identité en réalisation"
        }]
    }, {
        question: "Associez chaque ensemble de caractéristiques à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Relations superficielles, faible mobilisation et faible coopération.",
            answer: "Identité diffuse"
        }, {
            prompt: "Relations dépendantes, autoritarisme, pensée stéréotypée et obéissance à l'autorité.",
            answer: "Identité surdéterminée"
        }, {
            prompt: "Bon développement du raisonnement moral et de l'estime de soi, accompagné d'une réflexion intérieure active.",
            answer: "Identité en moratoire"
        }, {
            prompt: "Autonomie, ouverture d'esprit et capacité d'établir des relations intimes.",
            answer: "Identité en réalisation"
        }]
    }, {
        question: "Associez chaque mise en situation à l'état d'identité correspondant.",
        type: "dragdrop",
        pairs: [{
            prompt: "Juliette n'a aucun projet professionnel. Elle ne cherche pas à connaître ses intérêts et ne réfléchit pas à son avenir.",
            answer: "Identité diffuse"
        }, {
            prompt: "Antoine décide de reprendre l'entreprise familiale sans avoir envisagé d'autres professions. Il suit les attentes de ses parents.",
            answer: "Identité surdéterminée"
        }, {
            prompt: "Sophie explore plusieurs programmes d'études, réfléchit à ses intérêts et remet ses choix en question. Elle n'a pas encore pris de décision.",
            answer: "Identité en moratoire"
        }, {
            prompt: "Mathieu a exploré plusieurs possibilités professionnelles et réfléchi à ses valeurs avant de choisir une carrière qui lui convient.",
            answer: "Identité en réalisation"
        }]
    }]
},

psychoAdo25: {
    title: "Psychologie - Adolescence - Impacts de la maladie (Test 1)",
    description: "Questions théoriques et mises en situation sur les impacts de la maladie et les stratégies d'intervention.",
    questions: [

        // DÉVELOPPEMENT PUBERTAIRE

        {
            question: "Quel est un impact possible de la maladie sur le développement pubertaire de l'adolescent?",
            choices: [
                "Une augmentation de l'autonomie",
                "Un retard pubertaire et de croissance",
                "Une diminution du raisonnement moral",
                "Une augmentation de l'intellectualisation"
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Pourquoi la maladie peut-elle accentuer les inquiétudes de l'adolescent concernant sa normalité physique?",
            choices: [
                "Elle augmente son sentiment d'invincibilité.",
                "Elle favorise son autonomie.",
                "Elle accentue l'écart entre son développement physique et celui de ses pairs.",
                "Elle améliore son image corporelle."
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Un adolescent malade éprouve de la difficulté à accepter son apparence physique et ressent un écart entre son moi idéal et la réalité de son corps. Quel aspect de son développement est principalement touché?",
            choices: [
                "Développement pubertaire",
                "Développement cognitif",
                "Développement social",
                "Développement moral"
            ],
            correctAnswer: 0,
            type: "radio"
        }, {
            question: "Quel comportement peut être associé aux impacts de la maladie sur le développement sexuel de l'adolescent?",
            choices: [
                "Une augmentation du rendement scolaire",
                "Une plus grande capacité à se projeter dans l'avenir",
                "Une augmentation de l'autonomie professionnelle",
                "Des conduites de repli et d'évitement"
            ],
            correctAnswer: 3,
            type: "radio"
        },

        // DÉVELOPPEMENT COGNITIF

        {
            question: "Quel impact la maladie peut-elle avoir sur le niveau de scolarité de l'adolescent?",
            choices: [
                "Un niveau de scolarité supérieur à ce que son QI lui permettrait",
                "Un niveau de scolarité inférieur à ce que son QI lui permettrait",
                "Une augmentation systématique de son QI",
                "Une diminution systématique de son QI"
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Un adolescent malade éprouve de la difficulté à imaginer son avenir et la place qu'il occupera dans la société. Quel aspect de son développement est principalement touché?",
            choices: [
                "Développement pubertaire",
                "Développement affectif",
                "Développement cognitif",
                "Développement sexuel"
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Un adolescent croit que les complications de sa maladie ne peuvent pas lui arriver. Il ne respecte donc pas son traitement. Quel concept explique principalement son comportement?",
            choices: [
                "Sentiment d'invincibilité",
                "Intellectualisation",
                "Régression",
                "Retournement contre soi"
            ],
            correctAnswer: 0,
            type: "radio"
        }, {
            question: "Un adolescent souhaite tout connaître sur sa maladie, ses symptômes, ses traitements et ses complications. Quel mécanisme cette situation illustre-t-elle?",
            choices: [
                "Déni",
                "Régression",
                "Retournement contre soi",
                "Intellectualisation"
            ],
            correctAnswer: 3,
            type: "radio"
        },

        // DÉVELOPPEMENT IDENTITAIRE

        {
            question: "Quel est un enjeu du développement identitaire chez l'adolescent malade?",
            choices: [
                "L'augmentation du sentiment d'invincibilité",
                "L'intégration d'une image de soi comprenant un corps malade",
                "La diminution du niveau de scolarité",
                "L'augmentation de la dépendance envers ses amis"
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Une adolescente doit revoir son choix de carrière en raison des limitations imposées par sa maladie. Selon les catégories du cours, quel aspect de son développement est touché?",
            choices: [
                "Développement pubertaire",
                "Développement affectif",
                "Développement identitaire",
                "Développement social"
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Un adolescent doit intégrer les conséquences de sa maladie dans ses projets de vie, notamment dans son projet de fonder une famille. Quel aspect de son développement est principalement concerné?",
            choices: [
                "Développement identitaire",
                "Développement pubertaire",
                "Développement cognitif",
                "Développement affectif"
            ],
            correctAnswer: 0,
            type: "radio"
        },

        // DÉVELOPPEMENT SOCIAL

        {
            question: "Pourquoi la maladie peut-elle favoriser l'isolement social chez l'adolescent?",
            choices: [
                "Elle augmente nécessairement son autonomie.",
                "Elle améliore sa capacité à établir des relations.",
                "Elle augmente son nombre d'activités avec ses pairs.",
                "Elle peut limiter sa participation aux activités sociales."
            ],
            correctAnswer: 3,
            type: "radio"
        }, {
            question: "Quel impact la dépendance envers les parents peut-elle avoir sur le développement social de l'adolescent malade?",
            choices: [
                "Elle favorise la distanciation avec les parents.",
                "Elle peut entraver l'établissement de relations sociales.",
                "Elle augmente nécessairement le nombre d'amis.",
                "Elle élimine le sentiment de rejet."
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Un adolescent malade présente un retard pubertaire qui accentue les différences physiques entre lui et ses pairs. Quelle conséquence sociale peut en découler?",
            choices: [
                "Une augmentation du sentiment d'appartenance",
                "Une amélioration systématique de ses relations",
                "Un repli sur soi ou un rejet par ses pairs",
                "Une diminution de la dépendance envers ses parents"
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Quelle préférence relationnelle peut être observée chez l'adolescent malade, selon la théorie du cours?",
            choices: [
                "Privilégier les relations avec un ou deux amis",
                "Privilégier exclusivement les grands groupes",
                "Établir uniquement des relations avec des adultes",
                "Rechercher constamment de nouvelles relations"
            ],
            correctAnswer: 0,
            type: "radio"
        },

        // DÉVELOPPEMENT AFFECTIF

        {
            question: "Un adolescent malade ne souhaite plus développer son autonomie et préfère que ses parents prennent en charge tous ses besoins. Quel mécanisme cette situation illustre-t-elle?",
            choices: [
                "Intellectualisation",
                "Déni",
                "Retournement contre soi",
                "Régression"
            ],
            correctAnswer: 3,
            type: "radio"
        }, {
            question: "Une adolescente refuse de reconnaître la réalité de sa maladie malgré les informations fournies par son médecin. Quel mécanisme cette situation illustre-t-elle?",
            choices: [
                "Régression",
                "Déni",
                "Intellectualisation",
                "Retournement contre soi"
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Un adolescent dirige sa colère et sa haine contre la partie malade de son corps. Quel mécanisme cette situation illustre-t-elle?",
            choices: [
                "Déni",
                "Régression",
                "Retournement contre soi",
                "Intellectualisation"
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Quel pourcentage d'adolescents malades est associé au développement de troubles anxieux dans les notes de cours?",
            choices: [
                "20 %",
                "10 %",
                "40 %",
                "60 %"
            ],
            correctAnswer: 0,
            type: "radio"
        }, {
            question: "Un adolescent doit progressivement accepter que sa maladie ne guérira pas. Quel enjeu affectif cette situation illustre-t-elle?",
            choices: [
                "Le sentiment d'invincibilité",
                "L'intégration sociale",
                "Le retard pubertaire",
                "Le deuil de la guérison"
            ],
            correctAnswer: 3,
            type: "radio"
        },

        // STRATÉGIES D'INTERVENTION ET DE COMMUNICATION

        {
            question: "Lors d'une intervention auprès d'un adolescent malade accompagné de ses parents, à qui l'infirmière devrait-elle s'adresser en premier?",
            choices: [
                "Aux parents",
                "À l'adolescent",
                "Au médecin traitant",
                "À l'ensemble de la famille sans distinction"
            ],
            correctAnswer: 1,
            type: "radio"
        }, {
            question: "Quelle intervention favorise l'autonomie de l'adolescent malade?",
            choices: [
                "Demander aux parents de prendre toutes les décisions.",
                "Éviter de lui expliquer les soins qu'il reçoit.",
                "Le soutenir afin qu'il prenne en charge sa maladie et les soins qu'elle requiert.",
                "Limiter sa participation aux décisions concernant sa santé."
            ],
            correctAnswer: 2,
            type: "radio"
        }, {
            question: "Un adolescent exprime de la colère, du désespoir et de l'angoisse concernant sa maladie. Quelle intervention est la plus appropriée?",
            choices: [
                "L'écouter avec empathie et lui permettre d'exprimer ses émotions.",
                "Changer de sujet pour éviter les émotions négatives.",
                "Lui demander de cesser de penser à sa maladie.",
                "Minimiser ses inquiétudes pour le rassurer."
            ],
            correctAnswer: 0,
            type: "radio"
        }, {
            question: "L'infirmière remarque un changement de comportement chez un adolescent malade. Quelle intervention correspond à son rôle selon les notes de cours?",
            choices: [
                "Ignorer le changement de comportement.",
                "Attendre que les parents interviennent.",
                "Éviter de discuter de ses inquiétudes.",
                "Être attentive au changement et le référer au médecin traitant au besoin."
            ],
            correctAnswer: 3,
            type: "radio"
        }
    ]
},

psychoAdo26: {
    title: "Psychologie - Adolescence - Impacts de la maladie (Test 2)",
    description: "Questions d'association sur les impacts de la maladie et les stratégies d'intervention.",
    questions: [

        // DÉVELOPPEMENT PUBERTAIRE

        {
            question: "Associez chaque mise en situation à l'impact de la maladie sur le développement pubertaire correspondant.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent constate que sa maturation physique est plus lente que celle de ses pairs.",
                answer: "Retard pubertaire et de croissance"
            }, {
                prompt: "Une adolescente se demande si son développement physique est normal comparativement à celui des autres.",
                answer: "Inquiétude face à la normalité"
            }, {
                prompt: "Un adolescent éprouve de la difficulté à accepter la différence entre son apparence souhaitée et son apparence réelle.",
                answer: "Écart entre le moi idéal et la réalité"
            }, {
                prompt: "Une adolescente a l'impression de ne plus reconnaître son propre corps depuis l'apparition de sa maladie.",
                answer: "Sentiment que son corps lui devient étranger"
            }, {
                prompt: "Un adolescent évite les situations liées à la sexualité en raison de ses inquiétudes.",
                answer: "Conduites de repli et d'évitement"
            }]
        },

        // DÉVELOPPEMENT COGNITIF

        {
            question: "Associez chaque mise en situation à l'impact de la maladie sur le développement cognitif correspondant.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent présente un retard scolaire malgré des capacités intellectuelles qui lui permettraient d'atteindre un niveau supérieur.",
                answer: "Niveau de scolarité inférieur à son potentiel"
            }, {
                prompt: "Une adolescente éprouve de la difficulté à imaginer sa vie adulte et sa place dans la société.",
                answer: "Difficulté à se projeter dans le futur"
            }, {
                prompt: "Un adolescent croit qu'il ne subira aucune complication et ne respecte pas son traitement.",
                answer: "Sentiment d'invincibilité"
            }, {
                prompt: "Une adolescente cherche à tout connaître sur sa maladie et ses traitements.",
                answer: "Intellectualisation"
            }]
        },

        // DÉVELOPPEMENT IDENTITAIRE

        {
            question: "Associez chaque mise en situation à l'enjeu du développement identitaire correspondant.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent doit apprendre à se définir en tenant compte de la présence de sa maladie dans sa vie.",
                answer: "Intégration d'une image d'un corps malade"
            }, {
                prompt: "Une adolescente doit revoir ses aspirations professionnelles en raison de ses limitations physiques.",
                answer: "Conséquences sur le choix de carrière"
            }, {
                prompt: "Un adolescent s'interroge sur la possibilité d'avoir des enfants et de réaliser son projet familial.",
                answer: "Conséquences sur la capacité à fonder une famille"
            }]
        },

        // DÉVELOPPEMENT SOCIAL

        {
            question: "Associez chaque mise en situation à l'impact de la maladie sur le développement social correspondant.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent participe à moins d'activités avec ses amis en raison de sa maladie.",
                answer: "Isolement social"
            }, {
                prompt: "Une adolescente doit constamment être accompagnée par ses parents, ce qui complique ses relations avec ses pairs.",
                answer: "Dépendance envers les parents"
            }, {
                prompt: "Un adolescent est exclu de son groupe d'amis en raison des différences physiques causées par sa maladie.",
                answer: "Rejet par les pairs"
            }, {
                prompt: "Une adolescente préfère entretenir des relations avec seulement deux amis proches.",
                answer: "Préférence pour un ou deux amis"
            }, {
                prompt: "Un adolescent a l'impression que les autres portent un regard négatif sur lui en raison de sa maladie.",
                answer: "Sentiment d'être jugé"
            }, {
                prompt: "Une adolescente développe une maturité plus tôt que ses pairs à travers ses expériences liées à la maladie.",
                answer: "Maturité précoce"
            }]
        },

        // DÉVELOPPEMENT AFFECTIF

        {
            question: "Associez chaque mise en situation à l'impact de la maladie sur le développement affectif correspondant.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent doit accepter progressivement qu'il ne retrouvera pas l'état de santé qu'il avait auparavant.",
                answer: "Deuil de la guérison"
            }, {
                prompt: "Une adolescente ne souhaite plus être autonome et demande à ses parents de prendre en charge tous ses besoins.",
                answer: "Régression"
            }, {
                prompt: "Un adolescent refuse de reconnaître la réalité de sa maladie.",
                answer: "Déni"
            }, {
                prompt: "Une adolescente dirige sa haine contre la partie malade de son corps.",
                answer: "Retournement contre soi"
            }, {
                prompt: "Un adolescent investit énormément de temps et d'énergie dans l'analyse et la compréhension de sa maladie.",
                answer: "Intellectualisation"
            }]
        },

        // STRATÉGIES D'INTERVENTION ET DE COMMUNICATION

        {
            question: "Associez chaque mise en situation à la stratégie d'intervention et de communication la plus appropriée.",
            type: "dragdrop",
            pairs: [{
                prompt: "Un adolescent est accompagné de ses parents lors d'une consultation.",
                answer: "S'adresser d'abord à l'adolescent, puis aux parents."
            }, {
                prompt: "Une adolescente souhaite apprendre à gérer elle-même ses traitements.",
                answer: "Soutenir la prise en charge de sa maladie et de ses soins."
            }, {
                prompt: "Un adolescent souhaite discuter de ses inquiétudes en fin de soirée.",
                answer: "Saisir le moment présent et être à l'écoute."
            }, {
                prompt: "Une adolescente présente un changement de comportement préoccupant.",
                answer: "Être attentif au changement et la référer au médecin traitant au besoin."
            }, {
                prompt: "Un adolescent exprime de la colère et du désespoir.",
                answer: "Permettre l'expression des émotions et faire preuve d'empathie."
            }, {
                prompt: "Une adolescente demeure silencieuse après avoir discuté de sa maladie.",
                answer: "Respecter les périodes de silence."
            }, {
                prompt: "Un adolescent semble inquiet de l'évolution de sa maladie, mais n'aborde pas spontanément le sujet.",
                answer: "Lui poser des questions sur ses craintes et ses inquiétudes."
            }]
        }
    ]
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



    /* ========================================
       DOM ELEMENTS
    ======================================== */

    const quiz = document.getElementById("quiz");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");
    const restartBtn = document.getElementById("start");

    if (!quiz || !nextBtn || !prevBtn || !restartBtn) {
        console.error("Missing quiz HTML elements.");
        return;
    }

    /* ========================================
       TOP NAVIGATION
    ======================================== */

    const topNavigation = document.getElementById(
        "quiz-top-navigation"
    );

    const backToQuizzesTop = document.getElementById(
        "back-to-quizzes-top"
    );

    backToQuizzesTop.addEventListener("click", () => {
        const confirmed = window.confirm(
            "Return to quiz selection? Your current progress will be lost."
        );

        if (confirmed) {
            renderQuizSelection();
        }
    });


    /* ========================================
       STATE
    ======================================== */


    // Currently selected quiz
    let selectedQuizId = null;

    // Question bank for the selected quiz
    let questionBank = [];

    // Current quiz questions
    let questions = [];

    // Current question index
    let currentQuestion = 0;

    // Student answers
    let selections = [];

    // Tracks submitted questions
    let submitted = [];

    // Tracks quiz completion
    let completed = false;

    // Quiz selection menu elements
    const quizSelection = document.getElementById("quiz-selection");
    const quizList = document.getElementById("quiz-list");


    /* ========================================
       HELPERS
    ======================================== */

    function shuffleArray(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function createElement(tag, className = "", text) {
        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) {
            element.textContent = String(text);
        }

        return element;
    }


    /* ========================================
       QUESTION IMAGE
    ======================================== */

    function renderQuestionImage(question) {
        if (!question.image) return null;

        const wrapper = createElement("div", "question-image-wrapper");

        const img = document.createElement("img");

        img.src = question.image;
        img.alt = question.imageAlt || question.question;
        img.className = "question-image";
        img.loading = "lazy";

        img.addEventListener("error", () => {
            wrapper.textContent = "Unable to load question image.";
            wrapper.classList.add("question-image-error");
        });

        wrapper.appendChild(img);

        return wrapper;
    }


    function prepareQuestions() {
        let prepared = questionBank.map((question) => {
            const imageData = {
                image: question.image || null,
                imageAlt: question.imageAlt || question.question
            };
            if (question.type === "fill-blank") {
                const parts = [];
                const correctAnswers = [];

                const regex = /\{\{(.*?)\}\}/g;
                let lastIndex = 0;
                let match;

                while ((match = regex.exec(question.question)) !== null) {
                    parts.push(question.question.slice(lastIndex, match.index));

                    correctAnswers.push(
                        match[1].split("|").map(answer => answer.trim())
                    );

                    lastIndex = regex.lastIndex;
                }

                parts.push(question.question.slice(lastIndex));

                return {
                    ...imageData,
                    question: question.question,
                    type: "fill-blank",
                    parts,
                    correctAnswers
                };
            }

            if (question.type === "text-multiple") {
                return {
                    ...imageData,
                    question: question.question,
                    type: "text-multiple",
                    correctAnswers: question.correctAnswer.map(String)
                };
            }
            if (question.type === "text") {
                return {
                    ...imageData,
                    question: question.question,
                    type: "text",
                    correctAnswers: (
                        Array.isArray(question.correctAnswer) ?
                        question.correctAnswer : [question.correctAnswer]
                    ).map(String)
                };
            }
            if (question.type === "dragdrop") {
                return {
                    ...imageData,
                    question: question.question,
                    type: "dragdrop",
                    pairs: question.pairs.map((pair, index) => ({
                        ...pair,
                        id: index
                    }))
                };
            }

            const correctAnswers = Array.isArray(question.correctAnswer) ?
                question.correctAnswer : [question.correctAnswer];

            const choices = question.choices.map((text, index) => ({
                text,
                isCorrect: correctAnswers.includes(index) ||
                    correctAnswers.includes(text)
            }));

            return {
                ...imageData,
                question: question.question,
                type: question.type || "radio",
                choices: settings.shuffleAnswers ?
                    shuffleArray(choices) : choices
            };
        });

        return settings.shuffleQuestions ?
            shuffleArray(prepared) :
            prepared;
    }

    /* ========================================
       FILL IN THE BLANKS VALIDATION
    ======================================== */

    function isFillBlankCorrect(question, answers) {
        if (!Array.isArray(answers)) return false;

        return (
            answers.length === question.correctAnswers.length &&
            question.correctAnswers.every((accepted, index) =>
                accepted.some(
                    answer =>
                    normalizeAnswer(answer) ===
                    normalizeAnswer(answers[index] ?? "")
                )
            )
        );
    }


    function isMultiSelect(question) {
        return question.type === "checkboxes";
    }

    function getCorrectIndexes(question) {
        return question.choices
            .map((choice, index) => choice.isCorrect ? index : -1)
            .filter(index => index !== -1);
    }

    function isAnswerCorrect(question, selectedIndexes) {
        if (question.type === "dragdrop") {
            return question.pairs.every(
                (pair, index) => selectedIndexes[index] === pair.id
            );
        }
        const correctIndexes = getCorrectIndexes(question);

        return (
            selectedIndexes.length === correctIndexes.length &&
            selectedIndexes.every(index => correctIndexes.includes(index))
        );
    }


    function renderQuizSelection() {
        selectedQuizId = null;
        completed = false;
        topNavigation.style.display = "none";

        quiz.replaceChildren();
        quiz.style.display = "none";

        nextBtn.style.display = "none";
        prevBtn.style.display = "none";
        restartBtn.style.display = "none";

        quizSelection.style.display = "block";
        quizList.replaceChildren();

        Object.entries(quizBanks).forEach(([id, bank]) => {
            const card = document.createElement("button");

            card.type = "button";
            card.className = "quiz-selection-card";

            const title = document.createElement("strong");
            title.textContent = bank.title;

            const description = document.createElement("span");
            description.textContent = bank.description;

            const count = document.createElement("small");
            count.textContent = `${bank.questions.length} questions`;

            card.append(title, description, count);

            card.addEventListener("click", () => {
                selectedQuizId = id;
                quizSelection.style.display = "none";
                quiz.style.display = "block";

                initializeQuiz();
            });

            quizList.appendChild(card);
        });
    }


    /* ========================================
       INITIALIZE
    ======================================== */


    function initializeQuiz() {
        if (!selectedQuizId || !quizBanks[selectedQuizId]) {
            renderQuizSelection();
            return;
        }

        const bank = quizBanks[selectedQuizId];

        // Load the selected quiz's questions
        questionBank = bank.questions;

        questions = prepareQuestions();

        currentQuestion = 0;

        selections = questions.map(question => {
            if (question.type === "text") {
                return "";
            }

            if (
                question.type === "text-multiple" ||
                question.type === "fill-blank"
            ) {
                return question.correctAnswers.map(() => "");
            }

            return [];
        });

        submitted = questions.map(() => false);
        completed = false;

        quizSelection.style.display = "none";
        quiz.style.display = "block";
        topNavigation.style.display = "flex";

        renderQuiz();
    }


    /* ========================================
       RENDER QUESTION
    ======================================== */

    function renderQuestion() {
        const question = questions[currentQuestion];
        const container = createElement("div");
        container.id = "question";

        const heading = createElement(
            "h2",
            "",
            `Question ${currentQuestion + 1}:`
        );
        const questionText = createElement(
            "p",
            "",
            question.question
        );
        container.append(heading, questionText);
        const questionImage = renderQuestionImage(question);

        if (questionImage) {
            container.appendChild(questionImage);
        }

        if (question.type === "fill-blank") {
            // The sentence is rendered with input fields below.
            questionText.remove();

            container.appendChild(renderFillBlankQuestion(question));

            const message = createElement("p");
            message.id = "quiz-message";
            message.setAttribute("role", "status");
            message.style.display = "none";

            container.appendChild(message);

            return container;
        }

        if (question.type === "text-multiple") {
            container.appendChild(renderTextMultipleQuestion(question));

            const message = createElement("p");
            message.id = "quiz-message";
            message.setAttribute("role", "status");
            message.style.display = "none";

            container.appendChild(message);

            return container;
        }

        if (question.type === "text") {
            container.appendChild(renderTextQuestion(question));

            const message = createElement("p");
            message.id = "quiz-message";
            message.setAttribute("role", "status");
            message.style.display = "none";

            container.appendChild(message);

            return container;
        }
        if (question.type === "dragdrop") {
            container.appendChild(renderDragDrop(question));

            const checkBtn = createElement(
                "button",
                "button check-answer-btn",
                "Check Answer"
            );

            checkBtn.type = "button";
            checkBtn.id = "check-answer";

            checkBtn.addEventListener("click", () => {
                const answers = selections[currentQuestion];

                const complete = question.pairs.every(
                    (_, index) => answers[index] != null
                );

                if (!complete) {
                    alert("Please complete all matches.");
                    return;
                }

                submitted[currentQuestion] = true;
                renderQuiz();
            });

            if (!submitted[currentQuestion]) {
                container.appendChild(checkBtn);
            }

            return container;
        }


        // container.append(heading, questionText);

        const answerList = createElement("ul", "answer-list");

        function renderDragDrop(question) {
            const container = createElement("div", "dragdrop");
            const bank = createElement("div", "drag-bank");
            const targets = createElement("div", "drag-targets");

            // One answer per drop zone, stored by its pair index
            if (!Array.isArray(selections[currentQuestion])) {
                selections[currentQuestion] = [];
            }

            const answers = selections[currentQuestion];
            bank.addEventListener("dragover", event => {
    if (submitted[currentQuestion]) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
});

bank.addEventListener("drop", event => {
    event.preventDefault();

    if (submitted[currentQuestion]) return;

    const answerId = Number(
        event.dataTransfer.getData("text/plain")
    );

    answers.forEach((id, index) => {
        if (id === answerId) {
            answers[index] = null;
        }
    });

    renderQuiz();
});

            const answerItems = question.pairs.map(pair => ({
                id: pair.id,
                text: pair.answer
            }));

            // Stable shuffle: keep the same order when re-rendering
            if (!question.answerOrder) {
                question.answerOrder = shuffleArray(answerItems);
            }

            function placeAnswer(pairIndex, answerId) {
                if (submitted[currentQuestion]) return;

                // Remove the answer from its previous zone
                answers.forEach((id, index) => {
                    if (id === answerId) answers[index] = null;
                });

                answers[pairIndex] = answerId;
                renderQuiz();
            }

            question.answerOrder.forEach(item => {
                if (answers.includes(item.id)) return;

                const chip = createElement("button", "drag-chip", item.text);
                chip.type = "button";
                chip.draggable = !submitted[currentQuestion];

                chip.addEventListener("dragstart", event => {
                    event.dataTransfer.setData("text/plain", String(item.id));
                });

                // Click-to-select fallback
                chip.addEventListener("click", () => {
                    container.dataset.selected = String(item.id);
                    bank.querySelectorAll(".drag-chip").forEach(button => {
                        button.classList.remove("selected");
                    });
                    chip.classList.add("selected");
                });

                bank.appendChild(chip);
            });

            question.pairs.forEach((pair, index) => {
                const row = createElement("div", "drag-row");
                const prompt = createElement("p", "drag-prompt", pair.prompt);
                const zone = createElement("button", "drop-zone");

                zone.type = "button";

                const assignedId = answers[index];
                const assigned = question.pairs.find(p => p.id === assignedId);
                if (assigned && !submitted[currentQuestion]) {zone.classList.add("filled-answer")}
                if (assigned && !submitted[currentQuestion]) {
    zone.draggable = true;

    zone.addEventListener("dragstart", event => {
        event.dataTransfer.setData(
            "text/plain",
            String(assignedId)
        );
        event.dataTransfer.effectAllowed = "move";
    });
}

                zone.textContent = assigned ?
                    assigned.answer :
                    "Drop answer here";

                if (submitted[currentQuestion]) {
                    const correct = assignedId === pair.id;

                    zone.classList.add(
                        correct ? "correct-answer" : "wrong-answer"
                    );

                    zone.textContent += correct ? " ✓" : " ✕";
                    zone.disabled = true;
                } else {
                    zone.addEventListener("dragover", event => {
                        event.preventDefault();
                    });

                    zone.addEventListener("drop", event => {
                        event.preventDefault();

                        const id = Number(
                            event.dataTransfer.getData("text/plain")
                        );

                        if (Number.isInteger(id)) {
                            placeAnswer(index, id);
                        }
                    });

                    zone.addEventListener("click", () => {
                        const selected = container.dataset.selected;

                        if (selected !== undefined) {
                            placeAnswer(index, Number(selected));
                        } else if (assignedId != null) {
                            answers[index] = null;
                            renderQuiz();
                        }
                    });
                }

                row.append(prompt, zone);
                targets.appendChild(row);
            });

            container.append(bank, targets);
            return container;
        }


        question.choices.forEach((choice, index) => {
            const item = createElement("li", "answer-card");
            const label = createElement("label", "answer-label");

            const input = document.createElement("input");

            input.type = isMultiSelect(question) ?
                "checkbox" :
                "radio";

            input.name = "answer";
            input.value = String(index);

            input.checked = selections[currentQuestion].includes(index);
            input.disabled = submitted[currentQuestion];

            const answerText = createElement(
                "span",
                "answer-text",
                choice.text
            );

            label.append(input, answerText);
            item.appendChild(label);
            answerList.appendChild(item);
        });

        container.appendChild(answerList);

        const message = createElement("p");
        message.id = "quiz-message";
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");
        message.style.display = "none";

        container.appendChild(message);

        if (isMultiSelect(question) && !submitted[currentQuestion]) {
            const checkBtn = createElement(
                "button",
                "button check-answer-btn",
                "Check Answer"
            );

            checkBtn.type = "button";
            checkBtn.id = "check-answer";

            checkBtn.addEventListener("click", submitAnswer);

            container.appendChild(checkBtn);
        }

        return container;
    }


    /* ========================================
       TEXT ANSWER QUESTIONS
    ======================================== */

    function normalizeAnswer(value) {
        return String(value)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();
    }

    function isTextAnswerCorrect(question, answer) {
        const normalized = normalizeAnswer(answer);

        return question.correctAnswers.some(
            accepted => normalizeAnswer(accepted) === normalized
        );
    }

    /* ========================================
       MULTIPLE TEXT ANSWER VALIDATION
    ======================================== */

    function isTextMultipleCorrect(question, answers) {
        if (!Array.isArray(answers)) return false;

        const expected = question.correctAnswers.map(normalizeAnswer);
        const provided = answers.map(normalizeAnswer);

        // The student must provide all required answers.
        if (
            provided.length !== expected.length ||
            provided.some(answer => !answer)
        ) {
            return false;
        }

        // Answer order does not matter.
        // Duplicate answers cannot count twice.
        const remaining = [...expected];

        for (const answer of provided) {
            const index = remaining.indexOf(answer);

            if (index === -1) return false;

            remaining.splice(index, 1);
        }

        return remaining.length === 0;
    }

    function renderTextQuestion(question) {
        const container = createElement("div", "text-question");

        const input = document.createElement("input");
        input.type = "text";
        input.className = "text-answer-input";
        input.placeholder = "Type your answer...";
        input.autocomplete = "off";

        const saved = selections[currentQuestion];

        input.value = typeof saved === "string" ? saved : "";
        input.disabled = submitted[currentQuestion];

        const feedback = createElement("div", "text-feedback");

        input.addEventListener("input", () => {
            selections[currentQuestion] = input.value;
        });

        container.append(input, feedback);

        if (submitted[currentQuestion]) {
            const correct = isTextAnswerCorrect(question, input.value);

            input.classList.add(
                correct ? "correct-answer" : "wrong-answer"
            );

            feedback.classList.add(
                correct ? "correct-text" : "wrong-text"
            );

            feedback.textContent = correct ?
                "✓ Correct!" :
                `✕ Incorrect. Correct answer: ${question.correctAnswers[0]}`;

        } else {
            const checkBtn = createElement(
                "button",
                "button check-answer-btn",
                "Check Answer"
            );

            checkBtn.type = "button";
            checkBtn.id = "check-answer";

            checkBtn.addEventListener("click", () => {
                const answer = input.value.trim();

                if (!answer) {
                    showMessage("Please enter an answer.");
                    return;
                }

                selections[currentQuestion] = answer;
                submitted[currentQuestion] = true;
                renderQuiz();
            });

            container.appendChild(checkBtn);
        }

        return container;
    }


    /* ========================================
       MULTIPLE TEXT ANSWER QUESTIONS
    ======================================== */

    function renderTextMultipleQuestion(question) {
        const container = createElement("div", "text-question");

        const answers = selections[currentQuestion];
        const locked = submitted[currentQuestion];

        const instructions = createElement(
            "p",
            "",
            `Enter all ${question.correctAnswers.length} answers.`
        );

        container.appendChild(instructions);

        question.correctAnswers.forEach((_, index) => {
            const input = document.createElement("input");

            input.type = "text";
            input.className = "text-answer-input";
            input.placeholder = `Answer ${index + 1}`;
            input.autocomplete = "off";

            input.value = answers[index] || "";
            input.disabled = locked;
            input.style.marginBottom = "12px";

            input.addEventListener("input", () => {
                answers[index] = input.value;
            });

            container.appendChild(input);
        });

        const feedback = createElement("div", "text-feedback");

        if (locked) {
            const correct = isTextMultipleCorrect(question, answers);

            feedback.classList.add(
                correct ? "correct-text" : "wrong-text"
            );

            feedback.textContent = correct ?
                "✓ Correct! +1 point" :
                `✕ Incorrect. Correct answers: ${question.correctAnswers.join(", ")}`;


            const remainingAnswers = question.correctAnswers.map(
                answer => normalizeAnswer(answer)
            );

            container.querySelectorAll("input").forEach((input) => {
                const studentAnswer = normalizeAnswer(input.value);

                // Find this answer anywhere in the correct answer list
                const matchIndex = remainingAnswers.indexOf(studentAnswer);

                if (studentAnswer !== "" && matchIndex !== -1) {
                    // Correct answer: GREEN
                    input.classList.add("correct-answer");

                    // Prevent duplicate answers from counting twice
                    remainingAnswers.splice(matchIndex, 1);
                } else {
                    // Incorrect or duplicate answer: RED
                    input.classList.add("wrong-answer");
                }
            });

        } else {
            const checkBtn = createElement(
                "button",
                "button check-answer-btn",
                "Check Answer"
            );

            checkBtn.type = "button";
            checkBtn.id = "check-answer";

            checkBtn.addEventListener("click", () => {
                if (answers.some(answer => !answer.trim())) {
                    showMessage("Please complete all answers.");
                    return;
                }

                submitted[currentQuestion] = true;
                renderQuiz();
            });

            container.appendChild(checkBtn);
        }

        container.appendChild(feedback);

        return container;
    }

    /* ========================================
       FILL IN THE BLANKS QUESTIONS
    ======================================== */

    function renderFillBlankQuestion(question) {
        const container = createElement("div", "fill-blank-question");
        const sentence = createElement("div", "fill-blank-sentence");

        const answers = selections[currentQuestion];
        const locked = submitted[currentQuestion];

        question.parts.forEach((part, index) => {
            sentence.appendChild(
                document.createTextNode(part)
            );

            if (index < question.correctAnswers.length) {
                const input = document.createElement("input");

                input.type = "text";
                input.className = "fill-blank-input";
                input.placeholder = `Blank ${index + 1}`;
                input.autocomplete = "off";

                input.value = answers[index] || "";
                input.disabled = locked;

                input.addEventListener("input", () => {
                    answers[index] = input.value;
                });

                if (locked) {
                    const correct = question.correctAnswers[index].some(
                        accepted =>
                        normalizeAnswer(accepted) ===
                        normalizeAnswer(answers[index] ?? "")
                    );

                    input.classList.add(
                        correct ? "correct-answer" : "wrong-answer"
                    );
                }

                sentence.appendChild(input);
            }
        });

        container.appendChild(sentence);

        const feedback = createElement("div", "text-feedback");

        if (locked) {
            const correct = isFillBlankCorrect(question, answers);

            feedback.classList.add(
                correct ? "correct-text" : "wrong-text"
            );

            feedback.textContent = correct ?
                "✓ Correct! +1 point" :
                "✕ Incorrect. 0 points.";

            if (!correct) {
                const correctText = createElement(
                    "p",
                    "",
                    "Correct answers: " +
                    question.correctAnswers
                    .map(group => group.join(" / "))
                    .join(", ")
                );

                feedback.appendChild(correctText);
            }
        } else {
            const checkBtn = createElement(
                "button",
                "button check-answer-btn",
                "Check Answer"
            );

            checkBtn.type = "button";
            checkBtn.id = "check-answer";

            checkBtn.addEventListener("click", () => {
                if (answers.some(answer => !answer.trim())) {
                    showMessage("Please complete all blanks.");
                    return;
                }

                submitted[currentQuestion] = true;
                renderQuiz();
            });

            container.appendChild(checkBtn);
        }

        container.appendChild(feedback);

        return container;
    }

    /* ========================================
       ANSWER SELECTION
    ======================================== */

    quiz.addEventListener("change", (event) => {
        const input = event.target;

        if (!input.matches('input[name="answer"]')) return;
        if (submitted[currentQuestion]) return;

        const question = questions[currentQuestion];
        const index = Number(input.value);

        if (isMultiSelect(question)) {
            if (input.checked) {
                if (!selections[currentQuestion].includes(index)) {
                    selections[currentQuestion].push(index);
                }
            } else {
                selections[currentQuestion] =
                    selections[currentQuestion].filter(i => i !== index);
            }
        } else {
            selections[currentQuestion] = [index];
            submitAnswer();
        }

        const message = document.getElementById("quiz-message");
        if (message) message.style.display = "none";
    });

    /* ========================================
       ENTIRE CARD CLICKABLE
    ======================================== */

    quiz.addEventListener("click", (event) => {
        const card = event.target.closest(".answer-card");

        if (!card || !quiz.contains(card)) return;
        if (event.target.closest("label")) return;

        const input = card.querySelector("input");

        if (input && !input.disabled) {
            input.click();
        }
    });

    /* ========================================
       SUBMIT ANSWER
    ======================================== */

    function submitAnswer() {
        if (submitted[currentQuestion]) return;

        const selected = selections[currentQuestion];

        if (settings.requireAnswer && selected.length === 0) {
            showMessage("Please select an answer.");
            return;
        }

        submitted[currentQuestion] = true;

        showAnswerFeedback();
        updateNavigation();
    }

    /* ========================================
       FEEDBACK
    ======================================== */

    
function showAnswerFeedback() {
    const question = questions[currentQuestion];
    const selected = selections[currentQuestion];

    const cards = quiz.querySelectorAll(".answer-card");

    cards.forEach((card, index) => {
        const choice = question.choices[index];
        const input = card.querySelector("input");

        input.disabled = true;

        const isSelected = selected.includes(index);
        const isCorrect = choice.isCorrect;

        if (isCorrect && isSelected) {
            // Correct answer selected: GREEN
            card.classList.add("correct-answer");
            addFeedbackIcon(card, "✓");

        } else if (!isCorrect && isSelected) {
            // Incorrect answer selected: RED
            card.classList.add("wrong-answer");
            addFeedbackIcon(card, "✕");

        } else if (
            question.type === "checkboxes" &&
            isCorrect &&
            !isSelected
        ) {
            // Correct answer missed: WHITE + RED BORDER
            card.classList.add("missed-answer");
            addFeedbackIcon(card, "✕");

        } else if (isCorrect) {
            // Keep existing radio-question behavior
            card.classList.add("correct-answer");
            addFeedbackIcon(card, "✓");
        }
    });
}


    function addFeedbackIcon(card, symbol) {
        const existing = card.querySelector(".feedback-icon");

        if (existing) existing.remove();

        const icon = createElement(
            "span",
            "feedback-icon",
            symbol
        );

        icon.setAttribute("aria-hidden", "true");

        card.querySelector(".answer-label").appendChild(icon);
    }

    /* ========================================
       VALIDATION MESSAGE
    ======================================== */

    function showMessage(text) {
        const message = document.getElementById("quiz-message");

        if (!message) return;

        message.textContent = text;
        message.style.display = "block";
        message.style.color = "#b42318";
        message.style.fontSize = "14px";
        message.style.margin = "20px 0";
    }

    /* ========================================
       NAVIGATION
    ======================================== */

    function updateNavigation() {
        if (completed) {
            nextBtn.style.display = "none";
            prevBtn.style.display = "none";
            restartBtn.style.display = "inline-flex";
            return;
        }

        nextBtn.style.display = "inline-flex";

        nextBtn.textContent =
            currentQuestion === questions.length - 1 ?
            "Finish Quiz" :
            "Next";

        prevBtn.style.display =
            currentQuestion > 0 ? "inline-flex" : "none";

        restartBtn.style.display = "none";
    }


    function nextQuestion() {
        if (completed) return;

        if (!submitted[currentQuestion]) {
            showMessage("Please check your answer before continuing.");
            return;
        }

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
        } else {
            completed = true;
        }

        renderQuiz();
    }


    function previousQuestion() {
        if (currentQuestion === 0) return;

        currentQuestion--;
        renderQuiz();
    }

    /* ========================================
       RENDER QUIZ
    ======================================== */


    function renderQuiz() {
        quiz.replaceChildren();

        if (completed) {
            renderResults();
        } else {
            const question = questions[currentQuestion];

            if (!question) {
                console.error("Question not found:", currentQuestion);
                return;
            }

            quiz.appendChild(renderQuestion());

            // Restore feedback for previously answered questions
            if (
                submitted[currentQuestion] &&
                ![
                    "dragdrop",
                    "text",
                    "text-multiple",
                    "fill-blank"
                ].includes(question.type)
            ) {
                showAnswerFeedback();
            }
        }

        updateNavigation();
    }


    /* ========================================
       SCORE
    ======================================== */


    function calculateScore() {
        return questions.reduce((score, question, index) => {
            const selected = selections[index] || [];
            if (question.type === "text") {
                return score + (
                    isTextAnswerCorrect(question, selections[index] ?? "") ?
                    1 :
                    0
                );
            }
            if (question.type === "text-multiple") {
                const correct = isTextMultipleCorrect(
                    question,
                    selections[index]
                );

                return score + (correct ? 1 : 0);
            }

            if (question.type === "fill-blank") {
                const correct = isFillBlankCorrect(
                    question,
                    selections[index]
                );

                return score + (correct ? 1 : 0);
            }

            if (question.type === "dragdrop") {
                const correct = question.pairs.every(
                    (pair, i) => selected[i] === pair.id
                );

                return score + (correct ? 1 : 0);
            }

            const correctIndexes = question.choices
                .map((choice, i) => choice.isCorrect ? i : -1)
                .filter(i => i !== -1);

            const correct =
                selected.length === correctIndexes.length &&
                selected.every(i => correctIndexes.includes(i));

            return score + (correct ? 1 : 0);
        }, 0);
    }


    /* ========================================
       RESULTS
    ======================================== */



    function renderResults() {
        const score = calculateScore();
        const total = questions.length;

        const percentage = total > 0 ?
            Math.round((score / total) * 100) :
            0;

        const incorrect = total - score;

        const results = document.createElement("div");
        results.className = "quiz-results";

        /* ========================================
           FINAL GRADE
        ======================================== */

        const title = document.createElement("h2");
        title.textContent = "Quiz Complete!";

        const grade = document.createElement("div");
        grade.className = "grade-percentage";
        grade.textContent = `${percentage}%`;

        const scoreText = document.createElement("p");
        scoreText.className = "grade-summary";
        scoreText.textContent =
            `You answered ${score} out of ${total} questions correctly.`;

        /* ========================================
           PROGRESS BAR
        ======================================== */

        const progress = document.createElement("div");
        progress.className = "grade-progress";

        const progressFill = document.createElement("div");
        progressFill.className = "grade-progress-fill";
        progressFill.style.width = `${percentage}%`;

        progress.appendChild(progressFill);

        /* ========================================
           CORRECT / INCORRECT STATISTICS
        ======================================== */

        const stats = document.createElement("div");
        stats.className = "grade-stats";

        const correctStat = document.createElement("div");
        correctStat.className = "grade-stat";

        correctStat.innerHTML = `
    <strong>${score}</strong>
    <span>Correct answers</span>
  `;

        const incorrectStat = document.createElement("div");
        incorrectStat.className = "grade-stat";

        incorrectStat.innerHTML = `
    <strong>${incorrect}</strong>
    <span>Incorrect answers</span>
  `;

        stats.append(correctStat, incorrectStat);

        results.append(
            title,
            grade,
            progress,
            stats,
            scoreText
        );

        /* ========================================
           ANSWER REVIEW
        ======================================== */

        if (settings.showReview) {
            const reviewSection = createElement(
                "div",
                "quiz-review"
            );

            const reviewTitle = createElement(
                "h3",
                "",
                "Review Your Answers"
            );

            reviewSection.appendChild(reviewTitle);

            questions.forEach((question, index) => {
                const review = createElement(
                    "div",
                    "review-item"
                );

                const questionTitle = createElement(
                    "h4",
                    "",
                    `${index + 1}. ${question.question}`
                );

                review.appendChild(questionTitle);


                /* ========================================
                   FILL IN THE BLANKS REVIEW
                ======================================== */

                if (question.type === "fill-blank") {
                    const answers = selections[index] || [];
                    const correct = isFillBlankCorrect(question, answers);

                    review.appendChild(
                        createElement(
                            "p",
                            correct ? "review-correct" : "review-wrong",
                            correct ? "✓ Correct" : "✕ Incorrect"
                        )
                    );

                    question.correctAnswers.forEach((accepted, i) => {
                        const answer = answers[i] || "";

                        const blankCorrect = accepted.some(
                            value =>
                            normalizeAnswer(value) === normalizeAnswer(answer)
                        );

                        review.appendChild(
                            createElement(
                                "p",
                                blankCorrect ? "review-correct" : "review-wrong",
                                `Blank ${i + 1}: ${answer || "Not answered"}`
                            )
                        );

                        if (!blankCorrect) {
                            review.appendChild(
                                createElement(
                                    "p",
                                    "",
                                    `Correct answer: ${accepted.join(" / ")}`
                                )
                            );
                        }
                    });

                    reviewSection.appendChild(review);
                    return;
                }


                /* ========================================
                   MULTIPLE TEXT ANSWER REVIEW
                ======================================== */

                if (question.type === "text-multiple") {
                    const answers = selections[index] || [];

                    const correct = isTextMultipleCorrect(
                        question,
                        answers
                    );

                    const status = createElement(
                        "p",
                        correct ? "review-correct" : "review-wrong",
                        correct ? "✓ Correct" : "✕ Incorrect"
                    );

                    const yourAnswers = createElement(
                        "p",
                        "",
                        `Your answers: ${answers.join(", ") || "Not answered"}`
                    );

                    review.append(status, yourAnswers);

                    if (!correct) {
                        const correctAnswers = createElement(
                            "p",
                            "",
                            `Correct answers: ${question.correctAnswers.join(", ")}`
                        );

                        review.appendChild(correctAnswers);
                    }

                    reviewSection.appendChild(review);
                    return;
                }


                /* ========================================
                   TEXT QUESTIONS
                ======================================== */

                if (question.type === "text") {
                    const answer = selections[index] ?? "";

                    const correct = isTextAnswerCorrect(
                        question,
                        answer
                    );

                    const status = createElement(
                        "p",
                        correct ? "review-correct" : "review-wrong",
                        correct ? "✓ Correct" : "✕ Incorrect"
                    );

                    const yourAnswer = createElement(
                        "p",
                        "",
                        `Your answer: ${answer || "Not answered"}`
                    );

                    review.append(status, yourAnswer);

                    if (!correct) {
                        review.appendChild(
                            createElement(
                                "p",
                                "",
                                `Correct answer: ${question.correctAnswers[0]}`
                            )
                        );
                    }

                    reviewSection.appendChild(review);
                    return;
                }

                /* ========================================
                   DRAG AND DROP QUESTIONS
                ======================================== */

                if (question.type === "dragdrop") {
                    const selected = selections[index] || [];

                    const correct = question.pairs.every(
                        (pair, i) => selected[i] === pair.id
                    );

                    review.appendChild(
                        createElement(
                            "p",
                            correct ? "review-correct" : "review-wrong",
                            correct ? "✓ Correct" : "✕ Incorrect"
                        )
                    );

                    question.pairs.forEach((pair, i) => {
                        const selectedId = selected[i];

                        const selectedPair = question.pairs.find(
                            p => p.id === selectedId
                        );

                        const matchCorrect = selectedId === pair.id;

                        const match = createElement(
                            "div",
                            "review-match"
                        );

                        match.appendChild(
                            createElement(
                                "strong",
                                "",
                                pair.prompt
                            )
                        );

                        match.appendChild(
                            createElement(
                                "p",
                                matchCorrect ?
                                "review-correct" :
                                "review-wrong",
                                `Your answer: ${
                selectedPair?.answer ?? "Not answered"
              }`
                            )
                        );

                        if (!matchCorrect) {
                            match.appendChild(
                                createElement(
                                    "p",
                                    "",
                                    `Correct answer: ${pair.answer}`
                                )
                            );
                        }

                        review.appendChild(match);
                    });

                    reviewSection.appendChild(review);
                    return;
                }

                /* ========================================
                   RADIO / CHECKBOXES / TRUEFALSE
                ======================================== */

                const selected = selections[index] || [];

                const correct = isAnswerCorrect(
                    question,
                    selected
                );

                const selectedTexts = selected.map(
                    i => question.choices[i]?.text
                ).filter(value => value !== undefined);

                const correctTexts = question.choices
                    .filter(choice => choice.isCorrect)
                    .map(choice => choice.text);

                review.appendChild(
                    createElement(
                        "p",
                        correct ? "review-correct" : "review-wrong",
                        correct ? "✓ Correct" : "✕ Incorrect"
                    )
                );

                review.appendChild(
                    createElement(
                        "p",
                        "",
                        `Your answer: ${
            selectedTexts.join(", ") || "Not answered"
          }`
                    )
                );

                if (!correct) {
                    review.appendChild(
                        createElement(
                            "p",
                            "",
                            `Correct answer: ${correctTexts.join(", ")}`
                        )
                    );
                }

                reviewSection.appendChild(review);
            });

            results.appendChild(reviewSection);
        }

        /* ========================================
           BACK TO QUIZZES BUTTON
        ======================================== */

        const backButton = document.createElement("button");

        backButton.type = "button";
        backButton.className = "back-to-quizzes";
        backButton.textContent = "Back to Quizzes";

        backButton.addEventListener("click", () => {
            renderQuizSelection();
        });

        results.appendChild(backButton);

        /* ========================================
           DISPLAY RESULTS
        ======================================== */

        quiz.appendChild(results);
    }



    /* ========================================
       BUTTON EVENTS
    ======================================== */

    nextBtn.addEventListener("click", (event) => {
        event.preventDefault();
        nextQuestion();
    });

    prevBtn.addEventListener("click", (event) => {
        event.preventDefault();
        previousQuestion();
    });

    restartBtn.addEventListener("click", (event) => {
        event.preventDefault();
        initializeQuiz();
    });


    /* ========================================
       ENTER KEY - CHECK ANSWER OR NEXT
    ======================================== */

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;

        // Ignore Enter when Shift is pressed
        if (event.shiftKey || event.repeat) return;

        // Only activate while taking a quiz
        if (!selectedQuizId || completed) return;

        // Ignore Enter if a dialog is open
        if (document.querySelector("dialog[open]")) return;

        // Don't interfere with other buttons or links
        if (
            event.target.closest("button, a, select, textarea")
        ) {
            return;
        }

        event.preventDefault();

        const question = questions[currentQuestion];

        if (!question) return;

        // If already submitted, go to next question
        if (submitted[currentQuestion]) {
            nextQuestion();
            return;
        }

        // TEXT QUESTIONS
        if (
            question.type === "text" ||
            question.type === "text-multiple" ||
            question.type === "fill-blank"
        ) {
            const checkBtn = document.getElementById("check-answer");

            if (checkBtn) {
                checkBtn.click();
            }

            return;
        }

        // DRAG AND DROP QUESTIONS
        if (question.type === "dragdrop") {
            const checkBtn = document.getElementById("check-answer");

            if (checkBtn) {
                checkBtn.click();
            }

            return;
        }

        // CHECKBOX QUESTIONS
        if (question.type === "checkboxes") {
            submitAnswer();
            return;
        }

        // RADIO QUESTIONS
        if (question.type === "radio") {
            if (selections[currentQuestion].length > 0) {
                submitAnswer();
            } else {
                showMessage("Please select an answer.");
            }

            return;
        }
    });


    /* ========================================
       START QUIZ
    ======================================== */

    renderQuizSelection();
})();
