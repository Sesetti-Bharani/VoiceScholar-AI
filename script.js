// HTML Elements

const micBtn = document.getElementById("mic-btn");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const language = document.getElementById("language");
const results = document.getElementById("results");
const resultMessage = document.getElementById("result-message");
const themeBtn = document.getElementById("theme-btn");


// Dark Mode

function updateThemeButton() {
    if (!themeBtn) return;

    themeBtn.textContent =
        document.body.classList.contains("dark-mode")
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

if (themeBtn) {

    try {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
        }
    } catch (error) {
        console.log("Theme storage unavailable");
    }

    updateThemeButton();

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        updateThemeButton();

        try {
            localStorage.setItem(
                "theme",
                document.body.classList.contains("dark-mode")
                ? "dark"
                : "light"
            );
        } catch (error) {
            console.log("Unable to save theme");
        }

    });
}


// Scholarship Database
// Preliminary data: verify official scheme guidelines.

const scholarships = [

    {
        id: 1,
        name: "Central Sector Scholarship",
        category: "Merit Based",
        incomeLimit: 450000,

        eligibility:
            "Above 80th percentile in Class 12, regular degree course and other applicable conditions.",

        keywords: [
            "student", "college", "merit",
            "b.tech", "engineering", "degree"
        ],

        documents:
            "Class 12 Marksheet, Income Certificate, Aadhaar",

        source: "Ministry of Education",

        sourceLink:
            "https://www.education.gov.in/",

        link:
            "https://scholarships.gov.in/"
    },

    {
        id: 2,
        name: "Post Matric Scholarship for OBC",
        category: "OBC",
        incomeLimit: 250000,

        eligibility:
            "OBC, EBC or DNT students pursuing post-matric education. State-specific rules apply.",

        keywords: [
            "obc", "ebc", "dnt",
            "backward", "post matric"
        ],

        documents:
            "Caste Certificate, Income Certificate, Marksheet",

        source:
            "Ministry of Social Justice and Empowerment",

        sourceLink:
            "https://socialjustice.gov.in/",

        link:
            "https://scholarships.gov.in/"
    },

    {
        id: 3,
        name: "Post Matric Scholarship for Students with Disabilities",
        category: "Disability",
        incomeLimit: 250000,

        eligibility:
            "Minimum 40% benchmark disability and other applicable scheme conditions.",

        keywords: [
            "pwd", "disability", "disabled",
            "udid", "divyang"
        ],

        documents:
            "Disability Certificate, UDID Card, Income Certificate, Marksheet",

        source:
            "Department of Empowerment of Persons with Disabilities",

        sourceLink:
            "https://depwd.gov.in/",

        link:
            "https://scholarships.gov.in/"
    },

    {
        id: 4,
        name: "AICTE Pragati Scholarship",
        category: "Girls Education",
        incomeLimit: 800000,

        eligibility:
            "Eligible female students pursuing approved technical education programmes.",

        keywords: [
            "female", "girl", "girls",
            "women", "pragati", "technical"
        ],

        documents:
            "Admission Letter, Income Certificate, Marksheet, Aadhaar",

        source: "AICTE",

        sourceLink:
            "https://www.aicte-india.org/",

        link:
            "https://scholarships.gov.in/"
    },

    {
        id: 5,
        name: "AICTE Saksham Scholarship",
        category: "Disability",
        incomeLimit: 800000,

        eligibility:
            "Students with benchmark disabilities pursuing eligible technical education programmes.",

        keywords: [
            "pwd", "disability", "disabled",
            "saksham", "technical"
        ],

        documents:
            "Disability Certificate, Admission Letter, Income Certificate, Marksheet",

        source: "AICTE",

        sourceLink:
            "https://www.aicte-india.org/",

        link:
            "https://scholarships.gov.in/"
    }

];


// Multilingual Dictionary

const dictionary = {

    // Hindi

    "ओबीसी": "obc",
    "पिछड़ा वर्ग": "obc",
    "दिव्यांग": "disability",
    "विकलांग": "disability",
    "छात्र": "student",
    "छात्रा": "female student",
    "कॉलेज": "college",
    "बीटेक": "b.tech",
    "बी टेक": "b.tech",
    "इंजीनियरिंग": "engineering",
    "लड़की": "female",
    "आय": "income",
    "परिवार": "family",
    "लाख": "lakh",
    "हजार": "thousand",
    "दो": "2",
    "तीन": "3",
    "चार": "4",
    "पांच": "5",
    "पाँच": "5",
    "एक": "1",
    "छात्रवृत्ति": "scholarship",

    // Telugu

    "ఓబీసీ": "obc",
    "బీసీ": "obc",
    "వికలాంగ": "disability",
    "దివ్యాంగ": "disability",
    "విద్యార్థి": "student",
    "కాలేజీ": "college",
    "బీటెక్": "b.tech",
    "బీ టెక్": "b.tech",
    "ఇంజనీరింగ్": "engineering",
    "అమ్మాయి": "female",
    "ఆదాయం": "income",
    "కుటుంబ": "family",
    "లక్షలు": "lakh",
    "లక్ష": "lakh",
    "వేలు": "thousand",
    "రెండు": "2",
    "మూడు": "3",
    "నాలుగు": "4",
    "ఐదు": "5",
    "ఒక": "1",
    "స్కాలర్‌షిప్": "scholarship"

};


