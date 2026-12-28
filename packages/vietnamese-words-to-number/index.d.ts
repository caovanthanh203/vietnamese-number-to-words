/** Read Vietnamese words as a number: "Một triệu hai trăm ba mươi bốn nghìn" -> 1234000. */
export declare function wordsToNumber(
  input: string,
  options?: { bigint?: boolean; strict?: boolean }
): number | bigint;

/** Alias for money amounts (ignores "đồng", "chẵn", "xu"). */
export declare function wordsToAmount(
  input: string,
  options?: { bigint?: boolean; strict?: boolean }
): number | bigint;

/** Strip Vietnamese diacritics: "Đọc số" -> "doc so". */
export declare function stripDiacritics(input: string): string;

export default wordsToNumber;
