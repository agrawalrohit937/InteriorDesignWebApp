let currentQuestion = 1;
const totalQuestions = 4;
let answers = [];

document.addEventListener('DOMContentLoaded', () => {
    setupQuiz();
});

function setupQuiz() {
    const optionBtns = document.querySelectorAll('.option-btn');
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            handleAnswer(btn);
        });
    });

    updateProgress();
}

function handleAnswer(btn) {
    const answer = btn.dataset.answer;
    const questionCard = btn.closest('.question-card');
    const questionNum = parseInt(questionCard.dataset.question);

    // Store answer
    answers[questionNum - 1] = answer;

    // Visual feedback
    questionCard.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('selected');
    });
    btn.classList.add('selected');

    // Move to next question or show results
    setTimeout(() => {
        if (currentQuestion < totalQuestions) {
            nextQuestion();
        } else {
            showResults();
        }
    }, 500);
}

function nextQuestion() {
    const currentCard = document.querySelector(`.question-card[data-question="${currentQuestion}"]`);
    currentQuestion++;
    const nextCard = document.querySelector(`.question-card[data-question="${currentQuestion}"]`);

    currentCard.classList.remove('active');
    nextCard.classList.add('active');

    updateProgress();
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentQuestionEl = document.getElementById('currentQuestion');
    
    const progress = (currentQuestion / totalQuestions) * 100;
    progressFill.style.width = `${progress}%`;
    currentQuestionEl.textContent = currentQuestion;
}

async function showResults() {
    try {
        const response = await fetch('/api/quiz-result', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ answers })
        });

        const result = await response.json();
        displayResults(result);
    } catch (error) {
        console.error('Error getting quiz results:', error);
    }
}

function displayResults(result) {
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    const resultContent = document.getElementById('resultContent');

    const style = result.details;
    
    const colorSwatches = style.colors.map(color => 
        `<div class="result-color-swatch" style="background-color: ${color}"></div>`
    ).join('');

    const features = style.features.map(feature => 
        `<li>${feature}</li>`
    ).join('');

    resultContent.innerHTML = `
        <div class="result-style-name">${style.name}</div>
        <p class="result-description">${style.description}</p>
        <div class="result-colors">
            ${colorSwatches}
        </div>
        <ul class="result-features">
            ${features}
        </ul>
    `;

    quizContent.style.display = 'none';
    quizResult.style.display = 'block';
    
    // Hide progress bar
    document.querySelector('.quiz-progress').style.display = 'none';
}

function restartQuiz() {
    currentQuestion = 1;
    answers = [];

    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');

    // Reset all question cards
    document.querySelectorAll('.question-card').forEach(card => {
        card.classList.remove('active');
        card.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
    });

    // Show first question
    document.querySelector('.question-card[data-question="1"]').classList.add('active');

    // Show quiz content
    quizContent.style.display = 'block';
    quizResult.style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'block';

    updateProgress();
}