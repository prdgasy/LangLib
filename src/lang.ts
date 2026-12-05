import { _, execute, MCFunction, Objective, scoreboard } from "sandstone";
import type { MacroLiteral } from 'sandstone/core';

const ALL_LANGS = [
  'en_us',
  'fr_fr',
  'ru_ru',
  'es_es',
  'de_de',
  'vi_vn',
  'zh_cn',
  'zh_tw',
  'zh_hk',
  'ko_kr',
  'ja_jp',
] as const;


export type LangName = typeof ALL_LANGS[number];
export type Source = Record<string, unknown>;
export type Translated<T extends Source> = { [K in keyof T]: T[K] };

type SameLength<A extends unknown[], B extends unknown[]> =
  A['length'] extends B['length']
  ? B['length'] extends A['length']
  ? true
  : false
  : false;

type CheckFunctions<T, U> = {
  [K in keyof T]:
  T[K] extends (...args: infer A) => unknown
  ? K extends keyof U
  ? U[K] extends (...args: infer B) => unknown
  ? SameLength<A, B> extends true ? unknown : never
  : never
  : never
  : unknown;
};

export const defineTranslation = <T extends Source>() =>
  <U extends T>(
    translation: U
      & CheckFunctions<T, U>
      & (Exclude<keyof U, keyof T> extends never ? unknown : never)
  ): U => translation;

export const field = <T>() => null as unknown as T;
export const LangString = field<string>();
export const LangMacroLiteral = <Args extends unknown[]>() =>
  field<(...args: Args) => MacroLiteral>();

const INDEXER: Record<LangName, number> = Object.fromEntries(
  ALL_LANGS.map((lang, index) => [lang, index])
) as { readonly [K in LangName]: number };

export class Lang {
  public static scoreName = 'global.lang';
  private static cache: Partial<Record<LangName, Source>> = {};
  private static langs: readonly LangName[];
  public static score = Objective.get(Lang.scoreName)('@p');

  public static url = () => import.meta.url;

  public static async load(callerUrl: string, folder: string = '.', langs: readonly LangName[] = ALL_LANGS): Promise<void> {
    const { schema } = await import('./lang/schema');
    const callerPath = new URL('.', callerUrl).pathname;

    for (const lang of langs) {
      const file = `${callerPath + folder}/${lang}.ts`;

      let module: { default?: unknown };
      try {
        module = await import(file);
      } catch (error) {
        throw new Error(`Unable to load language "${lang}" from ${file}`, { cause: error });
      }

      if (!module.default || typeof module.default !== 'object' || Array.isArray(module.default)) {
        throw new Error(`Language "${lang}" must export a default translation object.`);
      }

      this.cache[lang] = module.default as Source;
    }

    for (const lang of langs) {
      const translation = this.cache[lang];
      if (!translation) continue;

      const missing = Object.keys(schema).filter(key => !(key in translation)).map(e => `"${e}"`);
      const extra = Object.keys(translation).filter(key => !(key in schema)).map(e => `"${e}"`);


      if (missing.length || extra.length) {
        const problems = [
          missing.length ? `missing: [${missing.join(', ')}]` : '',
          extra.length ? `unexpected: [${extra.join(', ')}]` : '',
        ].filter(Boolean);
        throw new Error(`Invalid "${lang}" translation. (${problems.join('; ')}).`);
      }
    }

    this.langs = langs;

    MCFunction('__lib/lang/load', () => {
      scoreboard.objectives.add(this.scoreName, 'dummy');
      execute.as('@a').run(() => this.score.add(0));
    }, { runOnLoad: true });
  }

  public static emit<T extends Source>(
    f: (t: T) => any
  ) {
    for (const lang of Lang.langs) {
      _.if(Lang.score['=='](INDEXER[lang]), () => {
        const translation = Lang.cache[lang];
        if (!translation) throw new Error(`Lang ${lang} is not registered. Verify that you run Lang.load before.`);
        f(translation as T);
      });
    }
  }
}
