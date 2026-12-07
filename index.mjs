// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import e from"https://cdn.jsdelivr.net/gh/stdlib-js/utils-define-nonenumerable-read-only-property@v0.2.3-esm/index.mjs";function t(e){return e&&Object.prototype.hasOwnProperty.call(e,"default")&&1===Object.keys(e).length?e.default:e}var n=t(Object.freeze({__proto__:null,default:{}})),r=n.appendFile;function l(){var e,t;for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);r.apply(null,e)}var a=n.appendFileSync;function p(e,t,n){try{arguments.length>2?a(e,t,n):a(e,t)}catch(e){return e}return null}e(l,"sync",p);export{l as default,p as sync};
//# sourceMappingURL=index.mjs.map
