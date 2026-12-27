/** Separator placed between words when none is configured. */
export const DEFAULT_SEPARATOR = "-"

/**
 * Latin transliteration for lowercase Cyrillic letters.
 * Covers Russian, Ukrainian, Belarusian and common Serbian Cyrillic letters.
 */
export const CYRILLIC_TRANSLITERATION: Readonly<Record<string, string>> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
  я: "ya", і: "i", ї: "yi", є: "ye", ґ: "g", ў: "u",
  ј: "j", љ: "lj", њ: "nj", ћ: "c", џ: "dz", ђ: "dj",
}

/** Latin letters that do not decompose into ASCII under Unicode NFKD. */
export const SPECIAL_LATIN_TRANSLITERATION: Readonly<Record<string, string>> = {
  ß: "ss",
  æ: "ae",
  œ: "oe",
  ø: "o",
  ł: "l",
  đ: "d",
  ð: "d",
  þ: "th",
}
