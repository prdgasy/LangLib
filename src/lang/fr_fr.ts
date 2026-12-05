import { Macro as $, DataPointClass, Score } from "sandstone";
import { defineTranslation } from "../lang";
import type { Schema } from "./schema";

export default defineTranslation<Schema>()({
  welcome: 'Bienvenue',
  bye: 'Au revoir',
  macro: (a: Score, b: Score) => $`Clef, Valeur`
});