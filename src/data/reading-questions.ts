import type { Question } from "@/lib/types";
import { rotateOptions } from "@/lib/utils";

function q(
  passageId: string,
  number: number,
  prompt: string,
  options: [string, string, string, string],
  correct: 0 | 1 | 2 | 3,
  explanation: string,
  difficulty: 1 | 2 | 3 | 4 | 5 = 2,
): Question {
  const ids = ["A", "B", "C", "D"];
  const rotated = rotateOptions(options, correct, number + passageId.length);
  return {
    id: `${passageId}-q${number}`,
    exam: "general",
    skill: "reading",
    type: "multiple-choice",
    difficulty,
    prompt,
    instruction: "Pilih jawaban yang paling tepat berdasarkan passage.",
    options: rotated.options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[rotated.correctIndex],
    explanation,
    passageId,
    tags: ["reading", "academic"],
    source: "curated",
  };
}

export const READING_QUESTIONS: Question[] = [
  // Passage 1 — Urban heat
  q("passage-urban-heat", 1, "What is the passage mainly about?", [
    "The causes, impacts, and responses to urban heat islands.",
    "Why rural areas are colder than cities during winter.",
    "The history of urban planning in Medellín, Colombia.",
    "How air conditioners contribute to air pollution.",
  ], 0, "Seluruh passage membahas penyebab, dampak, dan solusi urban heat island, termasuk contoh Medellín.", 2),
  q("passage-urban-heat", 2, "According to paragraph 1, why do cities remain warm at night?", [
    "Buildings and roads release stored heat slowly.",
    "Trees produce heat during the night.",
    "Cities receive more sunlight than rural areas.",
    "Wind speeds increase after sunset.",
  ], 0, "Paragraf 1 menyebut permukaan gelap menyimpan energi dan melepaskannya perlahan pada malam hari.", 2),
  q("passage-urban-heat", 3, "Which of the following is mentioned as a cause of the urban heat island effect?", [
    "Waste heat from vehicles and air conditioners.",
    "The construction of green roofs.",
    "The use of reflective building materials.",
    "The planting of trees along streets.",
  ], 0, "Paragraf 2 menyebut kendaraan, AC, dan proses industri melepaskan waste heat.", 2),
  q("passage-urban-heat", 4, "What can be inferred about low-income neighborhoods from paragraph 3?", [
    "They often have less access to cooling vegetation and shade.",
    "They are always cooler than wealthier districts.",
    "They receive more government funding for parks.",
    "They are unaffected by the urban heat island effect.",
  ], 0, "Teks menyebut area dengan lebih sedikit taman dan lebih banyak permukaan beraspal cenderung lebih panas dan sering dihuni warga berpenghasilan rendah.", 3),
  q("passage-urban-heat", 5, "The word “mitigate” in paragraph 4 is closest in meaning to", [
    "reduce",
    "measure",
    "replace",
    "ignore",
  ], 0, "Mitigate berarti mengurangi atau meringankan dampak.", 2),
  q("passage-urban-heat", 6, "Why does the author mention Medellín?", [
    "To illustrate a successful green-corridor strategy.",
    "To criticize the city's housing policy.",
    "To compare rainfall patterns in South America.",
    "To explain how reflective roofs are manufactured.",
  ], 0, "Medellín disebut sebagai contoh nyata jaringan koridor hijau yang menurunkan suhu.", 2),
  q("passage-urban-heat", 7, "Which solution is NOT mentioned in paragraph 4?", [
    "Green roofs",
    "Tree planting",
    "Reflective roofs",
    "Building taller buildings",
  ], 3, "Bangunan tinggi disebut sebagai faktor yang dapat menghalangi aliran udara, bukan solusi.", 2),
  q("passage-urban-heat", 8, "What does the passage suggest about tree-planting programs?", [
    "They can have social consequences if they are not managed carefully.",
    "They always reduce housing costs for local residents.",
    "They lower temperatures immediately after planting.",
    "They are the cheapest solution available.",
  ], 0, "Paragraf terakhir menyebut penghijauan tanpa memperhatikan penerima manfaat dapat memicu gentrifikasi.", 3),
  q("passage-urban-heat", 9, "Which sentence best restates the idea that “the result is not simply a matter of comfort”?", [
    "Higher temperatures affect practical systems as well as personal comfort.",
    "Comfort is the only reason cities plant trees.",
    "The urban heat island effect is purely an aesthetic problem.",
    "Electricity demand falls when temperatures rise.",
  ], 0, "Kalimat asli menekankan dampak pada listrik, polusi, dan kesehatan—bukan hanya kenyamanan.", 3),
  q("passage-urban-heat", 10, "Which sentence best summarizes the passage?", [
    "Urban heat islands are caused by built environments and require solutions that address both temperature and equity.",
    "Cities should replace all concrete with grass to eliminate heat completely.",
    "Air conditioning is the most effective way to solve urban heat.",
    "Urban heat is a minor issue that affects only older residents.",
  ], 0, "Ringkasan harus mencakup penyebab, dampak, dan solusi—termasuk keadilan sosial.", 3),

  // Passage 2 — Sleep and memory
  q("passage-sleep-memory", 1, "What is the main idea of the passage?", [
    "Sleep actively contributes to learning and memory consolidation.",
    "Dreams are the most important part of sleep.",
    "Students should sleep less to study more.",
    "Memory is fixed and cannot be improved.",
  ], 0, "Passage menekankan bahwa tidur bukan pasif; ia berperan aktif dalam konsolidasi memori.", 2),
  q("passage-sleep-memory", 2, "According to paragraph 2, what happens during slow-wave sleep?", [
    "The hippocampus appears to replay patterns of activity from the day.",
    "The brain stops processing new information entirely.",
    "Memories are permanently deleted from the cortex.",
    "The body temperature rises sharply.",
  ], 0, "Paragraf 2 menyebut hippocampus “replay” pola aktivitas untuk membantu integrasi ke korteks.", 2),
  q("passage-sleep-memory", 3, "REM sleep is described as a stage associated with", [
    "vivid dreams and heightened neural activity.",
    "complete mental rest.",
    "the transfer of memories to the liver.",
    "a decrease in brain activity below waking levels.",
  ], 0, "Paragraf 1 menghubungkan REM dengan mimpi vivid dan aktivitas neural tinggi.", 2),
  q("passage-sleep-memory", 4, "What can be inferred from the musician study in paragraph 3?", [
    "Sleep may support the improvement of procedural skills.",
    "Musicians need less sleep than other people.",
    "Practice without sleep is always ineffective.",
    "Accuracy improves only during REM sleep.",
  ], 0, "Studi musisi menunjukkan peningkatan akurasi ketika ada tidur di antara sesi latihan—ini keterampilan prosedural.", 3),
  q("passage-sleep-memory", 5, "The word “consolidation” in paragraph 2 is closest in meaning to", [
    "the process of strengthening and stabilizing memories.",
    "the removal of unnecessary information.",
    "the creation of new brain cells.",
    "the measurement of sleep duration.",
  ], 0, "Consolidation merujuk pada penguatan memori agar lebih stabil.", 2),
  q("passage-sleep-memory", 6, "Which factor is NOT mentioned as something researchers must separate from sleep effects?", [
    "Diet",
    "Attention",
    "Motivation",
    "Stress",
  ], 0, "Paragraf 4 menyebut attention, motivation, dan stress; diet tidak disebut.", 2),
  q("passage-sleep-memory", 7, "What does the passage imply about shift workers?", [
    "Disrupted sleep schedules may affect memory and decision-making.",
    "They are immune to the effects of sleep loss.",
    "They remember more than people with regular schedules.",
    "They should avoid all naps.",
  ], 0, "Paragraf terakhir menyebut jadwal yang mengganggu tidur dapat berdampak kumulatif pada memori dan pengambilan keputusan.", 3),
  q("passage-sleep-memory", 8, "Why does the author mention students who sacrifice sleep to study?", [
    "To show that reducing sleep can undermine learning.",
    "To argue that students need less sleep than workers.",
    "To prove that studying at night is always better.",
    "To criticize the education system.",
  ], 0, "Teks menyebut mereka dapat merusak pembelajaran yang ingin ditingkatkan.", 2),
  q("passage-sleep-memory", 9, "Which sentence best restates “sleep is not a magic switch”?", [
    "Sleep supports learning only when the material has been attended to and rehearsed.",
    "Sleep automatically makes all experiences memorable.",
    "Sleep has no effect on learning.",
    "A single night of sleep can replace weeks of study.",
  ], 0, "Teks menegaskan tidur membantu learning hanya jika materi sudah diperhatikan dan diulang.", 3),
  q("passage-sleep-memory", 10, "Which sentence best summarizes the passage?", [
    "Sleep is an active process that supports memory, but its benefits depend on attention, rehearsal, and individual factors.",
    "Sleep is a passive state with little relevance to learning.",
    "REM sleep is the only stage that matters for memory.",
    "Students should replace studying with sleeping.",
  ], 0, "Ringkasan harus mencakup peran aktif tidur dan syarat-syaratnya.", 3),

  // Passage 3 — Ocean plastic
  q("passage-ocean-plastic", 1, "What is the passage mainly about?", [
    "The sources and consequences of ocean plastic, and why prevention is essential.",
    "The history of the fishing industry.",
    "How to manufacture biodegradable plastic.",
    "The economic benefits of coastal tourism.",
  ], 0, "Passage membahas sumber, dampak, kesulitan cleanup, dan pentingnya pencegahan.", 2),
  q("passage-ocean-plastic", 2, "According to paragraph 1, how are microplastics formed?", [
    "Sunlight and waves break larger plastic into smaller fragments.",
    "Fish digest plastic and excrete tiny particles.",
    "Factories produce them intentionally for cleaning products.",
    "They are created when plastic is recycled.",
  ], 0, "Paragraf 1 menjelaskan sinar matahari dan gelombang memecah plastik menjadi fragmen <5 mm.", 2),
  q("passage-ocean-plastic", 3, "Which economic cost is mentioned in paragraph 2?", [
    "Coastal communities spend money cleaning beaches.",
    "Plastic increases fish populations.",
    "Tourism becomes cheaper for visitors.",
    "Fishing gear becomes more valuable.",
  ], 0, "Paragraf 2 menyebut biaya pembersihan pantai dan kerugian industri perikanan/pariwisata.", 2),
  q("passage-ocean-plastic", 4, "Why does the author argue that cleanup alone cannot solve the problem?", [
    "Plastic enters the ocean faster than cleanup can remove it.",
    "Cleanup devices are illegal in most countries.",
    "Microplastics are too large to collect.",
    "Ocean currents do not move plastic.",
  ], 0, "Paragraf 3 menyebut skala masalah membuat cleanup tidak bisa mengimbangi laju masuknya plastik.", 3),
  q("passage-ocean-plastic", 5, "The word “leakage” in paragraph 4 refers to", [
    "plastic escaping into the environment through inadequate waste systems.",
    "water leaking from ships.",
    "chemicals entering the recycling process.",
    "fish escaping from fishing nets.",
  ], 0, "Leakage merujuk pada sampah plastik yang bocor ke lingkungan karena pengelolaan limbah tidak memadai.", 3),
  q("passage-ocean-plastic", 6, "Which of the following is NOT mentioned as a source of ocean plastic?", [
    "Volcanic ash",
    "Fishing gear",
    "Shipping waste",
    "Industrial runoff",
  ], 0, "Volcanic ash tidak disebut; yang disebut adalah fishing gear, shipping waste, dan industrial runoff.", 2),
  q("passage-ocean-plastic", 7, "What is the main purpose of paragraph 3?", [
    "To explain why cleaning the ocean is difficult.",
    "To describe the history of ocean currents.",
    "To promote a specific cleanup technology.",
    "To argue that plastic is harmless.",
  ], 0, "Paragraf 3 membahas tantangan cleanup: area luas, fragmentasi, bycatch, dan biaya.", 2),
  q("passage-ocean-plastic", 8, "What does the passage imply about biodegradable materials?", [
    "They are not a universal solution because they require specific conditions to break down.",
    "They break down immediately in any environment.",
    "They are the only solution experts recommend.",
    "They increase the amount of microplastic in the ocean.",
  ], 0, "Paragraf 4 menyebut biodegradabel sering membutuhkan kondisi industri tertentu.", 3),
  q("passage-ocean-plastic", 9, "Which sentence best restates the idea that “the benefits are widely shared, while the costs often fall on governments, communities, and future generations”?", [
    "The costs and benefits of reducing plastic waste are not distributed equally.",
    "Governments benefit most from plastic pollution.",
    "Future generations will pay nothing for current waste.",
    "Communities share all costs equally with producers.",
  ], 0, "Kalimat asli menekankan ketidakseimbangan distribusi manfaat dan biaya.", 3),
  q("passage-ocean-plastic", 10, "Which sentence best summarizes the passage?", [
    "Ocean plastic is a large-scale problem that requires prevention, infrastructure, policy, and international cooperation.",
    "Ocean cleanup technology has already solved plastic pollution.",
    "Plastic pollution affects only fishing communities.",
    "Biodegradable plastic is the single solution to ocean waste.",
  ], 0, "Ringkasan mencakup sifat masalah dan solusi multifaktor.", 3),

  // Passage 4 — Bilingual education
  q("passage-bilingual", 1, "What is the passage mainly about?", [
    "The debate over bilingual education and the factors that shape its effectiveness.",
    "Why all students should learn only one language.",
    "The history of immigration policy.",
    "How to become a language teacher.",
  ], 0, "Passage membahas argumen pro-kontra dan nuansa penelitian bilingual education.", 2),
  q("passage-bilingual", 2, "According to paragraph 2, supporters of bilingual programs argue that", [
    "students learn best when they can build on existing language skills.",
    "students should abandon their home language immediately.",
    "immersion is always superior to bilingual instruction.",
    "language learning harms academic achievement.",
  ], 0, "Paragraf 2 menyebut program bilingual membangun pengetahuan dan keterampilan bahasa yang sudah dimiliki.", 2),
  q("passage-bilingual", 3, "What concern do critics raise about bilingual programs?", [
    "They may delay acquisition of the majority language.",
    "They make students forget their home language.",
    "They are always too expensive to implement.",
    "They prevent students from learning mathematics.",
  ], 0, "Paragraf 3 menyebut kritik bahwa program bilingual dapat memperlambat akuisisi bahasa mayoritas.", 2),
  q("passage-bilingual", 4, "What can be inferred from paragraph 3 about program quality?", [
    "The quality of instruction may matter more than the language of instruction.",
    "Immersion programs are always better than bilingual programs.",
    "Bilingual programs never work.",
    "Only private schools can implement bilingual education.",
  ], 0, "Teks menyebut program bilingual yang buruk tidak lebih baik dari immersion yang buruk—kualitas implementasi penting.", 3),
  q("passage-bilingual", 5, "The term “metalinguistic awareness” in paragraph 4 refers to", [
    "the ability to think about language itself.",
    "the ability to speak without an accent.",
    "the knowledge of only one language.",
    "the speed of reading a text.",
  ], 0, "Teks mendefinisikannya sebagai kemampuan berpikir tentang bahasa itu sendiri.", 2),
  q("passage-bilingual", 6, "Which factor is NOT mentioned as influencing the benefits of bilingual programs?", [
    "School location",
    "Teacher training",
    "Class size",
    "Community support",
  ], 0, "Paragraf 4 menyebut teacher training, materials, class size, dan community support; school location tidak disebut.", 2),
  q("passage-bilingual", 7, "What is the author's attitude toward the debate?", [
    "Balanced and nuanced.",
    "Strongly opposed to bilingual education.",
    "Completely neutral and uninterested.",
    "Convinced that immersion is the only solution.",
  ], 0, "Penulis menyajikan kedua sisi dan menekankan nuansa penelitian.", 3),
  q("passage-bilingual", 8, "What does the passage suggest about students' home languages?", [
    "They can be resources rather than obstacles.",
    "They should be banned in the classroom.",
    "They are irrelevant to academic success.",
    "They are always easier than the majority language.",
  ], 0, "Paragraf terakhir menyebut home languages sebagai resources, bukan obstacles.", 3),
  q("passage-bilingual", 9, "Which sentence best restates “Rather than asking which language should dominate, educators are increasingly asking how schools can help students become confident users of multiple languages”?", [
    "The focus is shifting from language dominance to supporting multilingual competence.",
    "Educators want one language to dominate all schools.",
    "Schools should stop teaching languages entirely.",
    "Students should choose only one language to study.",
  ], 0, "Kalimat asli menekankan pergeseran fokus menuju kompetensi multibahasa.", 3),
  q("passage-bilingual", 10, "Which sentence best summarizes the passage?", [
    "Bilingual education is debated, but well-designed programs can support achievement and multilingual competence.",
    "Bilingual education has no benefits and should be eliminated.",
    "Immersion is always the best approach for every student.",
    "Research on bilingual education is completely conclusive.",
  ], 0, "Ringkasan harus mencerminkan debat dan temuan yang bernuansa.", 3),

  // Passage 5 — Pollinators
  q("passage-pollinators", 1, "What is the passage mainly about?", [
    "The importance of pollinators, their decline, and cooperative conservation efforts.",
    "How to keep bees as pets.",
    "The history of agriculture in Europe.",
    "Why wildflowers are dangerous to crops.",
  ], 0, "Passage membahas peran pollinator, penyebab penurunan, dan upaya konservasi.", 2),
  q("passage-pollinators", 2, "According to paragraph 1, roughly what proportion of leading food crops depends on animal pollination?", [
    "About three-quarters.",
    "About one-quarter.",
    "Less than ten percent.",
    "All of them.",
  ], 0, "Paragraf 1 menyebut roughly three-quarters.", 2),
  q("passage-pollinators", 3, "Which of the following is mentioned as a cause of pollinator decline?", [
    "Habitat loss and pesticide exposure.",
    "Too many wildflower strips.",
    "A decrease in global temperatures.",
    "The removal of managed bee colonies.",
  ], 0, "Paragraf 2 menyebut habitat loss, pesticides, climate change, dan disease.", 2),
  q("passage-pollinators", 4, "What can be inferred about climate change from paragraph 2?", [
    "It can create mismatches between flowering and insect emergence.",
    "It has no effect on pollinators.",
    "It only affects managed honeybees.",
    "It makes all flowers bloom at the same time.",
  ], 0, "Teks menyebut pergeseran waktu berbunga dan munculnya serangga menciptakan mismatches.", 3),
  q("passage-pollinators", 5, "The phrase “ripple through ecosystems” in paragraph 3 is closest in meaning to", [
    "spread through and affect many parts of ecosystems.",
    "disappear completely from ecosystems.",
    "create small waves in rivers.",
    "protect ecosystems from change.",
  ], 0, "Ripple through berarti dampaknya menyebar ke banyak komponen ekosistem.", 3),
  q("passage-pollinators", 6, "Which action is NOT mentioned as a way to protect pollinators?", [
    "Introducing invasive species",
    "Planting wildflower strips",
    "Reducing mowing in cities",
    "Adopting integrated pest management",
  ], 0, "Introducing invasive species tidak disebut; tindakan lain disebut di paragraf 4.", 2),
  q("passage-pollinators", 7, "Why does the author emphasize monitoring?", [
    "Because pollinators respond differently and data are needed to know what works.",
    "Because monitoring is cheaper than planting flowers.",
    "Because all pollinators are identical.",
    "Because monitoring replaces the need for policy.",
  ], 0, "Paragraf 5 menyebut tanpa data yang andal sulit mengetahui apakah intervensi berhasil.", 3),
  q("passage-pollinators", 8, "What does the passage imply about conservation practices?", [
    "A practice that helps one pollinator species may not help another.",
    "One universal practice can protect all pollinators.",
    "Only farmers can protect pollinators.",
    "Conservation is impossible without new technology.",
  ], 0, "Teks menyebut pollinators beragam dan merespons perubahan secara berbeda.", 3),
  q("passage-pollinators", 9, "Which sentence best restates the idea of treating “small insects as essential infrastructure”?", [
    "Pollinators are fundamental to the systems that support food and ecosystems.",
    "Insects should be used to build roads and bridges.",
    "Small insects are unimportant compared with large animals.",
    "Infrastructure should be designed only for humans.",
  ], 0, "Metafora infrastructure menekankan betapa fundamental peran pollinator.", 3),
  q("passage-pollinators", 10, "Which sentence best summarizes the passage?", [
    "Pollinators are essential but declining, and protecting them requires diverse, cooperative, and evidence-based efforts.",
    "Pollinators are unimportant because crops can self-pollinate.",
    "Only honeybees need protection.",
    "Pesticides are the only cause of pollinator decline.",
  ], 0, "Ringkasan harus mencakup kepentingan, penurunan, dan strategi konservasi.", 3),
];

export const READING_QUESTION_MAP = new Map(
  READING_QUESTIONS.map((question) => [question.id, question]),
);
