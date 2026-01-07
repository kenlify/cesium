/*eslint-env node*/
"use strict";

const path = require("path");
const minified = path.join(__dirname, "Build/Cesium/index.cjs");

// Sử dụng minified version cho npm package (tiết kiệm dung lượng)
module.exports = require(minified);
