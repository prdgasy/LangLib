import { Macro as $, DataPointClass, Score } from 'sandstone';
import { defineTranslation } from '../lang';
import type { Schema } from './schema';

export default defineTranslation<Schema>()({
  welcome: 'Welcome',
  bye: 'Goodbye',
  macro: (arg1: DataPointClass, arg2: Score) => $`Key: ${arg1}, Value: ${arg2}`
});


