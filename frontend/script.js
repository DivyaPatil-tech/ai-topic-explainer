const topicInput = document.getElementById("topicInput");
const generateBtn = document.getElementById("generateBtn");

const loadingSection = document.getElementById("loadingSection");
const emptyState = document.getElementById("emptyState");
const answerSection = document.getElementById("answerSection");

const answerTopic = document.getElementById("answerTopic");
const answerContent = document.getElementById("answerContent");

const downloadBtn = document.getElementById("downloadBtn");
const errorMessage = document.getElementById("errorMessage");


// FastAPI backend URL
const API_URL = "http://127.0.0.1:8000/generate";


// Generate explanation
generateBtn.addEventListener("click", generateExplanation);


// Also allow Enter key
topicInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        generateExplanation();
    }
});


async function generateExplanation() {

    const topic = topicInput.value.trim();


    // Empty topic validation
    if (!topic) {

        showError("Please enter a topic to generate an explanation.");

        return;
    }


    // Start loading state
    generateBtn.disabled = true;

    emptyState.classList.add("hidden");
    answerSection.classList.add("hidden");
    errorMessage.classList.add("hidden");

    loadingSection.classList.remove("hidden");


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                topic: topic
            })
        });


        if (!response.ok) {
            throw new Error("Unable to generate explanation.");
        }


        const data = await response.json();

if (data.error) {
    throw new Error(data.error);
}

answerTopic.textContent = data.topic;
answerContent.innerHTML = formatExplanation(data.explanation);


        // Show answer
        loadingSection.classList.add("hidden");
        answerSection.classList.remove("hidden");


    } catch (error) {

        loadingSection.classList.add("hidden");

        showError(
            "Sorry, we couldn't generate the explanation. Please try again."
        );

    } finally {

        generateBtn.disabled = false;

    }
}


// Simple Markdown-style formatting
function formatExplanation(text) {

    let html = text;

    // Escape HTML
    html = html
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Code blocks
    html = html.replace(
        /```([\s\S]*?)```/g,
        "<pre><code>$1</code></pre>"
    );

    // Headings
    html = html.replace(
        /^### (.*)$/gm,
        "<h3>$1</h3>"
    );

    html = html.replace(
        /^## (.*)$/gm,
        "<h2>$1</h2>"
    );

    html = html.replace(
        /^# (.*)$/gm,
        "<h1>$1</h1>"
    );

    // Bold
    html = html.replace(
        /\*\*(.*?)\*\*/g,
        "<strong>$1</strong>"
    );

    // Italic
    html = html.replace(
        /(?<!\*)\*([^*\n]+)\*(?!\*)/g,
        "<em>$1</em>"
    );

    // Bullet lists
    html = html.replace(
        /(?:^|\n)- (.*(?:\n- .*)*)/g,
        function (match) {

            const items = match
                .trim()
                .split("\n")
                .map(item => item.replace(/^- /, "").trim())
                .map(item => `<li>${item}</li>`)
                .join("");

            return `<ul>${items}</ul>`;
        }
    );

    // Numbered lists
    html = html.replace(
        /(?:^|\n)\d+\. (.*(?:\n\d+\. .*)*)/g,
        function (match) {

            const items = match
                .trim()
                .split("\n")
                .map(item => item.replace(/^\d+\. /, "").trim())
                .map(item => `<li>${item}</li>`)
                .join("");

            return `<ol>${items}</ol>`;
        }
    );

    // Horizontal rule
    html = html.replace(
        /^---$/gm,
        "<hr>"
    );

    // Line breaks
    html = html.replace(/\n/g, "<br>");

    return html;
}

// Error message
function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("hidden");
}


downloadBtn.addEventListener("click", function () {
    const { jsPDF } = window.jspdf;

    const topic = answerTopic.textContent;
    const explanation = answerContent.innerText;

    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    let y = 20;

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("AI Topic Explainer", 20, y);

    y += 12;

    // Topic
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Topic:", 20, y);

    doc.setFont("helvetica", "normal");
    doc.text(topic, 38, y);

    y += 15;

    // Explanation
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(
        explanation,
        pageWidth - 40
    );

    lines.forEach(function (line) {

        if (y > pageHeight - 20) {
            doc.addPage();
            y = 20;
        }

        doc.text(line, 20, y);
        y += 7;
    });

    // Page numbers
    const pageCount = doc.internal.getNumberOfPages();

    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);

        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");

        doc.text(
            `Page ${i} of ${pageCount}`,
            pageWidth - 45,
            pageHeight - 10
        );
    }

    const safeTopic = topic.replace(/[^a-z0-9]/gi, "_");

    doc.save(`${safeTopic}_Explanation.pdf`);
});

