// TITLE: Robots · Часть 2
// EYEBROW: Spotlight 9 · Robots · часть 2 из 2
// SUB: 10 слов и выражений из второй половины текста про роботов. Карточки и семь тренировок — каждая по всем словам.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "s9-robots-2" };
const P = [
  { id: "knowledge", phrase: "knowledge", ru: "знания", en: "what you know or have learnt" },
  { id: "intelligence", phrase: "robot intelligence", ru: "интеллект робота", en: "a robot's ability to think and learn" },
  { id: "reasoning", phrase: "the power of reasoning", ru: "способность рассуждать", en: "the ability to think logically" },
  { id: "worse", phrase: "worse still", ru: "хуже того", en: "you say this before something even worse" },
  { id: "seems", phrase: "it seems that", ru: "кажется, что", en: "you say this when something looks true" },
  { id: "never", phrase: "may never", ru: "может быть, никогда не", en: "it is possible that it will not happen at all" },
  { id: "workout", phrase: "work out", ru: "понять, разобраться, найти решение", en: "to find the answer to a problem" },
  { id: "researchers", phrase: "researchers", ru: "исследователи", en: "people who study something to learn new facts" },
  { id: "bestway", phrase: "the best way", ru: "лучший способ", en: "the method that works better than all others" },
  { id: "overcome", phrase: "overcome – overcame – overcome", ru: "преодолеть", en: "to deal with a problem successfully", say: "overcome, overcame, overcome" }
];
const DRILLS = [
  { type: "meaning", title: "Найди слово", short: "RU → EN", instr: "Прочитай по-русски и выбери, как это будет по-английски." },
  { type: "mcq", title: "Что это значит?", short: "EN → RU", instr: "Прочитай слово по-английски и выбери перевод.", items: AUTO.enru() },
  { type: "gaps", title: "Choose the word: the text", short: "Text", instr: "Это предложения из текста про роботов. Выбери слово, которое было в тексте.",
    items: [
      { id: "knowledge", t: "Scientists don't have the {{*knowledge|researchers|best way}} to give a robot intelligence." },
      { id: "intelligence", t: "They don't have the knowledge to give a robot {{*intelligence|researchers|worse still}} or the power of reasoning." },
      { id: "reasoning", t: "…to give a robot intelligence or {{*the power of reasoning|the best way|researchers}}." },
      { id: "worse", t: "{{*Worse still|The best way|Knowledge}}, it seems that they may never work it out." },
      { id: "seems", t: "Worse still, {{*it seems that|the best way|knowledge}} they may never work it out." },
      { id: "never", t: "It seems that they {{*may never|researchers|knowledge}} work it out." },
      { id: "workout", t: "It seems that they may never {{*work it out|overcome it out|knowledge it}}." },
      { id: "researchers", t: "{{*Researchers|Knowledge|Intelligence}} say that the best way to overcome this problem is to study the human brain." },
      { id: "bestway", t: "Researchers say that {{*the best way|worse still|it seems that}} to overcome this problem is to study the human brain." },
      { id: "overcome", t: "The best way to {{*overcome|knowledge|worse}} this problem is to study the human brain." }
    ] },
  { type: "mcq", title: "Guess the word", short: "Definitions", instr: "Прочитай объяснение по-английски и выбери слово.", items: AUTO.defn() },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Предложение верное или с ошибкой? Подумай и про текст, и про слова.",
    items: [
      { id: "knowledge", t: "Scientists already know how to give robots intelligence.", ok: false, fix: "They don't have the knowledge to give a robot intelligence." },
      { id: "researchers", t: "Researchers say we should study the human brain.", ok: true },
      { id: "never", t: "It seems that they may never work it out.", ok: true },
      { id: "reasoning", t: "Robots have the power of reasoning, just like people.", ok: false, fix: "Robots don't have the power of reasoning." },
      { id: "bestway", t: "The best way to learn English is to never practise.", ok: false, fix: "The best way to learn English is to practise every day." },
      { id: "overcome", t: "She overcomed her fear of the dark.", ok: false, fix: "She overcame her fear of the dark." },
      { id: "worse", t: "We missed the bus. Worse still, it started to rain.", ok: true },
      { id: "workout", t: "I can't work out the answer to this question.", ok: true },
      { id: "seems", t: "It seems that he is ill today.", ok: true },
      { id: "knowledge", t: "Knowledges is power.", ok: false, fix: "Knowledge is power." }
    ] },
  { type: "gaps", title: "Choose the word: new sentences", short: "Choose", instr: "Теперь те же слова в новых предложениях. Выбери подходящее.",
    items: [
      { id: "knowledge", t: "My grandad has great {{*knowledge|researchers|the best way}} of history." },
      { id: "intelligence", t: "Artificial {{*intelligence|knowledge|reasoning}} helps computers to think." },
      { id: "reasoning", t: "Robots don't have {{*the power of reasoning|the best way|researchers}} — they can't think like people." },
      { id: "worse", t: "We missed the bus. {{*Worse still|The best way|It seems that}}, it started to rain." },
      { id: "seems", t: "{{*It seems that|Worse still|The best way}} nobody is at home — the lights are off." },
      { id: "never", t: "If you don't study, you {{*may never|overcome|work out}} pass the exam." },
      { id: "workout", t: "I can't {{*work out|overcome|knowledge}} the answer to this question." },
      { id: "researchers", t: "{{*Researchers|Knowledge|Intelligence}} at the university are studying the human brain." },
      { id: "bestway", t: "{{*The best way|Worse still|It seems that}} to learn new words is to use them every day." },
      { id: "overcome", t: "She {{*overcame|worked out|may never}} her fear of the dark." }
    ] },
  { type: "order", title: "Собери предложение", short: "Collect", instr: "Нажимай на слова по порядку и собери предложение по-английски. Печатать не нужно.",
    items: [
      { id: "knowledge", q: "Знание — сила.", s: "Knowledge is power." },
      { id: "never", q: "Кажется, что они, может быть, никогда это не поймут.", s: "It seems that they may never work it out." },
      { id: "researchers", q: "Исследователи изучают человеческий мозг.", s: "Researchers study the human brain." },
      { id: "bestway", q: "Лучший способ — много читать.", s: "The best way is to read a lot." },
      { id: "worse", q: "Хуже того, пошёл дождь.", s: "Worse still, it started to rain." },
      { id: "overcome", q: "Мы можем преодолеть эту проблему.", s: "We can overcome this problem." },
      { id: "reasoning", q: "У роботов нет способности рассуждать.", s: "Robots don't have the power of reasoning." }
    ] }
];
