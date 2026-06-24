var questions = [
    {
        question: "Hyper Text Markup Language Stands For ?",
        choices:["HTML","CSS","JQuery","XHTML"],
        answer: "HTML" ,
    },  
    {
        question: "Cascading Style Sheetts Stands For ?",
        choices:["HTML","CSS","JQuery","XHTML"],
        answer: "CSS", 
    },  
    {
        question: "Which is the javascript Framework/library ?",
        choices:["HTML","REACT","JQuery","XHTML"],
        answer: "REACT", 
    },  
    {
        question: "Whic is a best for AI ?",
        choices:["Python","Saass","JQuery","XHTML"],
        answer: "Python", 
    },  
      {
        question: "Whic is a backend Language ?",
        choices:["PHP","HTML","JQuery","XHTML"],
        answer: "PHP"
    },   
];

    var currentQuestionIndex = 0;
    var score = 0;

    //display question
    function displayQuestion() {
        if( currentQuestionIndex <questions.length){
            var currentQuestion = questions[currentQuestionIndex];
            document.getElementById("question").innerText = currentQuestion.question;

            for ( var i = 0; i <currentQuestion.choices.length; i++){
                var button = document.getElementById("btn" + i);
                button.innerText = currentQuestion.choices[i];
                button.onclick = function (){
                    checkAnswer(this.innerText .trim ());

                };
            }
            document.getElementById("progress").innerText = 
            "questions" + (currentQuestionIndex + 1) + "of" + questions.length;
        }  else{
            showScores();
        }
    }
    function showScores (){
        document.getElementById("quiz").innerHTML = "<h2>quiz Completed!</h2> <h2>Your Score: "+ score +
         "</h2><a href='index.html'>Take Quiz Again </a>";

    }


 function checkAnswer (answer) {
    var correctAnswer = questions[currentQuestionIndex].answer;
    if(answer===correctAnswer){
        score++;
    }
currentQuestionIndex++;
displayQuestion();
 }


var timeLeft = 60;
var countdownElemet = document.getElementById("count-down");
function startcountdown () {
    var time = setInterval(function () {
if(timeLeft<=0){
    clearInterval(time);
} else{
  countdownElemet.innerText ="Time Left: " + timeLeft + "Seconds";
  timeLeft--;

}

    },1000);
}


displayQuestion(); 
startcountdown();



