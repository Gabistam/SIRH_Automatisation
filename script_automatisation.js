// Navigation smooth scroll
function scrollToChapter(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Update active nav
        document.querySelectorAll('.nav-chapter').forEach(nav => {
            nav.classList.remove('active');
        });
        event.target.classList.add('active');
    }
}

// Progress bar
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
});

// Initialize quizzes when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeQuizzes();
});

// Quiz data and functions
const quizData = {
    quiz1: [
        {
            question: "Quelle est la différence principale entre digitalisation et automatisation ?",
            options: [
                "La digitalisation coûte plus cher",
                "La digitalisation transforme du papier en numérique, l'automatisation exécute sans intervention humaine",
                "La digitalisation nécessite de l'IA",
                "Ce sont deux synonymes"
            ],
            correct: 1,
            explanation: "La digitalisation = papier → numérique. L'automatisation = exécution automatique sans intervention."
        },
        {
            question: "Que signifie 'automatisation intelligente' ?",
            options: [
                "Système utilisant obligatoirement l'IA",
                "Système analysant le contexte et appliquant des règles conditionnelles",
                "Système sans configuration humaine",
                "Système réservé aux grandes entreprises"
            ],
            correct: 1,
            explanation: "Niveau 2 : analyse de contexte + règles conditionnelles. Pas besoin d'IA !"
        },
        {
            question: "Qu'est-ce qu'un 'connecteur' ?",
            options: [
                "Un câble physique",
                "Un professionnel RH/IT",
                "Un module pré-configuré facilitant la communication entre applications",
                "Un logiciel remplaçant le SIRH"
            ],
            correct: 2,
            explanation: "Interface logicielle pré-construite pour relier deux applications sans coder l'API."
        },
        {
            question: "Quel processus est le PLUS adapté à l'automatisation ?",
            options: [
                "Gestion d'un conflit interpersonnel",
                "Envoi automatique des bulletins de paie",
                "Accompagnement d'un burn-out",
                "Négociation des augmentations salariales"
            ],
            correct: 1,
            explanation: "Tâche répétitive, volumineuse, standardisée = parfait pour l'automatisation !"
        },
        {
            question: "Quel est le principal bénéfice économique de l'automatisation ?",
            options: [
                "Supprimer des postes RH",
                "Réaffecter le temps vers des missions stratégiques",
                "Remplacer complètement le SIRH",
                "Éviter de former les équipes"
            ],
            correct: 1,
            explanation: "Repositionnement vers le haut, pas réduction d'effectifs ! Libérer du temps pour la valeur ajoutée."
        }
    ],
    quiz2: [
        {
            question: "Quel processus automatiser EN PRIORITÉ selon la matrice Impact/Effort ?",
            options: [
                "Processus complexe (15 étapes), 5 fois/an",
                "Processus simple (3 étapes), 200 fois/mois",
                "Processus avec forte dimension relationnelle",
                "Processus qui change tous les trimestres"
            ],
            correct: 1,
            explanation: "Quick win : faible effort (simple) + fort impact (volume élevé) !"
        },
        {
            question: "Que faire AVANT de développer le workflow automatisé ?",
            options: [
                "Former tous les utilisateurs",
                "Calculer le ROI définitif",
                "Modéliser le processus cible et anticiper les exceptions",
                "Communiquer massivement"
            ],
            correct: 2,
            explanation: "Phase de conception = modélisation AVANT développement. Sinon, c'est refaire !"
        },
        {
            question: "Résistance au changement : 'L'automatisation va me remplacer'. Meilleure réponse ?",
            options: [
                "Ne vous inquiétez pas, ça ne vous concerne pas",
                "Libérer des tâches répétitives pour missions à forte valeur ajoutée",
                "C'est une décision prise, il faut s'adapter",
                "On verra bien ce qui se passera"
            ],
            correct: 1,
            explanation: "Rassurer ET repositionner = opportunité de monter en compétences !"
        },
        {
            question: "Quelle erreur compromet LE PLUS de projets d'automatisation ?",
            options: [
                "Automatiser un processus mal conçu",
                "Choisir un outil trop cher",
                "Former après le déploiement",
                "Ne pas célébrer les succès"
            ],
            correct: 0,
            explanation: "Garbage in, garbage out ! Toujours optimiser le processus AVANT de l'automatiser."
        },
        {
            question: "Quel KPI est le PLUS important pour le succès à long terme ?",
            options: [
                "Nombre de workflows créés",
                "Coût total de l'outil",
                "Taux d'utilisation et satisfaction des utilisateurs",
                "Temps passé en réunion"
            ],
            correct: 2,
            explanation: "Adoption réelle + satisfaction = vrai succès. Sinon, échec malgré les performances techniques !"
        }
    ]
};

