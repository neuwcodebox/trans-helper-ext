/**
 * A list of CSS properties to copy from the original `<code>` element
 * to the new `<span>` element.
 */
const STYLE_PROPERTIES_TO_COPY = [
  'color',
  'backgroundColor',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'fontStyle',
  'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
  'border', 'borderTop', 'borderRight', 'borderBottom', 'borderLeft',
  'borderRadius',
  'display',
  'whiteSpace',
  'wordBreak',
  'lineHeight'
];

/**
 * Main function to perform the replacement.
 */
function transformCodeElements() {
  const codeElements = document.querySelectorAll('code');

  for (const codeElement of codeElements) {
    // Skip `<code>` elements inside `<pre>`
    if (codeElement.closest('pre')) {
      continue;
    }

    const computedStyle = window.getComputedStyle(codeElement);
    const newSpan = document.createElement('span');

    // Copy content
    newSpan.textContent = codeElement.textContent;

    // Apply styles
    for (const prop of STYLE_PROPERTIES_TO_COPY) {
        if (computedStyle[prop]) {
            newSpan.style[prop] = computedStyle[prop];
        }
    }

    // Add position:relative and negative margins to compensate for the quotes.
    newSpan.style.position = 'relative';
    newSpan.style.marginLeft = '-1ch';
    newSpan.style.marginRight = '-1ch';

    const parent = codeElement.parentNode;
    if (!parent) continue;

    // Create the surrounding quotes as text nodes
    const quoteBefore = document.createTextNode('"');
    const quoteAfter = document.createTextNode('"');

    // Replace the <code> element with "<span>...</span>"
    parent.insertBefore(quoteBefore, codeElement);
    parent.insertBefore(newSpan, codeElement);
    parent.insertBefore(quoteAfter, codeElement);
    parent.removeChild(codeElement);
  }
}

// Run the transformation
transformCodeElements();
