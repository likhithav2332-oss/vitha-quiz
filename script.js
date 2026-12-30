
const questions = {
    "General Knowledge": {
        Easy: [
            { q: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"], answer: "New Delhi" },
            { q: "How many days are there in a week?", options: ["5", "6", "7", "8"], answer: "7" },
            { q: "Which is the national animal of India?", options: ["Lion", "Tiger", "Elephant", "Deer"], answer: "Tiger" },
            { q: "Which planet do we live on?", options: ["Mars", "Earth", "Venus", "Jupiter"], answer: "Earth" },
            { q: "How many months are in a year?", options: ["10", "11", "12", "13"], answer: "12" },
            { q: "Which is the largest ocean?", options: ["Indian", "Atlantic", "Pacific", "Arctic"], answer: "Pacific" },
            { q: "What is the currency of India?", options: ["Dollar", "Rupee", "Euro", "Yen"], answer: "Rupee" },
            { q: "Who wrote the national anthem of India?", options: ["Tagore", "Gandhi", "Nehru", "Tilak"], answer: "Tagore" },
            { q: "Which festival is known as the festival of lights?", options: ["Holi", "Diwali", "Eid", "Christmas"], answer: "Diwali" },
            { q: "How many colours are in a rainbow?", options: ["5", "6", "7", "8"], answer: "7" }
        ],
        Medium: [
            { q: "Who was the first Prime Minister of India?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Rajendra Prasad"], answer: "Jawaharlal Nehru" },
            { q: "Which is the largest continent?", options: ["Africa", "Europe", "Asia", "Australia"], answer: "Asia" },
            { q: "Where is the Taj Mahal located?", options: ["Delhi", "Agra", "Jaipur", "Mumbai"], answer: "Agra" },
            { q: "Which gas do plants absorb?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide" },
            { q: "Which is the smallest Indian state by area?", options: ["Goa", "Sikkim", "Tripura", "Manipur"], answer: "Goa" },
            { q: "Who discovered the sea route to India?", options: ["Columbus", "Vasco da Gama", "Magellan", "Cook"], answer: "Vasco da Gama" },
            { q: "What is the national flower of India?", options: ["Rose", "Sunflower", "Lotus", "Jasmine"], answer: "Lotus" },
            { q: "Which river is called the Ganga of the South?", options: ["Krishna", "Godavari", "Kaveri", "Narmada"], answer: "Godavari" },
            { q: "Where is the headquarters of the United Nations?", options: ["London", "Paris", "New York", "Geneva"], answer: "New York" },
            { q: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "Korea"], answer: "Japan" }
        ],
        Hard: [
            { q: "Who was the first Indian woman to win an Olympic medal?", options: ["P. T. Usha", "Karnam Malleswari", "Saina Nehwal", "Mary Kom"], answer: "Karnam Malleswari" },
            { q: "Which Indian state has the longest coastline?", options: ["Andhra Pradesh", "Tamil Nadu", "Gujarat", "Kerala"], answer: "Gujarat" },
            { q: "Who founded the Maurya Empire?", options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Harsha"], answer: "Chandragupta Maurya" },
            { q: "Which is the deepest ocean trench?", options: ["Java Trench", "Mariana Trench", "Tonga Trench", "Puerto Rico Trench"], answer: "Mariana Trench" },
            { q: "When was the Indian Constitution adopted?", options: ["1947", "1949", "1950", "1952"], answer: "1949" },
            { q: "Who was the first Indian to travel into space?", options: ["Kalpana Chawla", "Rakesh Sharma", "Sunita Williams", "Vikram Sarabhai"], answer: "Rakesh Sharma" },
            { q: "Which is the largest gland in the human body?", options: ["Pancreas", "Thyroid", "Liver", "Pituitary"], answer: "Liver" },
            { q: "Which planet has the most prominent ring system?", options: ["Mars", "Saturn", "Venus", "Mercury"], answer: "Saturn" },
            { q: "Who was the first woman President of India?", options: ["Indira Gandhi", "Pratibha Patil", "Droupadi Murmu", "Sarojini Naidu"], answer: "Pratibha Patil" },
            { q: "Which element has the chemical symbol W?", options: ["Tungsten", "Tin", "Titanium", "Zinc"], answer: "Tungsten" }
        ]
    },

    Science: {
        Easy: [
            { q: "What is the chemical formula of water?", options: ["CO2", "H2O", "O2", "NaCl"], answer: "H2O" },
            { q: "Which organ pumps blood?", options: ["Brain", "Lungs", "Heart", "Kidney"], answer: "Heart" },
            { q: "How many legs does an insect have?", options: ["4", "6", "8", "10"], answer: "6" },
            { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Saturn"], answer: "Mars" },
            { q: "What do plants need for photosynthesis?", options: ["Sunlight", "Plastic", "Sand", "Oil"], answer: "Sunlight" },
            { q: "Which gas do humans breathe in?", options: ["Oxygen", "Carbon dioxide", "Helium", "Methane"], answer: "Oxygen" },
            { q: "What is the boiling point of water at sea level?", options: ["50°C", "75°C", "100°C", "150°C"], answer: "100°C" },
            { q: "Which part of a plant absorbs water?", options: ["Leaf", "Flower", "Root", "Fruit"], answer: "Root" },
            { q: "What is the centre of an atom called?", options: ["Electron", "Nucleus", "Cell", "Proton"], answer: "Nucleus" },
            { q: "Which sense organ helps us hear?", options: ["Eyes", "Ears", "Nose", "Tongue"], answer: "Ears" }
        ],
        Medium: [
            { q: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: "Newton" },
            { q: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], answer: "Vitamin D" },
            { q: "What is the pH of pure water?", options: ["5", "6", "7", "9"], answer: "7" },
            { q: "Which blood cells help fight infection?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answer: "White blood cells" },
            { q: "What is the largest planet?", options: ["Earth", "Jupiter", "Mars", "Neptune"], answer: "Jupiter" },
            { q: "Which metal is liquid at room temperature?", options: ["Iron", "Mercury", "Copper", "Gold"], answer: "Mercury" },
            { q: "What is the basic unit of life?", options: ["Tissue", "Organ", "Cell", "Atom"], answer: "Cell" },
            { q: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Nitrogen" },
            { q: "What is the speed of light approximately?", options: ["300,000 km/s", "30,000 km/s", "3,000 km/s", "150,000 km/s"], answer: "300,000 km/s" },
            { q: "Which part of the brain controls balance?", options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"], answer: "Cerebellum" }
        ],
        Hard: [
            { q: "What is the atomic number of carbon?", options: ["4", "6", "8", "12"], answer: "6" },
            { q: "Which law explains action and reaction?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravity"], answer: "Newton's Third Law" },
            { q: "What is the powerhouse of a cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], answer: "Mitochondria" },
            { q: "Which particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Photon"], answer: "Electron" },
            { q: "What is the SI unit of electric resistance?", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: "Ohm" },
            { q: "Which scientist proposed the theory of relativity?", options: ["Newton", "Einstein", "Bohr", "Faraday"], answer: "Einstein" },
            { q: "Which enzyme breaks down starch?", options: ["Pepsin", "Amylase", "Lipase", "Trypsin"], answer: "Amylase" },
            { q: "What is the chemical symbol for potassium?", options: ["P", "Po", "K", "Pt"], answer: "K" },
            { q: "Which part of the eye controls the amount of light entering?", options: ["Retina", "Iris", "Cornea", "Lens"], answer: "Iris" },
            { q: "What is the approximate value of acceleration due to gravity on Earth?", options: ["4.9 m/s²", "9.8 m/s²", "15 m/s²", "20 m/s²"], answer: "9.8 m/s²" }
        ]
    },

    Computer: {
        Easy: [
            { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], answer: "Central Processing Unit" },
            { q: "Which device is used to type?", options: ["Mouse", "Monitor", "Keyboard", "Printer"], answer: "Keyboard" },
            { q: "Which device displays output?", options: ["Monitor", "Keyboard", "Scanner", "Mouse"], answer: "Monitor" },
            { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"], answer: "Hyper Text Markup Language" },
            { q: "Which one is an operating system?", options: ["Google", "Windows", "HTML", "Python"], answer: "Windows" },
            { q: "What is the full form of RAM?", options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Ready Application Memory"], answer: "Random Access Memory" },
            { q: "Which device is used to print documents?", options: ["Scanner", "Printer", "Mouse", "Speaker"], answer: "Printer" },
            { q: "Which language is used to style web pages?", options: ["HTML", "CSS", "SQL", "C"], answer: "CSS" },
            { q: "What does URL stand for?", options: ["Uniform Resource Locator", "Universal Record Link", "User Reference Location", "Uniform Read Link"], answer: "Uniform Resource Locator" },
            { q: "Which symbol is used in email addresses?", options: ["#", "@", "&", "%"], answer: "@" }
        ],
        Medium: [
            { q: "Which language is mainly used for web page interactivity?", options: ["JavaScript", "SQL", "C", "HTML"], answer: "JavaScript" },
            { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Quick Language"], answer: "Structured Query Language" },
            { q: "Which memory is volatile?", options: ["ROM", "Hard Disk", "RAM", "DVD"], answer: "RAM" },
            { q: "What is the full form of HTTP?", options: ["Hyper Text Transfer Protocol", "High Transfer Text Process", "Hyper Tool Transfer Program", "Home Text Transfer Protocol"], answer: "Hyper Text Transfer Protocol" },
            { q: "Which company developed Windows?", options: ["Apple", "Microsoft", "Google", "IBM"], answer: "Microsoft" },
            { q: "Which data structure follows FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
            { q: "What is the extension of a JavaScript file?", options: [".html", ".css", ".js", ".java"], answer: ".js" },
            { q: "Which key is commonly used to refresh a webpage?", options: ["F1", "F5", "F2", "F12"], answer: "F5" },
            { q: "What does LAN stand for?", options: ["Local Area Network", "Large Access Network", "Long Area Node", "Linked Application Network"], answer: "Local Area Network" },
            { q: "Which database language is used to retrieve records?", options: ["SELECT", "DELETE", "UPDATE", "DROP"], answer: "SELECT" }
        ],
        Hard: [
            { q: "Which protocol is used for secure web communication?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], answer: "HTTPS" },
            { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: "O(log n)" },
            { q: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Linked List"], answer: "Stack" },
            { q: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Internet", "Application Process Integration", "Automated Programming Input"], answer: "Application Programming Interface" },
            { q: "Which normal form removes partial dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: "2NF" },
            { q: "Which algorithm is used for shortest paths in a weighted graph?", options: ["Bubble Sort", "Dijkstra's Algorithm", "Binary Search", "Insertion Sort"], answer: "Dijkstra's Algorithm" },
            { q: "Which port is commonly used by HTTPS?", options: ["21", "25", "80", "443"], answer: "443" },
            { q: "What does OOP stand for?", options: ["Object Oriented Programming", "Open Operating Process", "Object Output Program", "Online Object Protocol"], answer: "Object Oriented Programming" },
            { q: "Which SQL command removes a table structure?", options: ["DELETE", "DROP", "UPDATE", "SELECT"], answer: "DROP" },
            { q: "Which component translates domain names into IP addresses?", options: ["HTTP", "DNS", "FTP", "HTML"], answer: "DNS" }
        ]
    },

    Sports: {
        Easy: [
            { q: "How many players are in a cricket team?", options: ["9", "10", "11", "12"], answer: "11" },
            { q: "Which sport uses a shuttlecock?", options: ["Tennis", "Badminton", "Football", "Hockey"], answer: "Badminton" },
            { q: "How many rings are in the Olympic symbol?", options: ["4", "5", "6", "7"], answer: "5" },
            { q: "Which sport is played at Wimbledon?", options: ["Cricket", "Tennis", "Football", "Golf"], answer: "Tennis" },
            { q: "What is the national sport of Japan?", options: ["Sumo wrestling", "Cricket", "Football", "Hockey"], answer: "Sumo wrestling" },
            { q: "How many players are on a football team on the field?", options: ["9", "10", "11", "12"], answer: "11" },
            { q: "Which sport uses a bat and ball?", options: ["Swimming", "Cricket", "Boxing", "Running"], answer: "Cricket" },
            { q: "What is the colour of the middle Olympic ring?", options: ["Red", "Blue", "Black", "Green"], answer: "Black" },
            { q: "Which game is played on a chessboard?", options: ["Carrom", "Chess", "Ludo", "Snooker"], answer: "Chess" },
            { q: "How many points is a free throw worth in basketball?", options: ["1", "2", "3", "4"], answer: "1" }
        ],
        Medium: [
            { q: "Who is known as the God of Cricket?", options: ["Virat Kohli", "Sachin Tendulkar", "MS Dhoni", "Rohit Sharma"], answer: "Sachin Tendulkar" },
            { q: "How many sets are usually needed to win a men's Grand Slam tennis match?", options: ["2", "3", "4", "5"], answer: "3" },
            { q: "Which country hosted the 2016 Summer Olympics?", options: ["China", "Brazil", "Japan", "Russia"], answer: "Brazil" },
            { q: "What is the standard distance of a marathon?", options: ["21.1 km", "30 km", "42.195 km", "50 km"], answer: "42.195 km" },
            { q: "Which Indian athlete is known as the Flying Sikh?", options: ["Neeraj Chopra", "Milkha Singh", "P. T. Usha", "Dutee Chand"], answer: "Milkha Singh" },
            { q: "Which sport uses the term 'love' for zero?", options: ["Cricket", "Tennis", "Hockey", "Football"], answer: "Tennis" },
            { q: "In which sport is the term 'checkmate' used?", options: ["Carrom", "Chess", "Boxing", "Golf"], answer: "Chess" },
            { q: "How many players are on a volleyball team on court?", options: ["5", "6", "7", "8"], answer: "6" },
            { q: "Which trophy is awarded in men's international cricket between India and Australia?", options: ["Ashes", "Border-Gavaskar Trophy", "Ranji Trophy", "Davis Cup"], answer: "Border-Gavaskar Trophy" },
            { q: "Which sport is associated with the Davis Cup?", options: ["Tennis", "Badminton", "Football", "Hockey"], answer: "Tennis" }
        ],
        Hard: [
            { q: "Who was the first Indian to win an individual Olympic gold medal?", options: ["Abhinav Bindra", "Neeraj Chopra", "Rajyavardhan Singh Rathore", "Leander Paes"], answer: "Abhinav Bindra" },
            { q: "How many squares are there on a standard chessboard?", options: ["48", "56", "64", "72"], answer: "64" },
            { q: "Which country won the first FIFA World Cup in 1930?", options: ["Brazil", "Argentina", "Uruguay", "Italy"], answer: "Uruguay" },
            { q: "What is the maximum break in snooker?", options: ["100", "147", "150", "155"], answer: "147" },
            { q: "Which Indian won the first badminton Olympic medal?", options: ["Saina Nehwal", "P. V. Sindhu", "Prakash Padukone", "Kidambi Srikanth"], answer: "Saina Nehwal" },
            { q: "How many minutes are there in a standard football match, excluding added time?", options: ["60", "70", "80", "90"], answer: "90" },
            { q: "Which country invented table tennis?", options: ["China", "England", "Japan", "India"], answer: "England" },
            { q: "Which sport awards the Stanley Cup?", options: ["Basketball", "Ice hockey", "Baseball", "Rugby"], answer: "Ice hockey" },
            { q: "What is the official distance of a half marathon?", options: ["10 km", "15 km", "21.0975 km", "25 km"], answer: "21.0975 km" },
            { q: "Which Indian athlete won gold in javelin at the Tokyo Olympics?", options: ["Kishore Jena", "Neeraj Chopra", "Annu Rani", "Devendra Jhajharia"], answer: "Neeraj Chopra" }
        ]
    }
};

const home = document.getElementById("home");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

const playerName = document.getElementById("playerName");
const category = document.getElementById("category");
const difficulty = document.getElementById("difficulty");

const questionNumber = document.getElementById("questionNumber");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const questionDisplay = document.getElementById("question");
const optionsContainer = document.getElementById("options");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;
let name = "";

const totalQuestions = 10;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    name = playerName.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        playerName.focus();
        return;
    }

    const selectedCategory = category.value;
    const selectedDifficulty = difficulty.value;

    quizQuestions = [...questions[selectedCategory][selectedDifficulty]];

    currentQuestion = 0;
    score = 0;

    home.hidden = true;
    resultBox.hidden = true;
    quizBox.hidden = false;

    scoreDisplay.textContent = score;

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);

    answered = false;
    timeLeft = 15;

    const current = quizQuestions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${totalQuestions}`;

    questionDisplay.textContent = current.q;

    scoreDisplay.textContent = score;

    timerDisplay.textContent = timeLeft;

    progressBar.style.width =
        `${(currentQuestion / totalQuestions) * 100}%`;

    optionsContainer.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });

    nextBtn.hidden = true;

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function selectAnswer(button, selectedOption) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const correctAnswer = quizQuestions[currentQuestion].answer;

    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach(option => {
        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        scoreDisplay.textContent = score;
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");
    }

    progressBar.style.width =
        `${((currentQuestion + 1) / totalQuestions) * 100}%`;

    nextBtn.hidden = false;
}

function timeUp() {
    if (answered) return;

    answered = true;

    const correctAnswer = quizQuestions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach(option => {
        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    progressBar.style.width =
        `${((currentQuestion + 1) / totalQuestions) * 100}%`;

    nextBtn.hidden = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    quizBox.hidden = true;
    resultBox.hidden = false;

    document.getElementById("resultName").textContent =
        `Congratulations, ${name}!`;

    document.getElementById("finalScore").textContent =
        `${score} / ${totalQuestions}`;

    const percentage = (score / totalQuestions) * 100;

    let message;

    if (percentage === 100) {
        message = "Perfect score! You are a Quiz Champion! 🏆";
    } else if (percentage >= 70) {
        message = "Excellent performance! Keep it up! 🎉";
    } else if (percentage >= 40) {
        message = "Good effort! Keep practicing! 👍";
    } else {
        message = "Don't give up! Try again and improve! 💪";
    }

    document.getElementById("resultMessage").textContent = message;
}

function restartQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;

    playerName.value = "";

    resultBox.hidden = true;
    quizBox.hidden = true;
    home.hidden = false;

    progressBar.style.width = "0%";
    scoreDisplay.textContent = "0";
}