// Fonction pour mélanger un tableau (algorithme Fisher-Yates)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// État des quiz
let quizState = {
    quiz1: { current: 0, score: 0, selectedOption: null, answered: false, shuffledQuestions: [] },
    quiz2: { current: 0, score: 0, selectedOption: null, answered: false, shuffledQuestions: [] }
};

function initializeQuizzes() {
    initializeQuiz('quiz1', quizData.quiz1);
    initializeQuiz('quiz2', quizData.quiz2);
}

function initializeQuiz(quizId, questions) {
    // Créer des questions avec réponses mélangées
    quizState[quizId].shuffledQuestions = questions.map(q => {
        const shuffledOptions = q.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
        const shuffled = shuffleArray(shuffledOptions);
        const newCorrectIndex = shuffled.findIndex(opt => opt.originalIndex === q.correct);

        return {
            question: q.question,
            options: shuffled.map(opt => opt.text),
            correct: newCorrectIndex,
            explanation: q.explanation
        };
    });

    renderCurrentQuestion(quizId);
}

function renderCurrentQuestion(quizId) {
    const container = document.getElementById(`${quizId}-container`);
    const state = quizState[quizId];
    const currentQ = state.shuffledQuestions[state.current];
    const totalQuestions = state.shuffledQuestions.length;

    let html = `
        <div class="quiz-question-container">
            <div style="color: var(--accent-color); font-weight: 600; margin-bottom: 1rem; font-size: 0.95rem;">
                Question ${state.current + 1} sur ${totalQuestions}
            </div>
            <div style="font-size: 1.15rem; font-weight: 600; margin-bottom: 1.5rem; line-height: 1.6;">
                ${currentQ.question}
            </div>
            <div class="quiz-options">
                ${currentQ.options.map((opt, idx) => `
                    <div class="card quiz-option"
                         style="cursor: ${state.answered ? 'default' : 'pointer'};
                                margin-bottom: 0.75rem;
                                padding: 1rem;
                                transition: all 0.3s;
                                ${state.selectedOption === idx && !state.answered ? 'border-color: var(--primary-color); background: var(--bg-light);' : ''}"
                         onclick="${state.answered ? '' : `selectQuizOption('${quizId}', ${idx})`}"
                         data-option="${idx}">
                        ${opt}
                    </div>
                `).join('')}
            </div>

            <div id="${quizId}-feedback" style="display: none; margin-top: 1.5rem;"></div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; gap: 1rem; flex-wrap: wrap;">
                <button class="card"
                        style="cursor: pointer;
                               padding: 0.75rem 2rem;
                               background: ${state.selectedOption !== null && !state.answered ? 'var(--gradient-primary)' : '#9ca3af'};
                               color: white;
                               border: none;
                               font-weight: 600;
                               opacity: ${state.selectedOption !== null && !state.answered ? '1' : '0.6'};
                               pointer-events: ${state.selectedOption !== null && !state.answered ? 'auto' : 'none'};"
                        onclick="validateAnswer('${quizId}')">
                    Valider ma réponse
                </button>

                <button class="card"
                        style="cursor: pointer;
                               padding: 0.75rem 2rem;
                               background: var(--gradient-secondary);
                               color: white;
                               border: none;
                               font-weight: 600;
                               display: ${state.answered ? 'block' : 'none'};"
                        onclick="nextQuestion('${quizId}')"
                        id="${quizId}-next-btn">
                    ${state.current < totalQuestions - 1 ? 'Question suivante →' : 'Voir les résultats'}
                </button>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function selectQuizOption(quizId, optionIndex) {
    const state = quizState[quizId];
    if (state.answered) return;

    state.selectedOption = optionIndex;

    // Mettre à jour visuellement
    const options = document.querySelectorAll(`#${quizId}-container .quiz-option`);
    options.forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.style.borderColor = 'var(--primary-color)';
            opt.style.background = 'var(--bg-light)';
        } else {
            opt.style.borderColor = 'var(--border-color)';
            opt.style.background = 'white';
        }
    });

    // Activer le bouton valider
    const validateBtn = document.querySelector(`#${quizId}-container button`);
    validateBtn.style.background = 'var(--gradient-primary)';
    validateBtn.style.opacity = '1';
    validateBtn.style.pointerEvents = 'auto';
}

