const defaults = {
  default: [
    { rule: "p > f / _#", weight: 0.3 },
    { rule: "t > s / _#", weight: 0.2 },
    { rule: "k > x / _#", weight: 0.2 },
    { rule: "b > v / V_V", weight: 0.25 },
    { rule: "d > ð / V_V", weight: 0.25 },
    { rule: "g > ɣ / V_V", weight: 0.25 },
    { rule: "a > e / _", weight: 0.15 },
    { rule: "e > i / _", weight: 0.1 },
    { rule: "o > u / _", weight: 0.1 },
    { rule: "s > ʃ / _i", weight: 0.2 }
  ],
  lenition: [
    { rule: "p > f / _", weight: 0.35 },
    { rule: "t > s / _", weight: 0.35 },
    { rule: "k > x / _", weight: 0.35 },
    { rule: "b > v / _", weight: 0.3 },
    { rule: "d > ð / _", weight: 0.3 },
    { rule: "g > ɣ / _", weight: 0.3 },
    { rule: "s > h / _", weight: 0.25 }
  ],
  "vowel-shift": [
    { rule: "i > e / _", weight: 0.3 },
    { rule: "e > ɛ / _", weight: 0.3 },
    { rule: "a > ɑ / _", weight: 0.3 },
    { rule: "o > u / _", weight: 0.3 },
    { rule: "u > y / _", weight: 0.2 },
    { rule: "a > e / _#", weight: 0.15 }
  ]
};

const vowels = new Set([
  "i", "y", "ɨ", "ʉ", "ɯ", "u",
  "ɪ", "ʏ", "ʊ",
  "e", "ø", "ɘ", "ɵ", "ɤ", "o",
  "e̞", "ø̞", "ə", "ɤ̞", "o̞",
  "ɛ", "œ", "ɜ", "ɞ", "ʌ", "ɔ",
  "æ", "ɐ",
  "a", "ɶ", "ɑ", "ɒ"
]);

const consonants = new Set([
  "p", "b", "t", "d", "ʈ", "ɖ", "c", "ɟ", "k", "g", "ɡ", "q", "ɢ", "ʔ", "ʡ",
  "m", "ɱ", "n", "ɳ", "ɲ", "ŋ", "ɴ",
  "ʙ", "r", "ʀ",
  "ⱱ", "ɾ", "ɽ", "ɺ",
  "ɸ", "β", "f", "v", "θ", "ð", "s", "z", "ʃ", "ʒ", "ʂ", "ʐ", "ɕ", "ʑ", "ç", "ʝ", "x", "ɣ", "χ", "ʁ", "ħ", "ʕ", "h", "ɦ", "ɧ", "ʢ", "ʜ",
  "ɬ", "ɮ",
  "ʋ", "ɹ", "ɻ", "j", "ɰ", "ɥ", "ʍ", "w",
  "l", "ɭ", "ʎ", "ʟ", "ɫ",
  "ts", "dz", "tʃ", "dʒ", "tɕ", "dʑ", "t͡s", "d͡z", "t͡ʃ", "d͡ʒ", "t͡ɕ", "d͡ʑ",
  "ɓ", "ɗ", "ʄ", "ɠ", "ʛ",
  "pʼ", "tʼ", "kʼ", "qʼ", "sʼ", "ʃʼ", "t͡sʼ", "t͡ʃʼ",
  "ʘ", "ǀ", "ǃ", "ǂ", "ǁ"
]);

const vowelArray = [...vowels];
const consonantArray = [...consonants];

const vowelGroups = [
  ["i", "ɪ", "e", "e̞", "ɛ"],
  ["y", "ʏ", "ø", "ø̞", "œ"],
  ["ɨ", "ɘ", "ə", "ɜ"],
  ["ʉ", "ʊ", "ɵ", "ɞ"],
  ["ɯ", "ɤ", "ɤ̞", "ʌ"],
  ["u", "o", "o̞", "ɔ"],
  ["a", "æ", "ɐ", "ɑ", "ɒ", "ɶ"]
];

const consonantGroups = [
  ["p", "b", "ɸ", "β", "f", "v", "pʼ"],
  ["t", "d", "θ", "ð", "s", "z", "t͡s", "d͡z", "ts", "dz", "tʼ", "sʼ", "t͡sʼ"],
  ["ʈ", "ɖ", "ʂ", "ʐ", "ɽ", "ɭ"],
  ["c", "ɟ", "ç", "ʝ", "j", "ɲ", "ɕ", "ʑ", "tɕ", "dʑ", "t͡ɕ", "d͡ʑ"],
  ["k", "g", "ɡ", "x", "ɣ", "ŋ", "kʼ"],
  ["q", "ɢ", "χ", "ʁ", "ʀ", "ɴ", "qʼ"],
  ["ʔ", "h", "ɦ", "ʡ", "ʢ", "ħ", "ʕ", "ɧ", "ʜ"],
  ["m", "ɱ", "n", "ɳ", "ɲ", "ŋ", "ɴ"],
  ["l", "ɭ", "ʎ", "ʟ", "ɫ", "ɺ", "ɾ", "ɽ", "r", "ʀ", "ʙ", "ⱱ"],
  ["ʋ", "ɹ", "ɻ", "j", "ɰ", "ɥ", "ʍ", "w"],
  ["ɬ", "ɮ"],
  ["tʃ", "dʒ", "t͡ʃ", "d͡ʒ", "t͡ʃʼ", "ʃ", "ʒ", "ʃʼ"],
  ["ɓ", "ɗ", "ʄ", "ɠ", "ʛ"],
  ["ʘ", "ǀ", "ǃ", "ǂ", "ǁ"]
];

