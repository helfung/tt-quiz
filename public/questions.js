// Shared questions data — used by both audience and presenter pages
const QUESTIONS = [
  {
    id: 1,
    emoji: "🧑‍⚕️",
    text: "What age group do you mainly treat?",
    answers: ["Infants", "Toddlers", "Primary school children", "Secondary school and adults"],
    correct: null,
    fact: "Fantastic mix! Tongue function affects every single one of these age groups — in very different ways. Today covers the full lifespan."
  },
  {
    id: 2,
    emoji: "🏫",
    text: "You are a...",
    answers: ["Paediatrician", "Lactation consultant", "Speech therapist", "Midwife"],
    correct: null,
    fact: "Every one of these roles sits right at the frontline of tongue tie identification and support. You are all perfectly placed to make a difference."
  },
  {
    id: 3,
    emoji: "🤔",
    text: "How confident are you in assessing tongue FUNCTION in your patients?",
    answers: ["I assess it regularly and feel confident", "I notice concerns but am not sure what to do next", "I refer on instinct — not sure what I'm looking for", "Tongue ties are not really on my radar yet"],
    correct: null,
    fact: "Wherever you are starting from, this talk is for you. By the end you will have a clear functional framework — not just a checklist."
  },
  {
    id: 4,
    emoji: "📣",
    text: "Tongue tie can impact which of the following?",
    answers: ["Breastfeeding and latch", "Speech and articulation", "Sleep, breathing and airway", "All of the above"],
    correct: 3,
    fact: "All of the above — and more. The tongue drives feeding, speech, swallowing, jaw development and airway. Restricted function has a long reach across the lifespan."
  },
  {
    id: 5,
    emoji: "❓",
    text: "True or False: If a baby can stick their tongue out past their lips, tongue tie is ruled out.",
    answers: ["True — protrusion rules it out", "False — protrusion is one movement; function is what matters", "I have always assumed this was true", "I genuinely had no idea either way"],
    correct: 1,
    fact: "This is one of the most common misconceptions in clinical practice — and exactly why functional assessment is so much more powerful than a visual diagnosis alone."
  },
  {
    id: 6,
    emoji: "📝",
    text: "Which breastfeeding sign is MOST associated with tongue tie in a newborn?",
    answers: ["Baby falls asleep quickly at the breast", "Nipple pain, compression or blanching after feeds", "Baby feeds very frequently", "Mum has a strong let-down reflex"],
    correct: 1,
    fact: "Nipple trauma — especially a compressed, wedge-shaped or blanched nipple after feeding — is a key red flag. The tongue cannot cup and draw effectively, so it compensates by gripping."
  },
  {
    id: 7,
    emoji: "💬",
    text: "At what age does tongue tie most commonly affect SPEECH?",
    answers: ["Only before 12 months", "Around 2 to 3 years when speech develops", "It can affect speech at any age", "Tongue tie does not affect speech"],
    correct: 2,
    fact: "Tongue tie can affect speech at any age — from babbling and early words through to articulation in school-age children and even adults. Sounds needing tongue tip elevation are most affected: t, d, n, l, r, s, z."
  },
  {
    id: 8,
    emoji: "⚕️",
    text: "What is the PRIMARY goal of non-surgical management of tongue tie?",
    answers: ["To avoid surgery at all costs", "To optimise tongue function regardless of whether surgery follows", "To delay treatment until the child is older", "It is only useful if surgery is refused"],
    correct: 1,
    fact: "Non-surgical management — bodywork, feeding support, oral exercises — aims to maximise functional outcomes. It is valuable before, after, and sometimes instead of surgery. It is not a consolation prize."
  },
  {
    id: 9,
    emoji: "🔍",
    text: "Who should ideally be involved in assessing a tongue tie?",
    answers: ["The dentist or ENT performing the procedure", "A single clinician with the right training", "A multidisciplinary team — feeding, speech, bodywork", "Whoever the family sees first"],
    correct: 2,
    fact: "Best practice is a collaborative, functional assessment — feeding specialist, speech pathologist, and often a bodywork practitioner. The procedure is one part of a bigger picture."
  },
  {
    id: 10,
    emoji: "🌟",
    text: "After today, what are you MOST hoping to take back to practice?",
    answers: ["A clearer framework for functional assessment", "Confidence to start the conversation with families", "Better understanding of when and how to refer", "All of the above — bring it on!"],
    correct: null,
    fact: "You are all here for the right reasons. Let's get into it — thank you for giving us your time today."
  }
];

if (typeof module !== 'undefined') module.exports = { QUESTIONS };
