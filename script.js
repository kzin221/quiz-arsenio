const questions = [
    {
        question: "Qual é o símbolo químico do arsênio na tabela periódica?",
        options: ["Ar", "As", "An", "At"],
        correct: 1
    },
    {
        question: "Qual é o número atômico do arsênio?",
        options: ["13", "33", "43", "53"],
        correct: 1
    },
    {
        question: "O arsênio é classificado como:",
        options: ["Metal alcalino", "Semimetal (metaloide)", "Gás nobre", "Halogênio"],
        correct: 1
    },
    {
        question: "Onde o arsênio pode ser encontrado naturalmente?",
        options: ["Apenas em laboratórios", "Em rochas, solo e água", "Somente em vulcões", "Apenas em alimentos"],
        correct: 1
    },
    {
        question: "Qual alimento é conhecido por conter níveis de arsênio absorvido do solo?",
        options: ["Feijão", "Arroz", "Milho", "Trigo"],
        correct: 1
    },
    {
        question: "Qual é o principal mecanismo de ação tóxica do arsênio no organismo?",
        options: ["Acelera o metabolismo", "Inibe a respiração celular", "Aumenta glóbulos vermelhos", "Dissolve os ossos"],
        correct: 1
    },
    {
        question: "Por que o arsênio foi muito usado como veneno em assassinatos históricos?",
        options: ["Por ter cor vermelha", "Por não ter cheiro nem sabor", "Por agir instantaneamente", "Por ser barato"],
        correct: 1
    },
    {
        question: "Qual composto de arsênio é conhecido como 'o rei dos venenos'?",
        options: ["Arsenato de cálcio", "Trióxido de arsênio", "Sulfeto de arsênio", "Cloreto de arsênio"],
        correct: 1
    },
    {
        question: "Qual organização considera o arsênio uma das 10 substâncias de maior preocupação para a saúde pública?",
        options: ["NASA", "OMS", "UNICEF", "FAO"],
        correct: 1
    },
    {
        question: "Na indústria, o arsênio é utilizado para:",
        options: ["Fabricação de tecidos", "Preservação de madeira e vidros", "Produção de combustíveis", "Fabricação de plásticos"],
        correct: 1
    },
    {
        question: "Antes dos antibióticos, o arsênio foi usado no tratamento de qual doença?",
        options: ["Tuberculose", "Sífilis", "Malária", "Varíola"],
        correct: 1
    },
    {
        question: "Quais são os sintomas iniciais de intoxicação aguda por arsênio?",
        options: ["Febre e manchas", "Náuseas, vômitos e diarreia", "Paralisia muscular", "Perda de consciência"],
        correct: 1
    },
    {
        question: "Até que ano o arsênio fazia parte de raticidas legais no Brasil?",
        options: ["1998", "2005", "2010", "2015"],
        correct: 1
    },
    {
        question: "A exposição crônica ao arsênio pode causar:",
        options: ["Apenas alergias leves", "Câncer e falência de órgãos", "Fortalecimento imunológico", "Apenas irritação na pele"],
        correct: 1
    },
    {
        question: "Atualmente, formulações controladas de arsênio são usadas para tratar:",
        options: ["Diabetes", "Alguns tipos de câncer", "Hipertensão", "Depressão"],
        correct: 1
    }
];

// Embaralhar as opções para que a correta não fique sempre na mesma posição
function shuffleOptions(q) {
    const correctText = q.options[q.correct];
    const shuffled = [...q.options];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return {
        options: shuffled,
        correct: shuffled.indexOf(correctText)
    };
}

let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 30;

function startGame() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('result-screen').classList.add('hidden');
    currentQuestion = 0;
    score = 0;
    shuffleArray(questions);
    document.getElementById('total-q').textContent = questions.length;
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    const shuffled = shuffleOptions(q);

    document.getElementById('question-text').textContent = q.question;
    document.getElementById('current-q').textContent = currentQuestion + 1;
    document.getElementById('score').textContent = score;

    document.getElementById('textA').textContent = shuffled.options[0];
    document.getElementById('textB').textContent = shuffled.options[1];
    document.getElementById('textC').textContent = shuffled.options[2];
    document.getElementById('textD').textContent = shuffled.options[3];

    // Guardar a resposta correta embaralhada
    questions[currentQuestion]._shuffledCorrect = shuffled.correct;

    // Reset visual
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.classList.remove('correct', 'wrong', 'disabled');
    });

    // Timer
    timeLeft = 30;
    document.getElementById('timer').textContent = timeLeft;
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function selectAnswer(index) {
    clearInterval(timer);
    const q = questions[currentQuestion];
    const correctIndex = q._shuffledCorrect;
    const cards = document.querySelectorAll('.option-card');

    cards.forEach(card => card.classList.add('disabled'));

    if (index === correctIndex) {
        cards[index].classList.add('correct');
        score++;
        document.getElementById('score').textContent = score;
    } else {
        cards[index].classList.add('wrong');
        cards[correctIndex].classList.add('correct');
    }

    setTimeout(nextQuestion, 1500);
}

function timeUp() {
    const q = questions[currentQuestion];
    const correctIndex = q._shuffledCorrect;
    const cards = document.querySelectorAll('.option-card');

    cards.forEach(card => card.classList.add('disabled'));
    cards[correctIndex].classList.add('correct');

    setTimeout(nextQuestion, 1500);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timer);
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    const pct = Math.round((score / questions.length) * 100);

    document.getElementById('result-score').textContent = `${score} de ${questions.length} (${pct}%)`;

    if (pct >= 90) {
        document.getElementById('result-title').textContent = "Excelente!";
        document.getElementById('result-emoji').textContent = "🏆";
        document.getElementById('result-msg').textContent = "Você domina o assunto sobre arsênio!";
    } else if (pct >= 70) {
        document.getElementById('result-title').textContent = "Muito Bem!";
        document.getElementById('result-emoji').textContent = "🌟";
        document.getElementById('result-msg').textContent = "Ótimo conhecimento sobre o tema!";
    } else if (pct >= 50) {
        document.getElementById('result-title').textContent = "Bom Trabalho!";
        document.getElementById('result-emoji').textContent = "📚";
        document.getElementById('result-msg').textContent = "Continue estudando!";
    } else {
        document.getElementById('result-title').textContent = "Tente Novamente!";
        document.getElementById('result-emoji').textContent = "💪";
        document.getElementById('result-msg').textContent = "Revise o conteúdo e jogue de novo!";
    }
}

function restartGame() {
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
