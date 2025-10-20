const menu = document.getElementById('menu');
const menuButton = document.getElementById('menuButton');
const alertButton = document.getElementById('alertButton');
const counterDisplay = document.getElementById('counter');
const incrementButton = document.getElementById('incrementButton');
const decrementButton = document.getElementById('decrementButton');
const resetButton = document.getElementById('resetButton');
const usernameInput = document.getElementById('username');
const greetButton = document.getElementById('greetButton');
const greetingMessage = document.getElementById('greetingMessage');

//Toggle the menu visibility when the menu button is clicked
menuButton.addEventListener('click', function () {
    if (menu.style.display === 'none') {
        menu.style.display = 'block';
    }
    else {
        menu.style.display = 'none'
    }
});

// Display an alert when the alert button is clicked
alertButton.addEventListener('click', function () {
    alert('Hello! This is an alert message.');
});

// initialize counter
let count = 0;

// increment the counter and update the display when the button is clicked
incrementButton.addEventListener ('click', function () {
    count +=1; //increment the counter by 1
    counterDisplay.textContent = count; //update the counter display
});
// decrement the counter and update the display when the button is clicked
decrementButton.addEventListener ('click', function () {
    count -=1 //decrement the counter by 1
    counterDisplay.textContent = count; //update the counter display
});

// Add an event listener to the reset button to refresh the page
resetButton.addEventListener('click', function () {
    location.reload(); //referesh the page
});

function isValidName(name) {
    const namePattern = /^[a-zA\s]+$/; //Regular expression to allow only letters and spaces
    return namePattern.test(name);
}

// Add an event listener to the button
greetButton.addEventListener('click', function () {
    //Get the value of the input
    const username = usernameInput.value.trim();


//Check if the input is not empty and is valid
if (username === '') {
    greetingMessage.textContent = 'Please enter your name.';
}
else if (!isValidName(username)) {
    greetingMessage.textContent = 'Invalid input. Please use only letters';
}
else {
    //Set the greeting message
    greetingMessage.textContent = `Hello, ${username}!`;
}

});