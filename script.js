const BAKERY_PROJECT_URL = "https://eppesnkwhjlxoaqcuffr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY ="sb_publishable_8x5cbaISj3cgP7GL6GUcZQ_LI51fhGq";

if (!window.supabase) {
    throw new Error("Supabase library not loaded. Check index.html.");
}

const supabaseClient = window.supabase.createClient(
    BAKERY_PROJECT_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase URL:", BAKERY_PROJECT_URL);
console.log("Supabase client initialized successfully!");


// ==========================================
// 2. TRIVIA QUESTIONS
// ==========================================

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
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    }
];


// ==========================================
// 3. SELECT HTML ELEMENTS
// ==========================================

const stockButton = document.getElementById("stockButton");

const triviaBox = document.getElementById("triviaBox");
const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const submitAnswerButton = document.getElementById("submitAnswerButton");
const feedback = document.getElementById("feedback");

const suggestionBox = document.getElementById("suggestionBox");
const suggestionInput = document.getElementById("suggestionInput");
const submitSuggestionButton = document.getElementById("submitSuggestionButton");
const suggestionFeedback = document.getElementById("suggestionFeedback");


// ==========================================
// 4. STORE SELECTED QUESTION
// ==========================================

let selectedQuestion = null;


// ==========================================
// 5. STOCK THE BAKERY BUTTON
// ==========================================

stockButton.addEventListener("click", function () {

    const randomIndex = Math.floor(Math.random() * questions.length);

    selectedQuestion = questions[randomIndex];

    triviaBox.hidden = false;

    questionText.textContent = selectedQuestion.question;

    answerInput.value = "";
    feedback.textContent = "";

    suggestionBox.hidden = true;
    suggestionInput.value = "";
    suggestionFeedback.textContent = "";

});


// ==========================================
// 6. SUBMIT TRIVIA ANSWER
// ==========================================

submitAnswerButton.addEventListener("click", function () {

    const userAnswer = answerInput.value.trim();

    if (userAnswer === "") {
        feedback.textContent = "Please enter your answer!";
        return;
    }

    if (
        selectedQuestion &&
        userAnswer.toLowerCase() === selectedQuestion.answer.toLowerCase()
    ) {

        feedback.textContent =
            "Correct! You can now suggest something for our bakery.";

        suggestionBox.hidden = false;

    } else {

        feedback.textContent = "Incorrect! Please try again.";

        suggestionBox.hidden = true;

    }

});


// ==========================================
// 7. SUBMIT BAKERY SUGGESTION
// ==========================================
submitSuggestionButton.addEventListener("click", async function () {

    const suggestion = suggestionInput.value.trim();

    // Validate empty input
    if (suggestion === "") {
        suggestionFeedback.textContent = "Please enter your suggestion!";
        return;
    }

    // Validate character limit
    if (suggestion.length > 200) {
        suggestionFeedback.textContent =
            "Your suggestion must be 200 characters or fewer.";
        return;
    }

    // Prevent multiple submissions
    submitSuggestionButton.disabled = true;
    suggestionFeedback.textContent = "Submitting your suggestion...";

    try {

        // Insert suggestion into Supabase
        const { error } = await supabaseClient
            .from("suggestions")
            .insert([
                {
                    suggestion: suggestion
                }
            ]);

        if (error) {
            throw error;
        }

        // Display success message
        suggestionFeedback.textContent =
            "Thank you! Your suggestion has been submitted successfully.";

        suggestionInput.value = "";

    } catch (error) {

        console.error("Suggestion submission failed:", error);

        suggestionFeedback.textContent =
            "Sorry! We couldn't submit your suggestion. Please try again.";

    } finally {

        submitSuggestionButton.disabled = false;

    }

});