// Normalize Search Query

function normalizeQuery(text) {

    let query = text.toLowerCase();

    query = query.replace(/[०-९]/g, digit =>
        String(digit.charCodeAt(0) - 0x0966)
    );

    query = query.replace(/[౦-౯]/g, digit =>
        String(digit.charCodeAt(0) - 0x0C66)
    );

    const entries = Object.entries(dictionary)
        .sort((a, b) => b[0].length - a[0].length);

    entries.forEach(([word, replacement]) => {

        query = query.split(word).join(
            " " + replacement + " "
        );

    });

    const numbers = {

        one: "1",
        two: "2",
        three: "3",
        four: "4",
        five: "5",
        six: "6",
        seven: "7",
        eight: "8",
        nine: "9",
        ten: "10"

    };

    Object.entries(numbers).forEach(([word, number]) => {

        query = query.replace(
            new RegExp("\\b" + word + "\\b", "g"),
            number
        );

    });

    return query
        .replace(/\bb[\s.-]*tech\b/g, "b.tech")
        .replace(/(\d),(?=\d)/g, "$1")
        .replace(/\s+/g, " ")
        .trim();

}


// Keyword Matching

function hasKeyword(query, keyword) {

    const safeKeyword = keyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

    return new RegExp(
        "\\b" + safeKeyword + "\\b",
        "i"
    ).test(query);

}


// Income Extraction

function extractIncome(query) {

    if (!/\b(income|salary|annual|earnings)\b/.test(query)) {
        return null;
    }

    const amount = query.match(
        /(\d+(?:\.\d+)?)\s*(lakhs?|lacs?|thousands?|crores?)\b/
    );

    let income = null;

    if (amount) {

        income = Number(amount[1]);

        const unit = amount[2];

        if (unit.startsWith("la")) {
            income *= 100000;
        }

        else if (unit.startsWith("thousand")) {
            income *= 1000;
        }

        else if (unit.startsWith("crore")) {
            income *= 10000000;
        }

    } else {

        const direct = query.match(
            /(?:income|salary|earnings)\s*(?:is|of|:|rs\.?|₹)*\s*(\d+(?:\.\d+)?)/i
        );

        if (direct) {
            income = Number(direct[1]);
        }

    }

    if (income === null || !Number.isFinite(income)) {
        return null;
    }

    if (/\b(monthly|per month)\b/.test(query)) {
        income *= 12;
    }

    return Math.round(income);

}


// Detect Student Profile

function detectProfile(query) {

    let education = "Not provided";

    if (/\b(b\.tech|engineering)\b/.test(query)) {

        education = "B.Tech / Engineering";

    } else if (/\bdiploma\b/.test(query)) {

        education = "Diploma";

    } else if (/\b(college|degree|university)\b/.test(query)) {

        education = "College / University";

    } else if (/\b(school|class 12|class 10)\b/.test(query)) {

        education = "School";

    }

    const categories = [];

    [
        "obc", "sc", "st", "ews",
        "ebc", "dnt", "general"
    ].forEach(category => {

        if (hasKeyword(query, category)) {

            categories.push(category.toUpperCase());

        }

    });

    let disability = null;

    if (
        /\b(no disability|not disabled|without disability|not pwd)\b/.test(query)
    ) {

        disability = false;

    } else if (
        /\b(pwd|disabled|disability|udid|divyang)\b/.test(query)
    ) {

        disability = true;

    }

    const percentage = query.match(
        /(\d+(?:\.\d+)?)\s*(?:%|percent)\s*(?:disability|disabled)/
    );

    const disabilityPercentage =
        percentage ? Number(percentage[1]) : null;

    return {

        education: education,

        categories: categories,

        disability: disability,

        disabilityPercentage: disabilityPercentage,

        female: /\b(female|girl|girls|woman|women)\b/.test(query),

        male: /\b(male|boy|man)\b/.test(query),

        income: extractIncome(query)

    };

}


// Currency Formatting

function formatMoney(amount) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR",

        maximumFractionDigits: 0

    }).format(amount);

}


// Display Student Profile

