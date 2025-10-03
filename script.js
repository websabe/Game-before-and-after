let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let selectedAnswer = null;

// هنا كل الأسئلة الـ 36 بصيغ مختلفة (أرقام، حروف، أشياء)
const questions = [
    {question: "ما الذي يأتي بعد هذا الرقم؟", main:{content:"1️⃣", label:"الرقم 1"}, correct:{content:"2️⃣", label:"الرقم 2"}, options:[{content:"2️⃣", label:"الرقم 2"}, {content:"3️⃣", label:"الرقم 3"}, {content:"0️⃣", label:"الرقم 0"}]},
    {question: "ما الذي يأتي قبل هذا الرقم؟", main:{content:"3️⃣", label:"الرقم 3"}, correct:{content:"2️⃣", label:"الرقم 2"}, options:[{content:"2️⃣", label:"الرقم 2"}, {content:"4️⃣", label:"الرقم 4"}, {content:"1️⃣", label:"الرقم 1"}]},
    {question: "أي الحروف يأتي بعد حرف 'ب'؟", main:{content:"ب", label:"الحرف ب"}, correct:{content:"ت", label:"الحرف ت"}, options:[{content:"ت", label:"الحرف ت"}, {content:"ج", label:"الحرف ج"}, {content:"أ", label:"الحرف أ"}]},
    {question: "أي الحروف يأتي قبل حرف 'ج'؟", main:{content:"ج", label:"الحرف ج"}, correct:{content:"ب", label:"الحرف ب"}, options:[{content:"أ", label:"الحرف أ"}, {content:"ب", label:"الحرف ب"}, {content:"د", label:"الحرف د"}]},
    {question: "ما الذي يأتي بعد الساعة 2؟", main:{content:"🕑", label:"الساعة 2"}, correct:{content:"🕒", label:"الساعة 3"}, options:[{content:"🕒", label:"الساعة 3"}, {content:"🕐", label:"الساعة 1"}, {content:"🕓", label:"الساعة 4"}]},
    {question: "ما الذي يأتي قبل الساعة 5؟", main:{content:"🕔", label:"الساعة 5"}, correct:{content:"🕓", label:"الساعة 4"}, options:[{content:"🕓", label:"الساعة 4"}, {content:"🕕", label:"الساعة 6"}, {content:"🕗", label:"الساعة 7"}]},
    {question: "أي الشكل يأتي بعد مثلث 🔺؟", main:{content:"🔺", label:"مثلث"}, correct:{content:"⬛", label:"مربع"}, options:[{content:"⬛", label:"مربع"}, {content:"⚫", label:"دائرة"}, {content:"⭐", label:"نجمة"}]},
    {question: "أي الشكل يأتي قبل دائرة ⚫؟", main:{content:"⚫", label:"دائرة"}, correct:{content:"⬛", label:"مربع"}, options:[{content:"⬛", label:"مربع"}, {content:"⭐", label:"نجمة"}, {content:"🔺", label:"مثلث"}]},
    {question: "ما الذي يأتي بعد التفاحة 🍎؟", main:{content:"🍎", label:"تفاحة"}, correct:{content:"🍌", label:"موز"}, options:[{content:"🍌", label:"موز"}, {content:"🍇", label:"عنب"}, {content:"🍊", label:"برتقال"}]},
    {question: "ما الذي يأتي قبل الموز 🍌؟", main:{content:"🍌", label:"موز"}, correct:{content:"🍎", label:"تفاحة"}, options:[{content:"🍎", label:"تفاحة"}, {content:"🍇", label:"عنب"}, {content:"🍊", label:"برتقال"}]},
    {question: "أي الرقم يأتي بعد 5؟", main:{content:"5️⃣", label:"الرقم 5"}, correct:{content:"6️⃣", label:"الرقم 6"}, options:[{content:"6️⃣", label:"الرقم 6"}, {content:"7️⃣", label:"الرقم 7"}, {content:"4️⃣", label:"الرقم 4"}]},
    {question: "أي الرقم يأتي قبل 8؟", main:{content:"8️⃣", label:"الرقم 8"}, correct:{content:"7️⃣", label:"الرقم 7"}, options:[{content:"7️⃣", label:"الرقم 7"}, {content:"9️⃣", label:"الرقم 9"}, {content:"6️⃣", label:"الرقم 6"}]},
    {question: "أي الحرف يأتي بعد 'ح'؟", main:{content:"ح", label:"الحرف ح"}, correct:{content:"خ", label:"الحرف خ"}, options:[{content:"خ", label:"الحرف خ"}, {content:"ج", label:"الحرف ج"}, {content:"د", label:"الحرف د"}]},
    {question: "أي الحرف يأتي قبل 'و'؟", main:{content:"و", label:"الحرف و"}, correct:{content:"هـ", label:"الحرف هـ"}, options:[{content:"هـ", label:"الحرف هـ"}, {content:"ح", label:"الحرف ح"}, {content:"ز", label:"الحرف ز"}]},
    {question: "أي الشكل يأتي بعد نجمة ⭐؟", main:{content:"⭐", label:"نجمة"}, correct:{content:"🔺", label:"مثلث"}, options:[{content:"🔺", label:"مثلث"}, {content:"⬛", label:"مربع"}, {content:"⚫", label:"دائرة"}]},
    {question: "أي الشكل يأتي قبل مربع ⬛؟", main:{content:"⬛", label:"مربع"}, correct:{content:"🔺", label:"مثلث"}, options:[{content:"🔺", label:"مثلث"}, {content:"⚫", label:"دائرة"}, {content:"⭐", label:"نجمة"}]},
    {question: "ما الذي يأتي بعد الساعة 7؟", main:{content:"🕖", label:"الساعة 7"}, correct:{content:"🕗", label:"الساعة 8"}, options:[{content:"🕗", label:"الساعة 8"}, {content:"🕕", label:"الساعة 6"}, {content:"🕘", label:"الساعة 9"}]},
    {question: "ما الذي يأتي قبل الساعة 10؟", main:{content:"🕙", label:"الساعة 10"}, correct:{content:"🕘", label:"الساعة 9"}, options:[{content:"🕘", label:"الساعة 9"}, {content:"🕚", label:"الساعة 11"}, {content:"🕖", label:"الساعة 7"}]},
    {question: "ما الذي يأتي بعد العنب 🍇؟", main:{content:"🍇", label:"عنب"}, correct:{content:"🍊", label:"برتقال"}, options:[{content:"🍊", label:"برتقال"}, {content:"🍌", label:"موز"}, {content:"🍎", label:"تفاحة"}]},
    {question: "ما الذي يأتي قبل البرتقال 🍊؟", main:{content:"🍊", label:"برتقال"}, correct:{content:"🍇", label:"عنب"}, options:[{content:"🍇", label:"عنب"}, {content:"🍌", label:"موز"}, {content:"🍎", label:"تفاحة"}]},
    {question: "أي الرقم يأتي بعد 9؟", main:{content:"9️⃣", label:"الرقم 9"}, correct:{content:"🔟", label:"الرقم 10"}, options:[{content:"🔟", label:"الرقم 10"}, {content:"8️⃣", label:"الرقم 8"}, {content:"7️⃣", label:"الرقم 7"}]},
    {question: "أي الرقم يأتي قبل 2؟", main:{content:"2️⃣", label:"الرقم 2"}, correct:{content:"1️⃣", label:"الرقم 1"}, options:[{content:"1️⃣", label:"الرقم 1"}, {content:"3️⃣", label:"الرقم 3"}, {content:"0️⃣", label:"الرقم 0"}]},
    {question: "أي الحرف يأتي بعد 'ك'؟", main:{content:"ك", label:"الحرف ك"}, correct:{content:"ل", label:"الحرف ل"}, options:[{content:"ل", label:"الحرف ل"}, {content:"م", label:"الحرف م"}, {content:"خ", label:"الحرف خ"}]},
    {question: "أي الحرف يأتي قبل 'ص'؟", main:{content:"ص", label:"الحرف ص"}, correct:{content:"ش", label:"الحرف ش"}, options:[{content:"ش", label:"الحرف ش"}, {content:"س", label:"الحرف س"}, {content:"ط", label:"الحرف ط"}]},
    {question: "أي الشكل يأتي بعد دائرة ⚫؟", main:{content:"⚫", label:"دائرة"}, correct:{content:"⭐", label:"نجمة"}, options:[{content:"⭐", label:"نجمة"}, {content:"🔺", label:"مثلث"}, {content:"⬛", label:"مربع"}]},
    {question: "أي الشكل يأتي قبل نجمة ⭐؟", main:{content:"⭐", label:"نجمة"}, correct:{content:"⚫", label:"دائرة"}, options:[{content:"⚫", label:"دائرة"}, {content:"🔺", label:"مثلث"}, {content:"⬛", label:"مربع"}]},
    {question: "ما الذي يأتي بعد الساعة 12؟", main:{content:"🕛", label:"الساعة 12"}, correct:{content:"🕐", label:"الساعة 1"}, options:[{content:"🕐", label:"الساعة 1"}, {content:"🕒", label:"الساعة 3"}, {content:"🕑", label:"الساعة 2"}]},
    {question: "ما الذي يأتي قبل الساعة 3؟", main:{content:"🕒", label:"الساعة 3"}, correct:{content:"🕑", label:"الساعة 2"}, options:[{content:"🕑", label:"الساعة 2"}, {content:"🕓", label:"الساعة 4"}, {content:"🕔", label:"الساعة 5"}]},
    {question: "ما الذي يأتي بعد التفاح 🍎؟", main:{content:"🍎", label:"تفاحة"}, correct:{content:"🍇", label:"عنب"}, options:[{content:"🍇", label:"عنب"}, {content:"🍌", label:"موز"}, {content:"🍊", label:"برتقال"}]},
    {question: "ما الذي يأتي قبل العنب 🍇؟", main:{content:"🍇", label:"عنب"}, correct:{content:"🍎", label:"تفاحة"}, options:[{content:"🍎", label:"تفاحة"}, {content:"🍊", label:"برتقال"}, {content:"🍌", label:"موز"}]},
    {question: "أي الرقم يأتي بعد 0؟", main:{content:"0️⃣", label:"الرقم 0"}, correct:{content:"1️⃣", label:"الرقم 1"}, options:[{content:"1️⃣", label:"الرقم 1"}, {content:"2️⃣", label:"الرقم 2"}, {content:"3️⃣", label:"الرقم 3"}]},
    {question: "أي الرقم يأتي قبل 1؟", main:{content:"1️⃣", label:"الرقم 1"}, correct:{content:"0️⃣", label:"الرقم 0"}, options:[{content:"0️⃣", label:"الرقم 0"}, {content:"2️⃣", label:"الرقم 2"}, {content:"3️⃣", label:"الرقم 3"}]}
];

