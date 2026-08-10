export const select = (selector) => {
  return document.querySelector(selector);
}

export const selectAll = (selector) => {
  return document.querySelectorAll(selector);
}

export const createElement = (tagName) => {
  return document.createElement(tagName);
}

export const isExisting = (selector) => {
  return !!select(selector);
}

export const setText = (element, text) => {
  if(!element) return;
  element.textContent = text;
}

export const setAttributes = (element, attributes) => {

  if(!element) return;
  
  Object.entries(attributes).forEach(([attribute, value]) => {
    element.setAttribute(attribute,value)
  });
}


export const addClass = (element, className) => {
  if(!element) return;
  element.classList.add(className);
}
export const removeClass = (element, className) => {
  if(!element) return;
  element.classList.remove(className);
}
export const toggleClass = (element, className) => {
  if(!element) return;
  element.classList.toggle(className);
}
export const hasClass = (element, className) => {
  if(!element) return false;
  return element.classList.contains(className);
}


export const append = (parent, child) => {
  if(!parent || !child) return;
  parent.appendChild(child);
}
export const remove = (element) => {
  if(!element) return;
  element.remove();
}