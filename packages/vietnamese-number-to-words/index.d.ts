export interface ToWordsOptions {
  /** Upper-case the first letter (default true). */
  capitalize?: boolean;
  /** Legacy alias of capitalize. */
  upperFirst?: boolean;
  /** Append a unit after the words, e.g. "đồng", "người", "tấn". */
  unit?: string;
  /** Read 24 as "hai mươi tư" instead of "hai mươi bốn". */
  fourAsTu?: boolean;
}

/** Read an integer as Vietnamese words. */
export declare function toWords(
  input: number | bigint | string,
  options?: ToWordsOptions
): string;

/** Read an amount of money, the unit defaults to "đồng". */
export declare function toWordsCurrency(input: number | bigint | string, unit?: string): string;

export default toWords;
