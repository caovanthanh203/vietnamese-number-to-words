export interface DateWordsOptions {
  /** Thêm "Ngày ..." ở đầu, mặc định true. */
  prefix?: boolean;
  /** Viết hoa chữ đầu, mặc định true. */
  capitalize?: boolean;
  /** Thêm thứ trong tuần: "Thứ Bảy, ngày mười lăm tháng ba ...". */
  weekday?: boolean;
}

export type DateInput = Date | string | { day: number; month: number; year: number };

/** Đọc ngày tháng năm bằng chữ: "2025-03-15" -> "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm". */
export declare function dateToWords(input: DateInput, options?: DateWordsOptions): string;

/** "Tháng ba năm hai nghìn không trăm hai mươi lăm" */
export declare function monthYearToWords(month: number, year: number, options?: { capitalize?: boolean; short?: boolean }): string;

/** Tên thứ trong tuần: "Thứ Bảy". */
export declare function weekdayName(input: DateInput): string;

/** Đọc năm: 2025 -> "hai nghìn không trăm hai mươi lăm". */
export declare function yearToWords(year: number): string;

/** Chuẩn hoá input thành {day, month, year}. */
export declare function parseDate(input: DateInput): { day: number; month: number; year: number };

export default dateToWords;