// Script-specific phoneme mappings
const scriptMappings = {
  "latin": {
    "p": "p", "b": "b", "t": "t", "d": "d", "k": "k", "g": "g", "ɡ": "g",
    "f": "f", "v": "v", "θ": "th", "ð": "dh", "s": "s", "z": "z",
    "ʃ": "sh", "ʒ": "zh", "h": "h", "m": "m", "n": "n", "ŋ": "ng",
    "l": "l", "r": "r", "w": "w", "j": "y", "ɹ": "r", "ɾ": "r",
    "x": "kh", "ɣ": "gh", "χ": "kh", "ʁ": "r", "ç": "h", "ʝ": "y",
    "β": "v", "ɸ": "f", "ʋ": "v", "ɰ": "w", "ʍ": "wh",
    "i": "i", "e": "e", "a": "a", "o": "o", "u": "u",
    "y": "u", "ø": "o", "œ": "o", "ɛ": "e", "ɔ": "o", "ɑ": "a",
    "ə": "e", "ɪ": "i", "ʊ": "u", "ʌ": "u", "æ": "a", "ɐ": "a",
    "ɨ": "i", "ʉ": "u", "ɯ": "u", "ɤ": "o", "ɒ": "o", "ɶ": "o",
    "t͡s": "ts", "d͡z": "dz", "t͡ʃ": "ch", "d͡ʒ": "j", "t͡ɕ": "ch", "d͡ʑ": "j",
    "ts": "ts", "dz": "dz", "tʃ": "ch", "dʒ": "j", "tɕ": "ch", "dʑ": "j",
    "ʔ": "", "ʡ": "", "ħ": "h", "ʕ": "a", "ɦ": "h",
    "ʰ": "h", "ʷ": "w", "ʲ": "j", "ˤ": "a", "̃": "", "̄": "", "̆": "", "̈": "", "̌": ""
  },
  "cyrillic": {
    "p": "п", "b": "б", "t": "т", "d": "д", "k": "к", "g": "г", "ɡ": "г",
    "f": "ф", "v": "в", "θ": "т", "ð": "д", "s": "с", "z": "з",
    "ʃ": "ш", "ʒ": "ж", "h": "х", "m": "м", "n": "н", "ŋ": "нг",
    "l": "л", "r": "р", "w": "в", "j": "й", "ɹ": "р", "ɾ": "р",
    "x": "х", "ɣ": "г", "χ": "х", "ʁ": "р", "ç": "х", "ʝ": "й",
    "β": "в", "ɸ": "ф", "ʋ": "в", "ɰ": "в", "ʍ": "вх",
    "i": "и", "e": "е", "a": "а", "o": "о", "u": "у",
    "y": "ы", "ø": "о", "œ": "ё", "ɛ": "е", "ɔ": "о", "ɑ": "а",
    "ə": "ы", "ɪ": "и", "ʊ": "у", "ʌ": "у", "æ": "а", "ɐ": "а",
    "ɨ": "ы", "ʉ": "у", "ɯ": "у", "ɤ": "о", "ɒ": "о", "ɶ": "ё",
    "t͡s": "ц", "d͡z": "дз", "t͡ʃ": "ч", "d͡ʒ": "дж", "t͡ɕ": "ч", "d͡ʑ": "дж",
    "ts": "ц", "dz": "дз", "tʃ": "ч", "dʒ": "дж", "tɕ": "ч", "dʑ": "дж",
    "ʔ": "", "ʡ": "", "ħ": "х", "ʕ": "а", "ɦ": "х"
  },
  "greek": {
    "p": "π", "b": "β", "t": "τ", "d": "δ", "k": "κ", "g": "γ", "ɡ": "γ",
    "f": "φ", "v": "β", "θ": "θ", "ð": "δ", "s": "σ", "z": "ζ",
    "ʃ": "σ", "ʒ": "ζ", "h": "η", "m": "μ", "n": "ν", "ŋ": "γν",
    "l": "λ", "r": "ρ", "w": "β", "j": "ι", "ɹ": "ρ", "ɾ": "ρ",
    "x": "χ", "ɣ": "γ", "χ": "χ", "ʁ": "ρ", "ç": "η", "ʝ": "ι",
    "β": "β", "ɸ": "φ", "ʋ": "β", "ɰ": "β", "ʍ": "φ",
    "i": "ι", "e": "ε", "a": "α", "o": "ο", "u": "υ",
    "y": "υ", "ø": "ο", "œ": "ω", "ɛ": "ε", "ɔ": "ο", "ɑ": "α",
    "ə": "ε", "ɪ": "ι", "ʊ": "υ", "ʌ": "υ", "æ": "α", "ɐ": "α",
    "ɨ": "ι", "ʉ": "υ", "ɯ": "υ", "ɤ": "ο", "ɒ": "ο", "ɶ": "ω",
    "t͡s": "τσ", "d͡z": "δζ", "t͡ʃ": "τσ", "d͡ʒ": "δζ", "t͡ɕ": "τσ", "d͡ʑ": "δζ",
    "ts": "τσ", "dz": "δζ", "tʃ": "τσ", "dʒ": "δζ", "tɕ": "τσ", "dʑ": "δζ",
    "ʔ": "", "ʡ": "", "ħ": "η", "ʕ": "α", "ɦ": "η"
  },
  "arabic": {
    "p": "پ", "b": "ب", "t": "ت", "d": "د", "k": "ك", "g": "غ", "ɡ": "غ",
    "f": "ف", "v": "ب", "θ": "ث", "ð": "ذ", "s": "س", "z": "ز",
    "ʃ": "ش", "ʒ": "ج", "h": "ه", "m": "م", "n": "ن", "ŋ": "ن",
    "l": "ل", "r": "ر", "w": "و", "j": "ي", "ɹ": "ر", "ɾ": "ر",
    "x": "خ", "ɣ": "غ", "χ": "خ", "ʁ": "ر", "ç": "ه", "ʝ": "ي",
    "β": "ب", "ɸ": "ف", "ʋ": "ب", "ɰ": "و", "ʍ": "ف",
    "i": "ي", "e": "ي", "a": "ا", "o": "و", "u": "و",
    "y": "ي", "ø": "و", "œ": "و", "ɛ": "ي", "ɔ": "و", "ɑ": "ا",
    "ə": "ا", "ɪ": "ي", "ʊ": "و", "ʌ": "و", "æ": "ا", "ɐ": "ا",
    "ɨ": "ي", "ʉ": "و", "ɯ": "و", "ɤ": "و", "ɒ": "و", "ɶ": "و",
    "t͡s": "تس", "d͡z": "دز", "t͡ʃ": "تش", "d͡ʒ": "دج", "t͡ɕ": "تش", "d͡ʑ": "دج",
    "ts": "تس", "dz": "دز", "tʃ": "تش", "dʒ": "دج", "tɕ": "تش", "dʑ": "دج",
    "ʔ": "ء", "ʡ": "ء", "ħ": "ح", "ʕ": "ع", "ɦ": "ه"
  },
  "hebrew": {
    "p": "פ", "b": "ב", "t": "ת", "d": "ד", "k": "כ", "g": "ג", "ɡ": "ג",
    "f": "פ", "v": "ב", "θ": "ת", "ð": "ד", "s": "ס", "z": "ז",
    "ʃ": "ש", "ʒ": "ז", "h": "ה", "m": "מ", "n": "נ", "ŋ": "נ",
    "l": "ל", "r": "ר", "w": "ו", "j": "י", "ɹ": "ר", "ɾ": "ר",
    "x": "כ", "ɣ": "ג", "χ": "כ", "ʁ": "ר", "ç": "ה", "ʝ": "י",
    "β": "ב", "ɸ": "פ", "ʋ": "ב", "ɰ": "ו", "ʍ": "פ",
    "i": "י", "e": "ה", "a": "א", "o": "ו", "u": "ו",
    "y": "י", "ø": "ו", "œ": "ו", "ɛ": "ה", "ɔ": "ו", "ɑ": "א",
    "ə": "א", "ɪ": "י", "ʊ": "ו", "ʌ": "ו", "æ": "א", "ɐ": "א",
    "ɨ": "י", "ʉ": "ו", "ɯ": "ו", "ɤ": "ו", "ɒ": "ו", "ɶ": "ו",
    "t͡s": "צ", "d͡z": "דז", "t͡ʃ": "ץ", "d͡ʒ": "דז", "t͡ɕ": "צ", "d͡ʑ": "דז",
    "ts": "צ", "dz": "דז", "tʃ": "ץ", "dʒ": "דז", "tɕ": "צ", "dʑ": "דז",
    "ʔ": "א", "ʡ": "א", "ħ": "ח", "ʕ": "ע", "ɦ": "ה"
  },
  "devanagari": {
    "p": "प", "b": "ब", "t": "त", "d": "द", "k": "क", "g": "ग", "ɡ": "ग",
    "f": "फ", "v": "व", "θ": "थ", "ð": "ध", "s": "स", "z": "ज",
    "ʃ": "श", "ʒ": "ज", "h": "ह", "m": "म", "n": "न", "ŋ": "ङ",
    "l": "ल", "r": "र", "w": "व", "j": "य", "ɹ": "र", "ɾ": "ड",
    "x": "ख", "ɣ": "ग", "χ": "ख", "ʁ": "र", "ç": "ह", "ʝ": "य",
    "β": "ब", "ɸ": "फ", "ʋ": "व", "ɰ": "व", "ʍ": "फ",
    "i": "ि", "e": "े", "a": "अ", "o": "ो", "u": "ु",
    "y": "ु", "ø": "ो", "œ": "ौ", "ɛ": "े", "ɔ": "ो", "ɑ": "आ",
    "ə": "अ", "ɪ": "ि", "ʊ": "ु", "ʌ": "ु", "æ": "ा", "ɐ": "अ",
    "ɨ": "ि", "ʉ": "ु", "ɯ": "ु", "ɤ": "ो", "ɒ": "ो", "ɶ": "ौ",
    "t͡s": "त्स", "d͡z": "द्ज", "t͡ʃ": "च", "d͡ʒ": "ज", "t͡ɕ": "च", "d͡ʑ": "ज",
    "ts": "त्स", "dz": "द्ज", "tʃ": "च", "dʒ": "ज", "tɕ": "च", "dʑ": "ज",
    "ʔ": "", "ʡ": "", "ħ": "ह", "ʕ": "आ", "ɦ": "ह"
  },
  "georgian": {
    "p": "პ", "b": "ბ", "t": "ტ", "d": "დ", "k": "კ", "g": "გ", "ɡ": "გ",
    "f": "ფ", "v": "ვ", "θ": "თ", "ð": "დ", "s": "ს", "z": "ზ",
    "ʃ": "შ", "ʒ": "ჟ", "h": "ჰ", "m": "მ", "n": "ნ", "ŋ": "ნ",
    "l": "ლ", "r": "რ", "w": "ვ", "j": "ი", "ɹ": "რ", "ɾ": "რ",
    "x": "ხ", "ɣ": "ღ", "χ": "ხ", "ʁ": "რ", "ç": "ჰ", "ʝ": "ი",
    "β": "ბ", "ɸ": "ფ", "ʋ": "ვ", "ɰ": "ვ", "ʍ": "ფ",
    "i": "ი", "e": "ე", "a": "ა", "o": "ო", "u": "უ",
    "y": "ი", "ø": "ო", "œ": "ე", "ɛ": "ე", "ɔ": "ო", "ɑ": "ა",
    "ə": "ა", "ɪ": "ი", "ʊ": "უ", "ʌ": "უ", "æ": "ა", "ɐ": "ა",
    "ɨ": "ი", "ʉ": "უ", "ɯ": "უ", "ɤ": "ო", "ɒ": "ო", "ɶ": "ე",
    "t͡s": "ც", "d͡z": "დზ", "t͡ʃ": "ჩ", "d͡ʒ": "ჯ", "t͡ɕ": "ჩ", "d͡ʑ": "ჯ",
    "ts": "ც", "dz": "დზ", "tʃ": "ჩ", "dʒ": "ჯ", "tɕ": "ჩ", "dʑ": "ჯ",
    "ʔ": "", "ʡ": "", "ħ": "ჰ", "ʕ": "ა", "ɦ": "ჰ"
  },
  "armenian": {
    "p": "պ", "b": "բ", "t": "տ", "d": "դ", "k": "կ", "g": "գ", "ɡ": "գ",
    "f": "փ", "v": "վ", "θ": "թ", "ð": "դ", "s": "ս", "z": "զ",
    "ʃ": "շ", "ʒ": "ժ", "h": "հ", "m": "մ", "n": "ն", "ŋ": "ն",
    "l": "լ", "r": "ր", "w": "վ", "j": "յ", "ɹ": "ր", "ɾ": "ր",
    "x": "խ", "ɣ": "ղ", "χ": "խ", "ʁ": "ր", "ç": "հ", "ʝ": "յ",
    "β": "բ", "ɸ": "փ", "ʋ": "վ", "ɰ": "վ", "ʍ": "փ",
    "i": "ի", "e": "ե", "a": "ա", "o": "ո", "u": "ու",
    "y": "ի", "ø": "ո", "œ": "ե", "ɛ": "ե", "ɔ": "ո", "ɑ": "ա",
    "ə": "ա", "ɪ": "ի", "ʊ": "ու", "ʌ": "ու", "æ": "ա", "ɐ": "ա",
    "ɨ": "ի", "ʉ": "ու", "ɯ": "ու", "ɤ": "ո", "ɒ": "ո", "ɶ": "ե",
    "t͡s": "ց", "d͡z": "դզ", "t͡ʃ": "չ", "d͡ʒ": "ջ", "t͡ɕ": "չ", "d͡ʑ": "ջ",
    "ts": "ց", "dz": "դզ", "tʃ": "չ", "dʒ": "ջ", "tɕ": "չ", "dʑ": "ջ",
    "ʔ": "", "ʡ": "", "ħ": "հ", "ʕ": "ա", "ɦ": "հ"
  },
  "thai": {
    "p": "พ", "b": "บ", "t": "ท", "d": "ด", "k": "ค", "g": "ก", "ɡ": "ก",
    "f": "ฟ", "v": "ว", "θ": "ท", "ð": "ด", "s": "ส", "z": "ซ",
    "ʃ": "ช", "ʒ": "ช", "h": "ห", "m": "ม", "n": "น", "ŋ": "ง",
    "l": "ล", "r": "ร", "w": "ว", "j": "ย", "ɹ": "ร", "ɾ": "ร",
    "x": "ค", "ɣ": "ก", "χ": "ค", "ʁ": "ร", "ç": "ห", "ʝ": "ย",
    "β": "บ", "ɸ": "พ", "ʋ": "ว", "ɰ": "ว", "ʍ": "พ",
    "i": "ิ", "e": "ี", "a": "ะ", "o": "อ", "u": "ุ",
    "y": "ิ", "ø": "ื", "œ": "ือ", "ɛ": "ี", "ɔ": "อ", "ɑ": "า",
    "ə": "ะ", "ɪ": "ิ", "ʊ": "ุ", "ʌ": "ั", "æ": "า", "ɐ": "ะ",
    "ɨ": "ิ", "ʉ": "ึ", "ɯ": "ู", "ɤ": "เ", "ɒ": "อ", "ɶ": "แ",
    "t͡s": "ตส", "d͡z": "ดส", "t͡ʃ": "ช", "d͡ʒ": "ช", "t͡ɕ": "ช", "d͡ʑ": "ช",
    "ts": "ตส", "dz": "ดส", "tʃ": "ช", "dʒ": "ช", "tɕ": "ช", "dʑ": "ช",
    "ʔ": "ห", "ʡ": "ห", "ħ": "ห", "ʕ": "า", "ɦ": "ห"
  },
  "korean": {
    "p": "ㅂ", "b": "ㅃ", "t": "ㅌ", "d": "ㄷ", "k": "ㄱ", "g": "ㄲ", "ɡ": "ㄲ",
    "f": "ㅍ", "v": "ㅂ", "θ": "ㅌ", "ð": "ㄷ", "s": "ㅅ", "z": "ㅆ",
    "ʃ": "ㅅ", "ʒ": "ㅆ", "h": "ㅎ", "m": "ㅁ", "n": "ㄴ", "ŋ": "ㅇ",
    "l": "ㄹ", "r": "ㄹ", "w": "ㅂ", "j": "ㅈ", "ɹ": "ㄹ", "ɾ": "ㄹ",
    "x": "ㅎ", "ɣ": "ㄲ", "χ": "ㅎ", "ʁ": "ㄹ", "ç": "ㅎ", "ʝ": "ㅈ",
    "β": "ㅂ", "ɸ": "ㅍ", "ʋ": "ㅂ", "ɰ": "ㅂ", "ʍ": "ㅍ",
    "i": "이", "e": "에", "a": "아", "o": "오", "u": "우",
    "y": "이", "ø": "외", "œ": "외", "ɛ": "에", "ɔ": "오", "ɑ": "아",
    "ə": "어", "ɪ": "이", "ʊ": "우", "ʌ": "어", "æ": "애", "ɐ": "어",
    "ɨ": "이", "ʉ": "우", "ɯ": "우", "ɤ": "오", "ɒ": "오", "ɶ": "외",
    "t͡s": "ㅊ", "d͡z": "ㅍ", "t͡ʃ": "ㅊ", "d͡ʒ": "ㅈ", "t͡ɕ": "ㅊ", "d͡ʑ": "ㅈ",
    "ts": "ㅊ", "dz": "ㅍ", "tʃ": "ㅊ", "dʒ": "ㅈ", "tɕ": "ㅊ", "dʑ": "ㅈ",
    "ʔ": "ㅎ", "ʡ": "ㅎ", "ħ": "ㅎ", "ʕ": "아", "ɦ": "ㅎ"
  },
  "hiragana": {
    "p": "ぱ", "b": "ば", "t": "た", "d": "だ", "k": "か", "g": "が", "ɡ": "が",
    "f": "ふ", "v": "ば", "θ": "た", "ð": "だ", "s": "さ", "z": "ざ",
    "ʃ": "しゃ", "ʒ": "じゃ", "h": "は", "m": "ま", "n": "な", "ŋ": "ん",
    "l": "ら", "r": "ら", "w": "わ", "j": "や", "ɹ": "ら", "ɾ": "ら",
    "x": "か", "ɣ": "が", "χ": "か", "ʁ": "ら", "ç": "は", "ʝ": "や",
    "β": "ば", "ɸ": "ふ", "ʋ": "ば", "ɰ": "わ", "ʍ": "ふ",
    "i": "い", "e": "え", "a": "あ", "o": "お", "u": "う",
    "y": "い", "ø": "お", "œ": "え", "ɛ": "え", "ɔ": "お", "ɑ": "あ",
    "ə": "あ", "ɪ": "い", "ʊ": "う", "ʌ": "う", "æ": "あ", "ɐ": "あ",
    "ɨ": "い", "ʉ": "う", "ɯ": "う", "ɤ": "お", "ɒ": "お", "ɶ": "え",
    "t͡s": "つ", "d͡z": "づ", "t͡ʃ": "ち", "d͡ʒ": "じ", "t͡ɕ": "ち", "d͡ʑ": "じ",
    "ts": "つ", "dz": "づ", "tʃ": "ち", "dʒ": "じ", "tɕ": "ち", "dʑ": "じ",
    "ʔ": "う", "ʡ": "う", "ħ": "は", "ʕ": "あ", "ɦ": "は"
  },
  "pinyin": {
    "p": "p", "b": "b", "t": "t", "d": "d", "k": "k", "g": "g", "ɡ": "g",
    "f": "f", "v": "w", "θ": "th", "ð": "dh", "s": "s", "z": "z",
    "ʃ": "x", "ʒ": "r", "h": "h", "m": "m", "n": "n", "ŋ": "ng",
    "l": "l", "r": "r", "w": "w", "j": "y", "ɹ": "r", "ɾ": "r",
    "x": "h", "ɣ": "g", "χ": "h", "ʁ": "r", "ç": "h", "ʝ": "y",
    "β": "b", "ɸ": "f", "ʋ": "w", "ɰ": "w", "ʍ": "wh",
    "i": "i", "e": "e", "a": "a", "o": "o", "u": "u",
    "y": "u", "ø": "o", "œ": "e", "ɛ": "e", "ɔ": "o", "ɑ": "a",
    "ə": "e", "ɪ": "i", "ʊ": "u", "ʌ": "u", "æ": "a", "ɐ": "a",
    "ɨ": "i", "ʉ": "u", "ɯ": "u", "ɤ": "e", "ɒ": "o", "ɶ": "o",
    "t͡s": "c", "d͡z": "z", "t͡ʃ": "ch", "d͡ʒ": "j", "t͡ɕ": "q", "d͡ʑ": "j",
    "ts": "c", "dz": "z", "tʃ": "ch", "dʒ": "j", "tɕ": "q", "dʑ": "j",
    "ʔ": "", "ʡ": "", "ħ": "h", "ʕ": "a", "ɦ": "h"
  },
  "elder_futhark": {
    "p": "ᚦ", "b": "ᚨ", "t": "ᛏ", "d": "ᛞ", "k": "ᚲ", "g": "ᚷ", "ɡ": "ᚷ",
    "f": "ᚠ", "v": "ᚠ", "θ": "ᚦ", "ð": "ᛞ", "s": "ᛋ", "z": "ᛋ",
    "ʃ": "ᛋ", "ʒ": "ᛋ", "h": "ᚻ", "m": "ᚦ", "n": "ᚾ", "ŋ": "ᚾ",
    "l": "ᛚ", "r": "ᚱ", "w": "ᚹ", "j": "ᛇ", "ɹ": "ᚱ", "ɾ": "ᚱ",
    "x": "ᚻ", "ɣ": "ᚷ", "χ": "ᚻ", "ʁ": "ᚱ", "ç": "ᚻ", "ʝ": "ᛇ",
    "β": "ᚨ", "ɸ": "ᚠ", "ʋ": "ᚹ", "ɰ": "ᚹ", "ʍ": "ᚠ",
    "i": "ᛁ", "e": "ᛖ", "a": "ᚨ", "o": "ᚩ", "u": "ᚢ",
    "y": "ᛁ", "ø": "ᚩ", "œ": "ᛖ", "ɛ": "ᛖ", "ɔ": "ᚩ", "ɑ": "ᚨ",
    "ə": "ᚨ", "ɪ": "ᛁ", "ʊ": "ᚢ", "ʌ": "ᚢ", "æ": "ᚨ", "ɐ": "ᚨ",
    "ɨ": "ᛁ", "ʉ": "ᚢ", "ɯ": "ᚢ", "ɤ": "ᚩ", "ɒ": "ᚩ", "ɶ": "ᛖ",
    "t͡s": "ᛋ", "d͡z": "ᛞ", "t͡ʃ": "ᛋ", "d͡ʒ": "ᛞ", "t͡ɕ": "ᛋ", "d͡ʑ": "ᛞ",
    "ts": "ᛋ", "dz": "ᛞ", "tʃ": "ᛋ", "dʒ": "ᛞ", "tɕ": "ᛋ", "dʑ": "ᛞ",
    "ʔ": "", "ʡ": "", "ħ": "ᚻ", "ʕ": "ᚨ", "ɦ": "ᚻ"
  },
  "younger_futhark": {
    "p": "ᚦ", "b": "ᛒ", "t": "ᛏ", "d": "ᛑ", "k": "ᚲ", "g": "ᚷ", "ɡ": "ᚷ",
    "f": "ᚠ", "v": "ᚠ", "θ": "ᚦ", "ð": "ᛑ", "s": "ᛋ", "z": "ᛋ",
    "ʃ": "ᛋ", "ʒ": "ᛋ", "h": "ᚼ", "m": "ᛘ", "n": "ᚾ", "ŋ": "ᚿ",
    "l": "ᛚ", "r": "ᚱ", "w": "ᚢ", "j": "ᛦ", "ɹ": "ᚱ", "ɾ": "ᚱ",
    "x": "ᚼ", "ɣ": "ᚷ", "χ": "ᚼ", "ʁ": "ᚱ", "ç": "ᚼ", "ʝ": "ᛦ",
    "β": "ᛒ", "ɸ": "ᚠ", "ʋ": "ᚢ", "ɰ": "ᚢ", "ʍ": "ᚠ",
    "i": "ᛁ", "e": "ᛖ", "a": "ᚨ", "o": "ᚩ", "u": "ᚢ",
    "y": "ᛁ", "ø": "ᚩ", "œ": "ᛖ", "ɛ": "ᛖ", "ɔ": "ᚩ", "ɑ": "ᚨ",
    "ə": "ᚨ", "ɪ": "ᛁ", "ʊ": "ᚢ", "ʌ": "ᚢ", "æ": "ᚨ", "ɐ": "ᚨ",
    "ɨ": "ᛁ", "ʉ": "ᚢ", "ɯ": "ᚢ", "ɤ": "ᚩ", "ɒ": "ᚩ", "ɶ": "ᛖ",
    "t͡s": "ᛋ", "d͡z": "ᛑ", "t͡ʃ": "ᛋ", "d͡ʒ": "ᛑ", "t͡ɕ": "ᛋ", "d͡ʑ": "ᛑ",
    "ts": "ᛋ", "dz": "ᛑ", "tʃ": "ᛋ", "dʒ": "ᛑ", "tɕ": "ᛋ", "dʑ": "ᛑ",
    "ʔ": "", "ʡ": "", "ħ": "ᚼ", "ʕ": "ᚨ", "ɦ": "ᚼ"
  },
  "gothic": {
    "p": "𐍀", "b": "𐌱", "t": "𐍄", "d": "𐌳", "k": "𐌺", "g": "𐌲", "ɡ": "𐌲",
    "f": "𐍆", "v": "𐌳", "θ": "𐌸", "ð": "𐌳", "s": "𐍃", "z": "𐍃",
    "ʃ": "𐍃", "ʒ": "𐍃", "h": "𐌷", "m": "𐌼", "n": "𐌽", "ŋ": "𐌽",
    "l": "𐌻", "r": "𐍂", "w": "𐌲", "j": "𐌾", "ɹ": "𐍂", "ɾ": "𐍂",
    "x": "𐌷", "ɣ": "𐌲", "χ": "𐌷", "ʁ": "𐍂", "ç": "𐌷", "ʝ": "𐌾",
    "β": "𐌱", "ɸ": "𐍆", "ʋ": "𐌲", "ɰ": "𐌲", "ʍ": "𐍆",
    "i": "𐌹", "e": "𐌴", "a": "𐌰", "o": "𐌿", "u": "𐌿",
    "y": "𐌹", "ø": "𐌿", "œ": "𐌴", "ɛ": "𐌴", "ɔ": "𐌿", "ɑ": "𐌰",
    "ə": "𐌰", "ɪ": "𐌹", "ʊ": "𐌿", "ʌ": "𐌿", "æ": "𐌰", "ɐ": "𐌰",
    "ɨ": "𐌹", "ʉ": "𐌿", "ɯ": "𐌿", "ɤ": "𐌿", "ɒ": "𐌿", "ɶ": "𐌴",
    "t͡s": "𐍃", "d͡z": "𐌳", "t͡ʃ": "𐍃", "d͡ʒ": "𐌳", "t͡ɕ": "𐍃", "d͡ʑ": "𐌳",
    "ts": "𐍃", "dz": "𐌳", "tʃ": "𐍃", "dʒ": "𐌳", "tɕ": "𐍃", "dʑ": "𐌳",
    "ʔ": "", "ʡ": "", "ħ": "𐌷", "ʕ": "𐌰", "ɦ": "𐌷"
  },
  "ogham": {
    "p": "᚛᚛", "b": "᚜", "t": "ᚈ", "d": "ᚃ", "k": "ᚊ", "g": "ᚌ", "ɡ": "ᚌ",
    "f": "ᚋ", "v": "ᚃ", "θ": "ᚈ", "ð": "ᚃ", "s": "ᚄ", "z": "ᚄ",
    "ʃ": "ᚄ", "ʒ": "ᚄ", "h": "ᚖ", "m": "ᚋ", "n": "ᚅ", "ŋ": "ᚅ",
    "l": "ᚂ", "r": "ᚏ", "w": "ᚋ", "j": "ᚈ", "ɹ": "ᚏ", "ɾ": "ᚏ",
    "x": "ᚖ", "ɣ": "ᚌ", "χ": "ᚖ", "ʁ": "ᚏ", "ç": "ᚖ", "ʝ": "ᚈ",
    "β": "᚜", "ɸ": "ᚋ", "ʋ": "ᚋ", "ɰ": "ᚋ", "ʍ": "ᚋ",
    "i": "ᚔ", "e": "ᚓ", "a": "ᚐ", "o": "ᚍ", "u": "ᚆ",
    "y": "ᚔ", "ø": "ᚍ", "œ": "ᚓ", "ɛ": "ᚓ", "ɔ": "ᚍ", "ɑ": "ᚐ",
    "ə": "ᚐ", "ɪ": "ᚔ", "ʊ": "ᚆ", "ʌ": "ᚆ", "æ": "ᚐ", "ɐ": "ᚐ",
    "ɨ": "ᚔ", "ʉ": "ᚆ", "ɯ": "ᚆ", "ɤ": "ᚍ", "ɒ": "ᚍ", "ɶ": "ᚓ",
    "t͡s": "ᚄ", "d͡z": "ᚃ", "t͡ʃ": "ᚄ", "d͡ʒ": "ᚃ", "t͡ɕ": "ᚄ", "d͡ʑ": "ᚃ",
    "ts": "ᚄ", "dz": "ᚃ", "tʃ": "ᚄ", "dʒ": "ᚃ", "tɕ": "ᚄ", "dʑ": "ᚃ",
    "ʔ": "", "ʡ": "", "ħ": "ᚖ", "ʕ": "ᚐ", "ɦ": "ᚖ"
  },
  "anglo_saxon": {
    "p": "ᛈ", "b": "ᛒ", "t": "ᛏ", "d": "ᛞ", "k": "ᚲ", "g": "ᚷ", "ɡ": "ᚷ",
    "f": "ᚠ", "v": "ᚠ", "θ": "ᚦ", "ð": "ᛞ", "s": "ᛋ", "z": "ᛋ",
    "ʃ": "ᛋ", "ʒ": "ᛋ", "h": "ᚻ", "m": "ᛗ", "n": "ᚾ", "ŋ": "ᛝ",
    "l": "ᛚ", "r": "ᚱ", "w": "ᚹ", "j": "ᛡ", "ɹ": "ᚱ", "ɾ": "ᚱ",
    "x": "ᚻ", "ɣ": "ᚷ", "χ": "ᚻ", "ʁ": "ᚱ", "ç": "ᚻ", "ʝ": "ᛡ",
    "β": "ᛒ", "ɸ": "ᚠ", "ʋ": "ᚹ", "ɰ": "ᚹ", "ʍ": "ᚠ",
    "i": "ᛁ", "e": "ᛖ", "a": "ᚨ", "o": "ᚩ", "u": "ᚢ",
    "y": "ᛁ", "ø": "ᚩ", "œ": "ᛖ", "ɛ": "ᛖ", "ɔ": "ᚩ", "ɑ": "ᚨ",
    "ə": "ᚨ", "ɪ": "ᛁ", "ʊ": "ᚢ", "ʌ": "ᚢ", "æ": "ᚨ", "ɐ": "ᚨ",
    "ɨ": "ᛁ", "ʉ": "ᚢ", "ɯ": "ᚢ", "ɤ": "ᚩ", "ɒ": "ᚩ", "ɶ": "ᛖ",
    "t͡s": "ᛋ", "d͡z": "ᛞ", "t͡ʃ": "ᛋ", "d͡ʒ": "ᛞ", "t͡ɕ": "ᛋ", "d͡ʑ": "ᛞ",
    "ts": "ᛋ", "dz": "ᛞ", "tʃ": "ᛋ", "dʒ": "ᛞ", "tɕ": "ᛋ", "dʑ": "ᛞ",
    "ʔ": "", "ʡ": "", "ħ": "ᚻ", "ʕ": "ᚨ", "ɦ": "ᚻ"
  },
  "coptic": {
    "p": "Ⲡ", "b": "Ⲃ", "t": "Ⲧ", "d": "Ⲇ", "k": "Ⲕ", "g": "Ⲅ", "ɡ": "Ⲅ",
    "f": "Ⲫ", "v": "Ⲃ", "θ": "Ⲑ", "ð": "Ⲇ", "s": "Ⲥ", "z": "Ⲣ",
    "ʃ": "Ⲥ", "ʒ": "Ⲣ", "h": "Ⲏ", "m": "Ⲙ", "n": "Ⲛ", "ŋ": "Ⲛ",
    "l": "Ⲗ", "r": "Ⲣ", "w": "Ⲟ", "j": "Ⲓ", "ɹ": "Ⲣ", "ɾ": "Ⲣ",
    "x": "Ⲭ", "ɣ": "Ⲅ", "χ": "Ⲭ", "ʁ": "Ⲣ", "ç": "Ⲏ", "ʝ": "Ⲓ",
    "β": "Ⲃ", "ɸ": "Ⲫ", "ʋ": "Ⲟ", "ɰ": "Ⲟ", "ʍ": "Ⲫ",
    "i": "Ⲓ", "e": "Ⲉ", "a": "Ⲁ", "o": "Ⲟ", "u": "Ⲟ",
    "y": "Ⲓ", "ø": "Ⲟ", "œ": "Ⲉ", "ɛ": "Ⲉ", "ɔ": "Ⲟ", "ɑ": "Ⲁ",
    "ə": "Ⲁ", "ɪ": "Ⲓ", "ʊ": "Ⲟ", "ʌ": "Ⲟ", "æ": "Ⲁ", "ɐ": "Ⲁ",
    "ɨ": "Ⲓ", "ʉ": "Ⲟ", "ɯ": "Ⲟ", "ɤ": "Ⲟ", "ɒ": "Ⲟ", "ɶ": "Ⲉ",
    "t͡s": "Ⲧ", "d͡z": "Ⲇ", "t͡ʃ": "Ⲧ", "d͡ʒ": "Ⲇ", "t͡ɕ": "Ⲧ", "d͡ʑ": "Ⲇ",
    "ts": "Ⲧ", "dz": "Ⲇ", "tʃ": "Ⲧ", "dʒ": "Ⲇ", "tɕ": "Ⲧ", "dʑ": "Ⲇ",
    "ʔ": "", "ʡ": "", "ħ": "Ⲏ", "ʕ": "Ⲁ", "ɦ": "Ⲏ"
  },
  "ipa": {
    // Return IPA as-is for all phonemes
  }
};

