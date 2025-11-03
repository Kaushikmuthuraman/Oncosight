// Application State
let currentPage = "landing";
let charts = {};
let currentUser = null; // Currently logged in user
let selectedPatientForDetail = null;
let doctorPatientCharts = {};

// Complete Patient Database with all user data
const patientsDatabase = [
  {
    id: "P001",
    email: "sarah.johnson@example.com",
    password: "password123",
    firstName: "Sarah",
    lastName: "Johnson",
    username: "Sarah",
    age: 42,
    gender: "Female",
    cancerType: "Breast Cancer",
    riskScore: 38,
    riskLevel: "Medium Risk",
    status: "Active",
    lastCheckup: "2025-01-20",
    nextCheckup: "2025-04-20",
    currentMetrics: {
      dailySteps: 9500,
      dailyStepsGoal: 10000,
      exerciseMinutes: 0,
      waterIntake: 7.5,
      waterGoal: 8,
      sleepHours: 7.5,
      sleepGoal: 8,
      healthyMeals: 18,
      mealsGoal: 21,
      sleepQuality: 2,
      bmi: 24.2,
      stressLevel: 5,
    },
    weeklySteps: [9000, 10500, 8500, 9500, 10800, 12000, 9500],
    weeklySleep: [7.5, 8.0, 6.5, 7.0, 8.5, 9.5, 9.0],
    weeklyWater: [7, 8.5, 6, 9.5, 9.5, 8.5, 7.5],
    riskFactors: [
      { factor: "Age", contribution: 15 },
      { factor: "Smoking Status", contribution: 35 },
      { factor: "BMI", contribution: 22 },
      { factor: "Family History", contribution: 25 },
      { factor: "Physical Activity", contribution: 8 },
    ],
    messages: [
      {
        doctor: "Dr. Sarah Johnson",
        date: "2025-01-20",
        title: "Great progress on your lifestyle changes!",
        content:
          "I've reviewed your recent activity data and I'm pleased to see you've been consistently meeting your exercise goals. Keep up the excellent work!",
        important: false,
      },
      {
        doctor: "Dr. Sarah Johnson",
        date: "2025-01-15",
        title: "Recommendation: Increase water intake",
        content:
          "Based on your latest health metrics, I recommend increasing your daily water intake to 8-10 glasses. This can help improve your overall health markers.",
        important: true,
      },
      {
        doctor: "Dr. Sarah Johnson",
        date: "2025-01-10",
        title: "Follow-up appointment scheduled",
        content:
          "Your next check-up is scheduled for February 5th at 2:00 PM. Please continue your current lifestyle routine and we'll review your progress then.",
        important: false,
      },
    ],
    actionItems: [
      {
        title: "Continue daily exercise routine",
        description: "Maintain 10,000 steps per day",
        status: "completed",
      },
      {
        title: "Increase water intake",
        description: "Target 8-10 glasses daily",
        status: "pending",
      },
      {
        title: "Schedule follow-up appointment",
        description: "February 5th at 2:00 PM",
        status: "completed",
      },
    ],
    reports: [
      {
        title: "Cancer Risk Assessment Report",
        date: "2025-01-20",
        status: "Low Risk",
        score: 23,
        trend: "improving",
      },
      {
        title: "Lifestyle Impact Analysis",
        date: "2025-01-15",
        status: "Low Risk",
        score: 25,
        trend: "improving",
      },
      {
        title: "Quarterly Health Summary",
        date: "2025-01-01",
        status: "Medium Risk",
        score: 28,
        trend: "stable",
      },
    ],
  },
  {
    id: "P002",
    email: "michael.chen@example.com",
    password: "password123",
    firstName: "Michael",
    lastName: "Chen",
    username: "michael.chen",
    age: 35,
    gender: "Male",
    cancerType: "Prostate Cancer",
    riskScore: 28,
    riskLevel: "Low Risk",
    status: "Active",
    lastCheckup: "2025-01-18",
    nextCheckup: "2025-04-18",
    currentMetrics: {
      dailySteps: 10850,
      dailyStepsGoal: 10000,
      exerciseMinutes: 0,
      waterIntake: 8.1,
      waterGoal: 8,
      sleepHours: 7.9,
      sleepGoal: 8,
      healthyMeals: 20,
      mealsGoal: 21,
      sleepQuality: 2,
      bmi: 23.5,
      stressLevel: 3,
    },
    weeklySteps: [10200, 10500, 11000, 10800, 11200, 10900, 11000],
    weeklySleep: [7.6, 8.0, 7.8, 8.1, 8.0, 7.9, 8.0],
    weeklyWater: [7.8, 8.0, 8.2, 8.3, 8.4, 8.1, 8.0],
    riskFactors: [
      { factor: "Age", contribution: 12 },
      { factor: "Smoking Status", contribution: 10 },
      { factor: "BMI", contribution: 18 },
      { factor: "Family History", contribution: 20 },
      { factor: "Physical Activity", contribution: 5 },
    ],
    messages: [
      {
        doctor: "Dr. James Wilson",
        date: "2025-01-18",
        title: "Excellent adherence to exercise program",
        content:
          "Your commitment to maintaining high activity levels is outstanding. Risk declining steadily. Keep up this excellent routine.",
        important: false,
      },
      {
        doctor: "Dr. James Wilson",
        date: "2025-01-10",
        title: "Annual checkup scheduled",
        content:
          "Your annual health screening is scheduled for April 18th. Based on current trends, we expect continued improvement.",
        important: false,
      },
    ],
    actionItems: [
      {
        title: "Maintain current exercise level",
        description: "Continue 11,000+ steps daily",
        status: "completed",
      },
      {
        title: "Annual health screening",
        description: "Scheduled for April 18th",
        status: "pending",
      },
    ],
    reports: [
      {
        title: "Quarterly Health Summary",
        date: "2025-01-18",
        status: "Low Risk",
        score: 28,
        trend: "improving",
      },
      {
        title: "Annual Risk Assessment",
        date: "2024-12-15",
        status: "Low Risk",
        score: 32,
        trend: "improving",
      },
    ],
  },
  {
    id: "P003",
    email: "emma.williams@example.com",
    password: "password123",
    firstName: "Emma",
    lastName: "Williams",
    username: "emma.williams",
    age: 55,
    gender: "Female",
    cancerType: "Lung Cancer",
    riskScore: 62,
    riskLevel: "High Risk",
    status: "Active",
    lastCheckup: "2025-01-22",
    nextCheckup: "2025-03-25",
    currentMetrics: {
      dailySteps: 7450,
      dailyStepsGoal: 10000,
      exerciseMinutes: 0,
      waterIntake: 5.8,
      waterGoal: 8,
      sleepHours: 6.9,
      sleepGoal: 8,
      healthyMeals: 14,
      mealsGoal: 21,
      sleepQuality: 1,
      bmi: 28.3,
      stressLevel: 7,
    },
    weeklySteps: [7200, 7400, 7600, 7500, 7300, 7400, 7600],
    weeklySleep: [6.5, 6.8, 7.0, 6.9, 6.8, 7.1, 6.9],
    weeklyWater: [5.5, 5.7, 5.9, 5.8, 5.6, 5.9, 6.0],
    riskFactors: [
      { factor: "Age", contribution: 18 },
      { factor: "Smoking Status", contribution: 45 },
      { factor: "BMI", contribution: 28 },
      { factor: "Family History", contribution: 30 },
      { factor: "Physical Activity", contribution: 15 },
    ],
    messages: [
      {
        doctor: "Dr. Lisa Anderson",
        date: "2025-01-22",
        title: "URGENT: Lifestyle intervention required",
        content:
          "Your current health metrics indicate high risk. We need to implement immediate lifestyle changes. Please review the action items carefully.",
        important: true,
      },
      {
        doctor: "Dr. Lisa Anderson",
        date: "2025-01-20",
        title: "Increase physical activity immediately",
        content:
          "Recommend starting with 8,000 steps daily and gradually increasing to 10,000. This is critical for risk reduction.",
        important: true,
      },
      {
        doctor: "Dr. Lisa Anderson",
        date: "2025-01-15",
        title: "Hydration is critically low",
        content:
          "Your water intake is well below recommended levels. Aim for at least 8 glasses daily to support cellular health.",
        important: true,
      },
      {
        doctor: "Dr. Lisa Anderson",
        date: "2025-01-10",
        title: "Follow-up in 2 months",
        content:
          "Given your risk level, we've scheduled more frequent monitoring. Next appointment March 25th.",
        important: false,
      },
    ],
    actionItems: [
      {
        title: "Increase daily steps to 8,000",
        description: "Start walking program immediately",
        status: "pending",
      },
      {
        title: "Improve hydration",
        description: "Drink minimum 8 glasses water daily",
        status: "pending",
      },
      {
        title: "Improve sleep quality",
        description: "Aim for 7-8 hours nightly",
        status: "pending",
      },
      {
        title: "Attend urgent follow-up",
        description: "March 25th at 1:00 PM",
        status: "pending",
      },
    ],
    reports: [
      {
        title: "High Risk Assessment Report",
        date: "2025-01-22",
        status: "High Risk",
        score: 62,
        trend: "improving",
      },
      {
        title: "Intervention Plan Report",
        date: "2025-01-15",
        status: "High Risk",
        score: 65,
        trend: "stable",
      },
    ],
  },
  {
    id: "P004",
    email: "james.rodriguez@example.com",
    password: "password123",
    firstName: "James",
    lastName: "Rodriguez",
    username: "james.rodriguez",
    age: 48,
    gender: "Male",
    cancerType: "Colorectal Cancer",
    riskScore: 18,
    riskLevel: "Low Risk",
    status: "Active",
    lastCheckup: "2025-01-15",
    nextCheckup: "2025-04-15",
    currentMetrics: {
      dailySteps: 11800,
      dailyStepsGoal: 10000,
      exerciseMinutes: 30,
      waterIntake: 8.9,
      waterGoal: 8,
      sleepHours: 8.2,
      sleepGoal: 8,
      healthyMeals: 20,
      mealsGoal: 21,
      sleepQuality: 3,
      bmi: 22.1,
      stressLevel: 2,
    },
    weeklySteps: [11500, 12000, 12100, 11900, 12200, 11800, 12000],
    weeklySleep: [8.1, 8.2, 8.3, 8.1, 8.2, 8.3, 8.2],
    weeklyWater: [8.8, 8.9, 9.0, 8.8, 9.1, 8.9, 9.0],
    riskFactors: [
      { factor: "Age", contribution: 10 },
      { factor: "Smoking Status", contribution: 5 },
      { factor: "BMI", contribution: 15 },
      { factor: "Family History", contribution: 18 },
      { factor: "Physical Activity", contribution: 3 },
    ],
    messages: [
      {
        doctor: "Dr. Robert Martinez",
        date: "2025-01-15",
        title: "Congratulations on excellent health metrics!",
        content:
          "Your commitment to a healthy lifestyle is exemplary. All metrics exceed targets. Continue current routine for optimal health maintenance.",
        important: false,
      },
    ],
    actionItems: [
      {
        title: "Maintain current lifestyle",
        description: "Continue excellent habits",
        status: "completed",
      },
    ],
    reports: [
      {
        title: "Excellent Health Summary",
        date: "2025-01-15",
        status: "Low Risk",
        score: 18,
        trend: "improving",
      },
      {
        title: "Annual Wellness Report",
        date: "2024-12-01",
        status: "Low Risk",
        score: 21,
        trend: "improving",
      },
      {
        title: "Six-Month Progress",
        date: "2024-09-15",
        status: "Low Risk",
        score: 25,
        trend: "stable",
      },
      {
        title: "Initial Assessment",
        date: "2024-06-01",
        status: "Medium Risk",
        score: 32,
        trend: "improving",
      },
    ],
  },
  {
    id: "P005",
    email: "lisa.thompson@example.com",
    password: "password123",
    firstName: "Lisa",
    lastName: "Thompson",
    username: "lisa.thompson",
    age: 50,
    gender: "Female",
    cancerType: "Breast Cancer",
    riskScore: 45,
    riskLevel: "Medium Risk",
    status: "Active",
    lastCheckup: "2025-01-25",
    nextCheckup: "2025-04-25",
    currentMetrics: {
      dailySteps: 8350,
      dailyStepsGoal: 10000,
      exerciseMinutes: 15,
      waterIntake: 6.9,
      waterGoal: 8,
      sleepHours: 7.3,
      sleepGoal: 8,
      healthyMeals: 16,
      mealsGoal: 21,
      sleepQuality: 2,
      bmi: 26.8,
      stressLevel: 6,
    },
    weeklySteps: [8100, 8300, 8400, 8500, 8400, 8300, 8400],
    weeklySleep: [7.1, 7.2, 7.3, 7.4, 7.3, 7.2, 7.3],
    weeklyWater: [6.7, 6.9, 7.0, 7.1, 6.9, 6.8, 7.0],
    riskFactors: [
      { factor: "Age", contribution: 16 },
      { factor: "Smoking Status", contribution: 25 },
      { factor: "BMI", contribution: 24 },
      { factor: "Family History", contribution: 28 },
      { factor: "Physical Activity", contribution: 12 },
    ],
    messages: [
      {
        doctor: "Dr. Michelle Taylor",
        date: "2025-01-25",
        title: "Good progress on risk reduction",
        content:
          "Your risk score has improved from 52% to 45%. Continue focusing on increasing daily activity and water intake for further improvement.",
        important: false,
      },
      {
        doctor: "Dr. Michelle Taylor",
        date: "2025-01-12",
        title: "Increase activity levels",
        content:
          "Recommend adding 2,000 more steps daily. Small increases can make significant impact on overall risk.",
        important: false,
      },
    ],
    actionItems: [
      {
        title: "Increase daily steps",
        description: "Aim for 10,000 steps per day",
        status: "pending",
      },
      {
        title: "Improve water intake",
        description: "Drink 8 glasses daily",
        status: "pending",
      },
      {
        title: "Add healthy meals",
        description: "Increase to 18-21 meals per week",
        status: "pending",
      },
    ],
    reports: [
      {
        title: "Risk Reduction Progress",
        date: "2025-01-25",
        status: "Medium Risk",
        score: 45,
        trend: "improving",
      },
      {
        title: "Lifestyle Impact Analysis",
        date: "2025-01-10",
        status: "Medium Risk",
        score: 48,
        trend: "improving",
      },
      {
        title: "Initial Assessment",
        date: "2024-12-15",
        status: "Medium Risk",
        score: 52,
        trend: "stable",
      },
    ],
  },
];

