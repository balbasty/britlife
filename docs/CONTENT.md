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
  hook?: string;          // vivid image, association, word-play or cause-and-effect that makes it stick. Must be true or obviously a mnemonic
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
  level: 1|2|3;          // 1 easy, 2 medium, 3 hard. Never shown while a question is being asked
  test?: true;           // kept for practice tests only, with an id of "<topic-id>.t<n>"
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
population, invaders, reformers, prime-ministers, explorers, emergency-money,
henry-wives, capitals, foods, world-bodies.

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

## Several places

`place` stays the main spot. When a fact names two or more real places, add `places`, listing **all** of them, main one first:
`places?: { name: string; lat: number; lon: number; match?: string }[]`. `match` is the exact words in `text` (without `**`)
that stand for the place, when they differ from `name`. The map shows every pin, and choosing a name highlights its pin.

## Pictures

Our own drawings, one SVG per fact, in the app's railway-poster style. They exist to be remembered, not to decorate.

```ts
image?: {
  file: string;       // "<fact id>.svg" in public/pictures/
  alt: string;        // what is visible, for someone who cannot see it, without naming the answer
  look: string;       // one short sentence decoding the picture: "Six rings for six wives, and a torn letter to Rome"
  quiz?: boolean;     // true if the picture alone is enough to work out which fact of its contrast set it is
};
cue?: string;         // 2-5 words that set this fact apart in its contrast set: "Six wives", "Nine days' queen"
```

- One idea per picture: exaggerate the single thing that separates it from its look-alikes. Then at most two supporting details.
- Encode the fact in things you can see and count (six rings, nine candles), never in written words, numbers, dates or names (one exception: the "R" plate, where the letter is the fact).
- `look` and the picture agree with the fact's `hook` wherever the hook is visual.
- People are stylised, faces plain, told apart by silhouette, dress, props and setting. No attempt at the likeness of living people.
- A picture may echo a very well-known painting or print (its pose, dress, composition, colours), redrawn in our style and still carrying the fact's own cue: Holbein's Henry VIII with six rings. Only when the original is widely recognised and the echo does not make two pictures more alike. Only works long out of copyright (artist dead 70 years or more); never modern photographs, film stills, album covers, stamps, coins or banknotes. Name the work in `look` only if it helps and you are sure of the artist.
- Nothing gory, no stereotypes; treat slavery, war dead and religion with respect.
- 4:3, viewBox "0 0 400 300", readable at 96px wide, own background so it works in light and dark. Under 12 KB.
- Plain static SVG: no script, style element, text, image, external reference, animation or event attribute.
- Every fact in a set of look-alikes gets a `cue`, unique within the set.
- Drawn by code: the kit is `scripts/pictures/kit.mjs` (its header shows how), one spec file per set in `scripts/pictures/sets/`. `node scripts/draw-pictures.mjs <set> --apply` writes the SVGs and the `image` and `cue` fields. Never edit an SVG by hand. Always look at the contact sheets from `scripts/pictures/sheet.mjs`.

## Levels, practice-test questions and tips

**Levels.** 1: most people living in the UK would get it without studying, or the options give it away. 2: needs the handbook,
but one clear association is enough. 3: an exact date, number or name, or options that are all easily confused. Judge the question
with its options, not the fact.

**Spare wrong answers.** A question may hold more wrong options than are shown: `single` and `multi` 4 to 8 options (4 shown),
`statement` 2 to 5 (2 shown). The right ones (1, 2 and 1 of them) are always shown and the wrong ones are drawn at random, so the same question comes out
differently each time. Every wrong option must therefore work with any other: no "all of the above", no two that mean the same,
none that is arguably right. Spares go at the end of `options`: saved answers refer to options by position, so existing ones keep theirs.

**Practice-test questions** (`test: true`) are never used in lessons, reviews or quizzes, so a test score shows knowledge and not
recognition. They ask from a different angle than the fact's other questions, in the plain wording of an exam, with no hint in the
stem and with spare wrong answers. They do not count towards the questions each fact must have.

**Tips** (`hook`) are optional. Keep one only when it is really good: a sound-alike, a pattern in the numbers, or an image that ties the
name to the answer. Leave it out when the fact is basic, or when the tip restates the fact, sets a scene or is a stretch. No tip is better than a weak one.

## Mix-up rounds

`content/mixups/<set>.json` holds the hand-written material for "Tell them apart", one file for each `contrast` set. Nothing is made by blanking out words.

```ts
interface MixUps { set: string; groups: { ask: string; items: { fact: string; label: string; clues: Clue[] }[] }[] }
type Clue = string | { text: string; fact: string };
```

- A **group** holds things of one kind that could all answer the same question, and `ask` is that question: "Which king or queen?", "Which battle?".
  Answers are drawn only from one group, so every group has at least 3 items (4 or more is better) of the same kind; 2 only where there are no more, such as the two Houses of Parliament. Split a set into groups where its
  facts are of different kinds, and leave out facts that fit no group.
- A **label** is the short name of the thing itself, not the fact's title: "Elizabeth I", not "Elizabeth's balance". Labels in a group are parallel in
  form and unique. Two facts about the same person or thing never sit in one group.
- Each item has 2 or 3 **clues**: one whole sentence each, up to about 90 characters, with no blank. Every clue
  - is true of this item and plainly false of every other in its group, going by the facts;
  - contains no word of any label in the group, nor a give-away form of one ("Scottish" where a label is "Scotland");
  - reads naturally with every label in the group: neutral openings ("This king", "It"), and no number, gender, or tense that only one could fit,
    unless that is the very thing to learn;
  - gives the thing worth remembering: what sets it apart from its look-alikes. No trivia and no hint about spelling;
  - is borne out by the card shown after the answer. That is the item's own `fact`, unless the clue names a better one:
    `{ "text": "A Scottish army rose up against his Prayer Book.", "fact": "<fact id>" }`. That fact may be from any topic and need not belong to the set.