let currentScript = "latin";

function setCurrentScript(script) {
  if (scriptMappings.hasOwnProperty(script)) {
    currentScript = script;
  }
}

function buildNeighborMap(groups) {
  const map = new Map();
  groups.forEach((group) => {
    group.forEach((phone) => {
      const neighbors = group.filter((item) => item !== phone);
      map.set(phone, neighbors);
    });
  });
  return map;
}

const vowelNeighbors = buildNeighborMap(vowelGroups);
const consonantNeighbors = buildNeighborMap(consonantGroups);

let wordIdCounter = 1;
let availableGenders = ["masculine", "feminine", "neuter", "animate", "inanimate"];

function getAvailableGenders() {
  return availableGenders;
}

const tieBarCombos = [
  "t͡s", "d͡z", "t͡ʃ", "d͡ʒ", "t͡ɕ", "d͡ʑ", "t͜s", "d͜z", "t͜ʃ", "d͜ʒ",
  "ts", "dz", "tʃ", "dʒ", "tɕ", "dʑ"
];

const diacritics = new Set([
  "\u0300", "\u0301", "\u0302", "\u0303", "\u0304", "\u0305", "\u0306", "\u0307",
  "\u0308", "\u0309", "\u030A", "\u030B", "\u030C", "\u030D", "\u030E", "\u030F",
  "\u0310", "\u0311", "\u0312", "\u0313", "\u0314", "\u0315", "\u0316", "\u0317",
  "\u0318", "\u0319", "\u031A", "\u031B", "\u031C", "\u031D", "\u031E", "\u031F",
  "\u0320", "\u0321", "\u0322", "\u0323", "\u0324", "\u0325", "\u0326", "\u0327",
  "\u0328", "\u0329", "\u032A", "\u032B", "\u032C", "\u032D", "\u032E", "\u032F",
  "\u0330", "\u0331", "\u0332", "\u0333", "\u0334", "\u0335", "\u0336", "\u0337",
  "\u0338", "\u0339", "\u033A", "\u033B", "\u033C", "\u033D", "\u033E", "\u033F",
  "\u035C", "\u0361",
  "ː", "ˑ", "̆",
  "ʰ", "ʱ", "ʲ", "ʳ", "ʴ", "ʵ", "ʶ", "ʷ", "ʸ", "ˀ", "ˁ",
  "ˀ", "ˁ", "˂", "˃", "˄", "˅", "ˆ", "ˇ", "ˈ", "ˉ", "ˊ", "ˋ", "ˌ", "ˍ", "ˎ", "ˏ",
  "ː", "ˑ", "˒", "˓", "˔", "˕", "˖", "˗", "˘", "˙", "˚", "˛", "˜", "˝", "˞", "˟"
]);

