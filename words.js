// Everything you may want to change is in this file.
export const options = {
  "share": "Press each word.",
  "how": [
    "Press “I”, “love” and “you”. Each word turns into a piece of felt.",
    "When all three are down, a needle sews them into a heart.",
    "Press the heart to hang it on the string. The words come back in another language.",
    "On a keyboard, use Tab and Enter."
  ],
  "shelfTitle": "More for Pooju",
  "shelf": [
    [
      "Moon",
      "Fill it, then see who lives there",
      "https://pooju.vercel.app/"
    ]
  ]
};

// Each heart is three pieces of one sentence, and one line for when it is sewn.
export const words = [
  { lang: 'English', code: 'en', say: ['I', 'love', 'you'], then: 'I love you. There, I said it, and it is sewn shut.' },
  { lang: 'Nepali', code: 'ne', say: ['म', 'तिमीलाई', 'माया\nगर्छु'], then: 'Ma timilai maya garchhu. This is the one I say in my head.' },
  { lang: 'Hindi', code: 'hi', say: ['मैं', 'तुमसे', 'प्यार\nकरता हूँ'], then: 'Main tumse pyaar karta hoon, meri jaan.' },
  { lang: 'French', code: 'fr', say: ['Je', 't’aime', 'fort'], then: 'I practised this one in the mirror.' },
  { lang: 'Spanish', code: 'es', say: ['Te', 'quiero', 'mucho'], then: 'Mucho means a lot. It is still not enough.' },
];
