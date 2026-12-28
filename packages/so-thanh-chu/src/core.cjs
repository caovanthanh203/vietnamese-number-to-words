'use strict';
/** CJS build of so-thanh-chu (require('so-thanh-chu')). */
const core = require('vietnamese-number-to-words');

const docSo = core.toWords;
const docTien = core.toWordsCurrency;

module.exports = { docSo, docTien, toWords: core.toWords, toWordsCurrency: core.toWordsCurrency };
module.exports.default = docSo;
