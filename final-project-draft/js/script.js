document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (!themeToggleBtn) return;

    const applyTheme = (isDark) => {
        body.classList.toggle('dark-theme', isDark);
        themeToggleBtn.setAttribute('aria-pressed', String(isDark));
        themeToggleBtn.textContent = isDark 
            ? 'Switch to Day Zone (Light Mode)' 
            : 'Switch to Night Zone (Dark Mode)';
    };

    const savedTheme = localStorage.getItem('sonic-page-theme');
    if (savedTheme === 'dark') {
        applyTheme(true);
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = !body.classList.contains('dark-theme');
        applyTheme(isDark);
        localStorage.setItem('sonic-page-theme', isDark ? 'dark' : 'light');
    });
});