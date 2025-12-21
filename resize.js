class ResizableBoxManager {
  constructor() {
    this.currentBox = null;
    this.startX = 0;
    this.startWidth = 0;
    this.minWidth = 100;
    this.init();
  }

  init() {
    const handles = document.querySelectorAll('[data-resize-handle]');
    handles.forEach(handle => {
      handle.addEventListener('mousedown', (e) => this.startResize(e));
    });
    document.addEventListener('mousemove', (e) => this.resize(e));
    document.addEventListener('mouseup', (e) => this.stopResize(e));
  }

  startResize(e) {
    e.preventDefault();
    this.currentBox = e.target.closest('[data-resizable-box]');
    
    if (!this.currentBox) return;

    this.startX = e.clientX;
    this.startWidth = this.currentBox.offsetWidth;

    e.target.classList.add('dragging');
  }

  resize(e) {
    if (!this.currentBox) return;

    const diff = e.clientX - this.startX;
    const newWidth = Math.max(this.minWidth, this.startWidth + diff);

    this.currentBox.style.width = newWidth + 'px';
  }

  stopResize(e) {
    if (this.currentBox) {
      const handle = this.currentBox.querySelector('[data-resize-handle]');
      handle.classList.remove('dragging');
      this.currentBox = null;
    }
  }
}

new ResizableBoxManager();
