//  Student: Erick Lanchipa 
//   Class: ITN260-601 Web Technologies 
//   Semester: Fall 12/06/2026 
//   Final Project - CyberSafe: Cybersecurity Awareness Quiz

let allQuestions = [];
let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let playerName = "";



// 0. Helper to grab elements faster. 
const $ = (id) => document.querySelector(id);


// 1. Initialize when page Loades.
window.onload = function() {
    fetchQuixData();
    fetchQuoteData();
    displayLeaderboard();
    setupEvents();
};


// 2. Fetch questions.json
async function fetchQuixData() {
    try {
        const res = await fetch("json/questions.json");
        allQuestions = await res.json();
        $("#loading").classList.add("hidden");
        $("#quiz-section").classList.remove("hidden");
    }catch (error) {
        $("#loading").innerHTML = "<p>Error loading questions. Open with Live Server.</p>";
    }
}


// 3. Fetch Live quote from Web API
async function  fetchQuoteData() {
    try {
            const res = await fetch("https://dummyjson.com" + "/quotes/random");
            const data = await res.json();
            $("#api-quote").textContent = `"${data.quote}" - ${data.author}`;
        } catch (error) {
    
            $("#api-quote").textContent = `"Security is a process, not a product." - Bruce Schneier`;
        }

        

    }
    

// 4. Button & form events 
function setupEvents() {
    $("#start-form").addEventListener("submit",  (e) => {
        e.preventDefault();
        playerName = $("#player-name").value.trim();
        const topic = $("#topic-select").value;

        quizQuestions = (topic === "all") ? allQuestions : allQuestions.filter(q => q.category === topic);
        currentIndex = 0;
        score = 0;


        $("#start-screen").classList.add("hidden");
        $("#results-screen").classList.add("hidden");
        $("#question-screen").classList.remove("hidden");
        showQuestion();
        
    });

    $("#next-btn").addEventListener("click", () => {
        currentIndex++;
        currentIndex < quizQuestions.length ? showQuestion() : showResults();

    });


    $("#restart-btn").addEventListener("click", () => {
          $("#results-screen").classList.add("hidden");
          $("#start-screen").classList.remove("hidden");

    });

    $("#new-quote-btn").addEventListener("click", fetchQuoteData);


      $("#clear-scores-btn").addEventListener("click", () => {
         localStorage.removeItem("cybersafeScores");
         displayLeaderboard();

    });
    

    
}

// 5. Display question & answer buttons
function showQuestion() {
    const q = quizQuestions[currentIndex];
    $("#question-counter").textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
    $("#score-display").textContent = `Score: ${score}`;
    $("#question-text").textContent = q.question;
    $("#options-container").innerHTML = "";
    $("#feedback-box").classList.add("hidden");
    $("#next-btn").classList.add("hidden");

    for (let i = 0; i < q.options.length; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = q.options[i];
        btn.onclick = () => checkAnswer(i, btn);
        $("#options-container").appendChild(btn);



    }


}

// 6. Check answer & show explanation
function checkAnswer(selected, btn) {
    const q = quizQuestions[currentIndex];
    const buttons = document.querySelectorAll(".option-btn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (i === q.answer) buttons[i].classList.add("correct");
    }

    if (selected === q.answer) {
        score++;
        $("#score-display").textContent = `Score: ${score}`;
        $("#feedback-title").textContent = "Correct!";

    } else {
        btn.classList.add("incorrect");
        $("#feedback-title").textContent = "Incorrect!";
    }

    $("#feedback-explanation").textContent = q.explanation;
    $("#feedback-box").classList.remove("hidden");
    $("#next-btn").classList.remove("hidden");


}

// 7. Show results & save JSON to LocalStorage
function showResults() {
    $("#question-screen").classList.add("hidden");
    $("#results-screen").classList.remove("hidden");
    $("#final-message").textContent = `Great job, ${playerName}! Your final score:`;
    $("#final-score").textContent = `${score} / ${quizQuestions.length}`;

    const saved = JSON.parse(localStorage.getItem("cybersafeScores")) || [];
    saved.push({ name: playerName, score, total: quizQuestions.length});
    saved.sort((a, b) => (b.score / b.total ) - (a.score / a.total));
    localStorage.setItem("cybersafeScores", JSON.stringify(saved.slice(0, 5)));
    displayLeaderboard();

}

function displayLeaderboard() {
    const body = $("#leaderboard-body");
    const saved = JSON.parse(localStorage.getItem("cybersafeScores")) || [];
    body.innerHTML = saved.length ? "" : `<tr><td colspan="3">No scores saved yet.</td></tr>`;

    for (let i = 0; i < saved.length; i++) {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${i + 1}</td><td>${saved[i].name}</td><td>${saved[i].score} / ${saved[i].total}</td>`;
        body.appendChild(row);
    }
}