function loadQuestion() {
    if (currentQuestion >= questions.length) { showGameComplete(); return; }
    const question = questions[currentQuestion];

    document.getElementById('question-text').textContent = question.question;
    document.getElementById('main-content').textContent = question.main.content;
    document.getElementById('main-label').textContent = question.main.label;
    document.getElementById('current-question').textContent = currentQuestion + 1;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const optionCard = document.createElement('div');
        optionCard.className = 'option-card';
        optionCard.innerHTML = `<div class="option-content">${option.content}</div><div class="option-label">${option.label}</div>`;
        optionCard.onclick = () => selectAnswer(option, optionCard);
        optionsContainer.appendChild(optionCard);
    });

    selectedAnswer = null;
}

function selectAnswer(answer, cardElement) {
    selectedAnswer = answer;
    document.querySelectorAll('.option-card').forEach(card => { card.style.borderColor = '#e0e0e0'; card.style.background = 'white'; card.style.color=''; });
    cardElement.style.borderColor = '#4ecdc4';
    cardElement.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    cardElement.style.color = 'white';
    setTimeout(checkAnswer, 500);
}

function checkAnswer() {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer.content === question.correct.content;

    if (isCorrect) { score += 10; correctAnswers++; showFeedback(true); }
    else { showFeedback(false); }

    document.getElementById('score').textContent = score;
    document.getElementById('correct-answers').textContent = correctAnswers;
}

