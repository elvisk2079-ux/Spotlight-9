// TITLE: Robots · Все слова
// EYEBROW: Spotlight 9 · Robots · повторение после двух частей
// SUB: Все 23 слов вперемешку. Сделай это, когда пройдёшь обе части — лучше на следующий день.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "s9-robots-all" };
const P = [
  {"id":"rockets","phrase":"rockets to the moon","ru":"ракеты на Луну","en":"space machines that fly to the moon"},
  {"id":"things","phrase":"things","ru":"вещи","en":"objects; stuff"},
  {"id":"reality","phrase":"a reality","ru":"реальность (стать реальностью)","en":"something that really exists now, not only in dreams"},
  {"id":"household","phrase":"household","ru":"домашний, бытовой","en":"used in the home"},
  {"id":"promised","phrase":"were promised","ru":"нам обещали (promise – обещать)","en":"someone said that we would get it","say":"were promised"},
  {"id":"helpers","phrase":"robot helpers","ru":"роботы-помощники","en":"robots that help people at home"},
  {"id":"ironing","phrase":"do the ironing","ru":"гладить бельё","en":"to make clothes smooth with a hot iron"},
  {"id":"clean","phrase":"clean the house","ru":"убирать дом","en":"to make your home tidy and not dirty"},
  {"id":"soon","phrase":"and so on","ru":"и так далее","en":"you say this after a list, when there are more things like it"},
  {"id":"true","phrase":"it is true that","ru":"правда, что; это правда, что","g":"true","en":"you say this when you agree that something is a fact"},
  {"id":"already","phrase":"already","ru":"уже","en":"before now; earlier than expected"},
  {"id":"build","phrase":"build such a robot","ru":"построить такого робота (build – built)","en":"to make a robot like that","say":"build such a robot"},
  {"id":"truth","phrase":"the truth is","ru":"правда в том, что; на самом деле","g":"true","en":"you say this before you tell what is really true"},
  {"id":"knowledge","phrase":"knowledge","ru":"знания","en":"what you know or have learnt"},
  {"id":"intelligence","phrase":"robot intelligence","ru":"интеллект робота","en":"a robot's ability to think and learn"},
  {"id":"reasoning","phrase":"the power of reasoning","ru":"способность рассуждать","en":"the ability to think logically"},
  {"id":"worse","phrase":"worse still","ru":"хуже того","en":"you say this before something even worse"},
  {"id":"seems","phrase":"it seems that","ru":"кажется, что","en":"you say this when something looks true"},
  {"id":"never","phrase":"may never","ru":"может быть, никогда не","en":"it is possible that it will not happen at all"},
  {"id":"workout","phrase":"work out","ru":"понять, разобраться, найти решение","en":"to find the answer to a problem"},
  {"id":"researchers","phrase":"researchers","ru":"исследователи","en":"people who study something to learn new facts"},
  {"id":"bestway","phrase":"the best way","ru":"лучший способ","en":"the method that works better than all others"},
  {"id":"overcome","phrase":"overcome – overcame – overcome","ru":"преодолеть","en":"to deal with a problem successfully","say":"overcome, overcame, overcome"}
];
const DRILLS = [
  { type: "meaning", title: "Найди слово", short: "RU → EN", instr: "Прочитай по-русски и выбери, как это будет по-английски." },
  { type: "mcq", title: "Что это значит?", short: "EN → RU", instr: "Прочитай слово по-английски и выбери перевод.", items: AUTO.enru() },
  { type: "gaps", title: "Choose the word: the text", short: "Text", instr: "Весь текст про роботов по порядку. Выбери слово, которое было в тексте.",
    items: [
      {"id":"rockets","t":"Science fiction writers wrote about {{*rockets to the moon|the ironing|our robot helpers}}, nuclear power, the Internet and robots."},
      {"id":"things","t":"All of these {{*things|already|and so on}} are now a reality."},
      {"id":"reality","t":"All of these things are now {{*a reality|already|household}}."},
      {"id":"household","t":"So where are these {{*household|already|reality}} robots we were promised?"},
      {"id":"promised","t":"So where are these household robots we {{*were promised|already|the truth is}}?"},
      {"id":"helpers","t":"Where are our {{*robot helpers|rockets to the moon|realities}} to do the ironing, cook dinner, walk the dog?"},
      {"id":"ironing","t":"Where are our robot helpers to {{*do the ironing|do the reality|and so on}}, cook dinner, walk the dog?"},
      {"id":"clean","t":"…cook dinner, walk the dog, {{*clean the house|do the reality|the truth is}} and so on?"},
      {"id":"soon","t":"…walk the dog, clean the house {{*and so on|already|the truth is}}?"},
      {"id":"true","t":"{{*It is true that|And so on|Already}} we have already got some robots."},
      {"id":"already","t":"It is true that we have {{*already|household|and so on}} got some robots."},
      {"id":"build","t":"Perhaps it is much more difficult in practice than in theory to {{*build such a robot|the truth is|and so on}}."},
      {"id":"truth","t":"{{*The truth is|And so on|Already}} that for such a robot to exist it must be able to think."},
      {"id":"knowledge","t":"Scientists don't have the {{*knowledge|researchers|best way}} to give a robot intelligence."},
      {"id":"intelligence","t":"They don't have the knowledge to give a robot {{*intelligence|researchers|worse still}} or the power of reasoning."},
      {"id":"reasoning","t":"…to give a robot intelligence or {{*the power of reasoning|the best way|researchers}}."},
      {"id":"worse","t":"{{*Worse still|The best way|Knowledge}}, it seems that they may never work it out."},
      {"id":"seems","t":"Worse still, {{*it seems that|the best way|knowledge}} they may never work it out."},
      {"id":"never","t":"It seems that they {{*may never|researchers|knowledge}} work it out."},
      {"id":"workout","t":"It seems that they may never {{*work it out|overcome it out|knowledge it}}."},
      {"id":"researchers","t":"{{*Researchers|Knowledge|Intelligence}} say that the best way to overcome this problem is to study the human brain."},
      {"id":"bestway","t":"Researchers say that {{*the best way|worse still|it seems that}} to overcome this problem is to study the human brain."},
      {"id":"overcome","t":"The best way to {{*overcome|knowledge|worse}} this problem is to study the human brain."}
    ] }
];