function validateAnswer(quizId) {
    const state = quizState[quizId];
    if (state.selectedOption === null || state.answered) return;

    state.answered = true;
    const currentQ = state.shuffledQuestions[state.current];
    const isCorrect = state.selectedOption === currentQ.correct;

    if (isCorrect) {
        state.score++;
    }

    // Afficher le résultat sur les options
    const options = document.querySelectorAll(`#${quizId}-container .quiz-option`);
    options.forEach((opt, idx) => {
        opt.style.pointerEvents = 'none';

        if (idx === currentQ.correct) {
            opt.style.borderColor = 'var(--secondary-color)';
            opt.style.background = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
            opt.innerHTML = '✅ ' + opt.textContent;
        } else if (idx === state.selectedOption && !isCorrect) {
            opt.style.borderColor = 'var(--danger-color)';
            opt.style.background = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
            opt.innerHTML = '❌ ' + opt.textContent;
        } else {
            opt.style.opacity = '0.5';
        }
    });

    // Afficher l'explication
    const feedbackDiv = document.getElementById(`${quizId}-feedback`);
    feedbackDiv.style.display = 'block';
    feedbackDiv.className = isCorrect ? 'alert alert-success' : 'alert alert-warning';
    feedbackDiv.innerHTML = `
        <div class="alert-title">${isCorrect ? '✅ Bonne réponse !' : '❌ Réponse incorrecte'}</div>
        <strong>Explication :</strong> ${currentQ.explanation}
    `;

    // Afficher le bouton suivant
    document.getElementById(`${quizId}-next-btn`).style.display = 'block';

    // Masquer le bouton valider
    document.querySelector(`#${quizId}-container button`).style.display = 'none';
}

function nextQuestion(quizId) {
    const state = quizState[quizId];

    if (state.current < state.shuffledQuestions.length - 1) {
        state.current++;
        state.selectedOption = null;
        state.answered = false;
        renderCurrentQuestion(quizId);
    } else {
        showQuizResults(quizId);
    }
}

function showQuizResults(quizId) {
    const container = document.getElementById(`${quizId}-container`);
    const state = quizState[quizId];
    const total = state.shuffledQuestions.length;
    const score = state.score;
    const percentage = (score / total) * 100;

    let message = '';
    let emoji = '';
    if (percentage === 100) {
        message = 'Parfait ! Vous maîtrisez le sujet.';
        emoji = '🎉';
    } else if (percentage >= 80) {
        message = 'Très bien ! Les concepts essentiels sont acquis.';
        emoji = '👏';
    } else if (percentage >= 60) {
        message = 'Bien ! Quelques révisions à prévoir.';
        emoji = '👍';
    } else {
        message = 'Relisez le cours et retentez le quiz !';
        emoji = '📚';
    }

    const html = `
        <div style="text-align: center; padding: 3rem 1rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
            <div style="font-size: 3rem; font-weight: 700; color: var(--primary-color); margin-bottom: 1rem;">
                ${score}/${total}
            </div>
            <div style="font-size: 1.3rem; color: var(--text-dark); margin-bottom: 2rem;">
                ${message}
            </div>
            <button class="card"
                    style="cursor: pointer;
                           padding: 0.75rem 2rem;
                           background: var(--gradient-primary);
                           color: white;
                           border: none;
                           font-weight: 600;"
                    onclick="resetQuiz('${quizId}')">
                🔄 Recommencer le quiz
            </button>
        </div>
    `;

    container.innerHTML = html;
}

function resetQuiz(quizId) {
    quizState[quizId] = { current: 0, score: 0, selectedOption: null, answered: false, shuffledQuestions: [] };
    initializeQuiz(quizId, quizData[quizId]);
}