// Doctor Patients Database - use same data as main database
const doctorPatientsDatabase = patientsDatabase.map((p) => ({
  id: p.id,
  firstName: p.firstName,
  lastName: p.lastName,
  age: p.age,
  gender: p.gender,
  cancerType: p.cancerType,
  riskScore: p.riskScore,
  riskLevel: p.riskLevel,
  status: p.status,
  lastCheckup: p.lastCheckup,
  nextCheckup: p.nextCheckup,
  metrics: {
    dailySteps: p.currentMetrics.dailySteps,
    waterIntake: p.currentMetrics.waterIntake,
    sleepHours: p.currentMetrics.sleepHours,
    bmi: p.currentMetrics.bmi,
  },
  weeklySteps: p.weeklySteps,
  weeklyWater: p.weeklyWater,
  weeklySleep: p.weeklySleep,
  notes:
    p.messages.length > 0
      ? "Patient under active monitoring."
      : "Routine monitoring.",
}));

// Current simulator state
let simulatorState = null;

// Initialize the application
document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  initializeButtons();
  initializeTabs();
  initializeForms();
  initializeSimulator();
  initializeAuthPages();
  initializeDoctorPortal();
  showPage("landing");
});

// Navigation
function initializeNavigation() {
  const navTabs = document.querySelectorAll(".nav-tab");
  navTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const page = this.dataset.page;
      showPage(page);
      updateActiveNavTab(this);
    });
  });
}

