document.addEventListener('DOMContentLoaded', () => {
    const darkToggle = document.getElementById('dark-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    // Load saved preference
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        darkToggle.textContent = '☀️ Toggle Light Mode'; 
    }

    // Toggle logic
    darkToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            // Switch to Light Mode
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
            darkToggle.textContent = '🌙 Toggle Dark Mode';
        } else {
            // Switch to Dark Mode
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            darkToggle.textContent = '☀️ Toggle Light Mode';
        }
    });
});