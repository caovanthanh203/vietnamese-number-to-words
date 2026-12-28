/**
 * so-thanh-chu — the accent-free Vietnamese alias of vietnamese-number-to-words.
 * docSo(1234567) -> "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
 */
import { toWords, toWordsCurrency } from 'vietnamese-number-to-words';

export const docSo = toWords;
export const docTien = toWordsCurrency;
export { toWords, toWordsCurrency };

export default docSo;
