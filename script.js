const toggleBtn = document.getElementById('mode-toggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    // Change button text based on mode
    if (body.classList.contains('light-mode')) {
        toggleBtn.textContent = "Dark Mode";
    } else {
        toggleBtn.textContent = "Light Mode";
    }
});