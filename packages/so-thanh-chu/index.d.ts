export interface DocSoOptions {
  /** Viết hoa chữ cái đầu (mặc định true). */
  capitalize?: boolean;
  /** Thêm đơn vị sau cùng, vd "đồng", "người". */
  unit?: string;
  /** Đọc 24 thành "hai mươi tư" thay vì "hai mươi bốn". */
  fourAsTu?: boolean;
}

/** Đọc số thành chữ tiếng Việt: docSo(1234567) -> "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy". */
export declare function docSo(input: number | bigint | string, options?: DocSoOptions): string;

/** Đọc số tiền: docTien(1000) -> "Một nghìn đồng". */
export declare function docTien(input: number | bigint | string, unit?: string): string;

export declare const toWords: typeof docSo;
export declare const toWordsCurrency: typeof docTien;
export default docSo;
