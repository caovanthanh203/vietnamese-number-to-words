export interface VndInWordsOptions {
  /** Currency unit, defaults to "đồng". */
  unit?: string;
  /** Subunit for the fraction, defaults to "xu". */
  subUnit?: string;
  /** UPPER CASE EVERYTHING (the "amount in words" line on invoices). */
  uppercase?: boolean;
  /** Upper-case the first letter, default true. */
  capitalize?: boolean;
  /** Append "chẵn" when the amount is round. */
  full?: boolean;
  /** 24 -> "hai mươi tư". */
  fourAsTu?: boolean;
  /** Prefix used for negatives: "Âm" (default) or "Nợ". */
  negativeWord?: string;
  /** Round the whole units before reading. */
  round?: 'round' | 'floor' | 'ceil';
  /** Drop the fraction instead of reading "xu". */
  dropFraction?: boolean;
}

/** Read a money amount as words: vndInWords(2000000, {full:true}) -> "Hai triệu đồng chẵn". */
export declare function vndInWords(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** Contract/invoice variant: all upper case plus "chẵn" when the amount is round. */
export declare function vndInWordsUpper(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** English alias of vndInWords. */
export declare function amountInWords(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** Format an amount the Vietnamese way: 1234567 -> "1.234.567"; symbol:true -> "1.234.567 ₫". */
export declare function formatVnd(amount: number | bigint | string, options?: { symbol?: boolean }): string;

export default vndInWords;
