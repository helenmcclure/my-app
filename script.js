// -----------------------------
// TASK DEFINITIONS
// -----------------------------
const defaultTasks = [
  { name: "Sleep", value: 10, done: false },
  { name: "Admin", value: 1, done: false },
  { name: "Breakfast", value: 1, done: false },
  { name: "School drop", value: 1, done: false },
  { name: "Writing", value: 1, done: false },
  { name: "Exercise", value: 1, done: false },
  { name: "Zephyr time", value: 1, done: false },
  { name: "Lunch", value: 1, done: false },
  { name: "Housework", value: 1, done: false },
  { name: "Self care", value: 1, done: false },
  { name: "School pickup", value: 1, done: false },
  { name: "Kids", value: 2, done: false },
  { name: "Dinner", value: 1, done: false },
  { name: "Watch something", value: 1, done: false }
];

// -----------------------------
// LOAD / INIT STATE
// -----------------------------
let tasks;

const saved = localStorage.getItem("tasks");

if (saved) {
  tasks = JSON.parse(saved);
} else {
  tasks = JSON.parse(JSON.stringify(defaultTasks));
}

// -----------------------------
// CREATE CHART
// -----------------------------
const ctx = document.getElementById("chart");

const chart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: tasks.map(t => t.name),
    datasets: [{
      data: tasks.map(t => t.value),
      backgroundColor: tasks.map(t => t.done ? "#4CAF50" : "#D3D3D3"),
      borderWidth: 2
    }]
  },
  options: {
    plugins: {
      legend: {
        position: "bottom"
      }
    },
    onClick: (e, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        tasks[index].done = !tasks[index].done;
        updateUI();
      }
    }
  }
});

// -----------------------------
// UPDATE EVERYTHING
// -----------------------------
function updateUI() {
  // Update colors
  chart.data.datasets[0].backgroundColor =
    tasks.map(t => t.done ? "#4CAF50" : "#D3D3D3");

  chart.update();

  // Save progress
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Check completion
  checkCompletion();
}

// -----------------------------
// COMPLETION LOGIC
// -----------------------------
function checkCompletion() {
  const allDone = tasks.every(t => t.done);

  if (allDone) {
    showCompletionScreen();
  }
}

// -----------------------------
// COMPLETION SCREEN
// -----------------------------
function showCompletionScreen() {
  // Hide chart
  document.getElementById("chart").style.display = "none";

  // Clear page and show message
  document.body.innerHTML = `
    <div style="
      display:flex;
      justify-content:center;
      align-items:center;
      height:100vh;
      background:#4CAF50;
      color:white;
      font-family:-apple-system, sans-serif;
      flex-direction:column;
      text-align:center;
    ">
      <h1 style="font-size:48px; margin-bottom:20px;">
        Well done 🎉
      </h1>

      <button onclick="resetApp()" style="
        padding:12px 20px;
        font-size:18px;
        border:none;
        border-radius:8px;
        background:white;
        color:#4CAF50;
        cursor:pointer;
      ">
        Start Again
      </button>
    </div>
  `;
}

// -----------------------------
// RESET FUNCTION
// -----------------------------
function resetApp() {
  localStorage.removeItem("tasks");
  location.reload();
}

// -----------------------------
// INITIAL CHECK (important)
// -----------------------------
checkCompletion();