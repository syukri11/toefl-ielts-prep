import type { Question } from "@/lib/types";

type RawGrammar = [
  topic: string,
  prompt: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  wrong3: string,
  explanation: string,
];

const RAW: RawGrammar[] = [
  // Subject–verb agreement
  ["Subject–verb agreement", "The number of applicants _____ increasing every year.", "is", "are", "were", "have", "Subjeknya adalah “the number”, bentuk tunggal, sehingga memakai “is”."],
  ["Subject–verb agreement", "Each of the experiments _____ carefully before publication.", "was conducted", "were conducted", "conduct", "have conducted", "“Each” selalu diikuti verb tunggal."],
  ["Subject–verb agreement", "Neither the teacher nor the students _____ ready for the change.", "were", "was", "is", "be", "Dengan “neither … nor”, verb mengikuti subjek terdekat, yaitu “students” (plural)."],
  ["Subject–verb agreement", "The news _____ surprising to everyone in the room.", "was", "were", "are", "have", "“News” adalah kata tunggal meskipun berakhiran -s."],
  ["Subject–verb agreement", "Mathematics _____ a challenging subject for many students.", "is", "are", "were", "have", "Nama bidang studi seperti mathematics dianggap tunggal."],
  ["Subject–verb agreement", "The books on the top shelf _____ covered in dust.", "are", "is", "was", "has", "Subjek utama adalah “books” (plural), bukan “shelf”."],
  ["Subject–verb agreement", "One of the reasons for the delay _____ the lack of funding.", "is", "are", "were", "have", "Subjeknya “one”, sehingga verb tunggal."],
  ["Subject–verb agreement", "The police _____ investigating the incident.", "are", "is", "was", "has", "“Police” dianggap plural dalam bahasa Inggris."],
  ["Subject–verb agreement", "Everything in these boxes _____ damaged by the flood.", "was", "were", "are", "have", "“Everything” adalah pronoun tunggal."],
  ["Subject–verb agreement", "Few of the students _____ the correct answer.", "know", "knows", "is knowing", "has known", "“Few of the students” mengacu pada plural, sehingga memakai “know”."],

  // Verb tense
  ["Verb tense", "By the time we arrived, the film _____.", "had started", "has started", "starts", "was starting", "Kejadian yang lebih dulu selesai sebelum kejadian lain di masa lalu memakai past perfect."],
  ["Verb tense", "She _____ at this company since 2019.", "has worked", "worked", "works", "is working", "“Since” menandakan periode yang berlanjut hingga sekarang → present perfect."],
  ["Verb tense", "If it rains tomorrow, we _____ the outdoor event.", "will cancel", "cancel", "would cancel", "cancelled", "Conditional tipe 1: if + present, will + verb."],
  ["Verb tense", "While I _____ dinner, the phone rang.", "was cooking", "cooked", "cook", "am cooking", "Aksi yang sedang berlangsung di masa lalu memakai past continuous."],
  ["Verb tense", "The train _____ at 8 a.m. every morning.", "leaves", "left", "will leave", "is leaving", "Kebiasaan/jadwal rutin memakai simple present."],
  ["Verb tense", "He _____ his homework before he went out.", "had finished", "has finished", "finishes", "was finishing", "Aksi selesai sebelum aksi lain di masa lalu memakai past perfect."],
  ["Verb tense", "They _____ in London for five years before moving to Paris.", "lived", "have lived", "live", "are living", "Periode yang sudah selesai di masa lalu memakai simple past."],
  ["Verb tense", "I _____ this book twice, so I know the story well.", "have read", "read", "am reading", "was reading", "Pengalaman hingga sekarang memakai present perfect."],
  ["Verb tense", "By next year, she _____ her degree.", "will have completed", "completed", "has completed", "completes", "Aksi yang akan selesai sebelum waktu tertentu di masa depan memakai future perfect."],
  ["Verb tense", "The students _____ when the teacher entered the room.", "were talking", "talk", "have talked", "are talking", "Aksi yang sedang berlangsung saat aksi lain terjadi di masa lalu memakai past continuous."],

  // Articles
  ["Articles", "She is _____ honest person.", "an", "a", "the", "no article", "“Honest” diawali bunyi vokal /ɒ/, sehingga memakai “an”."],
  ["Articles", "_____ Nile is the longest river in Africa.", "The", "A", "An", "No article", "Nama sungai tertentu memakai definite article “the”."],
  ["Articles", "I need _____ information about the course, but I haven't found any yet.", "some", "an", "a", "the", "“Information” adalah uncountable noun; “some” paling tepat."],
  ["Articles", "He plays _____ piano very well.", "the", "a", "an", "no article", "Alat musik memakai “the” dalam pola “play the piano”."],
  ["Articles", "They live in _____ house near the beach.", "a", "an", "the", "no article", "Penyebutan pertama untuk countable noun tunggal memakai “a”."],
  ["Articles", "_____ moon orbits the Earth.", "The", "A", "An", "No article", "Benda unik seperti bulan memakai “the”."],
  ["Articles", "She bought _____ umbrella because it was raining.", "an", "a", "the", "no article", "“Umbrella” diawali bunyi vokal, sehingga memakai “an”."],
  ["Articles", "We went to _____ school to meet the principal.", "the", "a", "an", "no article", "Sekolah tertentu yang dimaksud pembicara memakai “the”."],
  ["Articles", "He is _____ best student in the class.", "the", "a", "an", "no article", "Superlative memakai “the”."],
  ["Articles", "I have _____ few friends in this city.", "a", "an", "the", "no article", "“A few” berarti “beberapa” dan merupakan frasa tetap."],

  // Prepositions
  ["Prepositions", "She is interested _____ marine biology.", "in", "on", "at", "for", "Pola yang benar: interested in."],
  ["Prepositions", "The increase _____ temperature is worrying.", "in", "of", "on", "at", "Pola yang benar: an increase in something."],
  ["Prepositions", "He is responsible _____ the entire project.", "for", "of", "to", "with", "Pola yang benar: responsible for."],
  ["Prepositions", "The results depend _____ the sample size.", "on", "in", "at", "for", "Pola yang benar: depend on."],
  ["Prepositions", "She was awarded a prize _____ her research.", "for", "of", "to", "with", "Pola yang benar: awarded a prize for something."],
  ["Prepositions", "The company specializes _____ software development.", "in", "on", "at", "for", "Pola yang benar: specialize in."],
  ["Prepositions", "The report consists _____ three main sections.", "of", "in", "on", "with", "Pola yang benar: consist of."],
  ["Prepositions", "They arrived _____ the airport at noon.", "at", "in", "on", "to", "Pola yang benar: arrive at a specific place."],
  ["Prepositions", "The book was published _____ 2020.", "in", "on", "at", "for", "Tahun memakai preposisi “in”."],
  ["Prepositions", "He is capable _____ solving complex problems.", "of", "for", "to", "in", "Pola yang benar: capable of."],

  // Pronouns
  ["Pronouns", "The company changed _____ policy last year.", "its", "their", "his", "them", "“The company” dianggap tunggal, sehingga memakai “its”."],
  ["Pronouns", "The researchers presented _____ findings at the conference.", "their", "his", "its", "them", "“Researchers” plural memakai “their”."],
  ["Pronouns", "The book, _____ cover is red, belongs to me.", "whose", "which", "who", "that", "“Whose” menunjukkan kepemilikan."],
  ["Pronouns", "She blamed _____ for the mistake.", "herself", "himself", "themselves", "itself", "Subjek “she” memakai reflexive “herself”."],
  ["Pronouns", "The students taught _____ how to code.", "themselves", "himself", "herself", "itself", "Subjek plural memakai “themselves”."],
  ["Pronouns", "This is the man _____ helped me yesterday.", "who", "which", "whose", "whom", "“Who” menjadi subjek untuk orang."],
  ["Pronouns", "The city _____ I grew up has changed dramatically.", "where", "which", "when", "who", "“Where” merujuk pada tempat."],
  ["Pronouns", "_____ is important to practice speaking every day.", "It", "This", "That", "There", "Pola formal: It is important to + verb."],
  ["Pronouns", "Between you and _____, the plan is risky.", "me", "I", "myself", "mine", "Setelah preposisi memakai object pronoun “me”."],
  ["Pronouns", "The report _____ conclusions were based on weak data was criticized.", "whose", "which", "who", "that", "“Whose” menghubungkan kepemilikan."],

  // Conditionals
  ["Conditionals", "If I _____ more time, I would travel around the world.", "had", "have", "will have", "had had", "Conditional tipe 2: if + past simple, would + verb."],
  ["Conditionals", "If she had studied harder, she _____ the exam.", "would have passed", "would pass", "passed", "will pass", "Conditional tipe 3: if + past perfect, would have + past participle."],
  ["Conditionals", "If it _____ tomorrow, we will stay at home.", "rains", "rained", "will rain", "would rain", "Conditional tipe 1: if + present simple, will + verb."],
  ["Conditionals", "I would help you if I _____ how to solve it.", "knew", "know", "had known", "would know", "Conditional tipe 2 memakai past simple setelah “if”."],
  ["Conditionals", "Unless you hurry, you _____ late for the interview.", "will be", "are", "were", "would be", "“Unless” = if not; pola conditional tipe 1."],
  ["Conditionals", "If he _____ the truth, he would tell us.", "knew", "knows", "had known", "would know", "Conditional tipe 2 memakai “knew”."],
  ["Conditionals", "Had I known about the traffic, I _____ differently.", "would have acted", "would act", "acted", "had acted", "Inversi conditional tipe 3: Had I known … would have + past participle."],
  ["Conditionals", "If you heat ice, it _____.", "melts", "melted", "will melt", "would melt", "Fakta umum memakai zero conditional: if + present, present."],
  ["Conditionals", "She would have come if you _____ her.", "had invited", "invited", "invite", "would invite", "Conditional tipe 3 memakai past perfect setelah “if”."],
  ["Conditionals", "If I were you, I _____ the offer.", "would accept", "will accept", "accepted", "accept", "Conditional tipe 2 dengan “were” memakai “would + verb”."],

  // Relative clauses
  ["Relative clauses", "The book _____ I bought yesterday is fascinating.", "that", "who", "whose", "where", "“That” merujuk pada benda."],
  ["Relative clauses", "The woman _____ lives next door is a doctor.", "who", "which", "whose", "where", "“Who” merujuk pada orang sebagai subjek."],
  ["Relative clauses", "The house _____ roof is damaged needs repair.", "whose", "which", "who", "that", "“Whose” menunjukkan kepemilikan."],
  ["Relative clauses", "The city _____ they first met is now a major tourist destination.", "where", "which", "who", "whose", "“Where” merujuk pada tempat."],
  ["Relative clauses", "The reason _____ he left remains unclear.", "why", "which", "who", "where", "“Why” merujuk pada alasan."],
  ["Relative clauses", "The film, _____ was released last year, won several awards.", "which", "who", "whose", "where", "Non-defining relative clause untuk benda memakai “which”."],
  ["Relative clauses", "The people _____ were invited arrived early.", "who", "which", "whose", "where", "“Who” merujuk pada orang."],
  ["Relative clauses", "The day _____ we met was unusually rainy.", "when", "which", "where", "who", "“When” merujuk pada waktu."],
  ["Relative clauses", "The company _____ products are popular is expanding rapidly.", "whose", "which", "who", "where", "“Whose” menunjukkan kepemilikan."],
  ["Relative clauses", "He is the only person _____ can solve this problem.", "who", "which", "whose", "where", "“Who” menjadi subjek untuk orang."],

  // Comparatives
  ["Comparatives", "This exam is _____ than the previous one.", "easier", "more easy", "easiest", "easy", "Adjective dua suku kata yang berakhiran -y memakai -ier."],
  ["Comparatives", "She is the _____ student in the class.", "most intelligent", "more intelligent", "intelligent", "most intelligence", "Superlative untuk adjective panjang memakai “most”."],
  ["Comparatives", "The more you practice, _____ you become.", "the better", "the best", "better", "best", "Pola “the more …, the better …”."],
  ["Comparatives", "This option is _____ expensive than that one.", "less", "least", "fewer", "few", "“Less” dipakai dengan adjective; “fewer” dengan countable noun."],
  ["Comparatives", "He runs _____ than his brother.", "faster", "more fast", "fastest", "fast", "Comparative adjective pendek memakai -er."],
  ["Comparatives", "The weather is getting _____.", "worse", "worst", "bad", "badder", "Comparative tidak beraturan dari “bad” adalah “worse”."],
  ["Comparatives", "It was _____ film I have ever seen.", "the best", "the better", "best", "better", "Superlative dengan “the”."],
  ["Comparatives", "There are _____ students than last year.", "fewer", "less", "few", "little", "Countable noun “students” memakai “fewer”."],
  ["Comparatives", "The problem is _____ than we thought.", "more complex", "most complex", "complexer", "complex", "Adjective panjang memakai “more”."],
  ["Comparatives", "She speaks English _____ than before.", "more fluently", "most fluently", "fluent", "fluently", "Adverb memakai “more + adverb” untuk comparative."],

  // Modals
  ["Modals", "You _____ see a doctor if the pain continues.", "should", "must to", "can to", "may to", "“Should” memberi saran; modal tidak diikuti “to”."],
  ["Modals", "Students _____ not use phones during the exam.", "must", "should", "can", "may", "“Must not” menyatakan larangan."],
  ["Modals", "She _____ be at home; the lights are on.", "must", "can't", "might not", "shouldn't", "“Must” menyatakan deduksi kuat."],
  ["Modals", "You _____ have told me earlier; I could have helped.", "should", "would", "can", "must", "“Should have + past participle” menyatakan penyesalan."],
  ["Modals", "He _____ swim when he was five years old.", "could", "can", "must", "should", "Kemampuan di masa lalu memakai “could”."],
  ["Modals", "The report _____ be submitted by Friday at the latest.", "must", "has", "should", "can", "“Must be submitted” adalah bentuk pasif yang tepat; “has” tidak diikuti “be”."],
  ["Modals", "It _____ rain later, but I'm not sure.", "might", "must", "should", "can", "“Might” menyatakan kemungkinan."],
  ["Modals", "You _____ have seen the sign; it was right in front of you.", "must", "could", "should", "might", "“Must have + past participle” menyatakan deduksi tentang masa lalu."],
  ["Modals", "_____ I use your phone for a moment?", "May", "Must", "Should", "Will", "“May” dipakai untuk meminta izin secara sopan."],
  ["Modals", "She _____ have forgotten the meeting; she is usually punctual.", "can't", "must", "should", "might", "“Can't have + past participle” menyatakan ketidakmungkinan."],

  // Passive voice
  ["Passive voice", "The report _____ by the committee last week.", "was written", "wrote", "was writing", "writes", "Passive past: was/were + past participle."],
  ["Passive voice", "The new bridge _____ next year.", "will be built", "will build", "is building", "builds", "Passive future: will be + past participle."],
  ["Passive voice", "English _____ in many countries around the world.", "is spoken", "speaks", "spoke", "is speaking", "Passive present: is/are + past participle."],
  ["Passive voice", "The problem _____ by the research team.", "has been solved", "has solved", "solved", "is solving", "Passive present perfect: has/have been + past participle."],
  ["Passive voice", "The results _____ at the conference yesterday.", "were presented", "presented", "were presenting", "present", "Passive past plural: were + past participle."],
  ["Passive voice", "The house _____ when we arrived.", "was being painted", "was painting", "painted", "is painting", "Passive past continuous: was/were being + past participle."],
  ["Passive voice", "The documents must _____ before Friday.", "be submitted", "submit", "submitted", "be submitting", "Setelah modal, passive memakai “be + past participle”."],
  ["Passive voice", "The experiment _____ by the students last semester.", "was conducted", "was conducting", "conducted", "conducts", "Passive past: was + past participle."],
  ["Passive voice", "The food _____ before the guests arrived.", "had been prepared", "had prepared", "prepared", "was preparing", "Passive past perfect: had been + past participle."],
  ["Passive voice", "The letter _____ tomorrow morning.", "will be sent", "will send", "sends", "is sending", "Passive future: will be + past participle."],

  // Gerunds and infinitives
  ["Gerunds & infinitives", "She enjoys _____ novels in her free time.", "reading", "to read", "read", "readed", "“Enjoy” diikuti gerund."],
  ["Gerunds & infinitives", "He decided _____ the job offer.", "to accept", "accepting", "accept", "accepted", "“Decide” diikuti infinitive."],
  ["Gerunds & infinitives", "They are interested in _____ new languages.", "learning", "to learn", "learn", "learned", "Setelah preposisi “in” memakai gerund."],
  ["Gerunds & infinitives", "It is important _____ regularly before the exam.", "to practice", "practicing", "practice", "practiced", "Pola “It is important to + verb”."],
  ["Gerunds & infinitives", "I look forward to _____ from you soon.", "hearing", "to hear", "hear", "heard", "“Look forward to” diikuti gerund."],
  ["Gerunds & infinitives", "She avoided _____ the difficult question.", "answering", "to answer", "answer", "answered", "“Avoid” diikuti gerund."],
  ["Gerunds & infinitives", "He promised _____ on time.", "to arrive", "arriving", "arrive", "arrived", "“Promise” diikuti infinitive."],
  ["Gerunds & infinitives", "_____ is a good way to relax after work.", "Reading", "To reading", "Read", "Reads", "Gerund menjadi subjek kalimat."],
  ["Gerunds & infinitives", "They suggested _____ a short break.", "taking", "to take", "take", "took", "“Suggest” diikuti gerund."],
  ["Gerunds & infinitives", "I can't help _____ when I watch that film.", "laughing", "to laugh", "laugh", "laughed", "Pola “can't help + gerund”."],

  // Word form
  ["Word form", "The _____ of the study was surprising.", "result", "resulting", "resulted", "resultful", "Setelah “the” dibutuhkan noun."],
  ["Word form", "The study is highly _____ by other researchers.", "respected", "respecting", "respect", "respectful", "Bentuk pasif “is respected” membutuhkan past participle."],
  ["Word form", "The company reported a significant _____ in profits.", "increase", "increased", "increasing", "increasingly", "Setelah adjective “significant” dibutuhkan noun."],
  ["Word form", "The instructions were _____ clear.", "surprisingly", "surprising", "surprised", "surprise", "Adverb menjelaskan adjective “clear”."],
  ["Word form", "His _____ to detail is impressive.", "attention", "attentive", "attend", "attentively", "Possessive “his” diikuti noun."],
  ["Word form", "The _____ of the new policy was controversial.", "implementation", "implement", "implemented", "implementing", "Setelah “the” dibutuhkan noun."],
  ["Word form", "The results were _____ significant.", "statistically", "statistical", "statistic", "statistics", "Adverb menjelaskan adjective “significant”."],
  ["Word form", "She spoke _____ about her experience.", "passionately", "passionate", "passion", "passioned", "Adverb menjelaskan verb “spoke”."],
  ["Word form", "The _____ of the building took two years.", "construction", "construct", "constructed", "constructing", "Setelah “the” dibutuhkan noun."],
  ["Word form", "It was an _____ difficult decision.", "extremely", "extreme", "extremity", "extremeness", "Adverb menjelaskan adjective “difficult”."],
  ["Word form", "The study found a strong _____ between the two variables.", "correlation", "correlate", "correlated", "correlational", "Setelah adjective “strong” dibutuhkan noun."],
];