function displayProfile(profile) {

    document.getElementById("profile").hidden = false;

    document.getElementById("education").textContent =
        profile.education;

    document.getElementById("student-category").textContent =
        profile.categories.join(" + ") || "Not provided";

    document.getElementById("income").textContent =
        profile.income !== null
        ? formatMoney(profile.income)
        : "Not provided";

    document.getElementById("disability").textContent =
        profile.disability === true
        ? "Mentioned"
        : profile.disability === false
        ? "Not reported"
        : "Not provided";

}


// Explainable Eligibility Checker

function checkEligibility(item, profile) {

    const criteria = [];

    let failed = false;

    // Income Check

    if (profile.income === null) {

        criteria.push(
            "⚠️ Annual family income not provided"
        );

    } else if (profile.income <= item.incomeLimit) {

        criteria.push(
            "✓ Within listed income limit"
        );

    } else {

        criteria.push(
            "✕ Exceeds listed income limit"
        );

        failed = true;

    }

    // Category Check

    if (item.category === "OBC") {

        const matches = profile.categories.some(
            category =>
                ["OBC", "EBC", "DNT"].includes(category)
        );

        if (matches) {

            criteria.push(
                "✓ Relevant category mentioned"
            );

        } else {

            criteria.push(
                "⚠️ Confirm eligible category"
            );

        }

    }

    // Disability Check

    if (item.category === "Disability") {

        if (profile.disability === false) {

            criteria.push(
                "✕ Disability requirement not met"
            );

            failed = true;

        } else if (
            profile.disabilityPercentage !== null &&
            profile.disabilityPercentage < 40
        ) {

            criteria.push(
                "✕ Disability percentage below 40%"
            );

            failed = true;

        } else if (
            profile.disabilityPercentage !== null &&
            profile.disabilityPercentage >= 40 &&
            profile.disabilityPercentage <= 100
        ) {

            criteria.push(
                "✓ Reported disability meets 40% threshold"
            );

        } else {

            criteria.push(
                "⚠️ Verify disability percentage and certificate"
            );

        }

    }

    // Gender Check

    if (item.category === "Girls Education") {

        if (profile.female && !profile.male) {

            criteria.push(
                "✓ Female student mentioned"
            );

        } else if (profile.male && !profile.female) {

            criteria.push(
                "✕ Female-student requirement not met"
            );

            failed = true;

        } else {

            criteria.push(
                "⚠️ Confirm gender requirement"
            );

        }

    }

    // Education Check

    if (item.id === 4 || item.id === 5) {

        if (
            profile.education === "B.Tech / Engineering" ||
            profile.education === "Diploma"
        ) {

            criteria.push(
                "✓ Relevant technical education mentioned"
            );

        } else {

            criteria.push(
                "⚠️ Confirm technical education requirement"
            );

        }

        criteria.push(
            "⚠️ Verify institution and admission conditions"
        );

    }

    if (item.id === 1) {

        criteria.push(
            "⚠️ Verify Class 12 percentile and degree requirements"
        );

    }

    criteria.push(
        "⚠️ Confirm current official scheme guidelines"
    );

    let status;
    let cssClass;

    if (failed) {

        status = "One or more listed criteria not met";

        cssClass = "fail";

    } else if (profile.income === null) {

        status = "More information required";

        cssClass = "pending";

    } else {

        status = "Potential match - verification required";

        cssClass = "pass";

    }

    return {

        criteria,

        status,

        cssClass,

        failed

    };

}


// Find Scholarships

