export interface DateWordsOptions {
  /** Prefix with "Ngày ...", default true. */
  prefix?: boolean;
  /** Upper-case the first letter, default true. */
  capitalize?: boolean;
  /** Prepend the weekday: "Thứ Bảy, ngày mười lăm tháng ba ...". */
  weekday?: boolean;
}

export type DateInput = Date | string | { day: number; month: number; year: number };

/** Read a date in words: "2025-03-15" -> "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm". */
export declare function dateToWords(input: DateInput, options?: DateWordsOptions): string;

/** "Tháng ba năm hai nghìn không trăm hai mươi lăm" */
export declare function monthYearToWords(month: number, year: number, options?: { capitalize?: boolean; short?: boolean }): string;

/** Weekday name: "Thứ Bảy". */
export declare function weekdayName(input: DateInput): string;

/** Read a year: 2025 -> "hai nghìn không trăm hai mươi lăm". */
export declare function yearToWords(year: number): string;

/** Normalise the input into {day, month, year}. */
export declare function parseDate(input: DateInput): { day: number; month: number; year: number };

export default dateToWords;
