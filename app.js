// ==========================================
// 1. BACKEND UTILITY LAYER (Formerly mathUtils.js)
// ==========================================
const mathUtils = {
    calculateSquare(number) {
        return number * number;
    },
    
    calculateCube(number) {
        return number * number * number;
    }
};

// ==========================================
// 2. FRONTEND CONTROLLER LAYER (Formerly app.js)
// ==========================================

// DOM Element Targets
const numberInput = document.getElementById('numberInput');
const squareBtn = document.getElementById('squareBtn');
const cubeBtn = document.getElementById('cubeBtn');
const outputResult = document.getElementById('outputResult');

// Trigger Reusable Square Logic
squareBtn.addEventListener('click', () => {
    const val = parseFloat(numberInput.value);
    if (isNaN(val)) return displayError();
    
    // Call the method from our utility object layer above
    const result = mathUtils.calculateSquare(val);
    displaySuccess(`Square: ${result}`);
});

// Trigger Reusable Cube Logic
cubeBtn.addEventListener('click', () => {
    const val = parseFloat(numberInput.value);
    if (isNaN(val)) return displayError();
    
    // Call the method from our utility object layer above
    const result = mathUtils.calculateCube(val);
    displaySuccess(`Cube: ${result}`);
});

// Private UI Helper Functions
function displaySuccess(message) {
    outputResult.textContent = message;
    outputResult.style.color = "#38bdf8";
}

function displayError() {
    outputResult.textContent = "⚠️ Please enter a valid number";
    outputResult.style.color = "#f43f5e";
}