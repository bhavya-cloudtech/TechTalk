
// ========================================
// TECHTALK - CONFIGURATION
// ========================================

const RESEARCH_DURATION = 10 * 60;
const SPEAKING_DURATION = 1 * 60;

const STORAGE_KEY = "techtalk_practice_activity";


// ========================================
// TEMPORARY QUESTION BANK
// ========================================

const technicalTopics = {

    Linux: [
        "What is an inode in Linux?",
        "How do Linux file permissions work?",
        "What is the difference between a process and a thread?"
    ],

    Networking: [
        "What is DNS, and how does it resolve domain names?",
        "What is the difference between TCP and UDP?",
        "How does the TCP three-way handshake work?"
    ],

    Cloud: [
        "What is the difference between IaaS, PaaS and SaaS?",
        "How does AWS IAM work?",
        "What is a Virtual Private Cloud?"
    ],

    DevOps: [
        "What is CI/CD, and why is it important?",
        "What is the difference between Docker and a virtual machine?",
        "How does Kubernetes manage containers?"
    ],

    Security: [
        "What is the principle of least privilege?",
        "What is the difference between authentication and authorization?",
        "How does HTTPS secure communication?"
    ]

};

const allTopics = Object.values(technicalTopics).flat();


// ========================================
// DOM ELEMENTS
// ========================================

const questionElement = document.getElementById("question");

const startButton = document.getElementById("start-btn");
const spinButton = document.getElementById("spin-btn");

const timerElement = document.getElementById("timer");
const timerTitle = document.getElementById("timer-title");
const timerStatus = document.getElementById("timer-status");
const timerRing = document.getElementById("timer-ring");

const sessionCountElement =
    document.getElementById("session-count");

const currentStreakElement =
    document.getElementById("current-streak");

const longestStreakElement =
    document.getElementById("longest-streak");

const activeDaysElement =
    document.getElementById("active-days");

const streakGrid = document.getElementById("streak-grid");

const calendarMonth =
    document.getElementById("calendar-month");

const calendarDetail =
    document.getElementById("calendar-detail");

const prevMonthButton =
    document.getElementById("prev-month");

const nextMonthButton =
    document.getElementById("next-month");


// ========================================
// APPLICATION STATE
// ========================================

let currentQuestion = null;
let timerInterval = null;

let phase = "selection";

let calendarDate = new Date();
calendarDate.setDate(1);


// ========================================
// LOCAL DATE FORMAT
// ========================================

function getDateKey(date = new Date()) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// ========================================
// LOAD PRACTICE ACTIVITY
// ========================================

function loadActivity() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        if (
            !saved ||
            typeof saved !== "object" ||
            Array.isArray(saved)
        ) {
            return {};
        }

        return Object.fromEntries(

            Object.entries(saved).filter(
                ([date, count]) => {

                    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                        return false;
                    }

                    const parsed = new Date(
                        date + "T12:00:00"
                    );

                    return (
                        !Number.isNaN(parsed.getTime()) &&
                        getDateKey(parsed) === date &&
                        Number.isInteger(count) &&
                        count > 0
                    );

                }
            )

        );

    } catch (error) {

        console.error(
            "Unable to load practice activity:",
            error
        );

        return {};

    }

}

let practiceActivity = loadActivity();


// ========================================
// SAVE PRACTICE ACTIVITY
// ========================================

function saveActivity() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(practiceActivity)
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to save practice activity:",
            error
        );

        return false;

    }

}


// ========================================
// RANDOM QUESTION SELECTION
// ========================================

function selectRandomQuestion() {

    const availableTopics = allTopics.filter(
        topic => topic !== currentQuestion
    );

    const questionPool = availableTopics.length > 0
        ? availableTopics
        : allTopics;

    const randomIndex = Math.floor(
        Math.random() * questionPool.length
    );

    currentQuestion = questionPool[randomIndex];

    questionElement.textContent = currentQuestion;

}


// ========================================
// TIMER DISPLAY
// ========================================

function updateTimerDisplay(seconds, totalSeconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    timerElement.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

    const progress = (seconds / totalSeconds) * 100;

    timerRing.style.setProperty(
        "--progress",
        `${progress}%`
    );

}