function updateActiveNavTab(activeTab) {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.remove("active");
  });
  activeTab.classList.add("active");
}

function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  // Show the selected page
  const targetPage = document.getElementById(pageName + "-page");
  if (targetPage) {
    targetPage.classList.add("active");
    currentPage = pageName;

    // Show or hide navbar based on page
    const navbar = document.getElementById("navbar");
    if (
      pageName === "landing" ||
      pageName === "login" ||
      pageName === "register"
    ) {
      navbar.style.display = "none";
    } else {
      navbar.style.display = "block";
    }

    // Special handling for doctor portal
    if (pageName === "doctor-portal") {
      // Ensure we're showing the patients view by default
      document.querySelectorAll(".doctor-nav-btn").forEach((btn) => {
        if (btn.dataset.view === "patients") {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });
      document.querySelectorAll(".doctor-view").forEach((view) => {
        view.classList.remove("active");
      });
      document.getElementById("doctorPatientsView").classList.add("active");
    }

    // Initialize charts when navigating to relevant pages
    if (pageName === "my-health" && !charts.riskFactors) {
      setTimeout(() => {
        initializeRiskFactorsChart();
        if (!charts.comparison) {
          initializeComparisonChart();
        }
      }, 100);
    } else if (pageName === "lifestyle" && !charts.weeklySteps) {
      setTimeout(() => {
        initializeWeeklyStepsChart();
        initializeSleepPatternsChart();
        initializeHydrationChart();
      }, 100);
    }
  }
}

// Button Handlers
function initializeButtons() {
  // Landing page buttons
  const startTrialBtn = document.getElementById("startTrialBtn");
  const signInBtn = document.getElementById("signInBtn");

  if (startTrialBtn) {
    startTrialBtn.addEventListener("click", function () {
      showPage("register");
    });
  }

  if (signInBtn) {
    signInBtn.addEventListener("click", function () {
      showPage("login");
    });
  }

  // Logout button
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      currentUser = null;
      simulatorState = null;
      showPage("landing");
    });
  }

  // Auth page navigation links
  const goToRegisterLink = document.getElementById("goToRegisterLink");
  if (goToRegisterLink) {
    goToRegisterLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("register");
    });
  }

  const goToLoginLink = document.getElementById("goToLoginLink");
  if (goToLoginLink) {
    goToLoginLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("login");
    });
  }

  // Download buttons
  const downloadBtns = document.querySelectorAll(".download-btn");
  downloadBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      this.textContent = "Downloading...";
      setTimeout(() => {
        this.textContent = "Downloaded!";
        setTimeout(() => {
          this.textContent = "Download Report";
        }, 2000);
      }, 1000);
    });
  });
}

// Tab System
function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-button");
  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const tabName = this.dataset.tab;

      // Update active button
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Update active content
      document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
      });
      const targetContent = document.querySelector(
        `[data-tab-content="${tabName}"]`
      );
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
}

// Auth Pages
function initializeAuthPages() {
  // Login form
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailOrUsername = this.querySelector('input[type="text"]').value;
      const password = this.querySelector('input[type="password"]').value;

      // Find user by email or username
      const user = patientsDatabase.find(
        (p) => p.email === emailOrUsername || p.username === emailOrUsername
      );

      if (user && user.password === password) {
        // Login successful
        currentUser = user;
        simulatorState = { ...user.currentMetrics };
        updateUIForLoggedInUser();
        showPage("my-health");
        document.querySelectorAll(".nav-tab").forEach((tab) => {
          if (tab.dataset.page === "my-health") {
            tab.classList.add("active");
          } else {
            tab.classList.remove("active");
          }
        });
      } else {
        alert(
          "Invalid credentials. Try: sarah.johnson@example.com / password123"
        );
      }
    });
  }

  // Register form
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // For demo, log them in as Sarah Johnson
      currentUser = patientsDatabase[0];
      simulatorState = { ...currentUser.currentMetrics };
      updateUIForLoggedInUser();
      showPage("my-health");
      document.querySelectorAll(".nav-tab").forEach((tab) => {
        if (tab.dataset.page === "my-health") {
          tab.classList.add("active");
        } else {
          tab.classList.remove("active");
        }
      });
    });
  }

  // Password strength indicator
  const registerPassword = document.getElementById("registerPassword");
  if (registerPassword) {
    registerPassword.addEventListener("input", function () {
      const password = this.value;
      const strengthBar = document.getElementById("strengthBarFill");
      const strengthText = document.getElementById("strengthText");

      let strength = 0;
      let strengthLabel = "Weak";
      let strengthColor = "#DC2626";

      if (password.length >= 8) strength += 25;
      if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
      if (password.match(/[0-9]/)) strength += 25;
      if (password.match(/[^a-zA-Z0-9]/)) strength += 25;

      if (strength >= 75) {
        strengthLabel = "Strong";
        strengthColor = "#059669";
      } else if (strength >= 50) {
        strengthLabel = "Medium";
        strengthColor = "#D97706";
      }

      if (strengthBar) {
        strengthBar.style.width = strength + "%";
        strengthBar.style.backgroundColor = strengthColor;
      }
      if (strengthText) {
        strengthText.textContent =
          password.length > 0
            ? `Password strength: ${strengthLabel}`
            : "Password strength";
        strengthText.style.color =
          password.length > 0 ? strengthColor : "#6B7280";
      }
    });
  }
}

// Form Handlers
function initializeForms() {
  const profileForm = document.getElementById("profileForm");
  if (profileForm) {
    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Saving...";
      setTimeout(() => {
        submitBtn.textContent = "Saved!";
        setTimeout(() => {
          submitBtn.textContent = originalText;
        }, 2000);
      }, 1000);
    });
  }

  const goalsForm = document.getElementById("goalsForm");
  if (goalsForm) {
    goalsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Updating...";
      setTimeout(() => {
        submitBtn.textContent = "Updated!";
        setTimeout(() => {
          submitBtn.textContent = originalText;
        }, 2000);
      }, 1000);
    });
  }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
  if (!currentUser) return;

  // Update username in navbar
  const usernameDisplay = document.querySelector(".username");
  if (usernameDisplay) {
    usernameDisplay.textContent = currentUser.username;
  }

  // Update page title
  const pageTitle = document.querySelector("#my-health-page .page-title");
  if (pageTitle) {
    pageTitle.textContent = `Welcome, ${currentUser.firstName} ${currentUser.lastName}`;
  }

  // Load their data
  loadUserDashboard();
}

// Load user-specific dashboard
function loadUserDashboard() {
  if (!currentUser) return;

  // Update risk card
  updateRiskCard();

  // Update lifestyle metrics
  updateLifestyleMetrics();

  // Update messages
  updateMessages();

  // Update action items
  updateActionItems();

  // Update reports
  updateReports();
}

