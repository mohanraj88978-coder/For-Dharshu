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
  finalBalloonSentence: "YOU ARE MY SPECIAL PERSON",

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
    prompt: "A little letter for you",
    greeting: "Dear Dharshu,",
    paragraphs: [
      "I wanted to build something small and quiet, a little corner made only for you, just to remind you how deeply appreciated you are.",
      "From the smallest conversations to the moments we laugh without even trying, you bring a warmth into my life that nothing else can replace.",
      "Thank you for being so effortlessly wonderful, for every smile, and for simply being you. No matter how busy the days get, you will always be my favorite thought."
    ],
    closing: "Always yours,",
    signature: "With all my love",
    typingSpeedMs: 28
  },

  // 5. Music Player Configuration
  music: {
    title: "For you💖",
    artist: "Dharshu",
    src: "song.mpeg",
    artwork: "song img.jpeg"
  }
};
