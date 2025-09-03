let questions = [
    {
        question: "Which country is known as the Land of the Rising Sun?",
        options: ["China", "Japan", "Thailand", "India"],
        correctAnswer: "Japan",
        time: 60,
        marks: 2
    },
    {
        question: "Who is the current Prime Minister of Pakistan?",
        options: ["Imran Khan", "Shahbaz Sharif", "Asif Ali Zardari", "Bilawal Bhutto"],
        correctAnswer: "Shahbaz Sharif",
        time: 60,
        marks: 2
    },
    {
        question: "Who is the current President of Pakistan?",
        options: ["Arif Alvi", "Mamnoon Hussain", "Asif Ali Zardari", "Fazal-ur-Rehman"],
        correctAnswer: "Asif Ali Zardariy ",
        time: 60,
        marks: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        correctAnswer: "Mars",
        time: 60,
        marks: 2
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correctAnswer: "Canberra",
        time: 60,
        marks: 2
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        correctAnswer: "Carbon Dioxide",
        time: 60,
        marks: 2
    },
    {
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: ["William Wordsworth", "John Milton", "William Shakespeare", "Charles Dickens"],
        correctAnswer: "William Shakespeare",
        time: 60,
        marks: 2
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        correctAnswer: "Blue Whale",
        time: 60,
        marks: 2
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        correctAnswer: "CSS",
        time: 60,
        marks: 2
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Oxygen", "Iron", "Osmium"],
        correctAnswer: "Oxygen",
        time: 60,
        marks: 2
    }
]

let questionIndex = 0
let totalMarks = 0
let displayQuestion = document.getElementById("displayQuestion")
let displayOptions = document.getElementById("displayOptions")
let currentQuestionNo = document.getElementById("currentQuestionNo")
let totalQuestionNo = document.getElementById("totalQuestionNo")
let timer =  questions[0].time
let box = document.getElementById("box")

let checkAnswer = (a,b,c)=>{
    if(a === b){
        totalMarks += c
    }
    console.log(totalMarks)
    nextQuestion()
}


let renderQuestion = ()=>{
    let currentQuestion = questions[questionIndex]

    currentQuestionNo.innerHTML = questionIndex + 1
    totalQuestionNo.innerHTML = questions.length
    displayQuestion.innerHTML = currentQuestion.question

    displayOptions.innerHTML = ""
    for(let i = 0; i < currentQuestion.options.length; i++){
        let option = currentQuestion.options[i]
        displayOptions.innerHTML +=`<button class="border-2 border-black hover:bg-black hover:text-amber-50 p-2 w-50 rounded-xl hover:cursor-pointer" onclick="checkAnswer('${currentQuestion.correctAnswer}','${option}',${currentQuestion.marks})">${option}</button>`
    }
    
    
}

renderQuestion()

let nextQuestion = ()=>{
    if(questionIndex + 1 === questions.length){
        alert("Quiz Completed and your marks are "+ totalMarks)
        box.innerHTML="QUIZ ENDED"
    }else{
        questionIndex++
        renderQuestion()
        timer = questions[questionIndex].time
        timerDisplay.innerHTML = timer
    }
}

let prevQuestion = ()=>{
    if(questionIndex === 0){
        alert("Press the Next Button")
        timer = questions[questionIndex].time
        timerDisplay.innerHTML = timer


    }else{

        questionIndex--

        renderQuestion()
        timer = questions[questionIndex].time
        timerDisplay.innerHTML = timer

    }
}

const checkTimer = ()=>{
    if(timer ===0){
        nextQuestion()
        timer = currentQuestionNo.time
    }else{
        timer--
    }
    timerDisplay.innerHTML = `⏰${timer}`
}
setInterval(checkTimer,1000)