function updateRiskCard() {
  if (!currentUser) return;

  // Update personalized alert
  const alertDiv = document.getElementById("personalizedAlert");
  if (alertDiv) {
    let alertMessage = "";
    let alertClass = "alert-success";

    if (currentUser.riskScore < 30) {
      alertMessage = `Excellent work! Your ${currentUser.cancerType.toLowerCase()} risk is low at ${
        currentUser.riskScore
      }%. Keep maintaining your healthy lifestyle habits.`;
      alertClass = "alert-success";
    } else if (currentUser.riskScore < 50) {
      alertMessage = `Good progress! You can further reduce your ${currentUser.riskScore}% risk by following the personalized recommendations below.`;
      alertClass = "alert-success";
    } else {
      alertMessage = `Important: Your ${currentUser.cancerType.toLowerCase()} risk is ${
        currentUser.riskScore
      }%. Please review your action items and work with your doctor on lifestyle changes.`;
      alertClass = "alert alert-warning";
    }

    alertDiv.className = `alert ${alertClass}`;
    alertDiv.querySelector("span").textContent = alertMessage;
  }

  const mainRiskBadge = document.querySelector(".risk-card .risk-badge");
  const mainScoreNumber = document.querySelector(".risk-card .score-number");
  const mainProgressFill = document.querySelector(".risk-card .progress-fill");
  const riskDescription = document.querySelector(
    ".risk-card .risk-description"
  );

  if (mainRiskBadge) {
    mainRiskBadge.className = `risk-badge ${getRiskClass(
      currentUser.riskScore
    )}`;
    mainRiskBadge.textContent = currentUser.riskLevel;
  }
  if (mainScoreNumber) {
    mainScoreNumber.textContent = `${currentUser.riskScore}%`;
  }
  if (mainProgressFill) {
    mainProgressFill.style.width = `${currentUser.riskScore}%`;
    mainProgressFill.style.backgroundColor = getRiskColor(
      currentUser.riskScore
    );
  }
  if (riskDescription) {
    let desc = "";
    if (currentUser.riskScore < 30) {
      desc = `You have a low risk of developing ${currentUser.cancerType.toLowerCase()}. Continue your excellent lifestyle habits to maintain this low risk level.`;
    } else if (currentUser.riskScore < 50) {
      desc = `You have a medium risk of developing ${currentUser.cancerType.toLowerCase()}. The good news is that many risk factors are within your control. Check the recommendations below to see how you can reduce your risk.`;
    } else {
      desc = `You have a high risk of developing ${currentUser.cancerType.toLowerCase()}. It's important to take action now. Review your personalized recommendations and work with your doctor to implement lifestyle changes.`;
    }
    riskDescription.textContent = desc;
  }

  // Update metric cards
  const metricCards = document.querySelectorAll(".metric-card");
  if (metricCards.length >= 3) {
    metricCards[0].querySelector(".metric-value").textContent =
      currentUser.lastCheckup;
    metricCards[0].querySelector(".metric-detail").textContent =
      "Next checkup in 3 months";
    metricCards[1].querySelector(".metric-value").textContent =
      currentUser.currentMetrics.bmi;
    metricCards[2].querySelector(".metric-value").textContent =
      currentUser.actionItems.filter((a) => a.status === "pending").length;
  }
}

function updateLifestyleMetrics() {
  if (!currentUser) return;

  const metrics = currentUser.currentMetrics;

  // Update progress cards
  const progressCards = document.querySelectorAll(".progress-card");
  if (progressCards.length >= 4) {
    // Steps
    const stepsPercentage = Math.round(
      (metrics.dailySteps / metrics.dailyStepsGoal) * 100
    );
    progressCards[0].querySelector(
      ".progress-percentage"
    ).textContent = `${stepsPercentage}%`;
    progressCards[0].querySelector(
      ".progress-info"
    ).textContent = `${metrics.dailySteps} / ${metrics.dailyStepsGoal} steps`;
    updateCircularProgress(progressCards[0], stepsPercentage);

    // Water
    const waterPercentage = Math.round(
      (metrics.waterIntake / metrics.waterGoal) * 100
    );
    progressCards[1].querySelector(
      ".progress-percentage"
    ).textContent = `${waterPercentage}%`;
    progressCards[1].querySelector(
      ".progress-info"
    ).textContent = `${metrics.waterIntake} / ${metrics.waterGoal} glasses`;
    updateCircularProgress(progressCards[1], waterPercentage);

    // Sleep
    const sleepPercentage = Math.round(
      (metrics.sleepHours / metrics.sleepGoal) * 100
    );
    progressCards[2].querySelector(
      ".progress-percentage"
    ).textContent = `${sleepPercentage}%`;
    progressCards[2].querySelector(
      ".progress-info"
    ).textContent = `${metrics.sleepHours} / ${metrics.sleepGoal} hours`;
    updateCircularProgress(progressCards[2], sleepPercentage);

    // Meals
    const mealsPercentage = Math.round(
      (metrics.healthyMeals / metrics.mealsGoal) * 100
    );
    progressCards[3].querySelector(
      ".progress-percentage"
    ).textContent = `${mealsPercentage}%`;
    progressCards[3].querySelector(
      ".progress-info"
    ).textContent = `${metrics.healthyMeals} / ${metrics.mealsGoal} meals/week`;
    updateCircularProgress(progressCards[3], mealsPercentage);
  }
}

function updateCircularProgress(card, percentage) {
  const circle = card.querySelector(".progress-ring-fill");
  if (circle) {
    const circumference = 314; // 2 * PI * 50
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }
}

function updateMessages() {
  if (!currentUser) return;

  const messagesList = document.querySelector(".messages-list");
  if (!messagesList) return;

  messagesList.innerHTML = currentUser.messages
    .map(
      (msg) => `
        <div class="message-card">
            <div class="message-header">
                <div>
                    <div class="message-doctor">${msg.doctor}</div>
                    <div class="message-date">${msg.date}</div>
                </div>
                ${
                  msg.important
                    ? '<span class="badge badge-important">Important</span>'
                    : ""
                }
            </div>
            <div class="message-title">${msg.title}</div>
            <div class="message-body">${msg.content}</div>
        </div>
    `
    )
    .join("");
}

function updateActionItems() {
  if (!currentUser) return;

  const actionItemsList = document.querySelector(".action-items-list");
  if (!actionItemsList) return;

  actionItemsList.innerHTML = currentUser.actionItems
    .map(
      (item) => `
        <div class="action-item ${item.status}">
            <div class="action-icon">
                ${
                  item.status === "completed"
                    ? '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>'
                    : '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>'
                }
            </div>
            <div class="action-content">
                <div class="action-title">${item.title}</div>
                <div class="action-description">${item.description}</div>
            </div>
        </div>
    `
    )
    .join("");
}

function updateReports() {
  if (!currentUser) return;

  const reportsList = document.querySelector(".reports-list");
  if (!reportsList) return;

  reportsList.innerHTML = currentUser.reports
    .map(
      (report) => `
        <div class="report-card">
            <div class="report-header">
                <div>
                    <div class="report-title">${report.title}</div>
                    <div class="report-date">Date: ${report.date}</div>
                </div>
                <span class="risk-badge ${getRiskClass(report.score)}">${
        report.status
      }</span>
            </div>
            <div class="report-details">
                <div class="report-metric">
                    <span class="report-label">Score:</span>
                    <span class="report-value">${report.score}%</span>
                </div>
                <div class="report-metric">
                    <span class="report-label">Trend:</span>
                    <span class="report-trend ${report.trend}">${
        report.trend === "improving"
          ? "↗ Improving"
          : report.trend === "stable"
          ? "— Stable"
          : "↘ Declining"
      }</span>
                </div>
            </div>
            <button class="btn btn-outline download-btn">Download Report</button>
        </div>
    `
    )
    .join("");

  // Re-attach download button handlers
  document.querySelectorAll(".download-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      this.textContent = "Downloading...";
      setTimeout(() => {
        this.textContent = "Downloaded!";
        setTimeout(() => {
          this.textContent = "Download Report";
        }, 2000);
      }, 1000);
    });
  });
}