function findScholarships() {

    const originalQuery = searchInput.value.trim();

    results.innerHTML = "";

    if (!originalQuery) {

        document.getElementById("profile").hidden = true;

        resultMessage.textContent =
            "Please enter or speak your scholarship query.";

        return;

    }

    const query = normalizeQuery(originalQuery);

    const profile = detectProfile(query);

    displayProfile(profile);

    const matched = scholarships.map(item => {

        let score = 0;

        item.keywords.forEach(keyword => {

            if (hasKeyword(query, keyword)) {

                score++;

            }

        });

        // Combined Category Matching

        if (
            item.category === "OBC" &&
            profile.categories.some(
                c => ["OBC", "EBC", "DNT"].includes(c)
            )
        ) {

            score += 3;

        }

        if (
            item.category === "Disability" &&
            profile.disability === true
        ) {

            score += 3;

        }

        if (
            item.category === "Girls Education" &&
            profile.female
        ) {

            score += 3;

        }

        if (
            (item.id === 4 || item.id === 5) &&
            profile.education === "B.Tech / Engineering"
        ) {

            score++;

        }

        return {

            ...item,

            score,

            assessment: checkEligibility(item, profile)

        };

    }).filter(item => item.score > 0)

      .sort((a, b) => {

          return Number(a.assessment.failed) -
                 Number(b.assessment.failed) ||
                 b.score - a.score;

      });


    // No Results

    if (matched.length === 0) {

        resultMessage.textContent =
            "No matching scholarships found.";

        results.innerHTML = `

            <div class="empty-state">

                <h3>Try another search</h3>

                <p>
                    Include education, category,
                    disability or income information.
                </p>

            </div>

        `;

        speakResults(0);

        return;

    }


    // Display Results

    resultMessage.textContent =
        matched.length + " potential scholarship matches found.";

    matched.forEach(item => {

        const criteriaHTML =
            item.assessment.criteria.map(
                criterion => `<li>${criterion}</li>`
            ).join("");

        results.innerHTML += `

            <article class="scholarship-card">

                <span class="category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <p class="match-score">

                    Relevance Score: ${item.score}

                </p>

                <div class="eligibility-status ${item.assessment.cssClass}">

                    ${item.assessment.status}

                </div>

                <p>

                    <strong>Listed Income Limit:</strong>

                    ${formatMoney(item.incomeLimit)}

                </p>

                <h4>Eligibility Assessment</h4>

                <ul class="criteria-list">

                    ${criteriaHTML}

                </ul>

                <p>

                    <strong>Eligibility:</strong>

                    ${item.eligibility}

                </p>

                <p>

                    <strong>Documents:</strong>

                    ${item.documents}

                </p>

                <p>

                    <strong>Official Authority:</strong>

                    <a class="source-link"
                       href="${item.sourceLink}"
                       target="_blank"
                       rel="noopener noreferrer">

                        ${item.source}

                    </a>

                </p>

                <div class="card-actions">

                    <a class="portal-btn"
                       href="${item.link}"
                       target="_blank"
                       rel="noopener noreferrer">

                        Visit Official Portal

                    </a>

                    <button class="download-btn"
                            onclick="downloadChecklist(${item.id})">

                        Download Checklist

                    </button>

                </div>

            </article>

        `;

    });

    speakResults(matched.length);

    document.getElementById("scholarships")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// Download Document Checklist

function downloadChecklist(id) {

    const item = scholarships.find(
        scholarship => scholarship.id === id
    );

    if (!item) return;

    let content = "VoiceScholar AI\n";

    content += "Scholarship Document Checklist\n\n";

    content += item.name + "\n\n";

    item.documents.split(",").forEach((doc, index) => {

        content += "[ ] " +
            (index + 1) + ". " +
            doc.trim() + "\n";

    });

    content += "\nOfficial Authority:\n";

    content += item.source + "\n";

    content += item.sourceLink + "\n";

    content += "\nOfficial Portal:\n";

    content += item.link;

    content += "\n\nVerify current requirements on the official portal.";

    const blob = new Blob([content], {

        type: "text/plain;charset=utf-8"

    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;

    anchor.download =
        item.name.replace(/\s+/g, "-") +
        "-Checklist.txt";

    document.body.appendChild(anchor);

    anchor.click();

    anchor.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

}
// Voice Response

function speakResults(count) {

    if (!("speechSynthesis" in window)) return;

    let message;

    if (language.value === "hi-IN") {
        message = `${count} छात्रवृत्तियां मिली हैं।`;
    } else if (language.value === "te-IN") {
        message = `${count} స్కాలర్‌షిప్‌లు కనుగొనబడ్డాయి.`;
    } else {
        message = `${count} potential scholarships found.`;
    }

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = language.value;
    speech.rate = 0.9;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}


// Search Button

searchBtn.addEventListener("click", findScholarships);


// Enter Key Search

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        findScholarships();
    }

});


// Voice Recognition

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener("click", function() {

        recognition.lang = language.value;

        try {
            recognition.start();
        } catch (error) {
            statusText.textContent = "Microphone already active.";
        }

    });

    recognition.onstart = function() {

        statusText.textContent = "Listening...";
        micBtn.classList.add("listening");

    };

    recognition.onresult = function(event) {

        const transcript =
            event.results[0][0].transcript;

        searchInput.value = transcript;

        statusText.textContent = "Voice captured successfully.";

        findScholarships();

    };

    recognition.onerror = function(event) {

        statusText.textContent =
            "Microphone error: " + event.error;

        micBtn.classList.remove("listening");

    };

    recognition.onend = function() {

        micBtn.classList.remove("listening");

        if (statusText.textContent === "Listening...") {
            statusText.textContent = "Tap the microphone to speak.";
        }

    };

} else {

    micBtn.disabled = true;

    statusText.textContent =
        "Voice recognition unavailable. Please type your query.";

}


// Stop Speaking

function stopSpeaking() {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

}


// Clear Search

function clearSearch() {

    stopSpeaking();

    searchInput.value = "";
    results.innerHTML = "";

    resultMessage.textContent =
        "Search using your voice to find scholarships.";

    document.getElementById("profile").hidden = true;

    statusText.textContent =
        "Tap the microphone to speak.";

    searchInput.focus();

}
