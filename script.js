const questions = [
    {
        question: "What is 5 + 3?",
        answer: "8"
    },
    {
        question: "What is the capital of India?",
        answer: "New Delhi"
    },
    {
        question: "What is 10 * 2?",
        answer: "20"
    }
];
const randomIndex = Math.floor(Math.random() * questions.length);

const selectedQuestion = questions[randomIndex];

console.log(selectedQuestion);
// Select the button from the HTML page
const stockButton = document.getElementById("stockButton");

// Listen for a click event
stockButton.addEventListener("click", function () {

    // Display a message when the button is clicked
    alert("Welcome! Let's stock our bakery together!");

}); 