function showFeedback(isCorrect) {
    const feedback = document.getElementById('feedback');
    const icon = document.getElementById('feedback-icon');
    const text = document.getElementById('feedback-text');

    feedback.className = isCorrect ? 'feedback success' : 'feedback error';
    icon.textContent = isCorrect ? '🎉' : '😢';
    text.textContent = isCorrect ? 'ممتاز! إجابة صحيحة!' : 'حاول مجدداً!';
    feedback.style.display = 'block';
}

function nextQuestion() {
    document.getElementById('feedback').style.display = 'none';
    currentQuestion++;
    loadQuestion();
}

function showGameComplete() {
    document.querySelector('.question-area').style.display = 'none';
    const gameComplete = document.getElementById('game-complete');
    const finalScoreText = document.getElementById('final-score-text');
    const percentage = Math.round((correctAnswers / questions.length) * 100);
    finalScoreText.textContent = `حصلت على ${correctAnswers} من ${questions.length} إجابة صحيحة (${percentage}%)`;
    gameComplete.style.display = 'block';
}

function restartGame() {
    currentQuestion = 0; score = 0; correctAnswers = 0; selectedAnswer = null;
    document.getElementById('score').textContent = '0';
    document.getElementById('correct-answers').textContent = '0';
    document.getElementById('game-complete').style.display = 'none';
    document.querySelector('.question-area').style.display = 'block';
    loadQuestion();
}

loadQuestion();