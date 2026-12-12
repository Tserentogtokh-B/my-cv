/**
 * Every piece of visible text exists in Mongolian and English.
 * `en` can be left out when the text is the same in both languages.
 * Simple HTML is allowed: <strong>, <b>, <em>.
 */
export type Text = { mn: string; en?: string };

/** Use when one string reads the same in both languages, e.g. t('Docker'). */
export const t = (s: string): Text => ({ mn: s });
