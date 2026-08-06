// Light / dark theme toggle. Default is dark (set in each page's <head>).
(function () {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');

    function currentTheme() {
        return root.getAttribute('data-theme') || 'dark';
    }

    function updateIcon() {
        if (!btn) return;
        // Show the icon for the theme you'll switch TO.
        btn.textContent = currentTheme() === 'dark' ? '☀️' : '🌙';
    }

    function toggle() {
        const next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon();
    }

    updateIcon();
    if (btn) btn.addEventListener('click', toggle);
})();
