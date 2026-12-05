import { Macro as $, DataPointClass, Score } from 'sandstone';
import { defineTranslation } from "../lang";
import type { Schema } from "./schema";

export default defineTranslation<Schema>()({
  welcome: '欢迎',
  bye: '再见',
  macro: (arg1: DataPointClass, arg2: Score) => $`键: ${arg1}, 值: ${arg2}`,
});