// ========================================
// COUNTDOWN TIMER
// ========================================

function countdown(duration, onComplete) {

    clearInterval(timerInterval);

    const endTime = Date.now() + duration * 1000;

    updateTimerDisplay(duration, duration);

    timerInterval = setInterval(() => {

        const remaining = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateTimerDisplay(remaining, duration);

        if (remaining === 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            onComplete();

        }

    }, 250);

}


// ========================================
// RESEARCH PHASE
// ========================================

function startResearch() {

    phase = "research";

    startButton.disabled = true;
    spinButton.disabled = true;

    startButton.textContent = "Research in progress";

    timerTitle.textContent = "Research timer";

    timerStatus.textContent =
        "Research and understand the concept.";

    countdown(
        RESEARCH_DURATION,
        finishResearch
    );

}


// ========================================
// RESEARCH COMPLETED
// ========================================

function finishResearch() {

    phase = "preparation";

    timerTitle.textContent = "Ready to speak?";

    timerStatus.textContent =
        "Take a moment to organize your thoughts.";

    updateTimerDisplay(
        SPEAKING_DURATION,
        SPEAKING_DURATION
    );

    startButton.textContent = "Start speaking";

    startButton.disabled = false;

}


// ========================================
// SPEAKING PHASE
// ========================================

function startSpeaking() {

    phase = "speaking";

    startButton.disabled = true;
    spinButton.disabled = true;

    startButton.textContent = "Speaking in progress";

    timerTitle.textContent = "Speaking timer";

    timerStatus.textContent =
        "Explain the concept with confidence.";

    countdown(
        SPEAKING_DURATION,
        finishSpeaking
    );

}


// ========================================
// SESSION COMPLETED
// ========================================

function finishSpeaking() {

    phase = "completed";

    recordPracticeSession();

    timerTitle.textContent = "Session completed!";

    timerStatus.textContent =
        "Well done! Keep practicing and improving.";

    startButton.textContent = "Practice again";

    startButton.disabled = false;

    spinButton.style.display = "none";

}


// ========================================
// RESET SESSION
// ========================================

function resetSession() {

    clearInterval(timerInterval);

    timerInterval = null;

    phase = "selection";

    selectRandomQuestion();

    updateTimerDisplay(
        RESEARCH_DURATION,
        RESEARCH_DURATION
    );

    timerTitle.textContent = "Research timer";

    timerStatus.textContent = "Ready to begin";

    startButton.textContent = "Start research";

    startButton.disabled = false;
    spinButton.disabled = false;

    spinButton.style.display = "";

}


// ========================================
// RECORD COMPLETED PRACTICE SESSION
// ========================================

function recordPracticeSession() {

    const today = getDateKey();

    practiceActivity[today] =
        (practiceActivity[today] || 0) + 1;

    const saved = saveActivity();

    // Return calendar to the current month.

    calendarDate = new Date();
    calendarDate.setDate(1);

    updateActivityDashboard();

    if (!saved) {

        calendarDetail.textContent =
            "Activity recorded but could not be saved.";

    }

}


// ========================================
// CALCULATE CURRENT STREAK
// ========================================

function calculateCurrentStreak() {

    let streak = 0;

    const date = new Date();

    // Preserve yesterday's streak until today ends.

    if (!practiceActivity[getDateKey(date)]) {

        date.setDate(date.getDate() - 1);

    }

    while (practiceActivity[getDateKey(date)] > 0) {

        streak++;

        date.setDate(date.getDate() - 1);

    }

    return streak;

}


// ========================================
// CALCULATE LONGEST STREAK
// ========================================

function calculateLongestStreak() {

    const dates = Object.keys(practiceActivity)
        .filter(date => date <= getDateKey())
        .sort();

    let longest = 0;
    let current = 0;
    let previousDate = null;

    for (const dateKey of dates) {

        if (previousDate === null) {

            current = 1;

        } else {

            const expectedDate = new Date(
                previousDate + "T12:00:00"
            );

            expectedDate.setDate(
                expectedDate.getDate() + 1
            );

            if (getDateKey(expectedDate) === dateKey) {

                current++;

            } else {

                current = 1;

            }

        }

        longest = Math.max(longest, current);

        previousDate = dateKey;

    }

    return longest;

}


