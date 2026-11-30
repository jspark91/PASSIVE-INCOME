/* eslint-disable @typescript-eslint/no-require-imports -- Same TypeScript loading approach as the booking harness. */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => module._compile(ts.transpileModule(
  readFileSync(filename, "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }
).outputText, filename);

const { localeOptions, resolveLocale, localeDirection, brandName, formatArtistName } = require("../src/lib/locale.ts");
const { expandedMessageKeys, getExpandedMessage } = require("../src/lib/messages-expanded.ts");
const { translate } = require("../src/lib/messages.ts");

test("regional browser preferences resolve to a supported locale", () => {
  for (const { value } of localeOptions) assert.equal(resolveLocale(value), value);
  const examples = {
    "hi-IN": "hi", "bn-BD": "bn", "ta-LK": "ta", "te-IN": "te", "pa-Guru-IN": "pa", "ur-PK": "ur",
    "zh-Hans-HK": "zh-CN", "zh-Hant": "zh-TW", "zh-MO": "zh-TW", "zh-SG": "zh-CN",
    "es-419": "es", "es-MX": "es", "fr-CA": "fr", "de-AT": "de", "pt-BR": "pt",
    "es;q=0,ko;q=0.3": "ko", "de;q=0.9,vi;q=1": "vi", "it-IT": "en"
  };
  for (const [header, locale] of Object.entries(examples)) assert.equal(resolveLocale(header), locale, header);
  assert.equal(resolveLocale("en-IN", undefined, "IN"), "en");
  assert.equal(resolveLocale("*", undefined, "IN"), "hi");
  assert.equal(resolveLocale("*", undefined, "BD"), "bn");
  assert.equal(resolveLocale("*", undefined, "PK"), "ur");
  assert.equal(resolveLocale("fr-FR", "ta", "FR"), "ta");
  assert.equal(resolveLocale("fr-FR", "unsupported", "FR"), "fr");
  assert.equal(localeDirection("ar"), "rtl");
  assert.equal(localeDirection("ur"), "rtl");
  assert.equal(localeDirection("hi"), "ltr");
});

test("new locales have translations for core navigation, gallery and booking copy", () => {
  const original = new Set(["en", "ko", "ja", "zh-CN", "zh-TW"]);
  assert.equal(new Set(expandedMessageKeys.map(key => key.toLowerCase())).size, expandedMessageKeys.length);
  for (const { value } of localeOptions) {
    if (original.has(value)) continue;
    for (const key of expandedMessageKeys) assert.ok(getExpandedMessage(value, key.toLowerCase())?.trim(), `${value}: ${key}`);
    assert.notEqual(translate(value, "Book by Instagram DM"), "Book by Instagram DM");
    assert.match(translate(value, "From $123"), /\$123/);
    assert.doesNotMatch(translate(value, "From $123"), /\{price\}/);
  }
  assert.equal(translate("es", "From $60"), "Desde $60");
  assert.equal(translate("ko", "From $60"), "$60부터");
  assert.equal(translate("ar", "An untranslated portfolio title"), "An untranslated portfolio title");
  assert.equal(translate("en", "Book by Instagram DM"), "Book by Instagram DM");
  assert.equal(brandName, "Ethnic House Seoul");
  assert.equal(formatArtistName("YOONSEUL"), "Yoonseul");
  assert.equal(formatArtistName("MIDO"), "MIDO");
});
