const quizdata = [
    {
        question:"What is the capital of India?",
        options:["Chennai","Mumbai","Delhi","Bangalore"],
        answer:"Delhi"
    },

    {
        question:"What is the capital of Tamilnadu?",
        options:["Chennai","Mumbai","Delhi","Bangalore"],
        answer:"Chennai"
    },

    {
        question:"What is the capital of Karnataka?",
        options:["Chennai","Mumbai","Delhi","Bangalore"],
        answer:"Bangalore"
    },    
];

let currentquestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadquestion(){
    const q = quizdata[currentquestion]
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    
    q.options.forEach(opt =>
    {
        const label=document.createElement("label");
        label.innerHTML = `<input type="radio" name="option" value="${opt}">${opt}`;
        optionsEl.appendChild(label);
    })
}

function getselected(){
    const radios = document.querySelectorAll('input[name = "option"]');
    let selected = null;
    radios.forEach(radio =>{
        if (radio.checked){
            selected = radio.value;
        }
    });
    return selected;
}

nextBtn.addEventListener("click",() =>{
    const answer = getselected();
    if (!answer) {
        alert("please select any of the options");
        return;
    }

    if (answer === quizdata[currentquestion].answer)
    {
        score++;
    }

    currentquestion++;

    if (currentquestion < quizdata.length){
        loadquestion()
    } else {
        document.querySelector(".container").innerHTML = `<h2>Your Score: ${score}/${quizdata.length}</h2>`;

    }
});

loadquestion();
