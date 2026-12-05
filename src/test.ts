import { _, MCFunction, Macro as $, say, DataVariable, Variable } from "sandstone";
import { Lang } from "./lang";
import type { Schema as L } from './lang/schema';

await Lang.load(Lang.url(), 'lang', ['en_us', "fr_fr", "zh_cn"]);

MCFunction('test', () => {
  Lang.emit<L>(t => say(t.welcome));
})