import { config } from "./config.js";
import { select, createElement, setText, append, addClass, setAttributes } from "./dom.js";

function initializeApp(){
  console.log(config.applicationName);
  console.log(config.environment);
}
try {
  initializeApp();
} catch (err) {
  console.error(err.message)
}