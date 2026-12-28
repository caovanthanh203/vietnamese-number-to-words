# vietnamese-date-words

Dates, months and weekdays in Vietnamese words. Built on
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

```js
dateToWords('2025-03-15');
// "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"
```

## Install

```
npm i vietnamese-date-words
```

## Usage

```js
import dateToWords, {
  monthYearToWords,
  weekdayName,
  yearToWords,
  parseDate,
} from 'vietnamese-date-words';

dateToWords('2025-03-15');
// "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

dateToWords(new Date(2025, 2, 15), { weekday: true });
// "Thứ Bảy, ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

dateToWords('15/03/2025');                    // dd/mm/yyyy
dateToWords({ day: 15, month: 3, year: 2025 });
dateToWords('2025-03-15', { prefix: false }); // "Mười lăm tháng ba năm ..."

monthYearToWords(3, 2025);  // "Tháng ba năm hai nghìn không trăm hai mươi lăm"
weekdayName('2025-03-15');  // "Thứ Bảy"
yearToWords(2025);          // "hai nghìn không trăm hai mươi lăm"
parseDate('15/03/2025');    // { day: 15, month: 3, year: 2025 }
```

`dateToWords` accepts a `Date`, `yyyy-mm-dd`, `dd/mm/yyyy` or a `{ day, month, year }`
object. Years read digit group style (`2025` → "hai nghìn không trăm hai mươi lăm"), not
"twenty twenty-five".

### Options

| Option | Default | Notes |
| --- | --- | --- |
| `prefix` | `true` | Start with "Ngày". |
| `capitalize` | `true` | Upper-case the first letter. |
| `weekday` | `false` | Prepend the weekday, e.g. "Thứ Bảy, ". |

`monthYearToWords(month, year, { capitalize, short })` takes `short: true` for the compact
form. `weekdayName` and `yearToWords` have no options.

## License

MIT