const suprasegmentals = new Set(["ˈ", "ˌ", ".", "|", "‖"]);

function stripDiacritics(phone) {
  return Array.from(phone).filter((char) => !diacritics.has(char)).join("");
}

function getDiacritics(phone) {
  return Array.from(phone).filter((char) => diacritics.has(char)).join("");
}

function parseCustomRules(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({
      rule: line,
      weight: 0.3
    }));
}

function tokenizeIPA(pron) {
  const result = [];
  let i = 0;
  while (i < pron.length) {
    let matched = false;
    for (const combo of tieBarCombos) {
      if (pron.slice(i, i + combo.length) === combo) {
        result.push(combo);
        i += combo.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      let char = pron[i];
      let j = i + 1;
      while (j < pron.length && diacritics.has(pron[j])) {
        char += pron[j];
        j += 1;
      }
      if (!suprasegmentals.has(char)) {
        result.push(char);
      }
      i = j;
    }
  }
  return result;
}

function parseMeanings(meaningStr, word) {
  if (!meaningStr) return [word];
  return meaningStr.split(",").map((m) => m.trim()).filter(Boolean);
}

function parseWordLines(text) {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  
  const parsed = lines.map((line) => {
    const parts = line.split("|").map((part) => part.trim());
    const word = parts[0];
    const pron = parts[1];
    const lemmaWord = parts[2];
    if (!word || !pron || !lemmaWord) return null;
    
    const phones = pron.includes(" ") ? pron.split(/\s+/) : tokenizeIPA(pron);
    
    return {
      id: `w${wordIdCounter++}`,
      word,
      lemmaWord,
      meanings: parseMeanings(parts[3], word),
      pos: parts[4] || "",
      inflectionType: parts[5] || "base",
      gender: parts[6] || "",
      layer: parts[7] || "neutral",
      isLemma: false,
      lemmaId: null,
      phones,
      pronunciations: [phones],
      inflections: {},
      inflectionSpellings: {},
      variants: [],
      history: [],
      events: []
    };
  }).filter(Boolean);
  
  const lemmaWordSeen = new Set();
  parsed.forEach((entry) => {
    if (!lemmaWordSeen.has(entry.lemmaWord)) {
      entry.isLemma = true;
      lemmaWordSeen.add(entry.lemmaWord);
    }
  });
  
  const lemmaMap = new Map();
  parsed.forEach((entry) => {
    if (entry.isLemma) {
      lemmaMap.set(entry.lemmaWord, entry);
    }
  });
  
  parsed.forEach((entry) => {
    if (!entry.isLemma) {
      const lemma = lemmaMap.get(entry.lemmaWord);
      if (lemma) {
        entry.lemmaId = lemma.id;
        lemma.variants.push(entry.id);
      }
    }
  });
  
  return parsed;
}

function selectRuleSet() {
  const selection = document.getElementById("rules").value;
  if (selection === "custom") {
    return parseCustomRules(document.getElementById("customRules").value);
  }
  return defaults[selection] || defaults.default;
}

function randomFrom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function chooseClosePhone(phone, array, neighbors) {
  const possibleNeighbors = neighbors.get(phone);
  if (!possibleNeighbors || possibleNeighbors.length === 0) {
    return randomFrom(array);
  }
  return randomFrom(possibleNeighbors);
}

function applyMinorShift(phones) {
  const updated = [...phones];
  const vowelIndexes = updated
    .map((phone, index) => {
      const base = stripDiacritics(phone);
      return (vowels.has(phone) || vowels.has(base)) ? index : -1;
    })
    .filter((index) => index >= 0);
  const consonantIndexes = updated
    .map((phone, index) => {
      const base = stripDiacritics(phone);
      return (consonants.has(phone) || consonants.has(base)) ? index : -1;
    })
    .filter((index) => index >= 0);

  if (vowelIndexes.length) {
    const target = randomFrom(vowelIndexes);
    const base = stripDiacritics(updated[target]);
    const diacriticsPart = Math.random() < 0.3 ? "" : getDiacritics(updated[target]);
    const key = vowels.has(base) ? base : updated[target];
    const replacement = chooseClosePhone(key, vowelArray, vowelNeighbors);
    updated[target] = replacement ? replacement + diacriticsPart : updated[target];
    return updated;
  }

  if (consonantIndexes.length) {
    const target = randomFrom(consonantIndexes);
    const base = stripDiacritics(updated[target]);
    const diacriticsPart = Math.random() < 0.3 ? "" : getDiacritics(updated[target]);
    const key = consonants.has(base) ? base : updated[target];
    const replacement = chooseClosePhone(key, consonantArray, consonantNeighbors);
    updated[target] = replacement ? replacement + diacriticsPart : updated[target];
  }

  return updated;
}

function applyRuleToInflections(inflections, rule) {
  const updated = {};
  Object.entries(inflections).forEach(([key, value]) => {
    const transformed = applyRuleToWord(value, rule);
    updated[key] = transformed;
  });
  return updated;
}

function weightedRules(rules) {
  const expanded = [];
  rules.forEach((rule) => {
    const count = Math.max(1, Math.round(rule.weight * 10));
    for (let i = 0; i < count; i += 1) {
      expanded.push(rule);
    }
  });
  return expanded;
}

function phonesToSpelling(phones) {
  if (currentScript === "ipa") {
    return phones.join("");
  }

  const scriptMap = scriptMappings[currentScript] || scriptMappings["latin"];
  const raw = phones
    .map((phone) => {
      // First check for multi-character phoneme combinations
      if (scriptMap[phone]) {
        return scriptMap[phone];
      }
      // Then check base form without diacritics
      const base = stripDiacritics(phone);
      if (scriptMap[base]) {
        return scriptMap[base];
      }
      // Fallback: use first character of phone or base
      return base.charAt(0) || phone.charAt(0);
    })
    .join("");

  const needsCleaning = currentScript === "latin" || currentScript === "pinyin";
  return needsCleaning ? cleanSpelling(raw) : raw;
}

function getWordSpelling(entry) {
  // Always generate spelling from pronunciation, not stored word
  return phonesToSpelling(entry.phones);
}

function evolveSpelling(word, oldPhones, newPhones) {
  if (oldPhones.length === newPhones.length) {
    for (let i = 0; i < oldPhones.length; i++) {
      if (oldPhones[i] !== newPhones[i]) {
        const oldBase = stripDiacritics(oldPhones[i]);
        const newBase = stripDiacritics(newPhones[i]);
        const oldChar = phonesToSpelling([oldPhones[i]]);
        const newChar = phonesToSpelling([newPhones[i]]);
        
        const regex = new RegExp(oldChar, "i");
        if (regex.test(word)) {
          return word.replace(regex, newChar);
        }
      }
    }
  }
  
  if (newPhones.length < oldPhones.length && word.length > 2) {
    return word.slice(0, -1);
  }
  if (newPhones.length > oldPhones.length && word.length < 10) {
    const addedPhone = newPhones[newPhones.length - 1];
    const char = phonesToSpelling([addedPhone]);
    return word + char;
  }
  
  return word;
}

function updateInflectionSpellings(entry) {
  if (!entry.inflections) return;
  if (!entry.inflectionSpellings) entry.inflectionSpellings = {};

  Object.entries(entry.inflections).forEach(([key, value]) => {
    const phones = Array.isArray(value) ? value : (value.phones ?? []);
    entry.inflectionSpellings[key] = phonesToSpelling(phones);
  });
}

function cleanSpelling(word) {
  if (!word || word.length < 2) return word;
  
  const spellingVowels = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'A', 'E', 'I', 'O', 'U', 'Y']);
  const spellingConsonants = new Set(['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'z', 'B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Z']);
  
  let cleaned = word;
  
  // Remove 3+ repeated letters (keep max 2)
  cleaned = cleaned.replace(/(.)\1{2,}/g, '$1$1');
  
  // Break up 3+ consonants in a row
  for (let i = 0; i < cleaned.length - 2; i++) {
    const char1 = cleaned[i];
    const char2 = cleaned[i + 1];
    const char3 = cleaned[i + 2];
    
    if (spellingConsonants.has(char1) && spellingConsonants.has(char2) && spellingConsonants.has(char3)) {
      const insertPos = Math.random() < 0.5 ? i + 1 : i + 2;
      const vowel = randomFrom(['e', 'a', 'i']);
      cleaned = cleaned.slice(0, insertPos) + vowel + cleaned.slice(insertPos);
      i += 1;
    }
  }
  
  // Break up 3+ vowels in a row (less aggressive)
  for (let i = 0; i < cleaned.length - 2; i++) {
    const char1 = cleaned[i];
    const char2 = cleaned[i + 1];
    const char3 = cleaned[i + 2];
    
    if (spellingVowels.has(char1) && spellingVowels.has(char2) && spellingVowels.has(char3)) {
      if (Math.random() < 0.6 && cleaned.length > 3) {
        cleaned = cleaned.slice(0, i + 1) + cleaned.slice(i + 2);
      } else {
        const consonant = randomFrom(['n', 'r', 'l']);
        cleaned = cleaned.slice(0, i + 2) + consonant + cleaned.slice(i + 2);
        i += 1;
      }
    }
  }
  
  return cleaned;
}

function evolveGender(gender, availableGenders) {
  if (!gender) return "";
  if (Math.random() < 0.05 && availableGenders.length > 1) {
    const genderList = availableGenders.filter((g) => g !== gender);
    return randomFrom(genderList);
  }
  return gender;
}

function evolvePronunciations(pronunciations, rule) {
  return pronunciations.map((phones) => {
    const ruleResult = applyRuleToWord(phones, rule);
    let updated = ruleResult.phones;
    if (!ruleResult.applied && Math.random() < 0.1) {
      updated = applyMinorShift(updated);
    }
    return cleanPhonotactics(updated);
  });
}

function maybeAddPronunciation(entry) {
  if (entry.pronunciations.length >= 3) return;
  if (Math.random() < 0.05) {
    const variant = cleanPhonotactics(applyMinorShift(entry.phones));
    entry.pronunciations.push(variant);
    entry.events.push({ event: "New pronunciation variant", generation: -1 });
  }
}

function meaningsOverlap(a, b) {
  return a.meanings.some((meaning) => b.meanings.includes(meaning));
}

function applyInfluence(source, target) {
  if (!source.phones.length || !target.phones.length) return;
  const limit = Math.min(source.phones.length, target.phones.length);
  if (limit === 0) return;
  const index = Math.floor(Math.random() * limit);
  const sourcePhone = source.phones[index];
  const base = stripDiacritics(sourcePhone);
  const isVowel = vowels.has(base) || vowels.has(sourcePhone);
  const replacement = isVowel
    ? chooseClosePhone(base || sourcePhone, vowelArray, vowelNeighbors)
    : chooseClosePhone(base || sourcePhone, consonantArray, consonantNeighbors);
  if (!replacement) return;
  target.phones[index] = replacement;
  target.pronunciations[0] = target.phones;
}

function influenceWords(state) {
  if (state.length < 2) return;
  const attempts = Math.max(1, Math.floor(state.length * 0.25));
  for (let i = 0; i < attempts; i += 1) {
    const source = randomFrom(state);
    const target = randomFrom(state);
    if (!source || !target || source.id === target.id) continue;
    if (meaningsOverlap(source, target)) continue;
    if (Math.random() < 0.15) {
      applyInfluence(source, target);
      target.events.push({ event: `Influenced by ${source.word}`, generation: -1 });
    }
  }
}

function addHistory(entry, note = "") {
  entry.history.push({
    phones: entry.phones.join(" "),
    pronunciations: entry.pronunciations.map((pron) => pron.join(" ")),
    meanings: [...entry.meanings],
    inflections: { ...entry.inflections },
    note
  });
}

function phoneDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[a.length][b.length];
}

