class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = this.getRootPrefix();
    const current = this.getCurrentSection();
    const isEn = window.location.pathname.includes('/en/');

    const links = isEn ? [
      { id: 'home', label: 'Home', href: `${root}index.html` },
      { id: 'projects', label: 'Projects', href: `${root}projects/index.html` },
      { id: 'about', label: 'About', href: `${root}about/index.html` },
      { id: 'resume', label: 'Resume', href: `${root}resume/index.html` }
    ] : [
      { id: 'home', label: '主页', href: `${root}index.html` },
      { id: 'projects', label: '项目', href: `${root}projects/index.html` },
      { id: 'about', label: '关于', href: `${root}about/index.html` },
      { id: 'resume', label: '简历', href: `${root}resume/index.html` }
    ];

    // 语言切换链接
    const langSwitch = this.getLangSwitchHref(root, isEn);
    const langLabel = isEn ? '中文' : 'EN';
    const aria = isEn
      ? { brand: 'Back to home', nav: 'Main navigation' }
      : { brand: '返回主页', nav: '主导航' };

    this.innerHTML = `
      <header class="site-header ${this.hasAttribute('inline') ? 'inline-header' : ''}">
        <a class="brand" href="${root}index.html" aria-label="${aria.brand}">
          <span>Richard Wang</span>
        </a>
        <nav class="site-nav" aria-label="${aria.nav}">
          ${links.map((link) => `
            <a href="${link.href}" class="${link.id === current ? 'active' : ''}" ${link.id === current ? 'aria-current="page"' : ''}>${link.label}</a>
          `).join('')}
          <a href="${langSwitch}" class="lang-switch" aria-label="${isEn ? '切换到中文' : 'Switch to English'}">${langLabel}</a>
        </nav>
      </header>
    `;
  }

  getRootPrefix() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/en/projects/') || path.includes('/en/about/') || path.includes('/en/resume/')) {
      return '../';
    }
    if (path.includes('/projects/') || path.includes('/about/') || path.includes('/resume/')) {
      return '../';
    }
    if (path.includes('/en/')) {
      return '';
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

  getLangSwitchHref(root, isEn) {
    const path = window.location.pathname.replace(/\\/g, '/');
    // Detail templates keep the same project id when switching languages.
    const query = window.location.search;
    if (isEn) {
      // /en/<sub>/ 页面的中文版在 /en/ 上一层的对应目录
      if (path.includes('/en/projects/template')) return `../../projects/template.html${query}`;
      if (path.includes('/en/projects/')) return '../../projects/index.html';
      if (path.includes('/en/about/')) return '../../about/index.html';
      if (path.includes('/en/resume/')) return '../../resume/index.html';
      return '../index.html';
    }
    // 从中文版切换到 en/xxx
    if (path.includes('/projects/template')) return `../en/projects/template.html${query}`;
    if (path.includes('/projects/')) return '../en/projects/index.html';
    if (path.includes('/about/')) return '../en/about/index.html';
    if (path.includes('/resume/')) return '../en/resume/index.html';
    return 'en/index.html';
  }
}

customElements.define('site-header', SiteHeader);
