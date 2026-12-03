// TITLE: Robots · Часть 1
// EYEBROW: Spotlight 9 · Robots · часть 1 из 2
// SUB: 13 слов и выражений из первой половины текста про роботов. Карточки и семь тренировок — каждая по всем словам.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "s9-robots-1" };
const P = [
  { id: "rockets", phrase: "rockets to the moon", ru: "ракеты на Луну", en: "space machines that fly to the moon" },
  { id: "things", phrase: "things", ru: "вещи", en: "objects; stuff" },
  { id: "reality", phrase: "a reality", ru: "реальность (стать реальностью)", en: "something that really exists now, not only in dreams" },
  { id: "household", phrase: "household", ru: "домашний, бытовой", en: "used in the home" },
  { id: "promised", phrase: "were promised", ru: "нам обещали (promise – обещать)", en: "someone said that we would get it", say: "were promised" },
  { id: "helpers", phrase: "robot helpers", ru: "роботы-помощники", en: "robots that help people at home" },
  { id: "ironing", phrase: "do the ironing", ru: "гладить бельё", en: "to make clothes smooth with a hot iron" },
  { id: "clean", phrase: "clean the house", ru: "убирать дом", en: "to make your home tidy and not dirty" },
  { id: "soon", phrase: "and so on", ru: "и так далее", en: "you say this after a list, when there are more things like it" },
  { id: "true", phrase: "it is true that", ru: "правда, что; это правда, что", g: "true", en: "you say this when you agree that something is a fact" },
  { id: "already", phrase: "already", ru: "уже", en: "before now; earlier than expected" },
  { id: "build", phrase: "build such a robot", ru: "построить такого робота (build – built)", en: "to make a robot like that", say: "build such a robot" },
  { id: "truth", phrase: "the truth is", ru: "правда в том, что; на самом деле", g: "true", en: "you say this before you tell what is really true" }
];
const DRILLS = [
  { type: "meaning", title: "Найди слово", short: "RU → EN", instr: "Прочитай по-русски и выбери, как это будет по-английски." },
  { type: "mcq", title: "Что это значит?", short: "EN → RU", instr: "Прочитай слово по-английски и выбери перевод.", items: AUTO.enru() },
  { type: "gaps", title: "Choose the word: the text", short: "Text", instr: "Это предложения из текста про роботов. Выбери слово, которое было в тексте.",
    items: [
      { id: "rockets", t: "Science fiction writers wrote about {{*rockets to the moon|the ironing|our robot helpers}}, nuclear power, the Internet and robots." },
      { id: "things", t: "All of these {{*things|already|and so on}} are now a reality." },
      { id: "reality", t: "All of these things are now {{*a reality|already|household}}." },
      { id: "household", t: "So where are these {{*household|already|reality}} robots we were promised?" },
      { id: "promised", t: "So where are these household robots we {{*were promised|already|the truth is}}?" },
      { id: "helpers", t: "Where are our {{*robot helpers|rockets to the moon|realities}} to do the ironing, cook dinner, walk the dog?" },
      { id: "ironing", t: "Where are our robot helpers to {{*do the ironing|do the reality|and so on}}, cook dinner, walk the dog?" },
      { id: "clean", t: "…cook dinner, walk the dog, {{*clean the house|do the reality|the truth is}} and so on?" },
      { id: "soon", t: "…walk the dog, clean the house {{*and so on|already|the truth is}}?" },
      { id: "true", t: "{{*It is true that|And so on|Already}} we have already got some robots." },
      { id: "already", t: "It is true that we have {{*already|household|and so on}} got some robots." },
      { id: "build", t: "Perhaps it is much more difficult in practice than in theory to {{*build such a robot|the truth is|and so on}}." },
      { id: "truth", t: "{{*The truth is|And so on|Already}} that for such a robot to exist it must be able to think." }
    ] },
  { type: "mcq", title: "Guess the word", short: "Definitions", instr: "Прочитай объяснение по-английски и выбери слово.", items: AUTO.defn() },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Предложение верное или с ошибкой? Подумай и про текст, и про слова.",
    items: [
      { id: "rockets", t: "Science fiction writers wrote about rockets to the moon and robots.", ok: true },
      { id: "reality", t: "None of these things are a reality today.", ok: false, fix: "Rockets to the moon, the Internet and robots are now a reality." },
      { id: "already", t: "We have already got some robots.", ok: true },
      { id: "build", t: "It is easy to build a robot that can think.", ok: false, fix: "It is much more difficult in practice than in theory to build such a robot." },
      { id: "helpers", t: "Today every home has robot helpers to do the ironing.", ok: false, fix: "We were promised robot helpers, but we still don't have them." },
      { id: "ironing", t: "My mum does the ironing on Sundays.", ok: true },
      { id: "already", t: "I have already finish my homework.", ok: false, fix: "I have already finished my homework." },
      { id: "promised", t: "We was promised a new computer.", ok: false, fix: "We were promised a new computer." },
      { id: "truth", t: "The truth is that I don't like coffee.", ok: true },
      { id: "household", t: "A fridge is a household machine.", ok: true }
    ] },
  { type: "gaps", title: "Choose the word: new sentences", short: "Choose", instr: "Теперь те же слова в новых предложениях. Выбери подходящее.",
    items: [
      { id: "rockets", t: "In the 1960s, people started to send {{*rockets to the moon|robot helpers|household}}." },
      { id: "things", t: "Put your {{*things|reality|already}} in the bag — we're leaving!" },
      { id: "reality", t: "My dream of visiting London became {{*a reality|already|household}} last summer." },
      { id: "household", t: "Robot vacuum cleaners are popular {{*household|already|reality}} robots." },
      { id: "promised", t: "We {{*were promised|already|and so on}} a trip to the zoo, but it never happened." },
      { id: "helpers", t: "In the future, {{*robot helpers|rockets to the moon|things}} will cook dinner for us." },
      { id: "ironing", t: "I hate {{*doing the ironing|the truth is|and so on}} — my shirts always look terrible." },
      { id: "clean", t: "Every Saturday we {{*clean the house|do the reality|already}} together." },
      { id: "soon", t: "I need eggs, milk, bread {{*and so on|already|the truth is}}." },
      { id: "true", t: "{{*It is true that|And so on|Already}} robots can't think like people." },
      { id: "already", t: "I've {{*already|household|and so on}} done my homework!" },
      { id: "build", t: "My brother wants to {{*build such a robot|clean the house|do the ironing}} — a robot that can play football." },
      { id: "truth", t: "{{*The truth is|And so on|Already}}, I forgot about your birthday. Sorry!" }
    ] },
  { type: "order", title: "Собери предложение", short: "Collect", instr: "Нажимай на слова по порядку и собери предложение по-английски. Печатать не нужно.",
    items: [
      { id: "promised", q: "Нам обещали роботов-помощников.", s: "We were promised robot helpers." },
      { id: "clean", q: "Я уже убрал дом.", s: "I have already cleaned the house." },
      { id: "truth", q: "Правда в том, что роботы не умеют думать.", s: "The truth is that robots can't think." },
      { id: "reality", q: "Все эти вещи стали реальностью.", s: "All these things are now a reality." },
      { id: "ironing", q: "Кто будет гладить бельё?", s: "Who will do the ironing?" },
      { id: "true", q: "Это правда, что у нас уже есть роботы.", s: "It is true that we already have robots." },
      { id: "build", q: "Трудно построить такого робота.", s: "It is difficult to build such a robot." }
    ] }
];
