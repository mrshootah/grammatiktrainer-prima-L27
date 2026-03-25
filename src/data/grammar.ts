export interface Example {
  latin: string;
  german: string;
  note?: string;
}

export interface GrammarTable {
  headers: string[];
  rows: string[][];
}

export interface Exercise {
  id: string;
  type: 'multiple-choice' | 'cloze' | 'dropdown';
  question: string;
  latin?: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface GrammarSection {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  tables?: GrammarTable[];
  examples?: Example[];
  subsections?: GrammarSection[];
  exercises?: Exercise[];
}

export const grammarData: GrammarSection[] = [
  {
    id: "gerundiv-basis",
    title: "nd-Formen: Das Gerundiv(um)",
    content: [
      "Das Gerundivum kann alle Formen eines Adjektivs (der a- und o-Deklination) bilden. Es wird ebenso wie das Gerundium mit -nd- gebildet.",
    ],
    examples: [
      { latin: "liber legendus", german: "ein Buch, das gelesen wird / ein Buch, das gelesen werden soll / ein lesenswertes Buch" },
      { latin: "librī legendī", german: "Bücher, die gelesen werden / Bücher, die gelesen werden sollen / lesenswerte Bücher" },
    ],
    exercises: [
      {
        id: "ex-ger-1",
        type: "dropdown",
        question: "Wähle die richtige Übersetzung für 'liber legendus':",
        latin: "liber legendus",
        options: ["ein gelesenes Buch", "ein Buch, das gelesen werden muss", "ein lesendes Buch"],
        correctAnswer: "ein Buch, das gelesen werden muss",
        explanation: "Das Gerundivum drückt oft eine Notwendigkeit oder eine Möglichkeit aus (Muss-Bestimmung)."
      },
      {
        id: "ex-ger-2",
        type: "multiple-choice",
        question: "Wie wird das Gerundivum gebildet?",
        options: ["Präsensstamm + -ba- + Endung", "Präsensstamm + -nd- + Endung", "Perfektstamm + -isse- + Endung"],
        correctAnswer: "Präsensstamm + -nd- + Endung",
        explanation: "Das Kennzeichen für nd-Formen (Gerundium und Gerundivum) ist die Silbe -nd-."
      }
    ]
  },
  {
    id: "fieri",
    title: "Verben: fierī",
    subtitle: "gemacht werden, geschehen, werden",
    content: [
      "Fierī vertritt im Präsensstamm auch das fehlende Passiv von facere. Die Formen des Perfektstammes werden daher mit dem PPP von facere (factus, a, um) gebildet.",
    ],
    tables: [
      {
        headers: ["Person", "Präsens Sg.", "Präsens Pl.", "Imperfekt Sg.", "Futur Sg."],
        rows: [
          ["1. Pers.", "fī-ō", "fī-mus", "fī-ēba-m", "fī-a-m"],
          ["2. Pers.", "fī-s", "fī-tis", "fī-ēba-s", "fī-ē-s"],
          ["3. Pers.", "fī-t", "fī-u-nt", "usw.", "usw."],
        ],
      },
    ],
    examples: [
      { latin: "Etiam in prōvinciīs multa monumenta fiēbant (facta sunt).", german: "Auch in den Provinzen wurden viele Denkmäler geschaffen." },
      { latin: "Ita factum est, ut etiam in Galliā monumenta fierent.", german: "So geschah es, dass auch in Gallien Denkmäler geschaffen wurden." },
    ],
    exercises: [
      {
        id: "ex-fieri-1",
        type: "dropdown",
        question: "Was ist die 3. Person Plural Präsens von fieri?",
        options: ["fiunt", "fimus", "fiebant", "fient"],
        correctAnswer: "fiunt",
        explanation: "Die Form 'fiunt' ist die 3. Person Plural Präsens Indikativ."
      },
      {
        id: "ex-fieri-2",
        type: "multiple-choice",
        question: "Welches Verb dient als Passiv zu 'facere' im Präsensstamm?",
        options: ["esse", "fieri", "velle", "ferre"],
        correctAnswer: "fieri",
        explanation: "Fieri bedeutet 'gemacht werden' oder 'werden' und ist das Passiv-Pendant zu facere."
      },
      {
        id: "ex-fieri-3",
        type: "dropdown",
        question: "Übersetze: 'Ita factum est.'",
        options: ["So wird es gemacht.", "So geschah es.", "So muss es geschehen."],
        correctAnswer: "So geschah es.",
        explanation: "Factum est ist das Perfekt von fieri (es ist geschehen / es geschah)."
      }
    ]
  },
  {
    id: "gerundiv-attributiv",
    title: "Verwendung des Gerundivs: attributiv",
    content: [
      "Das attributive Gerundivum kann in allen Kasus vorkommen und stimmt nach der KNG-Regel mit einem Bezugswort überein. Nominativ und Dativ sind sehr selten.",
    ],
    examples: [
      { latin: "Mihi tempus librī legendī nōn est.", german: "Ich habe keine Zeit zum Lesen des Buches.", note: "Genitiv" },
      { latin: "Hic locus ad librum legendum idōneus nōn est.", german: "Dieser Platz ist nicht geeignet, um ein Buch zu lesen.", note: "Akkusativ nach Präp." },
      { latin: "Librō legendō nova cōgnōvī.", german: "Durch die Lektüre des Buches habe ich Neues kennengelernt.", note: "Ablativ" },
    ],
    exercises: [
      {
        id: "ex-ger-attr-1",
        type: "multiple-choice",
        question: "Welcher Kasus liegt bei 'librī legendī' vor?",
        options: ["Nominativ", "Genitiv", "Akkusativ", "Ablativ"],
        correctAnswer: "Genitiv",
        explanation: "In 'tempus librī legendī' ist 'librī legendī' ein Genitivus obiectivus."
      },
      {
        id: "ex-ger-attr-2",
        type: "dropdown",
        question: "Übersetze: 'ad librum legendum'",
        options: ["nachdem das Buch gelesen wurde", "um das Buch zu lesen", "während das Buch gelesen wird"],
        correctAnswer: "um das Buch zu lesen",
        explanation: "Die Konstruktion 'ad + Gerundivum im Akkusativ' drückt oft einen Zweck (Finalität) aus."
      },
      {
        id: "ex-ger-attr-3",
        type: "multiple-choice",
        question: "Was bedeutet 'librō legendō' im Ablativ?",
        options: ["durch das Lesen des Buches", "für das gelesene Buch", "wegen des Buches"],
        correctAnswer: "durch das Lesen des Buches",
        explanation: "Der Ablativ des Gerundivs drückt hier das Mittel (Instrumental) aus."
      }
    ]
  },
  {
    id: "gerundiv-praedikativ",
    title: "Verwendung des Gerundivs: prädikativ",
    content: [
      "Das prädikative Gerundivum bezeichnet eine Handlung, die ausgeführt werden muss/soll bzw. nicht ausgeführt werden darf. nd-Formen transitiver Verben stehen dabei mit ihrem Bezugswort in KNG-Kongruenz, d. h. sie werden „persönlich“ konstruiert.",
    ],
    examples: [
      { latin: "Hic liber legendus est.", german: "Dieses Buch muss gelesen werden. (Dieses Buch ist zu lesen.)" },
      { latin: "Hī librī legendī nōn sunt.", german: "Diese Bücher dürfen nicht gelesen werden." },
      { latin: "Pārendum est.", german: "(Es) muss gehorcht werden. / Man muss gehorchen.", note: "Unpersönlich (Neutrum Singular)" },
    ],
    exercises: [
      {
        id: "ex-ger-praed-1",
        type: "dropdown",
        question: "Wähle die passende Übersetzung für 'Hī librī legendī nōn sunt':",
        options: ["Diese Bücher werden nicht gelesen.", "Diese Bücher dürfen nicht gelesen werden.", "Diese Bücher sind lesenswert."],
        correctAnswer: "Diese Bücher dürfen nicht gelesen werden.",
        explanation: "Das verneinte prädikative Gerundivum drückt ein Verbot oder eine Unmöglichkeit aus."
      },
      {
        id: "ex-ger-praed-2",
        type: "multiple-choice",
        question: "Was bedeutet 'Pārendum est'?",
        options: ["Man gehorcht.", "Man muss gehorchen.", "Man hat gehorcht."],
        correctAnswer: "Man muss gehorchen.",
        explanation: "Bei intransitiven Verben steht das prädikative Gerundivum unpersönlich im Neutrum Singular."
      },
      {
        id: "ex-ger-praed-3",
        type: "dropdown",
        question: "Wie übersetzt man 'Carthāgō dēlenda est'?",
        options: ["Karthago wurde zerstört.", "Karthago muss zerstört werden.", "Karthago wird zerstört werden."],
        correctAnswer: "Karthago muss zerstört werden.",
        explanation: "Das berühmte Zitat Catos nutzt das prädikative Gerundivum zur Forderung einer Notwendigkeit."
      }
    ],
    subsections: [
      {
        id: "dativus-auctoris",
        title: "Dativus auctoris",
        content: ["Die Person, von der die Handlung ausgeführt werden muss/soll, steht im Dativus auctoris (Dativ des Urhebers)."],
        examples: [
          { latin: "Hic liber tibi legendus est.", german: "Dieses Buch muss von dir gelesen werden. / Du musst dieses Buch lesen." },
        ],
        exercises: [
          {
            id: "ex-dat-auc-1",
            type: "multiple-choice",
            question: "Welche Funktion hat 'tibi' in 'Hic liber tibi legendus est'?",
            options: ["Dativ des Besitzers", "Dativ des Urhebers (auctoris)", "Dativ des Zwecks"],
            correctAnswer: "Dativ des Urhebers (auctoris)",
            explanation: "Der Dativus auctoris gibt an, wer die durch das Gerundivum ausgedrückte Notwendigkeit erfüllen muss."
          },
          {
            id: "ex-dat-auc-2",
            type: "dropdown",
            question: "Übersetze: 'Nōbīs pugnandum est.'",
            options: ["Wir kämpfen.", "Wir müssen kämpfen.", "Sie müssen mit uns kämpfen."],
            correctAnswer: "Wir müssen kämpfen.",
            explanation: "Nōbīs ist der Dativus auctoris zu pugnandum est."
          }
        ]
      },
    ],
  },
  {
    id: "konjunktiv-hauptsatz",
    title: "Konjunktiv im Hauptsatz",
    content: ["Der Konjunktiv kann im Hauptsatz verschiedene Funktionen übernehmen, wie den Potentialis oder den Deliberativ."],
    subsections: [
      {
        id: "potentialis",
        title: "Potentialis",
        content: ["Der Konjunktiv Präsens bzw. Perfekt kann im Hauptsatz dazu dienen, eine Aussage als möglich zu charakterisieren bzw. abzuschwächen."],
        examples: [
          { latin: "Quis hoc dubitet?", german: "Wer könnte daran zweifeln? / Wer dürfte daran zweifeln?" },
          { latin: "Hoc nēmō crēdat/crēdiderit.", german: "Das dürfte keiner glauben. / Das glaubt wohl keiner." },
        ],
        exercises: [
          {
            id: "ex-pot-1",
            type: "dropdown",
            question: "Welche Übersetzung passt zum Potentialis 'Quis hoc dubitet?'",
            options: ["Wer zweifelt daran?", "Wer könnte daran zweifeln?", "Wer wird daran zweifeln?"],
            correctAnswer: "Wer könnte daran zweifeln?",
            explanation: "Der Potentialis drückt eine Möglichkeit aus, oft mit 'könnte' oder 'dürfte' übersetzt."
          },
          {
            id: "ex-pot-2",
            type: "multiple-choice",
            question: "Welche Zeitformen werden für den Potentialis der Gegenwart verwendet?",
            options: ["Konjunktiv Präsens/Perfekt", "Konjunktiv Imperfekt", "Indikativ Präsens"],
            correctAnswer: "Konjunktiv Präsens/Perfekt",
            explanation: "Für die Gegenwart nutzt der Potentialis Präsens oder Perfekt Konjunktiv."
          }
        ]
      },
      {
        id: "deliberativ",
        title: "Deliberativ",
        content: ["In einer Wortfrage dient der Konjunktiv Präsens (meist der 1. Pers.) auch zum Ausdruck der Überlegung bzw. Unentschlossenheit (in der Gegenwart)."],
        examples: [
          { latin: "Quid faciam?", german: "Was soll ich tun?" },
        ],
        exercises: [
          {
            id: "ex-del-1",
            type: "multiple-choice",
            question: "Was drückt der Deliberativ 'Quid faciam?' aus?",
            options: ["Einen Befehl", "Eine Tatsache", "Eine Überlegung/Zweifel"],
            correctAnswer: "Eine Überlegung/Zweifel",
            explanation: "Der Deliberativ wird in Fragen verwendet, in denen man sich fragt, was zu tun ist."
          },
          {
            id: "ex-del-2",
            type: "dropdown",
            question: "Übersetze: 'Quō mē vertam?'",
            options: ["Wohin drehe ich mich?", "Wohin soll ich mich wenden?", "Wo bin ich?"],
            correctAnswer: "Wohin soll ich mich wenden?",
            explanation: "Ein klassischer Deliberativ (Überlegung in der Not)."
          }
        ]
      },
    ],
  },
  {
    id: "satzwertige-konstruktionen",
    title: "Satzwertige Konstruktionen (Übersicht)",
    content: ["Hier finden Sie eine Übersicht über die wichtigsten satzwertigen Konstruktionen im Lateinischen."],
    subsections: [
      {
        id: 'aci',
        title: 'Akkusativ mit Infinitiv (AcI)',
        content: ['Der AcI ist eine sehr häufige Konstruktion nach Verben des Sagens, Glaubens, Wahrnehmens und Wollens.'],
        examples: [
          { latin: 'Augustum pācem facere cīvēs dēlectat.', german: 'Dass Augustus Frieden schafft, erfreut die Bürger.' }
        ],
        exercises: [
          {
            id: 'ex-aci-1',
            type: 'multiple-choice',
            question: 'Wie übersetzt man den Akkusativ im AcI meistens im Deutschen?',
            options: ['Als Objekt', 'Als Subjekt eines "dass"-Satzes', 'Gar nicht'],
            correctAnswer: 'Als Subjekt eines "dass"-Satzes',
            explanation: 'Der Subjektsakkusativ des AcI wird im Deutschen zum Subjekt des abhängigen Satzes.'
          },
          {
            id: 'ex-aci-2',
            type: 'dropdown',
            question: "Übersetze: 'Sciō tē adesse.'",
            options: ['Ich weiß, dass du da bist.', 'Ich weiß von dir.', 'Du weißt, dass ich da bin.'],
            correctAnswer: 'Ich weiß, dass du da bist.',
            explanation: 'Sciō (Hauptverb) + tē (Akkusativ) + adesse (Infinitiv).'
          },
          {
            id: 'ex-aci-3',
            type: 'multiple-choice',
            question: 'Welches Verb löst hier den AcI aus?',
            latin: 'Dico te fortem esse.',
            options: ['Dico', 'te', 'esse'],
            correctAnswer: 'Dico',
            explanation: 'Dico (ich sage) ist ein Verb des Sagens.'
          },
          {
            id: 'ex-aci-4',
            type: 'dropdown',
            question: 'Was ist der Infinitiv in diesem AcI?',
            latin: 'Video amicum venire.',
            options: ['venire', 'Video', 'amicum'],
            correctAnswer: 'venire',
            explanation: 'Venire ist der Infinitiv (kommen).'
          }
        ]
      },
      {
        id: 'pc',
        title: 'Participium coniunctum (PC)',
        content: ['Das PC ist ein Partizip, das mit einem Substantiv oder Pronomen übereingestimmt ist und als Satzglied fungiert.'],
        examples: [
          { latin: 'Imperātor pācem faciēns ā cīvibus laudātur.', german: 'Der Kaiser, der Frieden schafft / Weil der Kaiser Frieden schafft, wird er von den Bürgern gelobt.' }
        ],
        exercises: [
          {
            id: 'ex-pc-1',
            type: 'multiple-choice',
            question: "Was bedeutet 'faciēns' in 'Imperātor pācem faciēns'?",
            options: ['nachdem er Frieden gemacht hat', 'Frieden machend / der Frieden macht', 'um Frieden zu machen'],
            correctAnswer: 'Frieden machend / der Frieden macht',
            explanation: 'Das PPA (faciēns) drückt Gleichzeitigkeit aus.'
          },
          {
            id: 'ex-pc-2',
            type: 'dropdown',
            question: 'Wähle die richtige Übersetzung für das PC:',
            latin: 'Hostes victi fugerunt.',
            options: ['Nachdem sie besiegt worden waren', 'Während sie siegten', 'Um zu siegen'],
            correctAnswer: 'Nachdem sie besiegt worden waren',
            explanation: 'Victi ist PPP (besiegt worden) und bezieht sich auf hostes.'
          },
          {
            id: 'ex-pc-3',
            type: 'multiple-choice',
            question: 'Welches Zeitverhältnis drückt ein PPA im PC aus?',
            options: ['Gleichzeitigkeit', 'Vorzeitigkeit', 'Nachzeitigkeit'],
            correctAnswer: 'Gleichzeitigkeit',
            explanation: 'Das PPA (Partizip Präsens Aktiv) steht für Gleichzeitigkeit.'
          }
        ]
      },
      {
        id: 'abl-abs',
        title: 'Ablativus absolutus (Abl. abs.)',
        content: ['Der Abl. abs. ist eine vom restlichen Satz losgelöste Konstruktion im Ablativ.'],
        examples: [
          { latin: 'Imperātōre pācem faciente cīvēs gaudent.', german: 'Wenn der Kaiser Frieden schafft / Weil der Kaiser Frieden schafft, freuen sich die Bürger.' }
        ],
        exercises: [
          {
            id: 'ex-abl-abs-1',
            type: 'dropdown',
            question: "Übersetze: 'Urbe captā hostēs discessērunt.'",
            options: ['Die Stadt wurde eingenommen.', 'Nachdem die Stadt eingenommen worden war, gingen die Feinde weg.', 'Während die Stadt eingenommen wird...'],
            correctAnswer: 'Nachdem die Stadt eingenommen worden war, gingen die Feinde weg.',
            explanation: 'Das PPP (captā) im Abl. abs. drückt Vorzeitigkeit aus.'
          },
          {
            id: 'ex-abl-abs-2',
            type: 'multiple-choice',
            question: 'Welche Endung deutet hier auf den Ablativ hin?',
            latin: 'Sole oriente...',
            options: ['-e', '-m', '-s'],
            correctAnswer: '-e',
            explanation: 'Die Endung -e ist typisch für den Ablativ Singular der 3. Deklination.'
          },
          {
            id: 'ex-abl-abs-3',
            type: 'dropdown',
            question: 'Wie übersetzt man einen Abl. Abs. mit PPA?',
            options: ['Gleichzeitig (während...)', 'Vorzeitig (nachdem...)', 'Zukünftig'],
            correctAnswer: 'Gleichzeitig (während...)',
            explanation: 'PPA im Abl. Abs. bedeutet Gleichzeitigkeit.'
          }
        ]
      }
    ]
  },
  {
    id: 'kulturwoerter',
    title: 'Kulturwörter erkennen',
    content: ['Viele lateinische Wörter haben Spuren in modernen Sprachen hinterlassen.'],
    tables: [
      {
        headers: ['Latein', 'Italienisch', 'Spanisch', 'Französisch', 'Englisch', 'Deutsch'],
        rows: [
          ['aedificium', 'il edificio', 'el edificio', "l'édifice", 'edifice', '-'],
          ['littera', 'la lettera', 'la letra', 'la lettre', 'letter', '-'],
          ['lībertās', 'la libertà', 'la libertad', 'la liberté', 'liberty', '-'],
          ['memoria', 'la memoria', 'la memoria', 'la mémoire', 'memory', '-'],
          ['numerus', 'il numero', 'el número', 'le numéro', 'number', 'die Nummer'],
          ['studium', 'lo studio', 'el estudio', "l'étude", 'study', 'das Studium']
        ]
      }
    ]
  }
];
