// 1. MOBILE NAVIGATION 

const menuBtn = document.querySelector(".menu-btn"); const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) { menuBtn.addEventListener("click", () => { navbar.classList.toggle("show"); }); }

// 2. DARK / LIGHT THEME 

const themeBtn = document.querySelector(".theme-btn");

if (themeBtn) { themeBtn.addEventListener("click", () => { document.body.classList.toggle("light-theme");

    themeBtn.textContent =
        document.body.classList.contains("light-theme")
            ? "☀️"
            : "🌙";
});


}

// 3. WORKOUT CATEGORY FILTER 

// 3. WORKOUT CATEGORY FILTER

const filterBtns = document.querySelectorAll(".filter-btn");
const workoutCards = document.querySelectorAll(".workout-card");

filterBtns.forEach(button => {

    button.addEventListener("click", () => {

        // Update active button
        filterBtns.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Get selected category
        const category = button.getAttribute("data-category");

        // Filter workout cards
        workoutCards.forEach(card => {

            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || category === cardCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// 4. BMI CALCULATOR

const bmiForm = document.querySelector("#bmiForm");

if (bmiForm) {

    bmiForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const weight = Number(document.querySelector("#bmiWeight").value);
        const height = Number(document.querySelector("#bmiHeight").value);

        if (weight <= 0 || height <= 0) {
            alert("Please enter valid values.");
            return;
        }

        const bmi = weight / ((height / 100) ** 2);

        let category = "";

        if (bmi < 18.5) {
            category = "Underweight";
        }
        else if (bmi < 25) {
            category = "Normal Weight";
        }
        else if (bmi < 30) {
            category = "Overweight";
        }
        else {
            category = "Obesity Range";
        }

        document.querySelector("#bmiResult").innerHTML =
            `Your BMI: ${bmi.toFixed(1)}<br>Category: ${category}`;

    });

}

// 5. WATER INTAKE TRACKER

let waterCount = 0;

const waterAdd = document.querySelector("#addWater");
const waterReset = document.querySelector("#resetWater");

function updateWater() {

    document.querySelector("#waterCount").textContent = waterCount;

    document.querySelector("#waterProgress").style.width =
        (waterCount / 8) * 100 + "%";

}

if (waterAdd) {

    waterAdd.addEventListener("click", () => {

        if (waterCount < 8) {
            waterCount++;
            updateWater();
        }

    });

}

if (waterReset) {

    waterReset.addEventListener("click", () => {

        waterCount = 0;
        updateWater();

    });

}


// 6. WORKOUT TIMER 

let timer; let seconds = 0;

const timerDisplay = document.querySelector("#timerDisplay");

const startTimer = document.querySelector("#startTimer"); const pauseTimer = document.querySelector("#pauseTimer"); const resetTimer = document.querySelector("#resetTimer");

function updateTimer() {

const minutes = Math.floor(seconds / 60);
const remainingSeconds = seconds % 60;

if (timerDisplay) {
    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");
}


}

if (startTimer) {

startTimer.addEventListener("click", () => {

    if (!timer) {

        timer = setInterval(() => {

            seconds++;
            updateTimer();

        }, 1000);

    }

});


}

if (pauseTimer) {

pauseTimer.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

});


}

if (resetTimer) {

resetTimer.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

    seconds = 0;

    updateTimer();

});


}
// 7. FITNESS DASHBOARD

const activityForm = document.querySelector("#activityForm");

if (activityForm) {

    activityForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const steps = Number(document.querySelector("#stepsInput").value);
        const calories = Number(document.querySelector("#caloriesInput").value);
        const minutes = Number(document.querySelector("#minutesInput").value);

        document.querySelector("#stepsValue").textContent = steps.toLocaleString();

        document.querySelector("#caloriesValue").textContent = calories;

        document.querySelector("#minutesValue").textContent = minutes;

        const progress = Math.min((steps / 10000) * 100, 100);

        document.querySelector("#goalProgress").style.width = progress + "%";

        document.querySelector("#goalText").textContent =
            progress.toFixed(0) + "% Completed";

    });

}

// 8. CONTACT FORM VALIDATION 

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    document.querySelector("#contactResult").textContent =
        "Thank you! Your message has been received.";

    contactForm.reset();

});


}