import { MCFunction, say } from "sandstone";
import { Lang } from "./lang";
import en_us from './langs/en_us.ts';

const lang = await Lang.load<typeof en_us>(['en_us', 'fr_fr'], './langs');

MCFunction('test', () => {
  lang.emit(t => {
    t.bye;
  })
})