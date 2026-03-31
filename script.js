const languages = [
  {
    name: "JavaScript",
    category: "Web",
    difficulty: "Beginner friendly",
    summary: "A flexible language for interactive websites, web apps, and full-stack development.",
    bestFor: "Frontend websites, web applications, browser interaction, and Node.js backends.",
    strengths: ["Runs in every browser", "Huge community", "Great for interactive UI"],
    tools: "React, Vue, Node.js, Express",
    project: "Build a to-do app, calculator, or simple weather dashboard."
  },
  {
    name: "Python",
    category: "Data",
    difficulty: "Beginner friendly",
    summary: "A clean and readable language used in data science, automation, AI, and web development.",
    bestFor: "Beginners, automation scripts, AI projects, data analysis, and backend services.",
    strengths: ["Easy syntax", "Powerful libraries", "Popular in AI and data"],
    tools: "Django, Flask, Pandas, NumPy",
    project: "Create a chatbot, expense tracker, or simple data visualizer."
  },
  {
    name: "Java",
    category: "General",
    difficulty: "Intermediate",
    summary: "A reliable object-oriented language commonly used in enterprise apps and Android development.",
    bestFor: "Large business systems, Android apps, backend development, and software engineering practice.",
    strengths: ["Strong performance", "Portable across systems", "Widely used in industry"],
    tools: "Spring Boot, Android Studio, Maven",
    project: "Make a student management system or banking simulation."
  },
  {
    name: "C",
    category: "Systems",
    difficulty: "Advanced beginner",
    summary: "A foundational systems language used for operating systems, embedded software, and performance-focused programs.",
    bestFor: "Understanding memory, system programming, and low-level development.",
    strengths: ["Fast execution", "Low-level control", "Core computer science learning"],
    tools: "GCC, Clang, Make",
    project: "Create a basic command-line calculator or file reader."
  },
  {
    name: "C++",
    category: "Systems",
    difficulty: "Intermediate",
    summary: "An extension of C with object-oriented and performance-oriented features for games and systems.",
    bestFor: "Game engines, competitive programming, high-performance systems, and simulations.",
    strengths: ["Very fast", "Flexible paradigms", "Strong for large-scale engines"],
    tools: "Qt, Unreal Engine, CMake",
    project: "Build a console game or mini inventory system."
  },
  {
    name: "C#",
    category: "General",
    difficulty: "Intermediate",
    summary: "A modern Microsoft language used for desktop apps, web apps, APIs, and game development.",
    bestFor: ".NET applications, business software, Unity games, and API development.",
    strengths: ["Clean syntax", "Strong tooling", "Excellent for .NET ecosystem"],
    tools: ".NET, ASP.NET, Unity",
    project: "Create a quiz app or simple 2D game."
  },
  {
    name: "PHP",
    category: "Web",
    difficulty: "Beginner friendly",
    summary: "A server-side web language still widely used for websites, dashboards, and content systems.",
    bestFor: "Backend web development, content management systems, and simple dynamic sites.",
    strengths: ["Easy hosting", "Large web presence", "Fast to start"],
    tools: "Laravel, WordPress, Composer",
    project: "Build a login form or blog backend."
  },
  {
    name: "Swift",
    category: "Mobile",
    difficulty: "Intermediate",
    summary: "A modern Apple language for iPhone, iPad, Mac, and Apple ecosystem app development.",
    bestFor: "iOS apps, macOS software, and smooth Apple platform development.",
    strengths: ["Safe syntax", "Fast performance", "Best choice for Apple apps"],
    tools: "Xcode, SwiftUI",
    project: "Make a habit tracker or simple notes app for iPhone."
  },
  {
    name: "Kotlin",
    category: "Mobile",
    difficulty: "Intermediate",
    summary: "A concise language widely used for Android apps and modern backend development.",
    bestFor: "Android development, modern mobile apps, and JVM-based services.",
    strengths: ["Modern syntax", "Works with Java", "Official Android support"],
    tools: "Android Studio, Ktor, Spring",
    project: "Create a task planner or budget app for Android."
  },
  {
    name: "Go",
    category: "Systems",
    difficulty: "Beginner friendly",
    summary: "A simple, fast language built for network services, cloud tools, and scalable backends.",
    bestFor: "APIs, cloud tools, microservices, and concurrent backend systems.",
    strengths: ["Simple syntax", "Fast compile times", "Great concurrency support"],
    tools: "Gin, Fiber, Docker",
    project: "Build a lightweight REST API or URL shortener."
  },
  {
    name: "Rust",
    category: "Systems",
    difficulty: "Intermediate",
    summary: "A high-performance language focused on memory safety and reliable systems development.",
    bestFor: "Secure systems, command-line tools, WebAssembly, and performance-critical software.",
    strengths: ["Memory safety", "Great performance", "Modern tooling"],
    tools: "Cargo, Actix, Rocket",
    project: "Build a CLI note manager or file organizer."
  },
  {
    name: "Ruby",
    category: "Web",
    difficulty: "Beginner friendly",
    summary: "A readable and productive language often chosen for web app development and rapid prototyping.",
    bestFor: "Startups, web products, prototypes, and readable codebases.",
    strengths: ["Elegant syntax", "Fast development", "Friendly for beginners"],
    tools: "Ruby on Rails, Sinatra",
    project: "Make a simple booking app or portfolio backend."
  }
];

