class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = this.getRootPrefix();
    const current = this.getCurrentSection();
    const links = [
      { id: 'home', label: '主页', href: `${root}index.html` },
      { id: 'projects', label: '项目', href: `${root}projects/index.html` },
      { id: 'about', label: '关于', href: `${root}about/index.html` },
      { id: 'resume', label: '简历', href: `${root}resume/index.html` }
    ];

    this.innerHTML = `
      <header class="site-header ${this.hasAttribute('inline') ? 'inline-header' : ''}">
        <a class="brand" href="${root}index.html" aria-label="返回主页">
          <span class="brand-mark">RW</span>
          <span>Richard Wang</span>
        </a>
        <nav class="site-nav" aria-label="主导航">
          ${links.map((link) => `
            <a href="${link.href}" class="${link.id === current ? 'active' : ''}" ${link.id === current ? 'aria-current="page"' : ''}>${link.label}</a>
          `).join('')}
        </nav>
      </header>
    `;
  }

  getRootPrefix() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/projects/') || path.includes('/about/') || path.includes('/resume/')) {
      return '../';
    }
    return '';
  }

  getCurrentSection() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/projects/')) return 'projects';
    if (path.includes('/about/')) return 'about';
    if (path.includes('/resume/')) return 'resume';
    return 'home';
  }
}

customElements.define('site-header', SiteHeader);