// What-If Simulator
function initializeSimulator() {
  const patientSelector = document.getElementById("patientSelector");
  if (patientSelector) {
    // Hide patient selector - we're using logged in user now
    patientSelector.closest(".patient-selector-section").style.display = "none";
  }

  // All sliders
  const sliders = [
    {
      id: "stepsSlider",
      valueId: "stepsValue",
      format: (v) => `${v} / 10000 steps`,
    },
    {
      id: "exerciseSlider",
      valueId: "exerciseValue",
      format: (v) => `${v} / 60 minutes recommended`,
    },
    {
      id: "waterSlider",
      valueId: "waterValue",
      format: (v) => `${v} / 8 glasses`,
    },
    {
      id: "mealsSlider",
      valueId: "mealsValue",
      format: (v) => `${v} / 21 meals`,
    },
    {
      id: "sleepSlider",
      valueId: "sleepValue",
      format: (v) => `${v} / 8 hours`,
    },
    {
      id: "bmiSlider",
      valueId: "bmiValue",
      format: (v) => {
        let label = "Normal range";
        if (v < 18.5) label = "Underweight";
        else if (v >= 25 && v < 30) label = "Overweight";
        else if (v >= 30) label = "Obese";
        return `${v} (${label})`;
      },
    },
    { id: "stressSlider", valueId: "stressValue", format: (v) => `${v} / 10` },
  ];

  sliders.forEach((slider) => {
    const element = document.getElementById(slider.id);
    if (element) {
      element.addEventListener("input", function () {
        const valueDisplay = document.getElementById(slider.valueId);
        if (valueDisplay) {
          valueDisplay.textContent = slider.format(this.value);
        }
        updateSimulatorState();
      });
    }
  });

  // Sleep quality select
  const sleepQualitySelect = document.getElementById("sleepQualitySelect");
  if (sleepQualitySelect) {
    sleepQualitySelect.addEventListener("change", updateSimulatorState);
  }

  // Initial load
  if (currentUser) {
    loadPatientData();
    updateRecommendations();
  }
}

function loadPatientData() {
  if (!currentUser) return;

  const metrics = currentUser.currentMetrics;

  // Update simulator displays
  const currentRiskDisplay = document.getElementById("currentRiskDisplay");
  const currentRiskBadge = document.getElementById("currentRiskBadge");
  const currentRiskBar = document.getElementById("currentRiskBar");

  if (currentRiskDisplay)
    currentRiskDisplay.textContent = `${currentUser.riskScore}%`;
  if (currentRiskBadge) {
    currentRiskBadge.className = `risk-badge ${getRiskClass(
      currentUser.riskScore
    )}`;
    currentRiskBadge.textContent = currentUser.riskLevel;
  }
  if (currentRiskBar) {
    currentRiskBar.style.width = `${currentUser.riskScore}%`;
    currentRiskBar.style.backgroundColor = getRiskColor(currentUser.riskScore);
  }

  // Set slider values
  const stepsSlider = document.getElementById("stepsSlider");
  const exerciseSlider = document.getElementById("exerciseSlider");
  const waterSlider = document.getElementById("waterSlider");
  const mealsSlider = document.getElementById("mealsSlider");
  const sleepSlider = document.getElementById("sleepSlider");
  const sleepQualitySelect = document.getElementById("sleepQualitySelect");
  const bmiSlider = document.getElementById("bmiSlider");
  const stressSlider = document.getElementById("stressSlider");

  if (stepsSlider) {
    stepsSlider.value = metrics.dailySteps;
    document.getElementById(
      "stepsValue"
    ).textContent = `${metrics.dailySteps} / 10000 steps`;
  }
  if (exerciseSlider) {
    exerciseSlider.value = metrics.exerciseMinutes;
    document.getElementById(
      "exerciseValue"
    ).textContent = `${metrics.exerciseMinutes} / 60 minutes recommended`;
  }
  if (waterSlider) {
    waterSlider.value = metrics.waterIntake;
    document.getElementById(
      "waterValue"
    ).textContent = `${metrics.waterIntake} / 8 glasses`;
  }
  if (mealsSlider) {
    mealsSlider.value = metrics.healthyMeals;
    document.getElementById(
      "mealsValue"
    ).textContent = `${metrics.healthyMeals} / 21 meals`;
  }
  if (sleepSlider) {
    sleepSlider.value = metrics.sleepHours;
    document.getElementById(
      "sleepValue"
    ).textContent = `${metrics.sleepHours} / 8 hours`;
  }
  if (sleepQualitySelect) {
    sleepQualitySelect.value = metrics.sleepQuality;
  }
  if (bmiSlider) {
    bmiSlider.value = metrics.bmi;
    let label = "Normal range";
    if (metrics.bmi < 18.5) label = "Underweight";
    else if (metrics.bmi >= 25 && metrics.bmi < 30) label = "Overweight";
    else if (metrics.bmi >= 30) label = "Obese";
    document.getElementById(
      "bmiValue"
    ).textContent = `${metrics.bmi} (${label})`;
  }
  if (stressSlider) {
    stressSlider.value = metrics.stressLevel;
    document.getElementById(
      "stressValue"
    ).textContent = `${metrics.stressLevel} / 10`;
  }

  // Reset simulator state
  simulatorState = { ...metrics };
  calculateProjectedRisk();
}

function updateSimulatorState() {
  // Get current values from sliders
  simulatorState.dailySteps = parseFloat(
    document.getElementById("stepsSlider").value
  );
  simulatorState.exerciseMinutes = parseFloat(
    document.getElementById("exerciseSlider").value
  );
  simulatorState.waterIntake = parseFloat(
    document.getElementById("waterSlider").value
  );
  simulatorState.healthyMeals = parseFloat(
    document.getElementById("mealsSlider").value
  );
  simulatorState.sleepHours = parseFloat(
    document.getElementById("sleepSlider").value
  );
  simulatorState.sleepQuality = parseInt(
    document.getElementById("sleepQualitySelect").value
  );
  simulatorState.bmi = parseFloat(document.getElementById("bmiSlider").value);
  simulatorState.stressLevel = parseFloat(
    document.getElementById("stressSlider").value
  );

  calculateProjectedRisk();
}

