// ==========================================
// 1. SUPABASE CONFIGURATION
// ==========================================

const BAKERY_PROJECT_URL =
    "https://eppesnkwhjlxoaqcuffr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_8x5cbaISj3cgP7GL6GUcZQ_LI51fhGq";

if (!window.supabase) {
    throw new Error("Supabase library not loaded.");
}

const supabaseClient = window.supabase.createClient(
    BAKERY_PROJECT_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const stockButton = document.getElementById("stockButton");

const triviaBox = document.getElementById("triviaBox");
const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");

const submitAnswerButton =
    document.getElementById("submitAnswerButton");

const feedback = document.getElementById("feedback");

const suggestionBox = document.getElementById("suggestionBox");

const suggestionInput =
    document.getElementById("suggestionInput");

const submitSuggestionButton =
    document.getElementById("submitSuggestionButton");

const suggestionFeedback =
    document.getElementById("suggestionFeedback");

const publicSuggestionsList =
    document.getElementById("publicSuggestionsList");


// ==========================================
// 3. TRIVIA QUESTIONS
// ==========================================

const questions = [

    {
        question: "What is 5 + 3?",
        answer: "8"
    },

    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },

    {
        question: "What is 10 × 2?",
        answer: "20"
    },

    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },

    {
        question: "How many days are there in a week?",
        answer: "7"
    }

];

let selectedQuestion = null;


// ==========================================
// 4. STOCK THE BAKERY BUTTON
// ==========================================

