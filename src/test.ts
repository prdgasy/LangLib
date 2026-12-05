import { _, MCFunction, Macro as $, say, DataVariable, Variable } from "sandstone";
import { Lang } from "./lang";
import type { Schema as L } from './lang/schema';

await Lang.load(Lang.url(), 'lang', ['en_us', "fr_fr"]);

MCFunction('test', () => {
  Lang.emit<L>(t => {
    const k = DataVariable(t.welcome);
    const v = Variable(1);
    _.with([k, v], () => {
      $.say(t.macro(k, v));
    })
  });
})