const box = document.getElementById('color-box');
const buttons = document.querySelectorAll('[data-color]')
const resetbtn = document.getElementById('reset-btn')
buttons.forEach(button => {
    button.addEventListener('click', () => {
        
        box.className = "w-50 h-50 rounded-xl shadow-md transition-colors duration-300";

        const newColor = button.getAttribute('data-color');

        box.classList.add(newColor);

    });
});

resetbtn.addEventListener('click', () => {
    box.className = "w-50 h-50 bg-slate-300 rounded-xl shadow-md transition-colors duration-300"
});