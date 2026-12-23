# Content contract

Each `content/<topic-id>.json` holds one topic: `{ "topic": Topic, "facts": Fact[], "questions": Question[] }`.
All wording is original (never copy handbook or question-bank text). Facts follow the
**3rd-edition handbook** ("Life in the United Kingdom: A Guide for New Residents"), because that is what is tested.

```ts
interface Topic {
  id: string; chapter: 1|2|3|4|5; order: number;   // order within chapter
  title: string; emoji: string;
  summary: string;                                 // one sentence
  story: string;                                   // 60-120 words: the narrative thread linking the facts
  lessons: { title: string; facts: string[] }[];   // 3-5 fact ids each; every fact in exactly one lesson
}
interface Fact {
  id: string;            // "<topic-id>.<slug>", stable for ever: progress is stored against it
  title: string;         // 2-6 words
  text: string;          // 1-2 short sentences; the testable fact, key words in **bold**
  hook: string;          // vivid image, association, word-play or cause-and-effect that makes it stick. Must be true or obviously a mnemonic
  emoji: string;         // one emoji that is a visual cue
  importance: 1|2|3;     // 3 = very commonly tested
  year?: number; yearEnd?: number;                 // negative = BC. Put on every dateable fact
  yearLabel?: string;                              // e.g. "c. 4000 BC", "1st century"
  place?: { name: string; lat: number; lon: number }; // put on every fact tied to a real spot
  contrast?: string;     // confusable set, see list below
  note?: string;         // only when reality has moved on from the handbook: what to answer and what is true now
}
interface Question {
  id: string;            // "<topic-id>.q<n>"
  facts: string[];       // 1+ fact ids tested (usually 1)
  type: "single"|"multi"|"tf"|"statement";
  stem: string; options: string[];
  answer: number[];      // indexes into options
  explain: string;       // 1-2 sentences: why right, and why the tempting wrong one is wrong
}
```

Question types mirror the real test: `single` = 4 options, 1 right; `multi` = 4 options, exactly 2 right, and the stem
says "Which TWO"; `tf` = options exactly ["True","False"]; `statement` = "Which of these statements is correct?" with 2 options.
Aim for 60% single, 15% multi, 15% tf, 10% statement. Distractors must be plausible, same category and similar length,
and unambiguously wrong. Vary the position of the right answer. Every fact has at least one question; importance-3 facts have two
from different angles (e.g. person→deed and deed→person). A stem must not give away its answer.

`contrast` sets: patron-saints, national-flowers, battles, monarchs, civil-war-side, inventors, scientists, authors, poets,
composers, artists, architects, sports-people, festivals, parliaments, courts, ages, voting-rights, wars, landmarks,
population, invaders, reformers, prime-ministers, explorers, emergency-money.

| Topic id | Ch | Order | Scope |
|---|---|---|---|
| values | 1 | 1 | Fundamental principles, responsibilities and freedoms, becoming a citizen, the test |
| uk-countries | 2 | 1 | Countries of the UK, Crown dependencies, overseas territories, capitals |
| early-britain | 3 | 1 | Stone Age, Bronze, Iron, Romans, Anglo-Saxons, Vikings, Norman conquest |
| middle-ages | 3 | 2 | 1066-1485: wars, Magna Carta, parliament, Black Death, language, Wars of the Roses |
| tudors-stuarts | 3 | 3 | 1485-1714: Reformation, Elizabeth I, Civil War, Restoration, Glorious Revolution |
| global-power | 3 | 4 | 1714-1901: Union, Enlightenment, industry, slavery, empire, Victorian age, votes |
| world-wars | 3 | 5 | 1901-1945 |
| since-1945 | 3 | 6 | 1945 on: welfare state, migration, 1960s, inventions, politics to date |
| uk-today | 4 | 1 | Population, languages, religion, currency, cities, patron saints |
| customs | 4 | 2 | Festivals, traditions, remembrance, bank holidays |
| sport | 4 | 3 | Sports, sporting heroes, venues, Olympics |
| arts | 4 | 4 | Music, theatre, art, architecture, design, literature, poetry |
| leisure-places | 4 | 5 | Food, film, comedy, TV/radio, pubs, gardening, pets, places of interest |
| democracy | 5 | 1 | Development of democracy, constitution, monarchy, parliament, PM, cabinet, devolution, elections, media |
| world-role | 5 | 2 | Commonwealth, UN, NATO, Council of Europe, EU |
| law | 5 | 3 | Law, police, courts, rights, equality, crime, tax, driving |
| community | 5 | 4 | Good neighbours, jury, volunteering, schools, charities, environment |
