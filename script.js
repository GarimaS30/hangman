const questionElem = document.getElementById('question');
const answerElem = document.getElementById('answer');
const lettersContainer = document.getElementById('letters-container');
const lifesElem = document.getElementById('lifes');
const messageElem = document.getElementById('message');

let answer = '';
let displayAnswer = [];
let lifes = 5;

// Create letter buttons A-Z
function createLetters() {
    lettersContainer.innerHTML = '';
    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const btn = document.createElement('button');
        btn.innerText = letter;
        btn.classList.add('letter');
        btn.addEventListener('click', () => handleLetterClick(letter, btn));
        lettersContainer.appendChild(btn);
    }
}

// Fetch question from local JSON file
async function fetchQuestion() {
    try {
        const res = await fetch('questions.json');
        const data = await res.json();
        const randomIndex = Math.floor(Math.random() * data.length);
        const selected = data[randomIndex];
        questionElem.innerText = selected.Question;
        answer = selected.Answer.toUpperCase();
        displayAnswer = Array(answer.length).fill('_');
        updateAnswer();
    } catch (err) {
        questionElem.innerText = 'Failed to load question.';
        console.error(err);
    }
}

// Update answer display
function updateAnswer() {
    answerElem.innerText = displayAnswer.join(' ');
}

// Handle letter click
function handleLetterClick(letter, btn) {
    btn.disabled = true;
    btn.classList.add('disabled');

    let correct = false;
    for (let i = 0; i < answer.length; i++) {
        if (answer[i] === letter) {
            displayAnswer[i] = letter;
            correct = true;
        }
    }

    if (!correct) {
        lifes--;
        lifesElem.innerText = lifes;
    }

    updateAnswer();
    checkGameStatus();
}

// Check if game is won or lost
function checkGameStatus() {
    if (!displayAnswer.includes('_')) {
        messageElem.innerText = '🎉 You have won!';
        disableAllLetters();
    } else if (lifes <= 0) {
        messageElem.innerText = `💀 You lost! The answer was: ${answer}`;
        disableAllLetters();
    }
}

// Disable all letter buttons
function disableAllLetters() {
    const buttons = document.querySelectorAll('.letter');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add('disabled');
    });
}

// Initialize the game
function init() {
    lifes = 5;
    lifesElem.innerText = lifes;
    messageElem.innerText = '';
    createLetters();
    fetchQuestion();
}

window.onload = init;
