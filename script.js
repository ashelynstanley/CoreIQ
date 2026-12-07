
const exerciseOptions = {

    beginner: [
        { name: "Dead Bug", time: "30 seconds", reps: "10 reps" },
        { name: "Bird Dog", time: "30 seconds", reps: "10 reps" },
        { name: "Knee Plank", time: "20 seconds", reps: "Hold" },
        { name: "Glute Bridge", time: "30 seconds", reps: "12 reps" },
        { name: "Standing Knee Raises", time: "30 seconds", reps: "15 reps" }
    ],

    intermediate: [
        { name: "Standard Plank", time: "40 seconds", reps: "Hold" },
        { name: "Bicycle Crunches", time: "30 seconds", reps: "15 reps" },
        { name: "Reverse Crunches", time: "30 seconds", reps: "12 reps" },
        { name: "Mountain Climbers", time: "30 seconds", reps: "20 reps" },
        { name: "Leg Raises", time: "30 seconds", reps: "12 reps" }
    ],

    advanced: [
        { name: "Hollow Body Hold", time: "40 seconds", reps: "Hold" },
        { name: "V-Ups", time: "30 seconds", reps: "15 reps" },
        { name: "Plank Shoulder Taps", time: "40 seconds", reps: "20 reps" },
        { name: "Flutter Kicks", time: "40 seconds", reps: "30 reps" },
        { name: "Side Plank", time: "30 seconds", reps: "Hold each side" }
    ]

};


// DISPLAY TODAY'S DATE
function showDate() {

    const today = new Date();

    document.getElementById("todayDate").textContent =
        today.toDateString();

    document.getElementById("monthName").textContent =
        today.toLocaleString("default", {
            month: "long",
            year: "numeric"
        });

}


// CREATE THE MONTHLY CALENDAR
function createCalendar() {

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendar = document.getElementById("calendar");

    calendar.innerHTML = "";

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Add weekday headings.
    weekdays.forEach(function(day) {

        const heading = document.createElement("div");

        heading.textContent = day;
        heading.className = "day-name";

        calendar.appendChild(heading);

    });

    // Add empty spaces before the first day.
    for (let i = 0; i < firstDay; i++) {

        const emptyDay = document.createElement("div");

        calendar.appendChild(emptyDay);

    }

    // Add the numbered days.
    for (let day = 1; day <= daysInMonth; day++) {

        const dateCell = document.createElement("div");

        dateCell.textContent = day;

        // Highlight today's date.
        if (day === today.getDate()) {

            dateCell.className = "today";

        }

        calendar.appendChild(dateCell);

    }

}


// GET EXERCISES BASED ON USER PREFERENCES
// This function returns an array of exercises.

function getExercises(level, duration) {

    const choices = exerciseOptions[level];

    let numberOfExercises = 3;

    // Longer workouts include more exercises.
    if (duration >= 15) {

        numberOfExercises = 4;

    }

    if (duration >= 20) {

        numberOfExercises = 5;

    }

    return choices.slice(0, numberOfExercises);

}


// DISPLAY THE PERSONALIZED WORKOUT
function displayWorkout(exercises) {

    const results = document.getElementById("workoutResults");

    // Clear previous workout.
    results.innerHTML = "";

    const goals = document.querySelectorAll(".goal:checked");

    const goalHeading = document.createElement("p");

    if (goals.length > 0) {

        const selectedGoals = [];

        goals.forEach(function(goal) {

            selectedGoals.push(goal.value);

        });

        goalHeading.textContent =
            "Your goals: " + selectedGoals.join(", ");

    } else {

        goalHeading.textContent =
            "Your general core workout";

    }

    results.appendChild(goalHeading);


    // Create each exercise.
    exercises.forEach(function(exercise) {

        const exerciseCard = document.createElement("div");

        exerciseCard.className = "exercise";

        const heading = document.createElement("h3");

        heading.textContent = exercise.name;

        const time = document.createElement("p");

        time.textContent = "Duration: " + exercise.time;

        const reps = document.createElement("p");

        reps.textContent = "Repetitions: " + exercise.reps;

        // Add a link to an exercise demonstration.
        const videoLink = document.createElement("a");

        videoLink.textContent = "Watch exercise demonstration";

        videoLink.href =
            "https://www.youtube.com/results?search_query=" +
            encodeURIComponent(exercise.name + " exercise tutorial");

        videoLink.target = "_blank";

        // Add a checkbox to track completion.
        const checkLabel = document.createElement("label");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "exercise-check";

        checkLabel.appendChild(checkbox);

        checkLabel.appendChild(
            document.createTextNode(" Completed")
        );

        // Add everything to the exercise card.
        exerciseCard.appendChild(heading);

        exerciseCard.appendChild(time);

        exerciseCard.appendChild(reps);

        exerciseCard.appendChild(videoLink);

        exerciseCard.appendChild(checkLabel);

        results.appendChild(exerciseCard);

    });


    // Listen for completed exercises.
    const checkboxes = document.querySelectorAll(".exercise-check");

    checkboxes.forEach(function(box) {

        box.addEventListener("change", updateProgress);

    });

    updateProgress();

}


// UPDATE WORKOUT PROGRESS
function updateProgress() {

    const checkboxes = document.querySelectorAll(".exercise-check");

    let completed = 0;

    checkboxes.forEach(function(box) {

        if (box.checked) {

            completed++;

        }

    });

    const total = checkboxes.length;

    document.getElementById("progressText").textContent =
        completed + " of " + total + " exercises completed";

    // Show a message when every exercise is completed.
    if (total > 0 && completed === total) {

        document.getElementById("progressText").textContent =
            "Workout completed!";

    }

}


// SEARCH EXERCISES AND HEALTH INFORMATION
document.getElementById("searchBar").addEventListener("input", function() {

    const searchText = this.value.toLowerCase();

    const results = document.getElementById("searchResults");

    results.innerHTML = "";

    if (searchText === "") {

        return;

    }

    // Collect all exercises from the database.
    const allExercises = [];

    Object.values(exerciseOptions).forEach(function(level) {

        level.forEach(function(exercise) {

            allExercises.push(exercise.name);

        });

    });

    // Search for matching exercises.
    const matches = allExercises.filter(function(exercise) {

        return exercise.toLowerCase().includes(searchText);

    });

    if (matches.length > 0) {

        matches.forEach(function(exercise) {

            const item = document.createElement("p");

            item.textContent = "Exercise: " + exercise;

            results.appendChild(item);

        });

    } else if (
        "health wellness nutrition abdominal anatomy posture".includes(searchText)
    ) {

        const item = document.createElement("p");

        item.textContent =
            "Explore our Health & Wellness section below!";

        results.appendChild(item);

    } else {

        results.textContent = "No matching results found.";

    }

});


// START TODAY'S WORKOUT
document.getElementById("startButton").addEventListener("click", function() {

    const duration = Number(
        document.getElementById("duration").value
    );

    const level = document.getElementById("difficulty").value;

    // Get the exercises for the selected workout.
    const exercises = getExercises(level, duration);

    // Display the personalized workout.
    displayWorkout(exercises);

});


// LOAD THE WEBSITE
// Run these functions when the page opens.

showDate();

createCalendar();
