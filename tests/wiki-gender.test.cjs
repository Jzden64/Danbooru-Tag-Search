// Run with node --test tests/wiki-gender.test.cjs. Use the same code as the static site.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const html = readFileSync(join(__dirname, "..", "index.html"), "utf8");
const code = html.slice(html.indexOf("  function wikiGender("), html.indexOf("  function characterRecord("));
const wikiGender = Function(code + "return wikiGender;")();

const cases = {
  female: [
    "Character from [[Game]].\r\n\r\nHer full name is [b]A B[/b].",
    "The leader of a team. She guides them on their journey.",
    "Character from [[Series]]. The younger sister of [[B]].",
    "[[A (series)|A]]'s adoptive sister.",
    "She has [[red eyes]].\nh4. See also\nHe leads the party.",
    "A character.\n* [b]Gender[/b]: Female\n* Voiced by: [[Actor]]",
    "A character.\n* Pronouns: she/her",
    "Her name is A. She fights alongside him.",
    "The guide.\n* !post #123: He is a wizard.\nShe serves as a mentor."
  ],
  male: [
    "Character from [[Game]]. His signature weapon is [[Sword]].",
    "A new version where he wears a coat.",
    "A character. He frequently dresses as a girl.",
    "Father of [[B]].",
    "The younger brother of [[A]].",
    "A companion.\n* Sex: Male\n* Age: 24",
    "He is a wizard.\nh4#friends. Relationships\nShe is a ranger."
  ],
  other: [
    "They are non-binary.",
    "A genderless character.",
    "Gender: Agender"
  ],
  unknown: [
    "",
    "The player is of unspecified gender. She appears in the anime.",
    "Gender, appearance, and personality are unknown. He is sometimes drawn with a hat.",
    "(S)he leads the village.",
    "They can be either male or female.",
    "Gender: Female/Male",
    "Gender: Female\nGender: Male",
    "They use they/them pronouns.",
    "The deputy of [[B]], more competent than him and often helping him.",
    "A character. Her sister is also present.",
    "Her brother is a man.",
    "He wears black. She wears blue.",
    "A character. In fanart, she has red eyes.",
    "A character.\n* [[Different person]]: He is an adventurer.",
    "A character.\nh4. Family\nHer full name is A.",
    "A group of soldiers. He is their commander."
  ]
};
for (const [expected, bodies] of Object.entries(cases)) {
  for (const body of bodies) {
    test(expected + " — " + (body || "empty page"), () => {
      assert.equal(wikiGender({body}), expected);
    });
  }
}
test("missing or deleted Wiki page", () => {
  assert.equal(wikiGender(null), "unknown");
  assert.equal(wikiGender({body:"She is a mage.", is_deleted:true}), "unknown");
});
