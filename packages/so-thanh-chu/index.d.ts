export interface DocSoOptions {
  /** Upper-case the first letter (default true). */
  capitalize?: boolean;
  /** Append a unit at the end, e.g. "đồng", "người". */
  unit?: string;
  /** Read 24 as "hai mươi tư" instead of "hai mươi bốn". */
  fourAsTu?: boolean;
}

/** Read a number as Vietnamese words: docSo(1234567) -> "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy". */
export declare function docSo(input: number | bigint | string, options?: DocSoOptions): string;

/** Read an amount of money: docTien(1000) -> "Một nghìn đồng". */
export declare function docTien(input: number | bigint | string, unit?: string): string;

export declare const toWords: typeof docSo;
export declare const toWordsCurrency: typeof docTien;
export default docSo;
