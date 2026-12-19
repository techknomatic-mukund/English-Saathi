import type { QuizLevel, LevelItem } from '@/types';

/** Choice question: c(prompt, correctAnswer, ...wrongOptions) */
const c = (prompt: string, answer: string, ...wrong: string[]): LevelItem => ({ k: 'c', prompt, answer, wrong });
/** Translation question: t(marathi, englishSentence, ...extraWords) */
const t = (mr: string, en: string, ...extra: string[]): LevelItem => ({ k: 't', mr, en, extra });

/**
 * The learning path. Levels get harder from top to bottom, and inside a level
 * questions also go from easier to harder. A level unlocks when the previous
 * one is passed (PASS_PERCENT).
 */
export const PASS_PERCENT = 70;

export const quizLevels: QuizLevel[] = [
  {
    id: 1, band: 'Beginner', title: 'First Words', titleMr: 'पहिले शब्द', icon: 'hand-left',
    items: [
      c('"Mother" चा मराठी अर्थ?', 'आई', 'वडील', 'भाऊ', 'बहीण'),
      c('"Water" चा मराठी अर्थ?', 'पाणी', 'दूध', 'चहा', 'भात'),
      c('"Book" चा मराठी अर्थ?', 'पुस्तक', 'पेन', 'वही', 'पिशवी'),
      c('"Good morning" कधी म्हणतात?', 'सकाळी', 'रात्री', 'दुपारी', 'संध्याकाळी'),
      c('"Thank you" चा अर्थ?', 'धन्यवाद', 'माफ करा', 'नमस्कार', 'स्वागत'),
      c('Choose the correct word: "Good ___!" (रात्री झोपण्यापूर्वी)', 'night', 'morning', 'noon', 'day'),
      c('"Red" चा मराठी अर्थ?', 'लाल', 'निळा', 'हिरवा', 'पिवळा'),
      c('"Please" चा अर्थ?', 'कृपया', 'धन्यवाद', 'हो', 'नाही'),
      t('शुभ प्रभात!', 'Good morning!', 'night', 'evening'),
      t('माझे नाव राज आहे.', 'My name is Raj.', 'your', 'are'),
    ],
  },
  {
    id: 2, band: 'Beginner', title: 'I am, You are', titleMr: 'am, is, are', icon: 'person',
    items: [
      c('I ___ a student.', 'am', 'is', 'are', 'be'),
      c('She ___ my sister.', 'is', 'am', 'are', 'be'),
      c('They ___ at home.', 'are', 'is', 'am', 'was'),
      c('He ___ a doctor.', 'is', 'are', 'am', 'be'),
      c('We ___ friends.', 'are', 'is', 'am', 'be'),
      c('"मी" ला इंग्रजीत काय म्हणतात?', 'I', 'You', 'He', 'We'),
      c('"ती" (मुलगी) ला इंग्रजीत काय म्हणतात?', 'She', 'He', 'It', 'They'),
      c('It ___ a cat.', 'is', 'are', 'am', 'were'),
      t('मी विद्यार्थी आहे.', 'I am a student.', 'is', 'an'),
      t('ते माझे मित्र आहेत.', 'They are my friends.', 'is', 'am'),
    ],
  },
  {
    id: 3, band: 'Elementary', title: 'A, An & Plurals', titleMr: 'a, an आणि अनेकवचन', icon: 'text',
    items: [
      c('I have ___ apple.', 'an', 'a', 'the', 'two'),
      c('She is ___ teacher.', 'a', 'an', 'two', 'any'),
      c('Plural of "book" is ___.', 'books', 'bookes', 'bookies', 'book'),
      c('Plural of "box" is ___.', 'boxes', 'boxs', 'boxies', 'boxen'),
      c('Plural of "child" is ___.', 'children', 'childs', 'childes', 'childrens'),
      c('Plural of "baby" is ___.', 'babies', 'babys', 'babyes', 'babis'),
      c('This is ___ umbrella.', 'an', 'a', 'two', 'many'),
      c('There are three ___ in the room.', 'men', 'man', 'mans', 'mens'),
      t('हे एक सफरचंद आहे.', 'This is an apple.', 'a', 'are'),
      t('माझ्याकडे दोन पुस्तके आहेत.', 'I have two books.', 'book', 'am'),
    ],
  },
  {
    id: 4, band: 'Elementary', title: 'Simple Present', titleMr: 'साधा वर्तमानकाळ', icon: 'sunny',
    items: [
      c('He ___ to school every day.', 'goes', 'go', 'going', 'gone'),
      c('They ___ cricket on Sundays.', 'play', 'plays', 'playing', 'played'),
      c('She ___ tea in the morning.', 'drinks', 'drink', 'drinking', 'drunk'),
      c('I ___ not like coffee.', 'do', 'does', 'am', 'is'),
      c('___ she speak English?', 'Does', 'Do', 'Is', 'Are'),
      c('My father ___ at a bank.', 'works', 'work', 'working', 'worked'),
      c('The sun ___ in the east.', 'rises', 'rise', 'rising', 'rose'),
      c('He ___ not eat meat.', 'does', 'do', 'is', 'are'),
      t('ती रोज शाळेत जाते.', 'She goes to school every day.', 'go', 'is'),
      t('मी चहा पित नाही.', 'I do not drink tea.', 'does', 'am'),
    ],
  },
  {
    id: 5, band: 'Pre-Intermediate', title: 'Past Tense', titleMr: 'भूतकाळ', icon: 'time',
    items: [
      c('Yesterday I ___ to the market.', 'went', 'go', 'goes', 'gone'),
      c('She ___ a letter last night.', 'wrote', 'write', 'written', 'writes'),
      c('Past tense of "eat" is ___.', 'ate', 'eated', 'eaten', 'eats'),
      c('They ___ not come to the party.', 'did', 'do', 'does', 'were'),
      c('___ you see the movie?', 'Did', 'Do', 'Does', 'Are'),
      c('He ___ happy yesterday.', 'was', 'were', 'is', 'been'),
      c('We ___ in Pune last year.', 'lived', 'live', 'living', 'lives'),
      c('Past tense of "buy" is ___.', 'bought', 'buyed', 'brought', 'buys'),
      t('काल मी चित्रपट पाहिला.', 'I watched a movie yesterday.', 'watch', 'will'),
      t('त्याने मला फोन केला नाही.', 'He did not call me.', 'does', 'called'),
    ],
  },
  {
    id: 6, band: 'Pre-Intermediate', title: 'Future & Questions', titleMr: 'भविष्यकाळ आणि प्रश्न', icon: 'help-circle',
    items: [
      c('I ___ visit my aunt tomorrow.', 'will', 'did', 'was', 'am'),
      c('She ___ going to buy a phone.', 'is', 'are', 'am', 'will'),
      c('___ is your name?', 'What', 'Where', 'Who', 'Which'),
      c('___ do you live? (कुठे)', 'Where', 'What', 'When', 'Why'),
      c('___ are you late? (का)', 'Why', 'Who', 'Where', 'Which'),
      c('___ will the train arrive? (केव्हा)', 'When', 'Where', 'Who', 'Whose'),
      c('___ is that man? (कोण)', 'Who', 'What', 'Where', 'How'),
      c('___ much is this shirt? (किती किंमत)', 'How', 'What', 'Which', 'Who'),
      t('उद्या पाऊस पडेल.', 'It will rain tomorrow.', 'rains', 'did'),
      t('तू कुठे राहतोस?', 'Where do you live?', 'does', 'what'),
    ],
  },
  {
    id: 7, band: 'Intermediate', title: 'Prepositions & Phrases', titleMr: 'पूर्वसर्ग आणि वाक्प्रचार', icon: 'location',
    items: [
      c('The book is ___ the table.', 'on', 'in', 'at', 'to'),
      c('I wake up ___ 6 o\'clock.', 'at', 'on', 'in', 'by'),
      c('She was born ___ 1998.', 'in', 'on', 'at', 'from'),
      c('We have a meeting ___ Monday.', 'on', 'in', 'at', 'since'),
      c('He is good ___ maths.', 'at', 'in', 'on', 'for'),
      c('I am afraid ___ dogs.', 'of', 'from', 'with', 'at'),
      c('They walked ___ the bridge.', 'across', 'between', 'beside', 'among'),
      c('"Look forward to" चा अर्थ?', 'वाट पाहणे / उत्सुक असणे', 'पुढे पाहणे', 'मागे पाहणे', 'शोधणे'),
      t('माझी बॅग टेबलाखाली आहे.', 'My bag is under the table.', 'on', 'a'),
      t('मी रविवारी सकाळी उठतो.', 'I wake up in the morning on Sunday.', 'at', 'woke'),
    ],
  },
  {
    id: 8, band: 'Intermediate', title: 'Continuous & Perfect', titleMr: 'चालू आणि पूर्ण काळ', icon: 'sync',
    items: [
      c('She is ___ a book now.', 'reading', 'read', 'reads', 'reader'),
      c('They ___ playing football at the moment.', 'are', 'is', 'were', 'have'),
      c('I have ___ my homework.', 'finished', 'finish', 'finishing', 'finishes'),
      c('He has ___ in Mumbai for five years.', 'lived', 'live', 'living', 'lives'),
      c('I ___ never seen a tiger.', 'have', 'has', 'am', 'did'),
      c('She ___ already eaten lunch.', 'has', 'have', 'is', 'did'),
      c('It ___ raining since morning.', 'has been', 'have been', 'is', 'was been'),
      c('Choose the correct sentence.', 'He has gone to the market.', 'He have gone to the market.', 'He has go to the market.', 'He is gone to market yesterday.'),
      t('मी दोन तासांपासून अभ्यास करत आहे.', 'I have been studying for two hours.', 'am', 'study'),
      t('तिने अजून जेवण केलेले नाही.', 'She has not eaten yet.', 'did', 'eat'),
    ],
  },
  {
    id: 9, band: 'Upper-Intermediate', title: 'Modals & Conditionals', titleMr: 'modals आणि अटी', icon: 'git-branch',
    items: [
      c('You ___ wear a helmet. (सक्ती)', 'must', 'may', 'can', 'would'),
      c('___ I borrow your pen? (परवानगी)', 'May', 'Must', 'Will', 'Did'),
      c('You ___ see a doctor. (सल्ला)', 'should', 'must to', 'can to', 'would to'),
      c('If it rains, I ___ stay at home.', 'will', 'would', 'did', 'am'),
      c('If I ___ rich, I would buy a car.', 'were', 'am', 'will be', 'be'),
      c('If she studies hard, she ___ pass.', 'will', 'would', 'did', 'has'),
      c('He ___ swim when he was five.', 'could', 'can', 'must', 'shall'),
      c('I ___ rather walk than take a bus.', 'would', 'will', 'did', 'shall'),
      t('तुला जास्त पाणी प्यायला हवे.', 'You should drink more water.', 'must', 'drinks'),
      t('जर मला वेळ मिळाला तर मी येईन.', 'If I get time, I will come.', 'got', 'would'),
    ],
  },
  {
    id: 10, band: 'Advanced', title: 'Passive & Reported Speech', titleMr: 'कर्मणी प्रयोग आणि अप्रत्यक्ष कथन', icon: 'trophy',
    items: [
      c('The letter ___ written by Ravi.', 'was', 'is wrote', 'did', 'has'),
      c('English ___ spoken all over the world.', 'is', 'are', 'does', 'has'),
      c('The window ___ broken by the boy.', 'was', 'were', 'had', 'did'),
      c('The work will ___ finished tomorrow.', 'be', 'been', 'being', 'is'),
      c('He said, "I am tired." → He said that he ___ tired.', 'was', 'is', 'am', 'will be'),
      c('She said, "I will call you." → She said that she ___ call me.', 'would', 'will', 'shall', 'did'),
      c('Choose the correct sentence.', 'Neither of them is ready.', 'Neither of them are ready.', 'Neither of them were ready.', 'Neither of them be ready.'),
      c('Choose the correct sentence.', 'She suggested that we leave early.', 'She suggested us to leave early.', 'She suggested that we to leave early.', 'She suggested we leaving early.'),
      t('ही इमारत 1990 मध्ये बांधली गेली.', 'This building was built in 1990.', 'is', 'build'),
      t('त्याने मला विचारले की मी कुठे राहतो.', 'He asked me where I lived.', 'do', 'live'),
    ],
  },
];

export const getLevel = (id: number) => quizLevels.find((l) => l.id === id);

export interface LevelMeta {
  id: number;
  band: string;
  title: string;
  titleMr: string;
  icon: string;
}
const ICONS = ['star', 'book', 'chatbubbles', 'bulb', 'rocket', 'diamond'];
/** Meta for any level. Levels after the hand-written ones are generated, so the path never ends. */
export function getLevelMeta(id: number): LevelMeta {
  const l = getLevel(id);
  if (l) return l;
  const n = id - quizLevels.length;
  return {
    id,
    band: `Challenge Zone ${Math.ceil(n / 5)}`,
    title: `Challenge ${n}`,
    titleMr: 'शब्द, व्याकरण आणि वाक्ये',
    icon: ICONS[n % ICONS.length],
  };
}
export const levelType = (id: number) => `level-${id}` as const;
export const parseLevelType = (type: string): number | null => {
  const m = /^level-(\d+)$/.exec(type);
  return m ? Number(m[1]) : null;
};