function phoneSimilarity(a, b) {
  const maxLen = Math.max(a.length, b.length, 1);
  const distance = phoneDistance(a, b);
  return 1 - distance / maxLen;
}

function cleanPhonotactics(phones) {
  const updated = [...phones];
  for (let i = updated.length - 1; i > 0; i -= 1) {
    const curr = stripDiacritics(updated[i]);
    const prev = stripDiacritics(updated[i - 1]);
    if (consonants.has(curr) && consonants.has(prev)) {
      if (Math.random() < 0.5) {
        updated.splice(i, 1);
      } else {
        updated[i] = randomFrom(vowelArray);
      }
    }
  }
  return updated;
}

function getOrParseRules(rules) {
  if (!rules) return defaults.default;
  if (typeof rules === "string") {
    return parseCustomRules(rules);
  }
  return rules;
}

function applyRuleToWord(phones, rule) {
  const matches = rule.rule.match(/(\S+)\s*>\s*(\S+)\s*\/\s*(.+)/);
  if (!matches) {
    return { phones, applied: false };
  }

  const [, source, target, envStr] = matches;
  const parts = envStr.split("_");
  if (parts.length < 1 || parts.length > 2) {
    return { phones, applied: false };
  }

  const env = {
    before: parts[0].trim(),
    after: parts[1] ? parts[1].trim() : ""
  };

  let updated = [...phones];
  let applied = false;

  for (let i = 0; i < updated.length; i += 1) {
    if (stripDiacritics(updated[i]) === stripDiacritics(source)) {
      let match = true;

      if (env.before) {
        if (env.before === "#") {
          match = i === 0;
        } else {
          const before = stripDiacritics(updated[i - 1] || "");
          const targetBefore = stripDiacritics(env.before);
          if (targetBefore === "V") {
            match = i > 0 && (vowels.has(before) || vowels.has(updated[i - 1]));
          } else if (targetBefore === "C") {
            match = i > 0 && (consonants.has(before) || consonants.has(updated[i - 1]));
          } else {
            match = before === targetBefore;
          }
        }
      }

      if (match && env.after) {
        if (env.after === "#") {
          match = i === updated.length - 1;
        } else {
          const after = stripDiacritics(updated[i + 1] || "");
          const targetAfter = stripDiacritics(env.after);
          if (targetAfter === "V") {
            match = i < updated.length - 1 && (vowels.has(after) || vowels.has(updated[i + 1]));
          } else if (targetAfter === "C") {
            match = i < updated.length - 1 && (consonants.has(after) || consonants.has(updated[i + 1]));
          } else {
            match = after === targetAfter;
          }
        }
      }

      if (match) {
        updated[i] = target;
        applied = true;
        break;
      }
    }
  }

  return { phones: updated, applied };
}

