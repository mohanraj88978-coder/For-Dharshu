/**
 * ============================================================
 * FOR DHARSHU — EDITABLE LOCAL CONTENT & CONFIGURATION
 * ============================================================
 * Edit any of the values below without touching the app engine.
 * All data stays 100% local and works offline.
 */

window.APP_DATA = {
  // 1. PIN Lock Configuration
  pin: {
    correctPin: "0403",
    length: 4,
    title: "For Dharshu",
    subtitle: "Enter our special pin"
  },

  // 2. Three Interactive Balloons Configuration
  balloons: [
    { id: 1, word: "YOU", shade: "pink" },
    { id: 2, word: "ARE MY ", shade: "lavender" },
    { id: 3, word: "SPECIAL PERSON", shade: "blue" }
  ],
  finalBalloonSentence: "YOU ARE MY SPECIAL PERSON🫂💖",

  // 3. Quiz Questions (Add, remove, or edit freely)
  // - "image" is optional (omit it or set to "" if no image is needed)
  // - "options" must have exactly 4 choices
  // - "correctAnswer" uses zero-based indexing (0, 1, 2, or 3)
  quizQuestions: [
    {
      question: "First time nee enna thitta date?",
      options: [
        "18/08/2026",
        "22/08/2026",
        "25/08/2026",
        "30/08/2026"
      ],
      correctAnswer: 1
    },
    {
      image: "chain.jpeg",
      question: "Naa intha chain eppo vaangi kudutha?",
      options: [
        "04/11/2026",
        "10/11/2026",
        "08/11/2026",
        "06/11/2026"
      ],
      correctAnswer: 3 
    },
    {
      question: "Naa unakku first time utivitha sapadu yethu?",
      options: [
        "Biriyani",
        "Dosa",
        "Paratha",
        "Fried Rice"
      ],
      correctAnswer: 2
    },
    {
      image: "img.jpeg",
      question: "Namma rendu perum senthu edutha intha photo eppo eduthom?",
      options: [
        "18/09/2026",
        "20/09/2026",
        "22/09/2026",
        "25/09/2026"
      ],
      correctAnswer: 2
    },
    {
      question: "Naa unakku propose panna date enna?",
      options: [
        "04/09/2026",
        "06/09/2026",
        "10/09/2026",
        "15/09/2026"
      ],
      correctAnswer: 1
    },
    {
      image: "ticket.jpeg",
      question: "Intha ticket eppo eduthom?",
      options: [
        "28/11/2026",
        "02/11/2026",
        "13/11/2026",
        "29/11/2026"
      ],
      correctAnswer: 0
    }
  ],

  // 4. Digital Love Letter Content
  letter: {
    prompt: "A letter for eaa kolantha 💖",
    greeting: "Dear Dharshu",
    paragraphs: [
      "Maa nee ennoda life la vanthathuku romba thanks naa enno life"
      "laa naraya patha ealanthuru ka maa eallarum naa avugaloda life"
      "oru option ah illa oru disturb pa tha pathaga eaa ennoda ex kuda"
      "naa avungal tha athigama pasum pothulam avunga la solliruka nga"
      "nee eanaku disturb pa Iruka nu 😔 athu mari naa pala paru life la"
      "na disturb oru option ah tha irunthurukan maa ana nee mathum tha "
      "enna oru disturb pagama oru option ah pakama pathukutha maa nee "
      "sollu vala naa unaku ayaram pathula oruthiyatha irupanu athu unmatha "
      "maa nee enno da life ippo varaum ithuku apparamum naa pakatha oru "
      "different person tha maa nee adi kadi onnu sollu vala ivan pasurathu"
      "eanaku disturb illa nu athu unaku eappidi irukun thariyala maa ana "
      "antha oru vartha naa ennoda life inna varaum kakatha vartha maa🥹🫂"
      "Innaki solrama ithu ennoda promise Unnoda life la irunthu enna nee"
      "ea poga sonnalum naa poga va matha naa eana ennoda life la naa naraya"
      "person ealanthutha maa ana enna laa intha oru different person ealaga"
      "mudiyathu maa 🥺 enna vithu ponga matha laa😭🤌🏻 Intha song unagu tha"
      "porunthum maa"
           " Kuraikalull ennai viendhu rasikkum idhayam nee
            nanae verukkum ennai vari anikum jeevan nee "
      "Intha ellathaum paducu muducuthu nee enna kalu maa nee happy irukiya nu."
    ],
    closing: "Naa irukan unnaku 🫂 nee eatha pathium feel pannatha maa pathukalam naa pathukuran ok vaa 🫂",
    signature: "I Love you 💖",
    typingSpeedMs: 28
  },

  // 5. Music Player Configuration
  music: {
    title: "For you💖",
    artist: "Dharshu",
    src: "song.mp3",
    artwork: "song img.jpeg"
  }
};
