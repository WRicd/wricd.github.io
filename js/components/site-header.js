const isZhPath = () =>
  document.documentElement.lang.toLowerCase().startsWith('zh') ||
  window.location.pathname.replace(/\\/g, '/').includes('/zh/');

const systemDarkQuery = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

function resolveTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return systemDarkQuery?.matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const isZh = isZhPath();
    const root = this.getLangRootPrefix();
    const current = this.getCurrentSection();

    const links = isZh
      ? [
          { id: 'home', label: '概览', href: `${root}index.html` },
          { id: 'projects', label: '项目', href: `${root}projects/index.html` },
          { id: 'about', label: '关于', href: `${root}about/index.html` },
          { id: 'resume', label: '简历', href: `${root}resume/index.html` }
        ]
      : [
          { id: 'home', label: 'Overview', href: `${root}index.html` },
          { id: 'projects', label: 'Projects', href: `${root}projects/index.html` },
          { id: 'about', label: 'About', href: `${root}about/index.html` },
          { id: 'resume', label: 'CV', href: `${root}resume/index.html` }
        ];

    const langHref = this.getLangSwitchHref(isZh);
    const langLabel = isZh ? 'EN' : '中文';
    const brandName = isZh ? '王彦宸 · Yanchen Wang' : 'Yanchen Wang';

    applyTheme(resolveTheme());

    this.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="${root}index.html">${brandName}</a>
          <nav class="site-nav" aria-label="${isZh ? '主导航' : 'Primary navigation'}">
            ${links
              .map(
                (l) =>
                  `<a href="${l.href}" class="${l.id === current ? 'active' : ''}" ${
                    l.id === current ? 'aria-current="page"' : ''
                  }>${l.label}</a>`
              )
              .join('')}
            <span class="header-tools">
              <a class="tool-btn lang-switch" href="${langHref}" aria-label="${
                isZh ? 'Switch to English' : '切换至中文'
              }">${langLabel}</a>
              <button id="theme-toggle" class="tool-btn" type="button"></button>
            </span>
          </nav>
        </div>
      </header>
    `;

    const themeBtn = this.querySelector('#theme-toggle');
    const syncThemeButton = () => {
      const active = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const hasOverride = localStorage.getItem('theme') === 'dark' || localStorage.getItem('theme') === 'light';
      if (isZh) {
        themeBtn.textContent = active === 'dark' ? (hasOverride ? '暗色' : '自动·暗') : (hasOverride ? '亮色' : '自动·亮');
        themeBtn.setAttribute('aria-label', '切换亮色与暗色主题');
      } else {
        themeBtn.textContent = active === 'dark' ? (hasOverride ? 'Dark' : 'Auto: Dark') : (hasOverride ? 'Light' : 'Auto: Light');
        themeBtn.setAttribute('aria-label', 'Toggle light and dark theme');
      }
    };

    themeBtn?.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
      syncThemeButton();
    });

    systemDarkQuery?.addEventListener?.('change', () => {
      if (!localStorage.getItem('theme')) {
        applyTheme(resolveTheme());
        syncThemeButton();
      }
    });

    syncThemeButton();
  }

  getLangRootPrefix() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (/\/(?:projects|about|resume)\//.test(path)) {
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

  getLangSwitchHref(isZh) {
    const path = window.location.pathname.replace(/\\/g, '/');
    const suffix = `${window.location.search}${window.location.hash}`;
    if (isZh) {
      if (path.includes('/zh/projects/template')) return `../../projects/template.html${suffix}`;
      if (path.includes('/zh/projects/')) return '../../projects/index.html';
      if (path.includes('/zh/about/')) return '../../about/index.html';
      if (path.includes('/zh/resume/')) return '../../resume/index.html';
      return '../index.html';
    }
    if (path.includes('/projects/template')) return `../zh/projects/template.html${suffix}`;
    if (path.includes('/projects/')) return '../zh/projects/index.html';
    if (path.includes('/about/')) return '../zh/about/index.html';
    if (path.includes('/resume/')) return '../zh/resume/index.html';
    return 'zh/index.html';
  }
}

customElements.define('site-header', SiteHeader);

const LAST_UPDATED = '2026-12';

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const isZh = isZhPath();
    this.innerHTML = `
      <footer class="site-footer">
        <span>© 2026 ${isZh ? '王彦宸 Yanchen Wang' : 'Yanchen Wang'}</span>
        <div class="footer-links">
          <a href="mailto:2351908@tongji.edu.cn">2351908@tongji.edu.cn</a>
          <a href="https://github.com/WRicd" target="_blank" rel="noopener noreferrer">github.com/WRicd</a>
          <span>${isZh ? '更新于' : 'Updated'} ${LAST_UPDATED}</span>
        </div>
      </footer>
    `;
  }
}

customElements.define('site-footer', SiteFooter);