function splitEntry(entry, generation) {
  if (entry.meanings.length <= 1) {
    return [entry];
  }

  const firstMeanings = [entry.meanings[0]];
  const secondMeanings = entry.meanings.slice(1);

  const first = {
    ...entry,
    id: `w${wordIdCounter++}`,
    word: entry.word,
    meanings: firstMeanings,
    isLemma: true,
    lemmaWord: entry.lemmaWord || entry.word,
    variants: [],
    events: [...entry.events, { event: "Split from polysemy", generation: -1 }],
    history: [...entry.history]
  };

  const second = {
    ...entry,
    id: `w${wordIdCounter++}`,
    word: entry.word,
    meanings: secondMeanings,
    phones: applyMinorShift(entry.phones),
    isLemma: false,
    lemmaId: first.id,
    lemmaWord: entry.lemmaWord || entry.word,
    inflections: Object.fromEntries(
      Object.entries(entry.inflections).map(([key, value]) => [key, applyMinorShift(value)])
    ),
    events: [...entry.events, { event: "Split from polysemy", generation: -1 }],
    history: [...entry.history]
  };
  
  first.variants.push(second.id);

  return [first, second];
}

function mergeEntries(a, b, generation = 0, allEntries = []) {
  const mergedMeanings = Array.from(new Set([...a.meanings, ...b.meanings]));
  
  let base, other;
  if (a.layer === "superstrate" && b.layer === "substrate") {
    base = a;
    other = b;
  } else if (b.layer === "superstrate" && a.layer === "substrate") {
    base = b;
    other = a;
  } else {
    base = a.phones.length <= b.phones.length ? a : b;
    other = a === base ? b : a;
  }
  
  const blendedWord = a.word.length >= b.word.length ? a.word : b.word;
  
  // Collect variants from both lemmas
  let mergedVariants = [];
  if (base.variants) {
    mergedVariants = [...base.variants];
  }
  if (other.variants) {
    other.variants.forEach((variantId) => {
      if (!mergedVariants.includes(variantId)) {
        mergedVariants.push(variantId);
      }
    });
  }
  
  const merged = {
    ...base,
    id: `w${wordIdCounter++}`,
    word: blendedWord,
    meanings: mergedMeanings,
    variants: mergedVariants,
    layer: base.layer === "superstrate" || other.layer === "superstrate" ? "superstrate" : base.layer,
    events: [...base.events, { event: `Merged with ${other.word} (${other.meanings.join(",")})`, generation }],
    history: [...base.history]
  };
  
  // Update all variants to point to the new merged lemma
  if (allEntries.length > 0) {
    merged.variants.forEach((variantId) => {
      const variant = allEntries.find(e => e.id === variantId);
      if (variant) {
        variant.lemmaId = merged.id;
      }
    });
    
    // Merge variants with same meaning
    const variantsByMeaning = new Map();
    merged.variants.forEach((variantId) => {
      const variant = allEntries.find(e => e.id === variantId);
      if (variant && variant.meanings.length === 1) {
        const meaning = variant.meanings[0];
        if (!variantsByMeaning.has(meaning)) {
          variantsByMeaning.set(meaning, []);
        }
        variantsByMeaning.get(meaning).push(variant);
      }
    });
    
    // Merge variants that have duplicate meanings
    variantsByMeaning.forEach((variantsWithMeaning, meaning) => {
      if (variantsWithMeaning.length > 1) {
        const survivor = variantsWithMeaning[0];
        for (let i = 1; i < variantsWithMeaning.length; i++) {
          const otherVariant = variantsWithMeaning[i];
          merged.variants = merged.variants.filter(id => id !== otherVariant.id);
        }
      }
    });
  }
  
  return merged;
}

