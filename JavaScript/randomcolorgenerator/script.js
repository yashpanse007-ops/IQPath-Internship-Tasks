const container = document.getElementById('bg-container');
const colorText = document.getElementById('color-text');
const generateBtn = document.getElementById('gen-btn');

generateBtn.addEventListener('click', () => {

    const newColor = getRandomColor();

    container.style.backgroundColor = newColor;

    colorText.innerText = newColor;
});




// function for randomcolorgenerator
function getRandomColor(){
    const letters = '0123456789ABCDEF';
    let hex = '#'
    for (let i = 0; i<6; i++){
        const randomIndex = Math.floor(Math.random() * 16);
        hex += letters[randomIndex];
    }
    return hex;
}


