
/* ==========================
   GET HTML ELEMENTS
========================== */

const promptForm = document.getElementById("promptForm");
const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

const outputBox = document.getElementById("outputBox");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");
const statusMessage = document.getElementById("statusMessage");

let generatedPrompt = "";

/* ==========================
   GENERATE PROMPT
========================== */

promptForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from the form
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value;

    // Check if the task is entered
    if (!task) {
        alert("Please enter a task to generate a prompt.");
        taskInput.focus();
        return;
    }

    // Build the prompt
    generatedPrompt = "";

    if (role) {
        generatedPrompt += `Role: ${role}\n\n`;
    }

    generatedPrompt += `Task: ${task}\n\n`;

    if (context) {
        generatedPrompt += `Context: ${context}\n\n`;
    }

    if (constraints) {
        generatedPrompt += `Constraints: ${constraints}\n\n`;
    }

    if (format) {
        generatedPrompt += `Output Format: ${format}\n`;
    }

    // Display the prompt
    outputBox.innerHTML = "";

    const promptText = document.createElement("div");
    promptText.className = "generated-prompt";
    promptText.textContent = generatedPrompt.trim();

    outputBox.appendChild(promptText);

    // Enable copy button
    copyBtn.disabled = false;

    // Clear status
    statusMessage.textContent = "Prompt generated successfully!";
});

/* ==========================
   COPY PROMPT
========================== */

copyBtn.addEventListener("click", async function() {

    if (!generatedPrompt) {
        return;
    }

    try {
        await navigator.clipboard.writeText(generatedPrompt.trim());

        statusMessage.textContent = "Prompt copied to clipboard!";

    } catch (error) {
        // Fallback for browsers that don't support clipboard access
        const textArea = document.createElement("textarea");

        textArea.value = generatedPrompt.trim();
        document.body.appendChild(textArea);

        textArea.select();

        const copied = document.execCommand("copy");

        textArea.remove();

        statusMessage.textContent = copied
            ? "Prompt copied to clipboard!"
            : "Unable to copy. Please copy manually.";
    }

});

/* ==========================
   LOAD SAMPLE
========================== */

sampleBtn.addEventListener("click", function() {

    roleInput.value = "Act as a college professor";

    taskInput.value =
        "Explain the concept of machine learning.";

    contextInput.value =
        "I am a first-year computer science student.";

    constraintsInput.value =
        "Use simple language and real-life examples.";

    formatInput.value = "Bullet points";

    // Automatically generate the sample prompt
    promptForm.requestSubmit();

});

/* ==========================
   CLEAR ALL
========================== */

clearBtn.addEventListener("click", function() {

    // Clear the form
    promptForm.reset();

    // Clear the generated prompt
    generatedPrompt = "";

    // Restore empty output state
    outputBox.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">✦</div>
            <h3>Your prompt is waiting</h3>
            <p>
                Fill in the form and click
                <strong>Generate Prompt</strong>
                to create your prompt.
            </p>
        </div>
    `;

    // Disable copy button
    copyBtn.disabled = true;

    // Clear status
    statusMessage.textContent = "";

});