function evolveSemantics(entries, generation, splitChance = 0.45, mergeMultiplier = 1.0) {
  const split = [];
  for (const entry of entries) {
    if (entry.meanings.length > 1 && Math.random() < splitChance) {
      split.push(...splitEntry(entry, generation));
    } else {
      split.push(entry);
    }
  }

  const updated = [];
  for (const entry of split) {
    const shifted = {
      ...entry,
      gender: evolveGender(entry.gender, availableGenders),
      pronunciations: evolvePronunciations(entry.pronunciations, randomFrom([
        { rule: "a > e / _", weight: 1 }
      ]))
    };
    maybeAddPronunciation(shifted);
    updated.push(shifted);
  }

  const merged = [];
  const used = new Set();
  for (let i = 0; i < updated.length; i += 1) {
    if (used.has(updated[i].id)) continue;
    
    // Non-lemma forms don't participate in merging; they stay as variants
    if (!updated[i].isLemma) {
      merged.push(updated[i]);
      continue;
    }
    
    let mergedEntry = updated[i];

    for (let j = i + 1; j < updated.length; j += 1) {
      if (used.has(updated[j].id)) continue;
      
      // Non-lemma forms cannot be merged into lemmas
      if (!updated[j].isLemma) continue;
      
      // Do not merge words with different parts of speech
      if (mergedEntry.pos !== updated[j].pos) continue;
      
      const similarity = phoneSimilarity(mergedEntry.phones, updated[j].phones);
      const sharedMeaning = mergedEntry.meanings.some((m) => updated[j].meanings.includes(m));
      const samePos = mergedEntry.pos && mergedEntry.pos === updated[j].pos;
      const layerInteraction = (mergedEntry.layer === "substrate" && updated[j].layer === "superstrate") ||
                               (mergedEntry.layer === "superstrate" && updated[j].layer === "substrate");
      
      let mergeChance = 0;
      // Lemmas with any shared meaning should merge even with low similarity
      if (sharedMeaning) {
        if (similarity > 0.7) {
          mergeChance = 0.45 * mergeMultiplier;
        } else if (similarity > 0.6) {
          mergeChance = 0.35 * mergeMultiplier;
        } else if (similarity > 0.5) {
          mergeChance = 0.25 * mergeMultiplier;
        } else {
          mergeChance = 0.15 * mergeMultiplier; // Even very different pronunciations merge if they share meaning
        }
      } else if (similarity > 0.75 && (samePos || layerInteraction)) {
        mergeChance = 0.3 * mergeMultiplier;
      } else if (similarity > 0.7 && (samePos || layerInteraction)) {
        mergeChance = 0.2 * mergeMultiplier;
      } else if (similarity > 0.65 && !sharedMeaning && !samePos) {
        mergeChance = 0.08 * mergeMultiplier;
      }
      
      if (mergeChance > 0 && Math.random() < mergeChance) {
        mergedEntry = mergeEntries(mergedEntry, updated[j], generation, updated);
        used.add(updated[j].id);
      }
    }

    merged.push(mergedEntry);
  }

  for (let i = 0; i < merged.length; i += 1) {
    if (Math.random() < 0.1) {
      const source = merged[i];
      const target = merged.find(
        (candidate, index) => index !== i && phoneSimilarity(candidate.phones, source.phones) > 0.6
      );
      if (target && source.meanings.length > 1) {
        const moved = source.meanings.pop();
        target.meanings.push(moved);
        source.events.push({ event: `Meaning shifted to ${target.word}`, generation });
        target.events.push({ event: `Meaning acquired from ${source.word}`, generation });
      }
    }
  }

  const meaningMap = new Map();
  const finalWords = [];
  const finalIds = new Set();

  const pushUnique = (entry) => {
    if (!entry || finalIds.has(entry.id)) return;
    finalWords.push(entry);
    finalIds.add(entry.id);
  };

  merged.forEach((entry) => {
    // Skip non-lemma forms entirely for meaning-based grouping
    if (!entry.isLemma) {
      pushUnique(entry);
      return;
    }

    entry.meanings.forEach((meaning) => {
      if (meaningMap.has(meaning)) {
        const existing = meaningMap.get(meaning);

        if (entry.lemmaId) {
          pushUnique(entry);
          return;
        }
        
        if (existing.isLemma) {
          pushUnique(entry);
          return;
        }
        
        const action = Math.random();
        
        if (action < 0.4) {
          const inflectionKey = `variant_${Object.keys(existing.inflections).length + 1}`;
          existing.inflections[inflectionKey] = entry.phones;
          existing.events.push({ event: `${entry.word} became a variant form`, generation: -1 });
        } else if (action < 0.7) {
          const merged_entry = mergeEntries(existing, entry, generation, merged);
          meaningMap.set(meaning, merged_entry);
          const existingIndex = finalWords.indexOf(existing);
          if (existingIndex >= 0) {
            finalWords[existingIndex] = merged_entry;
            finalIds.delete(existing.id);
          }
          pushUnique(merged_entry);
          return;
        } else {
          // Keep as separate word (30% chance)
          pushUnique(entry);
        }
      } else {
        meaningMap.set(meaning, entry);
        pushUnique(entry);
      }
    });
  });

  influenceWords(finalWords);
  if (finalWords.length > 0) {
    addHistory(finalWords[0]);
  }

  return finalWords;
}