// ========================================
// RENDER MONTHLY STREAK CALENDAR
// ========================================

function renderCalendar() {

    streakGrid.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    calendarMonth.textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(year, month, 1);

    const daysInMonth =
        new Date(year, month + 1, 0).getDate();

    // Monday is the first day of the week.

    const offset = (firstDay.getDay() + 6) % 7;

    const today = getDateKey();


    // Empty cells before the first day.

    for (let i = 0; i < offset; i++) {

        const empty = document.createElement("div");

        empty.className = "streak-cell empty";

        empty.setAttribute("aria-hidden", "true");

        streakGrid.appendChild(empty);

    }


    // Generate calendar cells.

    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(year, month, day);

        const dateKey = getDateKey(date);

        const sessions = practiceActivity[dateKey] || 0;

        const cell = document.createElement("button");

        cell.type = "button";

        cell.className = "streak-cell";


        // Format date for tooltip.

        const readableDate = date.toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );


        // Future dates remain empty.

        if (dateKey > today) {

            cell.classList.add("future");

            cell.disabled = true;

        } else {

            const level = Math.min(sessions, 4);

            cell.classList.add(`level-${level}`);

        }


        // Highlight today's date.

        if (dateKey === today) {

            cell.classList.add("today");

            cell.setAttribute("aria-current", "date");

        }


        // Display daily activity information.

        const detail =
            `${readableDate}: ${sessions} completed ` +
            `${sessions === 1 ? "session" : "sessions"}`;

        cell.title = detail;

        cell.setAttribute("aria-label", detail);

        cell.addEventListener("mouseenter", () => {

            calendarDetail.textContent = detail;

        });

        cell.addEventListener("focus", () => {

            calendarDetail.textContent = detail;

        });

        cell.addEventListener("click", () => {

            calendarDetail.textContent = detail;

        });

        streakGrid.appendChild(cell);

    }


    // Prevent navigation into future months.

    const now = new Date();

    nextMonthButton.disabled =
        year > now.getFullYear() ||
        (
            year === now.getFullYear() &&
            month >= now.getMonth()
        );

    calendarDetail.textContent =
        "Select a day to view activity.";

}


// ========================================
// UPDATE ACTIVITY STATISTICS
// ========================================

function updateActivityDashboard() {

    const today = getDateKey();

    const recordedDays = Object.entries(practiceActivity)
        .filter(([date]) => date <= today);

    const totalSessions = recordedDays.reduce(
        (total, [, count]) => total + count,
        0
    );

    currentStreakElement.textContent =
        calculateCurrentStreak();

    longestStreakElement.textContent =
        calculateLongestStreak();

    activeDaysElement.textContent =
        recordedDays.length;

    sessionCountElement.textContent =
        totalSessions;

    renderCalendar();

}


// ========================================
// PRACTICE BUTTON EVENTS
// ========================================

startButton.addEventListener("click", () => {

    switch (phase) {

        case "selection":

            startResearch();

            break;

        case "preparation":

            startSpeaking();

            break;

        case "completed":

            resetSession();

            break;

    }

});


spinButton.addEventListener("click", () => {

    if (phase === "selection") {

        selectRandomQuestion();

    }

});


// ========================================
// CALENDAR NAVIGATION
// ========================================

prevMonthButton.addEventListener("click", () => {

    calendarDate.setMonth(
        calendarDate.getMonth() - 1
    );

    renderCalendar();

});


nextMonthButton.addEventListener("click", () => {

    if (nextMonthButton.disabled) {

        return;

    }

    calendarDate.setMonth(
        calendarDate.getMonth() + 1
    );

    renderCalendar();

});


// ========================================
// TOP NAVIGATION
// ========================================

const navLinks =
    document.querySelectorAll("a.nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// ========================================
// REFRESH ACTIVITY WHEN RETURNING TO TAB
// ========================================

document.addEventListener("visibilitychange", () => {

    if (!document.hidden) {

        updateActivityDashboard();

    }

});


// ========================================
// INITIALIZE APPLICATION
// ========================================

resetSession();

updateActivityDashboard();
