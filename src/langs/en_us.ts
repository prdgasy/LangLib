const en_us = {
  welcome: 'Welcome',
  bye: 'Goodbye',
} as const satisfies Record<string, string>;

export default en_us;
export type Schema = { [K in keyof typeof en_us]: string };