function buildGrammarQuestion(item: RawGrammar, index: number): Question {
  const [topic, prompt, correct, w1, w2, w3, explanation] = item;
  const rawOptions = [correct, w1, w2, w3];
  const shift = index % 4;
  const rotated = [...rawOptions.slice(shift), ...rawOptions.slice(0, shift)];
  const ids = ["A", "B", "C", "D"];
  const options = rotated.map((text, i) => ({ id: ids[i], text }));
  const answerIndex = rotated.indexOf(correct);
  return {
    id: `grammar-${String(index + 1).padStart(3, "0")}`,
    exam: "general",
    skill: "grammar",
    type: "multiple-choice",
    difficulty: index % 3 === 0 ? 3 : 2,
    prompt,
    instruction: "Pilih jawaban yang paling tepat untuk melengkapi kalimat.",
    options,
    answer: ids[answerIndex],
    explanation,
    tags: [topic, "grammar"],
    source: "curated",
  };
}

export const GRAMMAR_QUESTIONS: Question[] = RAW.map(buildGrammarQuestion);

export const GRAMMAR_TOPICS = Array.from(
  new Set(RAW.map((item) => item[0])),
);

export const GRAMMAR_TOPIC_COUNTS = GRAMMAR_TOPICS.map((topic) => ({
  topic,
  count: RAW.filter((item) => item[0] === topic).length,
}));