function calculateProjectedRisk() {
  if (!currentUser) return;

  const baseRisk = currentUser.riskScore;
  const current = currentUser.currentMetrics;
  const projected = simulatorState;

  let riskChange = 0;
  const impacts = [];

  // Daily Steps: -0.003% per 100 additional steps
  const stepsDiff = projected.dailySteps - current.dailySteps;
  const stepsImpact = -(stepsDiff / 100) * 0.3;
  riskChange += stepsImpact;
  if (Math.abs(stepsDiff) >= 500) {
    impacts.push({
      factor: "Daily Steps",
      change: stepsDiff > 0 ? `+${stepsDiff} steps` : `${stepsDiff} steps`,
      impact: stepsImpact,
      positive: stepsDiff > 0,
    });
  }

  // Exercise Minutes: -0.05% per minute
  const exerciseDiff = projected.exerciseMinutes - current.exerciseMinutes;
  const exerciseImpact = -exerciseDiff * 0.05;
  riskChange += exerciseImpact;
  if (Math.abs(exerciseDiff) >= 10) {
    impacts.push({
      factor: "Exercise",
      change: exerciseDiff > 0 ? `+${exerciseDiff} min` : `${exerciseDiff} min`,
      impact: exerciseImpact,
      positive: exerciseDiff > 0,
    });
  }

  // Water Intake: -0.3% per additional glass
  const waterDiff = projected.waterIntake - current.waterIntake;
  const waterImpact = -waterDiff * 0.3;
  riskChange += waterImpact;
  if (Math.abs(waterDiff) >= 0.5) {
    impacts.push({
      factor: "Water Intake",
      change: waterDiff > 0 ? `+${waterDiff} glasses` : `${waterDiff} glasses`,
      impact: waterImpact,
      positive: waterDiff > 0,
    });
  }

  // Healthy Meals: -0.2% per additional meal
  const mealsDiff = projected.healthyMeals - current.healthyMeals;
  const mealsImpact = -mealsDiff * 0.2;
  riskChange += mealsImpact;
  if (Math.abs(mealsDiff) >= 1) {
    impacts.push({
      factor: "Healthy Meals",
      change: mealsDiff > 0 ? `+${mealsDiff} meals` : `${mealsDiff} meals`,
      impact: mealsImpact,
      positive: mealsDiff > 0,
    });
  }

  // Sleep Hours: -0.7% per additional hour (diminishing after 8)
  const sleepDiff = projected.sleepHours - current.sleepHours;
  let sleepImpact = 0;
  if (projected.sleepHours <= 8) {
    sleepImpact = -sleepDiff * 0.7;
  } else {
    const hoursTo8 = Math.max(0, 8 - current.sleepHours);
    const hoursAbove8 = projected.sleepHours - Math.max(8, current.sleepHours);
    sleepImpact = -(hoursTo8 * 0.7 + hoursAbove8 * 0.3);
  }
  riskChange += sleepImpact;
  if (Math.abs(sleepDiff) >= 0.5) {
    impacts.push({
      factor: "Sleep Hours",
      change: sleepDiff > 0 ? `+${sleepDiff} hours` : `${sleepDiff} hours`,
      impact: sleepImpact,
      positive: sleepDiff > 0,
    });
  }

  // Sleep Quality: Additional impact
  const qualityDiff = projected.sleepQuality - current.sleepQuality;
  const qualityImpact = -qualityDiff * 2;
  riskChange += qualityImpact;
  if (qualityDiff !== 0) {
    const qualityLabels = ["Poor", "Fair", "Good", "Excellent"];
    impacts.push({
      factor: "Sleep Quality",
      change: `${qualityLabels[current.sleepQuality]} → ${
        qualityLabels[projected.sleepQuality]
      }`,
      impact: qualityImpact,
      positive: qualityDiff > 0,
    });
  }

  // BMI: -0.2% per point below 25, +0.3% per point above 25
  const bmiDiff = projected.bmi - current.bmi;
  let bmiImpact = 0;
  if (bmiDiff < 0 && current.bmi > 25) {
    bmiImpact = -Math.abs(bmiDiff) * 0.4;
  } else if (bmiDiff > 0 && projected.bmi > 25) {
    bmiImpact = Math.abs(bmiDiff) * 0.4;
  } else {
    bmiImpact = bmiDiff * 0.3;
  }
  riskChange += bmiImpact;
  if (Math.abs(bmiDiff) >= 0.5) {
    impacts.push({
      factor: "BMI",
      change: bmiDiff > 0 ? `+${bmiDiff.toFixed(1)}` : `${bmiDiff.toFixed(1)}`,
      impact: bmiImpact,
      positive: bmiDiff < 0,
    });
  }

  // Stress Level: -0.3% per point reduction
  const stressDiff = current.stressLevel - projected.stressLevel; // Note: reversed for reduction
  const stressImpact = -stressDiff * 0.3;
  riskChange += stressImpact;
  if (Math.abs(stressDiff) >= 1) {
    impacts.push({
      factor: "Stress Level",
      change:
        stressDiff > 0
          ? `-${stressDiff} points`
          : `+${Math.abs(stressDiff)} points`,
      impact: stressImpact,
      positive: stressDiff > 0,
    });
  }

  // Calculate projected risk (cap between 0-100)
  const projectedRisk = Math.max(0, Math.min(100, baseRisk + riskChange));

  // Update UI
  updateProjectedDisplay(projectedRisk, riskChange, impacts);
  updateComparisonChart();
}

function updateProjectedDisplay(projectedRisk, riskChange, impacts) {
  if (!currentUser) return;

  const currentRisk = currentUser.riskScore;

  // Update projected risk number
  const projectedDisplay = document.getElementById("projectedRiskDisplay");
  const projectedBadge = document.getElementById("projectedRiskBadge");
  const predictedCard = document.querySelector(".predicted-card");

  if (projectedDisplay) {
    projectedDisplay.textContent = `${Math.round(projectedRisk)}%`;
  }
  if (projectedBadge) {
    projectedBadge.className = `risk-badge ${getRiskClass(projectedRisk)}`;
    projectedBadge.textContent = getRiskLabel(projectedRisk);
  }
  if (predictedCard) {
    predictedCard.classList.remove("improving", "worsening");
    if (riskChange < -1) predictedCard.classList.add("improving");
    else if (riskChange > 1) predictedCard.classList.add("worsening");
  }

  // Update comparison values
  const comparisonCurrent = document.getElementById("comparisonCurrent");
  const comparisonProjected = document.getElementById("comparisonProjected");
  const comparisonChange = document.getElementById("comparisonChange");

  if (comparisonCurrent) comparisonCurrent.textContent = `${currentRisk}%`;
  if (comparisonProjected)
    comparisonProjected.textContent = `${Math.round(projectedRisk)}%`;
  if (comparisonChange) {
    const changeText =
      riskChange > 0
        ? `+${riskChange.toFixed(1)}%`
        : `${riskChange.toFixed(1)}%`;
    const arrow = riskChange < 0 ? "↓ " : riskChange > 0 ? "↑ " : "";
    comparisonChange.textContent = arrow + changeText;
    comparisonChange.classList.remove("positive", "negative");
    if (riskChange < 0) comparisonChange.classList.add("positive");
    else if (riskChange > 0) comparisonChange.classList.add("negative");
  }

  // Update impact breakdown
  const impactBreakdown = document.getElementById("impactBreakdown");
  if (impactBreakdown && impacts.length > 0) {
    impactBreakdown.innerHTML = `
            <h4>Impact Breakdown</h4>
            <div class="impact-list">
                ${impacts
                  .map(
                    (item) => `
                    <div class="impact-item">
                        <span class="impact-icon ${
                          item.positive ? "positive" : "negative"
                        }">
                            ${item.positive ? "↓" : "↑"}
                        </span>
                        <span class="impact-text">
                            <strong>${item.factor}:</strong> ${item.change} → ${
                      item.impact > 0 ? "+" : ""
                    }${item.impact.toFixed(1)}%
                        </span>
                    </div>
                `
                  )
                  .join("")}
            </div>
        `;
  } else if (impactBreakdown) {
    impactBreakdown.innerHTML = `
            <h4>Impact Breakdown</h4>
            <p class="no-changes">Adjust sliders to see predicted changes</p>
        `;
  }
}

function resetSimulator() {
  loadPatientData();
}

function getRiskClass(risk) {
  if (risk < 30) return "risk-low";
  if (risk < 50) return "risk-medium";
  return "risk-high";
}

function getRiskLabel(risk) {
  if (risk < 30) return "Low Risk";
  if (risk < 50) return "Medium Risk";
  return "High Risk";
}

