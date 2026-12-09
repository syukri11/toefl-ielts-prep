import type { ListeningTrack, Question } from "@/lib/types";
import { rotateOptions } from "@/lib/utils";

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    id: "listen-office-hours",
    title: "Office Hours: Research Paper Extension",
    accent: "American English",
    speakers: "Student · Professor",
    transcript:
      "Professor Lee: Come in, Daniel. What can I do for you? Student: Professor, I'm worried about the research paper. I've been working on it, but I don't think I can finish by Friday. I had two other papers due this week, and on Tuesday my laptop crashed. I lost some notes, but most of them were backed up. Professor: I'm sorry to hear that. How much have you written? Student: About half. The introduction and the first two body paragraphs are done. I still need to analyze the survey data and write the conclusion. Professor: The analysis is the most important part. If you submit a strong analysis and a rough conclusion, I can give you feedback. I'd rather see that than a rushed, complete paper. Student: So I can have an extension? Professor: I can give you until Monday. But I need a one-paragraph plan by tomorrow afternoon. Include your main finding and how you'll structure the conclusion. Student: That's fair. Should I include the revised research question too? Professor: Yes, that would help. And don't spend too much time polishing the introduction. Focus on the data. Student: Got it. I'll send the plan by three tomorrow. Professor: Good. And come to office hours on Thursday if you want to discuss the analysis.",
  },
  {
    id: "listen-housing",
    title: "Housing Office: Room Change",
    accent: "American English",
    speakers: "Student · Housing Officer",
    transcript:
      "Student: Hi, I'm here about my room assignment. I'm in Harper Hall, room 214. The problem is noise. My room is right next to the elevator and the common lounge. People talk and play music until midnight, and I have early classes. Officer: I'm sorry. Have you spoken to your resident advisor? Student: Yes, twice. It improved for a few days, then started again. Officer: We have a few options. There's a room in Birch Hall, but it's a single and costs two hundred dollars more per month. There's also a double in Cedar Hall; the current occupant is moving out next week. It's the same rate as your current room. Student: Cedar sounds better. Is it far from the library? Officer: It's about a ten-minute walk—actually closer than Harper. But the kitchen is smaller. Student: That's fine. I mostly use the microwave. What do I need to do? Officer: Fill out this room change form and get your resident advisor's signature. Bring it back by Thursday. The move would happen next Monday. Student: Do I need to clean the room before I leave? Officer: Yes, and return your key at the front desk. Your new key will be ready Monday morning.",
  },
  {
    id: "listen-sleep-lecture",
    title: "Lecture: Sleep and Memory",
    accent: "American English",
    speakers: "Professor",
    transcript:
      "Today we're going to talk about what happens to memories while you sleep. For a long time, people thought sleep was just rest. But the brain is actually very active. We cycle through stages, including slow-wave sleep and REM sleep. Slow-wave sleep seems especially important for declarative memories—facts and events. During this stage, the hippocampus, which is involved in forming new memories, appears to replay patterns of activity from the day. This helps transfer information to the neocortex, where it can be stored more permanently. REM sleep, on the other hand, is linked to procedural memories—skills like playing an instrument or riding a bike. In one study, musicians who slept between practice sessions improved more than those who practiced the same amount without sleep. But sleep isn't a magic switch. If you didn't pay attention during the lecture, sleep won't create a memory out of nothing. You need focused encoding first, then sleep, then review. Timing also matters. Sleeping soon after learning may be more beneficial than waiting many hours. And individual differences are large. Some people function well on less sleep, but that doesn't mean their memory is unaffected. For students, the practical lesson is simple: don't trade sleep for study. A well-rested brain is better at retrieving what you've learned.",
  },
  {
    id: "listen-urban-heat-lecture",
    title: "Lecture: Urban Heat Islands",
    accent: "American English",
    speakers: "Professor",
    transcript:
      "Today I want to discuss the urban heat island effect. You've probably noticed that cities feel hotter than the countryside, especially at night. There are several reasons. First, materials like asphalt and concrete absorb solar energy during the day and release it slowly at night. Second, cities have less vegetation, so there is less shade and less cooling through evapotranspiration. Third, vehicles, air conditioners, and factories release waste heat. And fourth, tall buildings can reduce airflow, trapping warm air near the ground. The consequences go beyond discomfort. Higher temperatures increase electricity demand for cooling, worsen air pollution, and raise the risk of heat-related illness. The burden is not shared equally: neighborhoods with fewer trees and more pavement are often hotter, and these are frequently low-income areas. What can cities do? Green roofs, tree planting, reflective surfaces, and better urban design can all help. Medellín, Colombia, created green corridors along roads and waterways, which lowered temperatures and improved air quality. But there are trade-offs. Green roofs need structural support and maintenance. Trees take years to grow. And greening a neighborhood can raise housing costs, displacing the very residents who need relief. So effective policy must combine environmental engineering with attention to equity.",
  },
  {
    id: "listen-ielts-sports",
    title: "IELTS Part 1: Booking a Sports Centre Membership",
    accent: "British English",
    speakers: "Receptionist · Caller",
    transcript:
      "Receptionist: Good morning, Riverside Sports Centre. How can I help? Caller: Hi, I'd like to book a membership for my son. He's fourteen. Receptionist: We have a junior membership for ages twelve to seventeen. It's thirty-five dollars a month, or three hundred and fifty dollars for the year. Caller: The annual one sounds better. Does it include swimming? Receptionist: Yes, it includes the pool, the gym, and all group classes. But for the climbing wall, there's an extra fee of five dollars per session. Caller: That's fine. What do I need to bring? Receptionist: A completed form, a photo ID for you, and proof of address. Your son doesn't need ID, but he needs a passport photo for his card. Caller: Okay. When can he start? Receptionist: Once the form is processed, usually two working days. If you come in before Friday, he can start on Monday. Caller: Great. What are the pool hours? Receptionist: The pool is open from six a.m. to nine p.m. on weekdays, and eight a.m. to six p.m. on weekends. There's a lane swimming session every morning from six to eight. Caller: Is there parking? Receptionist: Yes, but it's limited. Members can park for free for two hours. After that, it's two dollars an hour. Caller: One more thing—does the membership include classes like yoga? Receptionist: Yes, all group classes are included, but you need to book online because spaces are limited.",
  },
  {
    id: "listen-ielts-habits",
    title: "IELTS Part 4: The Science of Habit Formation",
    accent: "British English",
    speakers: "Lecturer",
    transcript:
      "Today we're looking at how habits form and why they are so difficult to change. A habit is a behaviour that has become automatic through repetition. Researchers often describe it as a loop with three parts: a cue, a routine, and a reward. The cue triggers the behaviour, the routine is the behaviour itself, and the reward reinforces it. Over time, the brain learns to associate the cue with the reward, and the behaviour requires less conscious effort. One common misconception is that habits take twenty-one days to form. In fact, research suggests that the time varies enormously—from a few weeks to several months—depending on the complexity of the behaviour and the person. Missing a day does not necessarily ruin the process, but missing many days can weaken the association. Context is crucial. People often form habits in specific places or at specific times. This is why travelling can disrupt routines: the cues are missing. It also explains why it can be useful to attach a new habit to an existing one, such as doing stretches after brushing your teeth. Another key factor is reward. The reward must be immediate enough to reinforce the behaviour. For example, a person who wants to exercise may focus on how good they feel after a short walk, rather than on long-term health benefits that are distant. Finally, environment design matters. If you want to read more, put a book on your pillow. If you want to eat less sugar, keep it out of the house. Willpower is unreliable; making the desired behaviour easier and the undesired behaviour harder is often more effective.",
  },
];

