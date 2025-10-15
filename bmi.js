

const weightInput = document.querySelector('input[placeholder="enter your weight"]');
const heightInput = document.querySelector('input[placeholder="enter your height"]');
const unitSelect = document.querySelector('select');
const calcButton = document.querySelector('button');
const resultDiv = document.createElement('div');
resultDiv.style.marginTop = "10px";
resultDiv.style.fontSize = "18px";
document.querySelector('.container').appendChild(resultDiv);
calcButton.addEventListener('click', () => {
const weight = parseFloat(weightInput.value);
const height = parseFloat(heightInput.value);
const unit = unitSelect.value;
   
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        resultDiv.innerHTML = "⚠️ Please enter valid positive numbers for weight and height.";
        resultDiv.style.color = "red";
        return;
    }

    let bmi = 0;

    if (unit === "metric") {
       
        bmi = weight / (height * height);
    } else {
        bmi = (weight / (height * height)) * 703;
    }

    bmi = bmi.toFixed(2);
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight 😟";
    } else if (bmi < 24.9) {
        category = "Normal weight 😊";
    } else if (bmi < 29.9) {
        category = "Overweight 😐";
    } else {
        category = "Obese 😥";
    }
    resultDiv.style.color = "black";
    resultDiv.innerHTML = `
        <strong>Your BMI is: ${bmi}</strong><br>
        <span>Category: ${category}</span>
    `;
});

