import { MacroLiteral } from 'sandstone/core';
import { LangLiteral, LangString } from '../lang';
import type { DataPointClass, Score } from 'sandstone';

export const schema = {
  welcome: LangString,
  bye: LangString,
  macro: LangLiteral<[DataPointClass, Score], MacroLiteral>(),
} satisfies Record<string, unknown>;

export type Schema = typeof schema;