// Find all <code> elements on the page
const codeElements = document.querySelectorAll('code');

let replacedCount = 0;

codeElements.forEach(el => {
  // Check if the <code> element is inside a <pre> element.
  // If it is, we skip it.
  if (el.closest('pre')) {
    return;
  }

  // Get the text content of the <code> element
  const textContent = el.textContent;

  // Create a new text node with the content wrapped in backticks
  // Create a new text node with the content wrapped in backticks
  const newTextNode = document.createTextNode('`' + textContent + '`');

  // Replace the <code> element with the new text node
  if (el.parentNode) {
    el.parentNode.replaceChild(newTextNode, el);
    replacedCount++;
  }
});

console.log(`[Trans Helper] Replaced ${replacedCount} <code> elements.`);
