export const addEvent = (element, type, callback) => {
  if(!element) return;
  element.addEventListener(type, callback);
}

export const removeEvent = (element, type, callback) => {
  
  if(!element) return;
  
  element.removeEventListener(type, callback)
}

export const delegateEvent = (parent, type, selector, callback) => {

  if(!parent) return;
  
  parent.addEventListener(type, function(event){
    const target = event.target;
    if(target && target.matches(selector)){
      callback(event);
    }
  })
}