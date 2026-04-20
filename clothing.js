// Handle the Quiz Submission
function submitQuiz() {
    let quizResults = document.getElementById("quiz-results");
    let stains = document.querySelector('input[name="stains"]:checked');
    let tears = document.querySelector('input[name="tears"]:checked');
    let buttons = document.querySelector('input[name="buttons"]:checked');
    let clean = document.querySelector('input[name="clean"]:checked');
    let style = document.querySelector('input[name="style"]:checked');

    if (!stains || !tears || !buttons || !clean || !style) {
        quizResults.innerHTML = "Please answer all questions.";
        return;
    }

    // Simple result logic based on answers
    if (stains.value === "no" && tears.value === "no" || buttons.value === "no" && clean.value === "yes" && style.value === "yes") {
        quizResults.innerHTML = "Your clothing is in good condition for donation! :)";
    } else {
        quizResults.innerHTML = "Your clothing may need some repairs before donation. :(";
    }
}

function findLocations() {
    let location = document.getElementById('location').value;
    let locationsList = document.getElementById('locations-list');

    if (!location) {
        locationsList.innerHTML = "Please enter a valid location.";
        return;
    }

    // Hard coded locations for demonstration purposes
    let mockLocations = [
        "AMVETS Donation Center  - 5450 New Hope Commons Dr, Durham, NC 27707",
        "Goodwill Industries of Eastern NC - 1115 Weaver Dairy Rd, Chapel Hill, NC 27514",
        "Ronald McDonald House of Chapel Hill - 101 Old Mason Farm Rd, Chapel Hill, NC 27517",
        "Salvation Army Family Store - 1101 E Franklin St, Chapel Hill, NC 27514",
    ];
    let secondMockLocations = [
        "Salvation Army of High Point  - 301 W Green Dr, High Point, NC 27260",
        "Habitat for Humanity of High Point - 133 Qubein Ave, High Point, NC 27262",
        "Helping Hnads High Point - 2301 S Main St, High Point, NC 27263",
        
    ];

    // Display the locations (In a real scenario, fetch from an API or database)
    if (location.toLowerCase().includes("Chapel Hill".toLowerCase()) || location.toLowerCase().includes("Durham".toLowerCase())) {
        locationsList.innerHTML = `<ul>${mockLocations.map(loc => `<li>${loc}</li>`).join('')}</ul>`;
    } else {
        locationsList.innerHTML = `<ul>${secondMockLocations.map(loc => `<li>${loc}</li>`).join('')}</ul>`;
    }
}