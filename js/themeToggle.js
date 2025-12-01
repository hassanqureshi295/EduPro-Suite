// js/themeToggle.js
document.addEventListener('DOMContentLoaded', () => {
    const THEME_KEY = 'edupro_theme';
    const body = document.body;
    const toggleBtn = document.getElementById('themeToggleBtn');

    function applyTheme(mode, save = true) {
        if (!body) return;

        if (mode === 'dark') {
            body.classList.add('dark-mode');
            if (toggleBtn) toggleBtn.textContent = '☀️';
            setMetaTheme('#121212');
            if (save) localStorage.setItem(THEME_KEY, 'dark');
        } else {
            body.classList.remove('dark-mode');
            if (toggleBtn) toggleBtn.textContent = '🌙';
            setMetaTheme('#f4f4f4');
            if (save) localStorage.setItem(THEME_KEY, 'light');
        }
    }

    function getInitialTheme() {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === 'dark' || saved === 'light') return saved;

        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDark ? 'dark' : 'light';
    }

    function setMetaTheme(color) {
        let meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'theme-color';
            document.head.appendChild(meta);
        }
        meta.content = color;
    }

    // Initialize theme
    applyTheme(getInitialTheme(), false);

    // Toggle on button click
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(newTheme, true);
        });
    }

    // Optional keyboard shortcut: Shift + T
    document.addEventListener('keydown', (e) => {
        if (e.shiftKey && (e.key === 'T' || e.key === 't')) {
            const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(newTheme, true);
        }
    });
});
