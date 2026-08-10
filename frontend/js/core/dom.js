export const select = (selector) => {
  return document.querySelector(selector);
}

export const selectAll = (selector) => {
  return document.querySelectorAll(selector);
}

export const createElement = (tagName) => {
  return document.createElement(tagName)
}

export const isExisting = (selector) => {
  return !!select(selector);
}