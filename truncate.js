class Truncate extends HTMLElement {
  static observedAttributes = ['length'];

  constructor() {
    super();
  }
  connectedCallback() {
    const shadow = this.attachShadow({mode : 'open'});
    const wrapper = document.createElement('span');
    wrapper.classList.add('truncate-wrapper');
    const textContent = this.textContent;
    const keepLength = parseInt(this.getAttribute('length')) || 10;
    
    if (textContent.length > keepLength) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(`
        .truncate-wrapper {
          display: inline-grid;
          grid-template-columns: minmax(1.6em, min-content) auto;
        }
        .truncate-wrapper > span:first-child {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      `);
      shadow.adoptedStyleSheets = [sheet];
      const truncatableText = textContent.slice(0, textContent.length - keepLength);
      const keepText = textContent.slice(-keepLength);
      const keepSpan = document.createElement('span');
      keepSpan.textContent = keepText;
      keepSpan.ariaHidden = 'true';
      const truncatableSpan = document.createElement('span');
      truncatableSpan.textContent = truncatableText;
      truncatableSpan.ariaHidden = 'true';
      wrapper.appendChild(truncatableSpan);
      wrapper.appendChild(keepSpan);
    } else {
      wrapper.textContent = textContent;
    }
    wrapper.ariaLabel = textContent;
    wrapper.title = textContent;
    shadow.appendChild(wrapper);
  }
}


customElements.define('my-truncate', Truncate);