function simulateEvolution(entries, generations, rules, splitChance = 0.45, mergeMultiplier = 1.0) {
  let state = [...entries];

  for (let gen = 1; gen <= generations; gen += 1) {
    state = evolveSemantics(state, gen, splitChance, mergeMultiplier);

    const ruleList = getOrParseRules(rules);
    const expanded = weightedRules(ruleList);

    for (const entry of state) {
      const rule = randomFrom(expanded);
      const ruleResult = applyRuleToWord(entry.phones, rule);

      if (ruleResult.applied) {
        entry.phones = ruleResult.phones;
        entry.pronunciations[0] = entry.phones;
        entry.events.push({ event: `Applied rule: ${rule.rule}`, generation: gen });
      }

      entry.pronunciations = evolvePronunciations(entry.pronunciations, rule);

      if (entry.inflections && Object.keys(entry.inflections).length > 0) {
        const inflectionUpdated = applyRuleToInflections(entry.inflections, rule);
        entry.inflections = Object.fromEntries(
          Object.entries(inflectionUpdated).map(([key, value]) => [
            key,
            Array.isArray(value) ? value : value.phones || value
          ])
        );
      }

      addHistory(entry, `Gen ${gen}`);
    }
  }

  return state;
}

function formatInflections(inflections) {
  const entries = Object.entries(inflections || {});
  if (!entries.length) return "none";
  return entries
    .map(([key, value]) => {
      const phones = Array.isArray(value) ? value : value.phones || [];
      return `${key}: ${phones.join(" ")}`;
    })
    .join("; ");
}

function formatInflectionSpellings(inflectionSpellings) {
  const entries = Object.entries(inflectionSpellings || {});
  if (!entries.length) return "none";
  return entries.map(([key, value]) => `${key}: ${value}`).join("; ");
}

function generateInflectionSpellings(inflections) {
  // Generate inflection spellings on-the-fly from phone arrays using current script
  const entries = Object.entries(inflections || {});
  if (!entries.length) return "none";
  return entries.map(([key, value]) => {
    const phones = Array.isArray(value) ? value : (value.phones ?? []);
    const spelling = phonesToSpelling(phones);
    return `${key}: ${spelling}`;
  }).join("; ");
}

function organizeByLemma(resultsData) {
  const lemmas = {};

  resultsData.forEach((entry) => {
    if (entry.isLemma) {
      lemmas[entry.id] = {
        lemma: entry,
        inflections: []
      };
    }
  });

  resultsData.forEach((entry) => {
    if (entry.lemmaId && lemmas[entry.lemmaId]) {
      lemmas[entry.lemmaId].inflections.push(entry);
    }
  });

  return Object.values(lemmas);
}

function renderResults(resultsData) {
  results.innerHTML = "";
  if (!resultsData.length) {
    results.innerHTML = "<p>No valid entries. Please add at least one word.</p>";
    return;
  }

  const organizedData = organizeByLemma(resultsData);

  organizedData.forEach((group) => {
    const lemma = group.lemma;
    const inflections = group.inflections;
    
    const card = document.createElement("div");
    card.className = "result-card";

    const title = document.createElement("h3");
    title.textContent = `${getWordSpelling(lemma)} — ${lemma.meanings.join(", ")}${lemma.isLemma ? " (lemma)" : ""}`;

    const meta = document.createElement("p");
    meta.textContent = `Type: ${lemma.pos || "unknown"} | Gender: ${lemma.gender || "unspecified"} | Layer: ${lemma.layer || "neutral"}`;

    const prons = document.createElement("p");
    prons.textContent = `Pronunciations: ${lemma.pronunciations.map((pron) => pron.join(" ")).join(" | ")}`;

    const infl = document.createElement("p");
    infl.textContent = `Inflections: ${formatInflections(lemma.inflections)}`;

    const inflSpell = document.createElement("p");
    inflSpell.textContent = `Inflection spellings: ${generateInflectionSpellings(lemma.inflections)}`;

    const timeline = document.createElement("div");
    timeline.className = "timeline";
    lemma.history.forEach((snapshot, index) => {
      const span = document.createElement("span");
      const note = snapshot.note ? ` | ${snapshot.note}` : "";
      const pronsText = snapshot.pronunciations ? ` | prons: ${snapshot.pronunciations.join(" | ")}` : "";
      span.textContent = `Gen ${index}: ${snapshot.phones} | meanings: ${snapshot.meanings.join(", ")}${pronsText}${note}`;
      timeline.appendChild(span);
    });

    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(prons);
    card.appendChild(infl);
    card.appendChild(inflSpell);
    card.appendChild(timeline);

    if (lemma.events.length) {
      const events = document.createElement("div");
      events.className = "timeline";
      lemma.events.forEach((eventObj) => {
        const span = document.createElement("span");
        const eventText = typeof eventObj === "string" ? eventObj : `Gen ${eventObj.generation}: ${eventObj.event}`;
        span.textContent = `Event: ${eventText}`;
        events.appendChild(span);
      });
      card.appendChild(events);
    }

    if (inflections.length > 0) {
      const variantSection = document.createElement("div");
      variantSection.style.marginLeft = "20px";
      variantSection.style.marginTop = "12px";
      variantSection.style.paddingTop = "12px";
      variantSection.style.borderTop = "1px solid var(--border)";
      
      const variantTitle = document.createElement("h4");
      variantTitle.textContent = "Inflections:";
      variantSection.appendChild(variantTitle);
      
      inflections.forEach((variant) => {
        const variantDiv = document.createElement("div");
        variantDiv.style.marginBottom = "10px";
        
        const variantName = document.createElement("strong");
        variantName.textContent = `${variant.inflectionType}: ${getWordSpelling(variant)}`;
        
        const variantProns = document.createElement("p");
        variantProns.style.margin = "4px 0";
        variantProns.textContent = `Pronunciations: ${variant.pronunciations.map((p) => p.join(" ")).join(" | ")}`;
        
        variantDiv.appendChild(variantName);
        variantDiv.appendChild(variantProns);
        variantSection.appendChild(variantDiv);
      });
      
      card.appendChild(variantSection);
    }

    results.appendChild(card);
  });
}

const simulateButton = document.getElementById("simulate");
const clearButton = document.getElementById("clear");
const results = document.getElementById("results");

simulateButton.addEventListener("click", () => {
  const genderInput = document.getElementById("genders").value;
  availableGenders = genderInput
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean);
  
  const words = parseWordLines(document.getElementById("wordInput").value);
  const generations = Number(document.getElementById("generations").value || 1);
  const rules = selectRuleSet();
  
  const splitChance = Number(document.getElementById("splitChance").value || 45) / 100;
  const mergeMultiplier = Number(document.getElementById("mergeMultiplier").value || 1.0);

  const evolved = simulateEvolution(words, generations, rules, splitChance, mergeMultiplier);
  renderResults(evolved);
});

clearButton.addEventListener("click", () => {
  document.getElementById("wordInput").value = "";
  document.getElementById("customRules").value = "";
  results.innerHTML = "";
});

document.getElementById("scriptSelect").addEventListener("change", (e) => {
  setCurrentScript(e.target.value);
  // Re-render results if they exist
  const existingCards = results.querySelectorAll(".result-card");
  if (existingCards.length > 0) {
    // Trigger a re-simulation to update the display with new script
    simulateButton.click();
  }
});
