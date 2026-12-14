
/* =========================================
   BUNKBUDDY - ATTENDANCE CALCULATOR
========================================= */

const attendanceForm = document.getElementById("attendanceForm");

const totalInput = document.getElementById("totalClasses");
const attendedInput = document.getElementById("attendedClasses");

const errorMessage = document.getElementById("errorMessage");
const resultSection = document.getElementById("resultSection");

const attendancePercentage = document.getElementById("attendancePercentage");
const progressBar = document.getElementById("progressBar");
const attendanceStatus = document.getElementById("attendanceStatus");

const recommendationIcon = document.getElementById("recommendationIcon");
const recommendationTitle = document.getElementById("recommendationTitle");
const recommendationText = document.getElementById("recommendationText");

const currentYear = document.getElementById("currentYear");

const REQUIRED_ATTENDANCE = 75;

/* 1. Calculate attendance and bunk/recovery counts */

function calculateAttendance(total, attended) {
    const percentage = (attended / total) * 100;

    let bunkCount = 0;
    let recoveryCount = 0;

    if (percentage >= REQUIRED_ATTENDANCE) {
        // Maximum classes that can be missed
        // while keeping attendance at or above 75%.
        bunkCount = Math.floor(
            (4 * attended - 3 * total) / 3
        );
    } else {
        // Minimum consecutive classes required
        // to reach at least 75% attendance.
        recoveryCount = 3 * total - 4 * attended;
    }

    return {
        percentage,
        bunkCount,
        recoveryCount
    };
}

/* 2. Validate user inputs */

function validateInputs() {
    const totalValue = totalInput.value.trim();
    const attendedValue = attendedInput.value.trim();

    if (totalValue === "" || attendedValue === "") {
        return {
            valid: false,
            message: "Please enter both total and attended classes."
        };
    }

    const total = Number(totalValue);
    const attended = Number(attendedValue);

    if (!Number.isSafeInteger(total) ||
        !Number.isSafeInteger(attended)) {
        return {
            valid: false,
            message: "Please enter valid whole numbers only."
        };
    }

    if (total <= 0) {
        return {
            valid: false,
            message: "Total classes must be greater than zero."
        };
    }

    if (attended < 0) {
        return {
            valid: false,
            message: "Attended classes cannot be negative."
        };
    }

    if (attended > total) {
        return {
            valid: false,
            message: "Attended classes cannot exceed total classes."
        };
    }

    return {
        valid: true,
        total,
        attended
    };
}

/* 3. Display the attendance result */

function displayResults(result) {
    const {
        percentage,
        bunkCount,
        recoveryCount
    } = result;

    attendancePercentage.textContent =
        `${percentage.toFixed(2)}%`;

    progressBar.style.width = `${percentage}%`;

    if (percentage >= REQUIRED_ATTENDANCE) {
        attendanceStatus.textContent =
            percentage === REQUIRED_ATTENDANCE
                ? "You are exactly at the 75% attendance target."
                : "Great! You are meeting the attendance requirement.";

        recommendationIcon.textContent = "🎉";
        recommendationTitle.textContent = "Safe Bunk Allowance";

        recommendationText.textContent =
            `You can safely miss ${bunkCount} more ${
                bunkCount === 1 ? "class" : "classes"
            } while keeping your attendance at or above 75%.`;
    } else {
        attendanceStatus.textContent =
            "Your attendance is below the required 75%.";

        recommendationIcon.textContent = "⚠️";
        recommendationTitle.textContent = "Attendance Recovery";

        recommendationText.textContent =
            `You must attend ${recoveryCount} consecutive ${
                recoveryCount === 1 ? "class" : "classes"
            } without missing any to reach 75%.`;
    }

    resultSection.hidden = false;
}

/* 4. Handle calculation and validation */

function updateAttendance() {
    const validation = validateInputs();

    if (!validation.valid) {
        errorMessage.textContent = validation.message;
        resultSection.hidden = true;
        return;
    }

    errorMessage.textContent = "";

    const result = calculateAttendance(
        validation.total,
        validation.attended
    );

    displayResults(result);
}

/* 5. Calculate instantly when inputs change */

totalInput.addEventListener("input", updateAttendance);
attendedInput.addEventListener("input", updateAttendance);

/* 6. Handle form submission */

attendanceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateAttendance();
});

/* 7. Automatically update copyright year */

currentYear.textContent = new Date().getFullYear();

console.log("BunkBuddy loaded successfully!");
