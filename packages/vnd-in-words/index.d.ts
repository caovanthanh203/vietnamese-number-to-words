export interface VndInWordsOptions {
  /** Đơn vị tiền tệ, mặc định "đồng". */
  unit?: string;
  /** Đơn vị phần lẻ, mặc định "xu". */
  subUnit?: string;
  /** IN HOA TOÀN BỘ (dòng "Số tiền bằng chữ" trên hoá đơn). */
  uppercase?: boolean;
  /** Viết hoa chữ đầu, mặc định true. */
  capitalize?: boolean;
  /** Thêm "chẵn" khi số tròn. */
  full?: boolean;
  /** 24 -> "hai mươi tư". */
  fourAsTu?: boolean;
  /** Từ đứng trước số âm: "Âm" (mặc định) hoặc "Nợ". */
  negativeWord?: string;
  /** Làm tròn phần đồng trước khi đọc. */
  round?: 'round' | 'floor' | 'ceil';
  /** Bỏ phần lẻ thay vì đọc "xu". */
  dropFraction?: boolean;
}

/** Đọc số tiền thành chữ: vndInWords(2000000, {full:true}) -> "Hai triệu đồng chẵn". */
export declare function vndInWords(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** Bản hợp đồng/hoá đơn: viết hoa toàn bộ + "chẵn" khi tròn. */
export declare function vndInWordsUpper(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** Alias tiếng Anh của vndInWords. */
export declare function amountInWords(amount: number | bigint | string, options?: VndInWordsOptions): string;

/** Định dạng số tiền kiểu VN: 1234567 -> "1.234.567"; symbol:true -> "1.234.567 ₫". */
export declare function formatVnd(amount: number | bigint | string, options?: { symbol?: boolean }): string;

export default vndInWords;