function getRiskColor(risk) {
  if (risk < 30) return "#059669";
  if (risk < 50) return "#D97706";
  return "#DC2626";
}

function updateRecommendations() {
  const recommendationsGrid = document.getElementById("recommendationsGrid");
  if (!recommendationsGrid) return;

  const recommendations = [
    {
      title: "Focus on Sleep Quality",
      difficulty: "easy",
      current: "7.5 hours, Good quality",
      recommended: "8 hours, Excellent quality",
      impact: "5-8% risk reduction",
      timeframe: "2-4 weeks",
    },
    {
      title: "Increase Daily Steps",
      difficulty: "moderate",
      current: "9500 steps",
      recommended: "10000+ steps",
      impact: "2-4% risk reduction",
      timeframe: "1-2 weeks",
    },
    {
      title: "Reduce Stress Levels",
      difficulty: "moderate",
      current: "5/10 stress",
      recommended: "3/10 stress",
      impact: "3-5% risk reduction",
      timeframe: "3-4 weeks",
    },
    {
      title: "Add Exercise Routine",
      difficulty: "challenging",
      current: "0 minutes",
      recommended: "30 minutes daily",
      impact: "6-10% risk reduction",
      timeframe: "2-4 weeks",
    },
  ];

  recommendationsGrid.innerHTML = recommendations
    .map(
      (rec) => `
        <div class="recommendation-card">
            <div class="recommendation-header">
                <div class="recommendation-title">${rec.title}</div>
                <span class="difficulty-badge difficulty-${rec.difficulty}">${rec.difficulty}</span>
            </div>
            <div class="recommendation-detail">
                <strong>Current:</strong> ${rec.current}
            </div>
            <div class="recommendation-detail">
                <strong>Recommended:</strong> ${rec.recommended}
            </div>
            <div class="recommendation-detail">
                <strong>Timeframe:</strong> ${rec.timeframe}
            </div>
            <div class="recommendation-impact">
                Potential Impact: ${rec.impact}
            </div>
        </div>
    `
    )
    .join("");
}

