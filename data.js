// =====================================================================
//  ALL THE CONTENT OF THE WEBSITE LIVES HERE.
//  Edit the text between the quotes "..." and save — that's it.
// =====================================================================

const SITE = {
  her: { en: "Sonar", ar: "سونار" },
  him: { en: "Hasan", ar: "حسن" },
  age: 23,

  // Password to open the site. Only the digits/letters count,
  // so "17102023", "17-10-2023" and "17/10/2023" all work.
  password: "17102023",
  passwordHint: {
    en: "The day our story began (day-month-year)",
    ar: "اليوم الذي بدأت فيه قصتنا (يوم-شهر-سنة)",
  },

  firstMessage: "2023-10-17",
  engagement: "2026-04-10",

  heroPhoto: "photos/photo-25.jpg",

  // ------------------------------------------------------------- TIMELINE
  timeline: [
    {
      date: "2003-12-02",
      icon: "🌸",
      title: { en: "The world got a little more beautiful", ar: "أصبح العالم أجمل قليلاً" },
      text: { en: "Sonar was born.", ar: "وُلدت سونار." },
    },
    {
      date: "2023-10-17",
      icon: "💬",
      title: { en: "Our first message", ar: "أول رسالة بيننا" },
      text: {
        en: "One simple message, and everything started.",
        ar: "رسالة واحدة بسيطة، ومنها بدأ كل شيء.",
      },
    },
    {
      date: "2023-12-21",
      icon: "❤️",
      title: { en: "I told you I love you", ar: "قلت لكِ إنني أحبك" },
      text: {
        en: "65 days after our first message, I finally said it.",
        ar: "بعد ٦٥ يوماً من أول رسالة، قلتها أخيراً.",
      },
    },
    {
      date: "2025-12-02",
      icon: "🎂",
      photo: "photos/photo-20.jpg",
      title: { en: "Your 22nd birthday", ar: "عيد ميلادك الثاني والعشرون" },
      text: {
        en: "Cake, candles, and your smile.",
        ar: "كعكة وشموع وابتسامتك.",
      },
    },
    {
      date: "2026-04-10",
      icon: "💍",
      title: { en: "Our engagement", ar: "خطوبتنا" },
      text: {
        en: "The day you became my fiancée — the happiest day of my life.",
        ar: "اليوم الذي أصبحتِ فيه خطيبتي، أسعد يوم في حياتي.",
      },
    },
    {
      date: "2026-12-02",
      icon: "✨",
      title: { en: "You turn 23", ar: "تكملين عامك الثالث والعشرين" },
      text: {
        en: "And I get to celebrate it with you. Happy birthday, my love.",
        ar: "وأنا محظوظ لأنني أحتفل به معكِ. كل عام وأنتِ حبيبتي.",
      },
    },
  ],

  // A quote shown between sections
  quote: {
    a: "طريقنا طويل شوي، رح تستنيني؟",
    b: "بستناك العمر كلّه.",
  },

  // -------------------------------------------------------- 23 REASONS
  reasons: [
    { en: "Your smile lights up my whole day", ar: "ابتسامتك تضيء يومي كله" },
    { en: "The way you laugh", ar: "طريقة ضحكتك" },
    { en: "You are my peace in a busy world", ar: "أنتِ راحتي في هذا العالم المزدحم" },
    { en: "You believe in me, even when I don't", ar: "تؤمنين بي حتى عندما لا أؤمن بنفسي" },
    { en: "Your kind heart", ar: "قلبك الطيب" },
    { en: "Talking to you never gets boring", ar: "الحديث معكِ لا يُمَلّ أبداً" },
    { en: "You make ordinary days feel special", ar: "تجعلين الأيام العادية مميزة" },
    { en: "Your beautiful eyes", ar: "عيناكِ الجميلتان" },
    { en: "You understand me without words", ar: "تفهمينني دون كلام" },
    { en: "You are my best friend", ar: "أنتِ صديقتي المفضلة" },
    { en: "How much you care for the people you love", ar: "اهتمامك بمن تحبين" },
    { en: "Your strength", ar: "قوّتك" },
    { en: "You make me want to be a better man", ar: "تجعلينني أرغب أن أكون رجلاً أفضل" },
    { en: "Every message from you still makes me smile", ar: "كل رسالة منكِ ما زالت ترسم ابتسامتي" },
    { en: "Your voice", ar: "صوتك" },
    { en: "You said yes 💍", ar: "لأنكِ قلتِ نعم 💍" },
    { en: "Your patience with me", ar: "صبرك عليّ" },
    { en: "Your dreams and ambition", ar: "أحلامك وطموحك" },
    { en: "With you, I feel at home", ar: "معكِ أشعر أنني في بيتي" },
    { en: "The way you say my name", ar: "طريقة نطقك لاسمي" },
    { en: "Your honesty", ar: "صدقك" },
    { en: "Every day with you is better than the last", ar: "كل يوم معكِ أجمل من الذي قبله" },
    { en: "Because you're you — and there's only one Sonar", ar: "لأنكِ أنتِ، ولا يوجد إلا سونار واحدة" },
  ],

  // ---------------------------------------------------------- LOVE LETTER
  letter: {
    en: [
      "My dear Sonar,",
      "Happy 23rd birthday, my love.",
      "It all started with one message on 17 October 2023. I didn't know then that a simple message would change my whole life. Two months later, on 21 December, I finally told you that I love you — and every day since, that love has only grown.",
      "On 10 April 2026 you became my fiancée, and I became the luckiest man in the world.",
      "Today you turn 23, and I wanted to give you something that holds our memories — a little place that belongs only to us.",
      "Thank you for your love, your patience, and your beautiful heart. I can't wait to spend every one of your birthdays by your side.",
    ],
    ar: [
      "حبيبتي سونار،",
      "كل عام وأنتِ بخير يا عمري، عيد ميلاد سعيد.",
      "بدأت قصتنا برسالة واحدة في ١٧ أكتوبر ٢٠٢٣، ولم أكن أعلم حينها أن رسالة بسيطة ستغيّر حياتي كلها. وبعد شهرين، في ٢١ ديسمبر، أخبرتكِ أخيراً أنني أحبك، ومنذ ذلك اليوم وحبي لكِ يكبر كل يوم.",
      "وفي ١٠ أبريل ٢٠٢٦ أصبحتِ خطيبتي، وأصبحتُ أسعد رجل في العالم.",
      "اليوم تكملين عامك الثالث والعشرين، وأردت أن أهديكِ مكاناً صغيراً يحمل ذكرياتنا، مكاناً لنا وحدنا.",
      "شكراً على حبك وصبرك وقلبك الجميل. لا أطيق الانتظار لأقضي كل أعياد ميلادك القادمة بجانبك.",
    ],
    signature: { en: "Forever yours, Hasan", ar: "لكِ إلى الأبد، حسن" },
  },

  // ----------------------------------------------------------------- QUIZ
  // "answer" is the number of the correct option, starting from 0.
  quiz: [
    {
      q: { en: "When did we send our first message?", ar: "متى كانت أول رسالة بيننا؟" },
      options: ["17 / 10 / 2023", "21 / 12 / 2023", "01 / 01 / 2024", "10 / 04 / 2026"],
      answer: 0,
    },
    {
      q: { en: "When did I first tell you I love you?", ar: "متى قلت لكِ أحبك لأول مرة؟" },
      options: ["17 / 10 / 2023", "14 / 02 / 2024", "21 / 12 / 2023", "02 / 12 / 2023"],
      answer: 2,
    },
    {
      q: { en: "How many days after our first message did I say it?", ar: "بعد كم يوم من أول رسالة قلتها؟" },
      options: ["30", "65", "100", "365"],
      answer: 1,
    },
    {
      q: { en: "When did we get engaged?", ar: "متى كانت خطوبتنا؟" },
      options: ["21 / 12 / 2025", "10 / 04 / 2026", "17 / 10 / 2025", "02 / 12 / 2025"],
      answer: 1,
    },
    {
      q: { en: "Who loves who more?", ar: "مين بيحب التاني أكتر؟" },
      options: ["Sonar · سونار", "Hasan · حسن"],
      answer: 1,
      note: {
        en: "Nice try 😄 — it's me, and it always will be.",
        ar: "محاولة حلوة 😄 أنا، ورح أضل أنا.",
      },
    },
  ],

  // ----------------------------------------------------- OUR FUTURE
  future: [
    { icon: "💍", en: "Our wedding day", ar: "يوم زفافنا" },
    { icon: "🏡", en: "Building our own home", ar: "بناء بيتنا" },
    { icon: "✈️", en: "Traveling the world together", ar: "السفر حول العالم معاً" },
    { icon: "🌅", en: "Watching sunsets in new places", ar: "مشاهدة الغروب في أماكن جديدة" },
    { icon: "🎂", en: "Celebrating every birthday of yours together", ar: "الاحتفال بكل أعياد ميلادك معاً" },
    { icon: "🤍", en: "Growing old together", ar: "أن نكبر معاً" },
  ],

  // Optional: put an mp3 in the folder and write its name here, e.g. "song.mp3"
  song: "",
};
