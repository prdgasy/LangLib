import { LangMacroLiteral, LangString } from '../lang';
import type { DataPointClass, Score } from 'sandstone';

export const schema = {
  welcome: LangString,
  bye: LangString,
  macro: LangMacroLiteral<[DataPointClass, Score]>(),
} satisfies Record<string, unknown>;

export type Schema = typeof schema;