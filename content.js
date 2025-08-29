/**
 * Finds all `<code>` tags not inside `<pre>`, replaces them with a text node 
 * (content wrapped in quotes), and then merges the new text node with any
 * adjacent text nodes.
 */
function transformCodeElementsAndMerge() {
  const codeElements = document.querySelectorAll('code');

  for (const codeElement of codeElements) {
    // Skip `<code>` elements inside `<pre>`
    if (codeElement.closest('pre')) {
      continue;
    }

    const parent = codeElement.parentNode;
    if (!parent) continue;

    const textContent = codeElement.textContent;
    const newTextNode = document.createTextNode(`"${textContent}"`);

    // Replace the <code> element with the new text node
    parent.replaceChild(newTextNode, codeElement);

    // Normalize the parent element. This merges adjacent text nodes.
    // For example, "text1" + "\"code\"" + "text2" becomes "text1\"code\"text2"
    parent.normalize();
  }
}

// Run the transformation.
transformCodeElementsAndMerge();
