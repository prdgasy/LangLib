import { _, MCFunction, Objective, scoreboard } from "sandstone";

const LANG_INDEXER = {
  en_us: 0, // English
  fr_fr: 1, // French
  ru_ru: 2, // Russian
  es_es: 3, // Spanish
  de_de: 4, // German
  vi_vn: 5, // Vietnamese
  zh_cn: 6, // Mandarin - Simplified
  zh_tw: 7, // Mandarin - Traditional
  zh_hk: 8, // Cantonese - Traditional
  ko_kr: 9, // Korean
  ja_jp: 10, // Japanese
}

type LangType = keyof typeof LANG_INDEXER;
type Translation = Record<string, string>;

export class Lang<T extends Translation> {
  public static scoreName = 'global.lang';
  private static cache: Partial<Record<LangType, Translation>> = {};
  private static langs: LangType[] = [];
  public static score = Objective.get(Lang.scoreName)('@p');

  public static async load<T extends Translation>(langs: LangType[], path: string) {
    MCFunction('__lib/lang/load', () => {
      scoreboard.objectives.add(this.scoreName, 'dummy');
    }, { runOnLoad: true });

    this.langs = langs;

    for (const lang of langs) {
      const module = await import(`${path}/${lang}.ts`);
      this.cache[lang] = module.default;
    }

    return new Lang<T>();
  }

  public emit(f: (t: T) => any) {
    for (const lang of Lang.langs) {
      _.if(Lang.score['=='](LANG_INDEXER[lang]), () => {
        const translation = Lang.cache[lang];
        if (!translation) throw new Error(`Lang ${lang} is not registered.`);
        f(translation as T); // <-- cast vers T
      });
    }
  }
}