function initializeComparisonChart() {
  const ctx = document.getElementById("comparisonChart");
  if (!ctx || !currentUser) return;

  const current = currentUser.currentMetrics;

  charts.comparison = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Steps", "Exercise", "Water", "Meals", "Sleep", "Stress", "BMI"],
      datasets: [
        {
          label: "Current",
          data: [
            (current.dailySteps / 15000) * 100,
            (current.exerciseMinutes / 120) * 100,
            (current.waterIntake / 12) * 100,
            (current.healthyMeals / 21) * 100,
            (current.sleepHours / 10) * 100,
            100 - (current.stressLevel / 10) * 100,
            100 - ((current.bmi - 18) / (35 - 18)) * 100,
          ],
          backgroundColor: "#D1D5DB",
          borderRadius: 6,
        },
        {
          label: "Projected",
          data: [
            (current.dailySteps / 15000) * 100,
            (current.exerciseMinutes / 120) * 100,
            (current.waterIntake / 12) * 100,
            (current.healthyMeals / 21) * 100,
            (current.sleepHours / 10) * 100,
            100 - (current.stressLevel / 10) * 100,
            100 - ((current.bmi - 18) / (35 - 18)) * 100,
          ],
          backgroundColor: "#1F2937",
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return (
                context.dataset.label + ": " + context.parsed.y.toFixed(0) + "%"
              );
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: {
            color: "#F3F4F6",
          },
          ticks: {
            callback: function (value) {
              return value + "%";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

function updateComparisonChart() {
  if (!charts.comparison || !currentUser) return;

  const current = currentUser.currentMetrics;
  const projected = simulatorState;

  charts.comparison.data.datasets[0].data = [
    (current.dailySteps / 15000) * 100,
    (current.exerciseMinutes / 120) * 100,
    (current.waterIntake / 12) * 100,
    (current.healthyMeals / 21) * 100,
    (current.sleepHours / 10) * 100,
    100 - (current.stressLevel / 10) * 100,
    100 - ((current.bmi - 18) / (35 - 18)) * 100,
  ];

  charts.comparison.data.datasets[1].data = [
    (projected.dailySteps / 15000) * 100,
    (projected.exerciseMinutes / 120) * 100,
    (projected.waterIntake / 12) * 100,
    (projected.healthyMeals / 21) * 100,
    (projected.sleepHours / 10) * 100,
    100 - (projected.stressLevel / 10) * 100,
    100 - ((projected.bmi - 18) / (35 - 18)) * 100,
  ];

  charts.comparison.update("none");
}

// Chart Initialization
function initializeRiskFactorsChart() {
  const ctx = document.getElementById("riskFactorsChart");
  if (!ctx || !currentUser) return;

  const data = currentUser.riskFactors.map((rf, index) => ({
    factor: rf.factor,
    contribution: rf.contribution,
    color: ["#1F2937", "#374151", "#4B5563", "#6B7280", "#9CA3AF"][index],
  }));

  charts.riskFactors = new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.map((d) => d.factor),
      datasets: [
        {
          label: "Contribution (%)",
          data: data.map((d) => d.contribution),
          backgroundColor: data.map((d) => d.color),
          borderRadius: 6,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.x + "% contribution";
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 40,
          grid: {
            color: "#F3F4F6",
          },
          ticks: {
            callback: function (value) {
              return value + "%";
            },
          },
        },
        y: {
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

function initializeWeeklyStepsChart() {
  const ctx = document.getElementById("weeklyStepsChart");
  if (!ctx || !currentUser) return;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = days.map((day, index) => ({
    day: day,
    steps: currentUser.weeklySteps[index],
  }));

  charts.weeklySteps = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) => d.day),
      datasets: [
        {
          label: "Daily Steps",
          data: data.map((d) => d.steps),
          borderColor: "#1F2937",
          backgroundColor: "rgba(31, 41, 55, 0.05)",
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: "#1F2937",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.y.toLocaleString() + " steps";
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "#F3F4F6",
          },
          ticks: {
            callback: function (value) {
              return value / 1000 + "k";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

function initializeSleepPatternsChart() {
  const ctx = document.getElementById("sleepPatternsChart");
  if (!ctx || !currentUser) return;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = days.map((day, index) => ({
    day: day,
    hours: currentUser.weeklySleep[index],
  }));

  charts.sleepPatterns = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) => d.day),
      datasets: [
        {
          label: "Sleep Hours",
          data: data.map((d) => d.hours),
          borderColor: "#4B5563",
          backgroundColor: "rgba(75, 85, 99, 0.05)",
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: "#4B5563",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.y + " hours";
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 10,
          grid: {
            color: "#F3F4F6",
          },
          ticks: {
            callback: function (value) {
              return value + "h";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

function initializeHydrationChart() {
  const ctx = document.getElementById("hydrationChart");
  if (!ctx || !currentUser) return;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = days.map((day, index) => ({
    day: day,
    glasses: currentUser.weeklyWater[index],
  }));

  charts.hydration = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) => d.day),
      datasets: [
        {
          label: "Water Intake",
          data: data.map((d) => d.glasses),
          borderColor: "#6B7280",
          backgroundColor: "rgba(107, 116, 128, 0.05)",
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: "#6B7280",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.y + " glasses";
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 12,
          grid: {
            color: "#F3F4F6",
          },
          ticks: {
            callback: function (value) {
              return value + " gl";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

// Doctor Portal
function initializeDoctorPortal() {
  // Access Doctor Portal button
  const accessPortalBtn = document.getElementById("accessDoctorPortalBtn");
  if (accessPortalBtn) {
    accessPortalBtn.addEventListener("click", function () {
      showPage("doctor-portal");
      loadDoctorPatients();
    });
  }

  // Doctor navigation buttons
  const doctorNavBtns = document.querySelectorAll(".doctor-nav-btn");
  doctorNavBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const view = this.dataset.view;

      // Update active button
      doctorNavBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Update active view
      document.querySelectorAll(".doctor-view").forEach((v) => {
        v.classList.remove("active");
      });

      if (view === "patients") {
        document.getElementById("doctorPatientsView").classList.add("active");
      } else if (view === "statistics") {
        document.getElementById("doctorStatisticsView").classList.add("active");
      }
    });
  });

  // Back to patients button
  const backToPatientsBtn = document.getElementById("backToPatientsBtn");
  if (backToPatientsBtn) {
    backToPatientsBtn.addEventListener("click", function () {
      document.getElementById("doctorPatientDetail").classList.remove("active");
      document.getElementById("doctorPatientsView").classList.add("active");
    });
  }

  // Save notes button
  const saveNotesBtn = document.getElementById("saveNotesBtn");
  if (saveNotesBtn) {
    saveNotesBtn.addEventListener("click", function () {
      this.textContent = "Saving...";
      setTimeout(() => {
        this.textContent = "Saved!";
        setTimeout(() => {
          this.textContent = "Save Notes";
        }, 2000);
      }, 500);
    });
  }
}

function loadDoctorPatients() {
  const patientsGrid = document.getElementById("patientsGrid");
  if (!patientsGrid) return;

  patientsGrid.innerHTML = doctorPatientsDatabase
    .map(
      (patient, index) => `
        <div class="patient-card" onclick="showPatientDetail(${index})">
            <div class="patient-card-header">
                <div>
                    <div class="patient-name">${patient.firstName} ${
        patient.lastName
      }</div>
                    <div class="patient-id">${patient.id}</div>
                </div>
                <div class="patient-risk-score">${patient.riskScore}%</div>
            </div>
            <p class="patient-info">${patient.age} years • ${
        patient.gender
      } • ${patient.cancerType}</p>
            <span class="risk-badge ${getRiskClass(patient.riskScore)}">${
        patient.riskLevel
      }</span>
            <div class="patient-status">Active</div>
            <div class="patient-checkup">Last checkup: ${
              patient.lastCheckup
            }</div>
            <button class="btn btn-outline view-details-btn" onclick="event.stopPropagation(); showPatientDetail(${index});">View Details</button>
        </div>
    `
    )
    .join("");
}

function showPatientDetail(patientIndex) {
  selectedPatientForDetail = patientIndex;
  const patient = patientsDatabase[patientIndex];

  // Update patient detail header
  document.getElementById(
    "detailPatientName"
  ).textContent = `${patient.firstName} ${patient.lastName}`;
  document.getElementById(
    "detailPatientInfo"
  ).textContent = `${patient.age} years • ${patient.gender} • ${patient.cancerType}`;
  document.getElementById(
    "detailRiskScore"
  ).textContent = `${patient.riskScore}%`;

  const detailRiskBadge = document.getElementById("detailRiskBadge");
  detailRiskBadge.className = `risk-badge ${getRiskClass(patient.riskScore)}`;
  detailRiskBadge.textContent = patient.riskLevel;

  // Update stats
  document.getElementById("detailAvgSteps").textContent =
    patient.currentMetrics.dailySteps.toLocaleString();
  document.getElementById(
    "detailAvgWater"
  ).textContent = `${patient.currentMetrics.waterIntake} glasses`;
  document.getElementById(
    "detailAvgSleep"
  ).textContent = `${patient.currentMetrics.sleepHours} hours`;
  document.getElementById("detailAvgBMI").textContent =
    patient.currentMetrics.bmi;

  // Update notes
  document.getElementById("doctorNotes").value =
    patient.messages.length > 0
      ? "Active monitoring with personalized recommendations."
      : "Routine follow-up.";

  // Show detail view
  document.getElementById("doctorPatientsView").classList.remove("active");
  document.getElementById("doctorPatientDetail").classList.add("active");

  // Initialize charts
  setTimeout(() => {
    initializePatientDetailCharts(patient);
  }, 100);
}

function initializePatientDetailCharts(patient) {
  // Use patient's weekly data and interpolate for 90 days
  const days = 90;
  const labels = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(
      date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    );
  }

  // Generate realistic data based on patient's weekly averages
  const generateData = (base, variance) => {
    return Array.from({ length: days }, () => {
      return Math.max(0, base + (Math.random() - 0.5) * variance * 2);
    });
  };

  // Steps Chart
  const stepsCtx = document.getElementById("patientStepsChart");
  if (stepsCtx) {
    if (doctorPatientCharts.steps) doctorPatientCharts.steps.destroy();
    doctorPatientCharts.steps = new Chart(stepsCtx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Daily Steps",
            data: generateData(patient.currentMetrics.dailySteps, 2000),
            borderColor: "#1F2937",
            backgroundColor: "rgba(31, 41, 55, 0.05)",
            tension: 0.4,
            fill: true,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: "#F3F4F6" },
          },
          x: {
            grid: { display: false },
            ticks: { maxTicksLimit: 10 },
          },
        },
      },
    });
  }

  // Water Chart
  const waterCtx = document.getElementById("patientWaterChart");
  if (waterCtx) {
    if (doctorPatientCharts.water) doctorPatientCharts.water.destroy();
    doctorPatientCharts.water = new Chart(waterCtx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Water Intake (glasses)",
            data: generateData(patient.currentMetrics.waterIntake, 2),
            backgroundColor: "#4B5563",
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 12,
            grid: { color: "#F3F4F6" },
          },
          x: {
            grid: { display: false },
            ticks: { maxTicksLimit: 10 },
          },
        },
      },
    });
  }

  // Sleep Chart
  const sleepCtx = document.getElementById("patientSleepChart");
  if (sleepCtx) {
    if (doctorPatientCharts.sleep) doctorPatientCharts.sleep.destroy();
    doctorPatientCharts.sleep = new Chart(sleepCtx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Sleep Hours",
            data: generateData(patient.currentMetrics.sleepHours, 1.5),
            borderColor: "#6B7280",
            backgroundColor: "rgba(107, 116, 128, 0.05)",
            tension: 0.4,
            fill: true,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 10,
            grid: { color: "#F3F4F6" },
          },
          x: {
            grid: { display: false },
            ticks: { maxTicksLimit: 10 },
          },
        },
      },
    });
  }

  // Risk Score History Chart
  const riskCtx = document.getElementById("patientRiskChart");
  if (riskCtx) {
    if (doctorPatientCharts.risk) doctorPatientCharts.risk.destroy();

    // Generate risk trend (generally improving over time)
    const riskData = [];
    let currentRisk = patient.riskScore + 10; // Start higher
    for (let i = 0; i < days; i++) {
      currentRisk = currentRisk - 10 / days + (Math.random() - 0.5) * 2;
      riskData.push(Math.max(0, Math.min(100, currentRisk)));
    }
    riskData[days - 1] = patient.riskScore; // End at current risk

    doctorPatientCharts.risk = new Chart(riskCtx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Risk Score (%)",
            data: riskData,
            borderColor: getRiskColor(patient.riskScore),
            backgroundColor: `${getRiskColor(patient.riskScore)}20`,
            tension: 0.4,
            fill: true,
            pointRadius: 0,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: { color: "#F3F4F6" },
            ticks: {
              callback: function (value) {
                return value + "%";
              },
            },
          },
          x: {
            grid: { display: false },
            ticks: { maxTicksLimit: 10 },
          },
        },
      },
    });
  }
}