stockButton.addEventListener("click", function () {

    const randomIndex =
        Math.floor(Math.random() * questions.length);

    selectedQuestion = questions[randomIndex];

    questionText.textContent =
        selectedQuestion.question;

    answerInput.value = "";

    feedback.textContent = "";

    suggestionInput.value = "";

    suggestionFeedback.textContent = "";

    suggestionBox.hidden = true;

    triviaBox.hidden = false;

    answerInput.focus();

    triviaBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ==========================================
// 5. SUBMIT TRIVIA ANSWER
// ==========================================

submitAnswerButton.addEventListener(
    "click",
    function () {

        if (!selectedQuestion) {

            feedback.textContent =
                "Please start the trivia first.";

            return;
        }

        const userAnswer =
            answerInput.value.trim().toLowerCase();

        if (userAnswer === "") {

            feedback.textContent =
                "Please enter your answer.";

            return;
        }

        if (userAnswer === selectedQuestion.answer) {

            feedback.textContent =
                "Correct! You can now suggest something for our bakery.";

            suggestionBox.hidden = false;

            suggestionBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        } else {

            feedback.textContent =
                "Not quite! Try again.";

            suggestionBox.hidden = true;

        }

    }
);


// ==========================================
// 6. SUBMIT BAKERY SUGGESTION
// ==========================================

submitSuggestionButton.addEventListener(
    "click",
    async function () {

        const suggestion =
            suggestionInput.value.trim();

        if (suggestion === "") {

            suggestionFeedback.textContent =
                "Please enter your suggestion.";

            return;
        }

        if (suggestion.length > 200) {

            suggestionFeedback.textContent =
                "Suggestion must be within 200 characters.";

            return;
        }

        submitSuggestionButton.disabled = true;

        suggestionFeedback.textContent =
            "Submitting your suggestion...";

        try {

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

            suggestionFeedback.textContent =
                "Thank you! Your suggestion has been submitted successfully.";

            suggestionInput.value = "";

            await loadPublicSuggestions();

        } catch (error) {

            console.error(
                "Suggestion submission failed:",
                error
            );

            suggestionFeedback.textContent =
                "Unable to submit your suggestion. Please try again.";

        } finally {

            submitSuggestionButton.disabled = false;

        }

    }
);


// ==========================================
// 7. LOAD PUBLIC COMMUNITY SUGGESTIONS
// ==========================================

async function loadPublicSuggestions() {

    if (!publicSuggestionsList) {
        return;
    }

    publicSuggestionsList.textContent =
        "Loading community suggestions...";

    try {

        const { data, error } = await supabaseClient
            .from("suggestions")
            .select("id, suggestion, status, created_at")
            .order("created_at", {
                ascending: false
            });

        if (error) {
            throw error;
        }

        publicSuggestionsList.replaceChildren();

        if (!data || data.length === 0) {

            publicSuggestionsList.textContent =
                "No suggestions yet. Be the first to suggest something!";

            return;
        }

        data.forEach(function (item) {

            const suggestionCard =
                document.createElement("div");

            suggestionCard.className =
                "public-suggestion-card";

            const suggestionText =
                document.createElement("p");

            suggestionText.textContent =
                item.suggestion;

            const statusText =
                document.createElement("span");

            const status =
                (item.status || "pending")
                .toLowerCase()
                .trim();

            statusText.className =
                "suggestion-status";

            if (status === "added") {

                statusText.classList.add("status-added");

                statusText.textContent = "ADDED";

            } else if (status === "rejected") {

                statusText.classList.add("status-rejected");

                statusText.textContent = "REJECTED";

            } else {

                statusText.classList.add("status-pending");

                statusText.textContent = "PENDING";

            }

            suggestionCard.appendChild(suggestionText);

            suggestionCard.appendChild(statusText);

            publicSuggestionsList.appendChild(
                suggestionCard
            );

        });

    } catch (error) {

        console.error(
            "Error loading public suggestions:",
            error
        );

        publicSuggestionsList.textContent =
            "Unable to load community suggestions. Please try again.";

    }

}


// ==========================================
// 8. IDENTIFY BAKERY ITEM EMOJI
// ==========================================

function getBakeryEmoji(suggestion) {

    const item = suggestion.toLowerCase();

    const emojiMap = [

        { keywords: ["cake", "birthday"], emoji: "🎂" },
        { keywords: ["cupcake"], emoji: "🧁" },
        { keywords: ["donut", "doughnut"], emoji: "🍩" },
        { keywords: ["cookie", "cookies"], emoji: "🍪" },
        { keywords: ["bread", "loaf"], emoji: "🍞" },
        { keywords: ["croissant"], emoji: "🥐" },
        { keywords: ["bagel"], emoji: "🥯" },
        { keywords: ["pie"], emoji: "🥧" },
        { keywords: ["chocolate"], emoji: "🍫" },
        { keywords: ["ice cream", "icecream"], emoji: "🍨" },
        { keywords: ["pudding"], emoji: "🍮" },
        { keywords: ["macaron"], emoji: "🍬" },
        { keywords: ["waffle"], emoji: "🧇" },
        { keywords: ["pancake"], emoji: "🥞" }

    ];

    for (const itemType of emojiMap) {

        if (
            itemType.keywords.some(function (word) {
                return item.includes(word);
            })
        ) {

            return itemType.emoji;

        }

    }

    return "🧁";

}


// ==========================================
// 9. LOAD APPROVED ITEMS INTO BAKERY
// ==========================================

async function loadApprovedItems() {

    const shelves = [

        document.getElementById("shelf1"),
        document.getElementById("shelf2"),
        document.getElementById("shelf3")

    ];

    if (shelves.some(shelf => !shelf)) {

        console.error("One or more bakery shelves were not found.");

        return;
    }

    try {

        const { data, error } = await supabaseClient
            .from("suggestions")
            .select("id, suggestion")
            .eq("status", "added")
            .order("created_at", {
                ascending: true
            }).limit(5);

        if (error) {
            throw error;
        }

        // Remove previously generated community items.
        // Original decorative items remain untouched.

        shelves.forEach(function (shelf) {

            shelf
                .querySelectorAll(".community-bakery-item")
                .forEach(function (item) {
                    item.remove();
                });

        });

        if (!data || data.length === 0) {
            return;
        }

        // Place approved suggestions on the shelves.

        data.forEach(function (item, index) {

            const shelfIndex = index % shelves.length;

            const bakeryItem =
                document.createElement("div");

            bakeryItem.className =
                "bakery-item community-bakery-item";

            const emoji =
                document.createElement("span");

            emoji.textContent =
                getBakeryEmoji(item.suggestion);

            const name =
                document.createElement("small");

            name.textContent =
                item.suggestion;

            bakeryItem.appendChild(emoji);

            bakeryItem.appendChild(name);

            shelves[shelfIndex].appendChild(
                bakeryItem
            );

        });

    } catch (error) {

        console.error(
            "Unable to load approved bakery items:",
            error
        );

    }

}


// ==========================================
// 10. LOAD WEBSITE DATA WHEN PAGE OPENS
// ==========================================

loadPublicSuggestions();

loadApprovedItems();


// ==========================================
// 11. ENTER KEY SUPPORT FOR TRIVIA
// ==========================================

answerInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        submitAnswerButton.click();

    }

});


// ==========================================
// 12. CLEAR SUGGESTION FEEDBACK
// ==========================================

suggestionInput.addEventListener("input", function () {

    suggestionFeedback.textContent = "";

});


// ==========================================
// 13. AUTOMATIC BAKERY REFRESH
// ==========================================

// Check for new admin-approved items every 30 seconds.

setInterval(function () {

    loadApprovedItems();

    loadPublicSuggestions();

}, 30000);