const languageGrid = document.getElementById("languageGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resultsCount = document.getElementById("resultsCount");

const detailName = document.getElementById("detailName");
const detailSummary = document.getElementById("detailSummary");
const detailCategory = document.getElementById("detailCategory");
const detailDifficulty = document.getElementById("detailDifficulty");
const detailBestFor = document.getElementById("detailBestFor");
const detailStrengths = document.getElementById("detailStrengths");
const detailTools = document.getElementById("detailTools");
const detailProject = document.getElementById("detailProject");

let selectedLanguage = languages[0].name;

function updateDetails(language) {
  detailName.textContent = language.name;
  detailSummary.textContent = language.summary;
  detailCategory.textContent = language.category;
  detailDifficulty.textContent = language.difficulty;
  detailBestFor.textContent = language.bestFor;
  detailTools.textContent = language.tools;
  detailProject.textContent = language.project;

  detailStrengths.innerHTML = "";
  language.strengths.forEach((strength) => {
    const item = document.createElement("li");
    item.textContent = strength;
    detailStrengths.appendChild(item);
  });
}

function createCard(language) {
  const card = document.createElement("article");
  card.className = "language-card";

  if (language.name === selectedLanguage) {
    card.classList.add("active");
  }

  card.innerHTML = `
    <div class="card-top">
      <span class="pill">${language.category}</span>
      <span>${language.difficulty}</span>
    </div>
    <h3>${language.name}</h3>
    <p>${language.summary}</p>
  `;

  card.addEventListener("click", () => {
    selectedLanguage = language.name;
    updateDetails(language);
    renderLanguages();
  });

  return card;
}

function renderLanguages() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = languages.filter((language) => {
    const matchesSearch =
      language.name.toLowerCase().includes(term) ||
      language.category.toLowerCase().includes(term) ||
      language.summary.toLowerCase().includes(term) ||
      language.bestFor.toLowerCase().includes(term);

    const matchesCategory = category === "all" || language.category === category;

    return matchesSearch && matchesCategory;
  });

  languageGrid.innerHTML = "";

  if (filtered.length === 0) {
    resultsCount.textContent = "No languages found";
    languageGrid.innerHTML = '<div class="empty-state">Try another search word or category.</div>';
    return;
  }

  resultsCount.textContent = `Showing ${filtered.length} language${filtered.length > 1 ? "s" : ""}`;

  const selectedStillVisible = filtered.find((language) => language.name === selectedLanguage);
  const nextSelected = selectedStillVisible || filtered[0];
  selectedLanguage = nextSelected.name;
  updateDetails(nextSelected);

  filtered.forEach((language) => {
    languageGrid.appendChild(createCard(language));
  });
}

searchInput.addEventListener("input", renderLanguages);
categoryFilter.addEventListener("change", renderLanguages);

updateDetails(languages[0]);
renderLanguages();