function lq(
  trackId: string,
  number: number,
  exam: "toefl-ibt" | "ielts",
  prompt: string,
  options: [string, string, string, string],
  correct: 0 | 1 | 2 | 3,
  explanation: string,
  difficulty: 1 | 2 | 3 | 4 | 5 = 2,
): Question {
  const ids = ["A", "B", "C", "D"];
  const rotated = rotateOptions(options, correct, number + trackId.length);
  return {
    id: `${trackId}-q${number}`,
    exam,
    skill: "listening",
    type: "multiple-choice",
    difficulty,
    prompt,
    instruction: "Dengarkan audio, lalu pilih jawaban yang paling tepat.",
    options: rotated.options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[rotated.correctIndex],
    explanation,
    audioId: trackId,
    tags: ["listening", exam === "ielts" ? "IELTS" : "TOEFL"],
    source: "curated",
  };
}

export const LISTENING_QUESTIONS: Question[] = [
  // Office hours
  lq("listen-office-hours", 1, "toefl-ibt", "Why does the student visit the professor?", [
    "To ask for an extension on a research paper.",
    "To discuss a grade on a previous exam.",
    "To request a letter of recommendation.",
    "To change his class schedule.",
  ], 0, "Mahasiswa menjelaskan bahwa ia khawatir tidak bisa menyelesaikan paper sebelum Jumat.", 2),
  lq("listen-office-hours", 2, "toefl-ibt", "What happened to the student's notes?", [
    "Some were lost when his laptop crashed, but most were backed up.",
    "They were stolen from the library.",
    "He left them at home during a trip.",
    "The professor deleted them by mistake.",
  ], 0, "Ia kehilangan sebagian catatan saat laptop crash, tetapi sebagian besar sudah di-backup.", 2),
  lq("listen-office-hours", 3, "toefl-ibt", "What does the professor consider the most important part of the paper?", [
    "The analysis of the survey data.",
    "The introduction.",
    "The list of references.",
    "The title page.",
  ], 0, "Profesor mengatakan analysis adalah bagian paling penting.", 2),
  lq("listen-office-hours", 4, "toefl-ibt", "What must the student email by tomorrow afternoon?", [
    "A one-paragraph plan with the main finding and conclusion structure.",
    "The complete final draft.",
    "A recording of his presentation.",
    "A list of all sources he used.",
  ], 0, "Profesor meminta rencana satu paragraf yang mencakup temuan utama dan struktur kesimpulan.", 2),
  lq("listen-office-hours", 5, "toefl-ibt", "What does the professor advise the student NOT to spend too much time on?", [
    "Polishing the introduction.",
    "Analyzing the data.",
    "Writing the conclusion.",
    "Revising the research question.",
  ], 0, "Profesor menyarankan agar tidak menghabiskan terlalu banyak waktu memperbaiki pendahuluan.", 2),
  lq("listen-office-hours", 6, "toefl-ibt", "What is the new deadline for the paper?", [
    "Monday.",
    "Friday.",
    "Thursday.",
    "The following Wednesday.",
  ], 0, "Profesor memberi perpanjangan sampai hari Senin.", 2),
  lq("listen-office-hours", 7, "toefl-ibt", "What can be inferred about the professor's attitude toward the student?", [
    "She is understanding but expects him to stay focused.",
    "She is annoyed and refuses to help.",
    "She thinks the student should drop the class.",
    "She is unaware of the student's situation.",
  ], 0, "Ia memberi perpanjangan dan saran, tetapi tetap menuntut rencana dan fokus pada data.", 3),

  // Housing
  lq("listen-housing", 1, "toefl-ibt", "What is the student's main problem?", [
    "Noise from the elevator and common lounge near his room.",
    "A broken heater in his room.",
    "A conflict with his roommate.",
    "A missing room key.",
  ], 0, "Mahasiswa menyebut kamarnya dekat lift dan lounge sehingga berisik.", 2),
  lq("listen-housing", 2, "toefl-ibt", "What did the student do before coming to the housing office?", [
    "He spoke to his resident advisor twice.",
    "He called the campus police.",
    "He moved his furniture to another room.",
    "He filed a formal complaint online.",
  ], 0, "Ia sudah berbicara dengan resident advisor dua kali.", 2),
  lq("listen-housing", 3, "toefl-ibt", "What is the disadvantage of the room in Birch Hall?", [
    "It costs two hundred dollars more per month.",
    "It is farther from the library.",
    "It has no kitchen.",
    "It is only available next year.",
  ], 0, "Birch Hall adalah single room yang lebih mahal $200 per bulan.", 2),
  lq("listen-housing", 4, "toefl-ibt", "Why does the student prefer Cedar Hall?", [
    "It costs the same and is closer to the library.",
    "It has a larger kitchen and a balcony.",
    "It is reserved for first-year students.",
    "It is next to the gym.",
  ], 0, "Cedar Hall memiliki tarif yang sama dan lebih dekat ke perpustakaan.", 2),
  lq("listen-housing", 5, "toefl-ibt", "What must the student obtain on the room change form?", [
    "The resident advisor's signature.",
    "The professor's recommendation.",
    "A doctor's note.",
    "A receipt from the library.",
  ], 0, "Formulir harus ditandatangani resident advisor.", 2),
  lq("listen-housing", 6, "toefl-ibt", "When must the student return the form?", [
    "By Thursday.",
    "By Monday.",
    "By Friday.",
    "By the end of the month.",
  ], 0, "Petugas meminta formulir dikembalikan paling lambat Kamis.", 2),
  lq("listen-housing", 7, "toefl-ibt", "What must the student do before leaving the old room?", [
    "Clean it and return the key to the front desk.",
    "Repaint the walls and replace the furniture.",
    "Leave the key inside the room.",
    "Pay a cleaning fee at the library.",
  ], 0, "Ia harus membersihkan kamar dan mengembalikan kunci ke front desk.", 2),

  // Sleep lecture
  lq("listen-sleep-lecture", 1, "toefl-ibt", "What is the lecture mainly about?", [
    "How sleep contributes to memory and learning.",
    "Why dreams are difficult to remember.",
    "The history of sleep research.",
    "How to treat sleep disorders.",
  ], 0, "Dosen membahas peran tidur dalam konsolidasi memori.", 2),
  lq("listen-sleep-lecture", 2, "toefl-ibt", "What was the traditional view of sleep mentioned by the professor?", [
    "Sleep was considered a passive state of rest.",
    "Sleep was believed to erase memories.",
    "Sleep was thought to be unnecessary.",
    "Sleep was seen as a form of exercise.",
  ], 0, "Dulu tidur dianggap keadaan pasif untuk beristirahat.", 2),
  lq("listen-sleep-lecture", 3, "toefl-ibt", "Slow-wave sleep is especially important for", [
    "declarative memories such as facts and events.",
    "procedural memories such as riding a bike.",
    "the formation of new brain cells.",
    "regulating body temperature.",
  ], 0, "Dosen menyebut slow-wave sleep penting untuk declarative memories.", 2),
  lq("listen-sleep-lecture", 4, "toefl-ibt", "What does the hippocampus appear to do during slow-wave sleep?", [
    "Replay patterns of activity from the day.",
    "Stop processing information completely.",
    "Create dreams about the future.",
    "Reduce the size of the neocortex.",
  ], 0, "Hippocampus tampak memutar ulang pola aktivitas harian.", 2),
  lq("listen-sleep-lecture", 5, "toefl-ibt", "REM sleep is linked to", [
    "procedural memories and skills.",
    "declarative memories only.",
    "the loss of unnecessary memories.",
    "a complete absence of brain activity.",
  ], 0, "REM sleep dihubungkan dengan memori prosedural.", 2),
  lq("listen-sleep-lecture", 6, "toefl-ibt", "What did the musician study show?", [
    "Sleep between practice sessions improved accuracy.",
    "Musicians need less sleep than non-musicians.",
    "Practice without sleep is always useless.",
    "REM sleep prevents skill improvement.",
  ], 0, "Musisi yang tidur di antara sesi latihan menunjukkan peningkatan akurasi lebih besar.", 3),
  lq("listen-sleep-lecture", 7, "toefl-ibt", "What does the professor mean when she says sleep is not a magic switch?", [
    "Sleep only helps if the material was attended to and rehearsed.",
    "Sleep has no effect on memory.",
    "A single night of sleep can replace studying.",
    "Only REM sleep matters for learning.",
  ], 0, "Tidur tidak menciptakan memori dari ketiadaan; perlu encoding dan repetisi.", 3),

  // Urban heat lecture
  lq("listen-urban-heat-lecture", 1, "toefl-ibt", "What is the lecture mainly about?", [
    "The causes, consequences, and solutions of urban heat islands.",
    "The history of architecture in Medellín.",
    "How air conditioners are manufactured.",
    "Why rural areas are becoming hotter.",
  ], 0, "Dosen membahas penyebab, dampak, dan solusi urban heat island.", 2),
  lq("listen-urban-heat-lecture", 2, "toefl-ibt", "Why do cities remain warm at night?", [
    "Building materials release stored heat slowly.",
    "Trees absorb heat at night.",
    "Cities receive more sunlight after sunset.",
    "Air conditioners stop working at night.",
  ], 0, "Material seperti aspal dan beton melepaskan panas perlahan pada malam hari.", 2),
  lq("listen-urban-heat-lecture", 3, "toefl-ibt", "How does vegetation help cool cities?", [
    "Through shade and evapotranspiration.",
    "By increasing the amount of asphalt.",
    "By trapping warm air near buildings.",
    "By reflecting all sunlight into space.",
  ], 0, "Vegetasi memberi keteduhan dan pendinginan melalui evapotranspirasi.", 2),
  lq("listen-urban-heat-lecture", 4, "toefl-ibt", "Which of the following is NOT mentioned as a cause of urban heat?", [
    "Reflective roofs.",
    "Asphalt and concrete.",
    "Waste heat from vehicles.",
    "Reduced airflow from tall buildings.",
  ], 0, "Reflective roofs adalah solusi, bukan penyebab.", 2),
  lq("listen-urban-heat-lecture", 5, "toefl-ibt", "Which consequence of urban heat is mentioned?", [
    "Increased electricity demand for cooling.",
    "A decrease in air pollution.",
    "Lower risk of heat-related illness.",
    "Reduced need for green spaces.",
  ], 0, "Suhu lebih tinggi meningkatkan permintaan listrik untuk pendinginan.", 2),
  lq("listen-urban-heat-lecture", 6, "toefl-ibt", "Why does the professor mention Medellín?", [
    "As an example of a successful green-corridor strategy.",
    "As a city that eliminated all air conditioning.",
    "As a warning about failed urban planning.",
    "As the hottest city in the world.",
  ], 0, "Medellín menjadi contoh koridor hijau yang menurunkan suhu dan meningkatkan kualitas udara.", 2),
  lq("listen-urban-heat-lecture", 7, "toefl-ibt", "What trade-off does the professor mention?", [
    "Greening a neighborhood can raise housing costs and displace residents.",
    "Planting trees always reduces property values.",
    "Green roofs cannot be installed on apartments.",
    "Reflective roofs increase air pollution.",
  ], 0, "Dosen menyebut penghijauan dapat memicu kenaikan biaya hunian dan displacement.", 3),

  // IELTS sports centre
  lq("listen-ielts-sports", 1, "ielts", "What type of membership does the caller want?", [
    "A junior membership for his son.",
    "An adult membership for himself.",
    "A senior membership for his father.",
    "A one-day visitor pass.",
  ], 0, "Caller ingin mendaftarkan anaknya yang berusia 14 tahun, jadi junior membership.", 2),
  lq("listen-ielts-sports", 2, "ielts", "What is the age range for the junior membership?", [
    "12 to 17.",
    "10 to 15.",
    "13 to 18.",
    "8 to 16.",
  ], 0, "Receptionist menyebut ages twelve to seventeen.", 2),
  lq("listen-ielts-sports", 3, "ielts", "How much does the annual membership cost?", [
    "$350.",
    "$35.",
    "$300.",
    "$500.",
  ], 0, "Biaya tahunan adalah three hundred and fifty dollars.", 2),
  lq("listen-ielts-sports", 4, "ielts", "What costs an extra $5 per session?", [
    "The climbing wall.",
    "The swimming pool.",
    "The yoga class.",
    "The parking area.",
  ], 0, "Climbing wall dikenakan biaya tambahan lima dolar per sesi.", 2),
  lq("listen-ielts-sports", 5, "ielts", "What document does the parent need to bring?", [
    "A photo ID.",
    "A birth certificate.",
    "A school report.",
    "A medical certificate.",
  ], 0, "Orang tua perlu membawa photo ID dan proof of address.", 2),
  lq("listen-ielts-sports", 6, "ielts", "What does the son need for his membership card?", [
    "A passport photo.",
    "A copy of his passport.",
    "A letter from his school.",
    "A fingerprint scan.",
  ], 0, "Anak perlu passport photo untuk kartu keanggotaan.", 2),
  lq("listen-ielts-sports", 7, "ielts", "How long does it usually take to process the form?", [
    "Two working days.",
    "One week.",
    "Twenty-four hours.",
    "One month.",
  ], 0, "Biasanya dua working days.", 2),
  lq("listen-ielts-sports", 8, "ielts", "When does the pool close on weekends?", [
    "6 p.m.",
    "9 p.m.",
    "8 p.m.",
    "10 p.m.",
  ], 0, "Akhir pekan kolam tutup pukul enam sore.", 2),
  lq("listen-ielts-sports", 9, "ielts", "How long can members park for free?", [
    "Two hours.",
    "One hour.",
    "Three hours.",
    "All day.",
  ], 0, "Parkir gratis selama dua jam.", 2),
  lq("listen-ielts-sports", 10, "ielts", "What must members do to join group classes?", [
    "Book online in advance.",
    "Pay an additional fee at the desk.",
    "Bring their own equipment.",
    "Complete a fitness test.",
  ], 0, "Kelas grup termasuk, tetapi harus dipesan online karena tempat terbatas.", 2),

  // IELTS habits
  lq("listen-ielts-habits", 1, "ielts", "What is a habit according to the lecture?", [
    "A behaviour that has become automatic through repetition.",
    "A goal that people set once a year.",
    "A type of reward given by employers.",
    "A conscious decision made every morning.",
  ], 0, "Habit adalah perilaku yang menjadi otomatis melalui repetisi.", 2),
  lq("listen-ielts-habits", 2, "ielts", "What are the three parts of the habit loop?", [
    "Cue, routine, reward.",
    "Goal, action, result.",
    "Thought, feeling, behaviour.",
    "Trigger, obstacle, outcome.",
  ], 0, "Loop terdiri dari cue, routine, dan reward.", 2),
  lq("listen-ielts-habits", 3, "ielts", "What does the cue do?", [
    "It triggers the behaviour.",
    "It rewards the behaviour.",
    "It replaces the routine.",
    "It measures progress.",
  ], 0, "Cue memicu perilaku.", 2),
  lq("listen-ielts-habits", 4, "ielts", "What common misconception does the lecturer mention?", [
    "That habits take 21 days to form.",
    "That habits are impossible to change.",
    "That rewards are unnecessary.",
    "That context has no effect on habits.",
  ], 0, "Banyak orang percaya kebiasaan terbentuk dalam 21 hari.", 2),
  lq("listen-ielts-habits", 5, "ielts", "How long does research suggest habit formation takes?", [
    "It varies from a few weeks to several months.",
    "Exactly 21 days for everyone.",
    "Less than one week.",
    "At least five years.",
  ], 0, "Waktunya bervariasi tergantung kompleksitas perilaku dan individu.", 2),
  lq("listen-ielts-habits", 6, "ielts", "What happens if a person misses many days of a new habit?", [
    "The association between cue and reward can weaken.",
    "The habit becomes permanent immediately.",
    "The brain erases all previous progress.",
    "The reward becomes stronger.",
  ], 0, "Melewatkan banyak hari dapat melemahkan asosiasi.", 2),
  lq("listen-ielts-habits", 7, "ielts", "Why can travelling disrupt routines?", [
    "The usual cues are missing.",
    "People forget their goals.",
    "Hotels do not allow habits.",
    "The brain stops forming memories.",
  ], 0, "Konteks berubah sehingga cue yang biasa muncul hilang.", 2),
  lq("listen-ielts-habits", 8, "ielts", "What example of attaching a new habit to an existing one is given?", [
    "Doing stretches after brushing your teeth.",
    "Reading a book while driving.",
    "Drinking coffee before going to bed.",
    "Checking email during a meeting.",
  ], 0, "Dosen menyebut contoh stretching setelah menyikat gigi.", 2),
  lq("listen-ielts-habits", 9, "ielts", "Why must a reward be immediate?", [
    "To reinforce the behaviour effectively.",
    "To make the behaviour more difficult.",
    "To remove the need for a cue.",
    "To prevent automaticity.",
  ], 0, "Reward harus cukup langsung agar memperkuat perilaku.", 3),
  lq("listen-ielts-habits", 10, "ielts", "What does the lecturer recommend instead of relying on willpower?", [
    "Designing the environment to make desired behaviours easier.",
    "Avoiding all rewards.",
    "Changing habits only when travelling.",
    "Waiting 21 days before starting.",
  ], 0, "Dosen menyarankan environment design: permudah perilaku yang diinginkan dan sulitkan yang tidak diinginkan.", 3),
];

export const LISTENING_TRACK_MAP = new Map(
  LISTENING_TRACKS.map((track) => [track.id, track]),
);

export const TOEFL_LISTENING_QUESTIONS = LISTENING_QUESTIONS.filter(
  (question) => question.exam === "toefl-ibt",
);

export const IELTS_LISTENING_QUESTIONS = LISTENING_QUESTIONS.filter(
  (question) => question.exam === "ielts",
);
