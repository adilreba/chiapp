export type LexReading = [pinyin: string, en: string, tr: string];
/** [tür (0 = HSK/çekirdek, 1 = CC-CEDICT), ...okunuşlar] */
export type LexEntry = [number, ...LexReading[]];
export type Lex = Record<string, LexEntry>;
export function isHanChar(c: string): boolean;
export function wordCost(word: string, kind: number): number;
export function segment(text: string, lex: Lex): string[];
