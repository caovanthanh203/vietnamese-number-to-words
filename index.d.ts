export interface ToWordsOptions {
  /** Viết hoa chữ cái đầu (mặc định true). */
  capitalize?: boolean;
  /** Alias cũ của capitalize. */
  upperFirst?: boolean;
  /** Thêm đơn vị sau cùng, vd "đồng", "người", "tấn". */
  unit?: string;
}

/** Đọc số nguyên thành chữ tiếng Việt. */
export declare function toWords(
  input: number | bigint | string,
  options?: ToWordsOptions
): string;

/** Đọc số tiền, mặc định đơn vị "đồng". */
export declare function toWordsCurrency(input: number | bigint | string, unit?: string): string;

export default toWords;
