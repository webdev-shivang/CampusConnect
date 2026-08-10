import { config } from "./config.js";

function initializeApp(){
  console.log(config.applicationName);
  console.log(config.environment);
}
try {
  initializeApp();
} catch (err) {
  console.error(err.message())
}