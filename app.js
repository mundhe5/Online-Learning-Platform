const courses = [
  { id: "design-foundations", title: "The Art of Seeing: Design Fundamentals", category: "Design", level: "Beginner", rating: 4.9, reviews: 284, lessons: 18, hours: 4.5, price: 799, instructor: "Maya Kapoor", initials: "MK", image: "photo-1507238691740-187a5b1d37b8", badge: "STUDENT FAVOURITE", popularity: 98, date: 6, description: "Train your eye, trust your instincts, and learn the timeless principles behind designs that just feel right.", syllabus: ["Seeing like a designer", "Shape, contrast & composition", "Colour with intention", "Your first visual system"] },
  { id: "javascript-essentials", title: "JavaScript, Made Friendly", category: "Development", level: "Beginner", rating: 4.8, reviews: 192, lessons: 24, hours: 6, price: 0, instructor: "Arjun Mehta", initials: "AM", image: "photo-1516116216624-53e697fedbea", badge: "FREE COURSE", popularity: 94, date: 5, description: "Get comfortable with the language of the web. Build real things while learning the fundamentals, one friendly step at a time.", syllabus: ["Your first lines of JavaScript", "Variables & the building blocks", "Functions that do the work", "Make your page interactive"] },
  { id: "brand-storytelling", title: "Tell a Brand Story People Feel", category: "Business", level: "Intermediate", rating: 4.9, reviews: 156, lessons: 16, hours: 3.5, price: 1199, instructor: "Nina Fernandes", initials: "NF", image: "photo-1497366754035-f200968a6e72", badge: "NEW", popularity: 87, date: 10, description: "Make your brand impossible to mistake for anyone else. Find the story, words, and point of view that connect.", syllabus: ["Find the story only you can tell", "Know who you are talking to", "Build a brand voice", "Put your story to work"] },
  { id: "photography-light", title: "Chasing Light: Everyday Photography", category: "Lifestyle", level: "Beginner", rating: 4.7, reviews: 98, lessons: 12, hours: 2.5, price: 599, instructor: "Dev Shah", initials: "DS", image: "photo-1516035069371-29a1b244cc32", badge: "", popularity: 81, date: 3, description: "Make more of the camera you already have. Learn to notice, find, and capture beautiful light wherever you are.", syllabus: ["Start with the light", "Composition made simple", "Work with what you have", "Make images that feel like you"] },
  { id: "ux-research", title: "Human First: A UX Research Toolkit", category: "Design", level: "Intermediate", rating: 4.9, reviews: 121, lessons: 20, hours: 5, price: 999, instructor: "Leena Rao", initials: "LR", image: "photo-1559028012-481c04fa702d", badge: "TOP RATED", popularity: 91, date: 8, description: "Ask better questions, listen without assumptions, and turn what you learn into products people actually need.", syllabus: ["Start with good questions", "Plan a research session", "Listen for the real story", "Share insights that move teams"] },
  { id: "creative-writing", title: "Write Your Way to a Clearer Story", category: "Lifestyle", level: "Beginner", rating: 4.8, reviews: 87, lessons: 14, hours: 3, price: 0, instructor: "Samir Bose", initials: "SB", image: "photo-1455390582262-044cdead277a", badge: "FREE COURSE", popularity: 77, date: 9, description: "A welcoming writing practice to help you get unstuck, find your voice, and put the words on the page.", syllabus: ["Make space to write", "Notice your own voice", "Build a scene that moves", "Edit with a lighter touch"] },
  { id: "product-thinking", title: "Think Like a Product Builder", category: "Business", level: "Advanced", rating: 4.6, reviews: 64, lessons: 21, hours: 5.5, price: 1499, instructor: "Rohan Iyer", initials: "RI", image: "photo-1552664730-d307ca884978", badge: "STAFF PICK", popularity: 73, date: 2, description: "Take an idea from fuzzy to useful. Learn a practical approach to discovery, prioritisation, and building the right thing.", syllabus: ["Find the problem worth solving", "Map the opportunity", "Make the hard trade-offs", "Build, learn, repeat"] },
  { id: "figma-portfolio", title: "A Portfolio That Opens Doors", category: "Design", level: "Intermediate", rating: 4.8, reviews: 109, lessons: 15, hours: 3, price: 899, instructor: "Tara Joseph", initials: "TJ", image: "photo-1558655146-d09347e92766", badge: "", popularity: 85, date: 7, description: "Show your work with confidence. Shape a portfolio that tells your story, highlights your thinking, and feels like you.", syllabus: ["Pick the right projects", "Tell the story behind the work", "Build a portfolio that flows", "Share your work with the world"] }
];

const storageKey = "learnly-platform-state-v1";
const defaultState = { enrolled: {}, completed: {}, saved: [], quizPassed: {}, user: null };
let state = loadState();
let activeCourseId = null;
let lastFocused = null;
let activeCategory = "All";

const quizzes = {
  Design: [
    { question: "What does contrast help a designer do?", options: ["Make every element look the same", "Create visual distinction and hierarchy", "Remove all colour from a layout", "Add more typefaces"], answer: 1 },
    { question: "What is a useful first step when choosing a colour palette?", options: ["Pick colours at random", "Start with the feeling or purpose", "Use every colour available", "Avoid checking contrast"], answer: 1 },
    { question: "Why use whitespace in a composition?", options: ["To give content room to breathe", "To fill every available area", "To make text harder to read", "To replace a clear layout"], answer: 0 }
  ],
  Development: [
    { question: "Which keyword declares a block-scoped variable that can be reassigned in JavaScript?", options: ["let", "style", "define", "select"], answer: 0 },
    { question: "What does a JavaScript function help you do?", options: ["Store an image file", "Group reusable instructions", "Change a CSS selector", "Create an HTML tag"], answer: 1 },
    { question: "Which symbol is commonly used to compare two values for equality in JavaScript?", options: ["=>", "==", "::", "**"], answer: 1 }
  ],
  Business: [
    { question: "A strong brand story should be grounded in…", options: ["A clear point of view and real audience", "As many slogans as possible", "Copying competitors", "Using complicated language"], answer: 0 },
    { question: "Good product discovery starts by understanding…", options: ["The problem people need solved", "The number of features to ship", "The launch party", "The colour of the buttons"], answer: 0 },
    { question: "What is a useful product prioritisation question?", options: ["Which idea sounds newest?", "Which idea creates the most user value?", "Which idea needs the most meetings?", "Which idea has the longest name?"], answer: 1 }
  ],
  Lifestyle: [
    { question: "In photography, what is the best first step to improve an image?", options: ["Notice the direction and quality of light", "Always use a flash", "Add more filters", "Zoom in as far as possible"], answer: 0 },
    { question: "What is a helpful way to build a writing habit?", options: ["Wait for perfect inspiration", "Make a small, regular space to write", "Edit every sentence before continuing", "Avoid writing ideas down"], answer: 1 },
    { question: "A thoughtful composition helps guide…", options: ["The viewer’s attention", "The camera battery", "The weather", "The file name"], answer: 0 }
  ]
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    return saved && typeof saved === "object" ? { ...defaultState, ...saved } : { ...defaultState };
  } catch (error) {
    console.error("Could not read saved learning progress.", error);
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save learning progress.", error);
    showNotice("Your browser couldn't save this change. Check your storage settings.");
  }
}

function getCourse(id) { return courses.find((course) => course.id === id); }
function completedCount(id) { return Array.isArray(state.completed[id]) ? state.completed[id].length : 0; }
function progress(id) {
  const course = getCourse(id);
  return course ? Math.min(100, Math.round(completedCount(id) / course.lessons * 100)) : 0;
}
function imageUrl(course, width = 700) {
  return `https://images.unsplash.com/${course.image}?auto=format&fit=crop&w=${width}&q=80`;
}

function renderCourses() {
  const query = document.querySelector("#course-search").value.trim().toLowerCase();
  const sort = document.querySelector("#sort-courses").value;
  const level = document.querySelector("#filter-level").value;
  const price = document.querySelector("#filter-price").value;
  const filtered = courses.filter((course) => {
    const text = `${course.title} ${course.category} ${course.instructor} ${course.level}`.toLowerCase();
    return (activeCategory === "All" || course.category === activeCategory)
      && (level === "All" || course.level === level)
      && (price === "All" || (price === "Free" ? course.price === 0 : course.price > 0))
      && (!query || text.includes(query));
  });
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (sort === "newest") filtered.sort((a, b) => b.date - a.date);
  if (sort === "popular") filtered.sort((a, b) => b.popularity - a.popularity);
  if (sort === "price") filtered.sort((a, b) => a.price - b.price);

  const grid = document.querySelector("#course-grid");
  grid.innerHTML = filtered.map((course) => `
    <article class="course-card" data-course="${course.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(course.title)}">
      <div class="course-image">
        <img src="${imageUrl(course)}" alt="" loading="lazy">
        ${course.badge ? `<span class="course-badge">${escapeHtml(course.badge)}</span>` : ""}
        <button class="bookmark ${state.saved.includes(course.id) ? "saved" : ""}" data-action="bookmark" data-id="${course.id}" aria-label="${state.saved.includes(course.id) ? "Remove saved course" : "Save course"}" aria-pressed="${state.saved.includes(course.id)}">${state.saved.includes(course.id) ? "♥" : "♡"}</button>
      </div>
      <div class="course-body">
        <div class="course-meta"><span>${escapeHtml(course.category)} · ${escapeHtml(course.level)}</span><span class="course-rating">★ ${course.rating} <span style="color:#9a9d94;font-weight:400">(${course.reviews})</span></span></div>
        <h3>${escapeHtml(course.title)}</h3>
        <div class="instructor"><span class="instructor-avatar">${escapeHtml(course.initials)}</span> ${escapeHtml(course.instructor)}</div>
        <div class="course-foot"><strong>${course.price ? `₹${course.price.toLocaleString("en-IN")}` : "Free"}</strong><span>${course.lessons} lessons · ${course.hours} hrs</span></div>
      </div>
    </article>`).join("");
  document.querySelector("#empty-state").hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function openModal(content) {
  lastFocused = document.activeElement;
  document.querySelector("#modal-content").innerHTML = content;
  document.querySelector("#modal-backdrop").hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  document.querySelector("#modal-backdrop").hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function showNotice(message) {
  const old = document.querySelector(".notice");
  if (old) old.remove();
  const notice = document.createElement("div");
  notice.className = "notice";
  notice.textContent = message;
  notice.style.cssText = "position:fixed;z-index:20;bottom:20px;left:50%;transform:translateX(-50%);padding:12px 18px;border-radius:6px;background:#223b31;color:white;font:12px 'DM Sans',sans-serif;box-shadow:0 6px 25px #0002";
  document.body.appendChild(notice);
  window.setTimeout(() => notice.remove(), 3200);
}

function showCourse(id) {
  const course = getCourse(id);
  if (!course) return;
  activeCourseId = id;
  const enrolled = Boolean(state.enrolled[id]);
  const courseProgress = progress(id);
  openModal(`
    <img class="detail-image" src="${imageUrl(course, 1000)}" alt="${escapeHtml(course.title)}">
    <div class="modal-kicker">${escapeHtml(course.category.toUpperCase())} · ${escapeHtml(course.level.toUpperCase())}</div>
    <h2 id="modal-title">${escapeHtml(course.title)}</h2>
    <div class="detail-row"><span>★ ${course.rating} (${course.reviews} reviews)</span><span>${course.lessons} lessons</span><span>${course.hours} hours</span></div>
    <p>${escapeHtml(course.description)}</p>
    ${course.price ? '<p class="form-note">Checkout is a front-end demo; no payment is processed.</p>' : ""}
    <p><strong>Made by ${escapeHtml(course.instructor)}</strong></p>
    <h3 style="font-family:var(--display);font-size:14px">A little of what you’ll learn</h3>
    <ul class="syllabus">${course.syllabus.map((item, index) => `<li><span>${index + 1}. ${escapeHtml(item)}</span><span>Lesson ${index + 1}</span></li>`).join("")}</ul>
    ${enrolled ? `<p class="form-note">Your progress: ${courseProgress}% complete</p>` : ""}
    <div class="modal-actions"><strong>${course.price ? `₹${course.price.toLocaleString("en-IN")}` : "Free"}</strong><button class="button button-dark" data-action="${enrolled ? "learn" : "enroll"}" data-id="${course.id}">${enrolled ? "Continue learning ↗" : course.price ? "Enroll · demo ↗" : "Enroll for free ↗"}</button></div>
  `);
}

function enroll(id) {
  if (!state.user) {
    showNotice("Create an account to save your course and progress.");
    showAccount("signup", id);
    return;
  }
  state.enrolled[id] = new Date().toISOString();
  saveState();
  showNotice("You’re enrolled! Your learning journey starts now.");
  showCourse(id);
}

function showAccount(mode = "signup", returnCourse = null) {
  openModal(`
    <div class="modal-kicker">YOUR NEXT CHAPTER STARTS HERE</div>
    <h2 id="modal-title">${mode === "login" ? "Welcome back." : "Make yourself at home."}</h2>
    <p>${mode === "login" ? "Log in to pick up right where you left off." : "Create a free account and keep all your learning in one place."}</p>
    <form id="account-form" data-mode="${mode}" data-return-course="${returnCourse || ""}">
      ${mode === "signup" ? '<label class="form-field">Your name<input name="name" autocomplete="name" required minlength="2" placeholder="e.g. Sam Taylor"></label>' : ""}
      <label class="form-field">Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label class="form-field">Password<input name="password" type="password" autocomplete="${mode === "login" ? "current-password" : "new-password"}" required minlength="6" placeholder="At least 6 characters"></label>
      <p class="form-note">This demo keeps your account on this device only. Payments and real authentication aren’t connected.</p>
      <button class="button button-dark" type="submit">${mode === "login" ? "Log in" : "Create your account"} ↗</button>
    </form>
    <p class="form-note">${mode === "login" ? "New here?" : "Already have an account?"} <button class="inline-switch" data-action="${mode === "login" ? "signup" : "login"}" data-id="${returnCourse || ""}">${mode === "login" ? "Sign up" : "Log in"}</button></p>
  `);
}

function showDashboard() {
  if (!state.user) {
    showAccount("login");
    return;
  }
  const enrolled = Object.keys(state.enrolled).map(getCourse).filter(Boolean);
  const finished = enrolled.filter((course) => progress(course.id) === 100 && state.quizPassed[course.id]).length;
  openModal(`
    <div class="modal-kicker">YOUR LEARNING SPACE</div>
    <h2 id="modal-title">Good to see you, ${escapeHtml(state.user.name.split(" ")[0])}.</h2>
    <p>A little progress is still progress. Keep going.</p>
    <div class="dashboard-stats"><div class="stat-card"><strong>${enrolled.length}</strong><span>Courses started</span></div><div class="stat-card"><strong>${finished}</strong><span>Completed</span></div><div class="stat-card"><strong>${state.saved.length}</strong><span>Saved for later</span></div></div>
    ${enrolled.length ? `<h3 style="font-family:var(--display);font-size:14px">Pick up where you left off</h3>${enrolled.map((course) => `<div class="enrolled-item"><img src="${imageUrl(course, 180)}" alt=""><div class="enrolled-info"><strong>${escapeHtml(course.title)}</strong><span>${progress(course.id)}% complete</span><div class="mini-progress"><span style="width:${progress(course.id)}%"></span></div></div><button class="button button-dark" data-action="learn" data-id="${course.id}" style="min-height:34px;padding:0 11px;font-size:9px">Continue</button></div>`).join("")}` : `<p>You haven’t enrolled in a course yet. Your next favourite thing is out there.</p><button class="button button-dark" data-action="close-and-explore">Explore courses ↗</button>`}
    <button class="inline-switch" data-action="logout" style="margin-top:15px">Log out</button>
  `);
}

function showLearning(id) {
  const course = getCourse(id);
  if (!course || !state.enrolled[id]) return;
  activeCourseId = id;
  const completed = state.completed[id] || [];
  openModal(`
    <div class="modal-kicker">NOW LEARNING · ${progress(id)}% COMPLETE</div>
    <h2 id="modal-title">${escapeHtml(course.title)}</h2>
    <div class="lesson-player"><div><div class="play-symbol">▶</div><span style="font-size:11px">Your lesson is ready</span><br><span style="color:#c8d2c4;font-size:9px">Choose a lesson below to continue</span></div></div>
    <div class="mini-progress"><span style="width:${progress(id)}%"></span></div>
    <h3 style="font-family:var(--display);font-size:14px">Course lessons</h3>
    ${Array.from({ length: course.lessons }, (_, index) => {
      const lessonTitle = course.syllabus[index % course.syllabus.length];
      const isDone = completed.includes(index);
      return `<button class="lesson-item ${isDone ? "done" : ""}" data-action="complete-lesson" data-id="${course.id}" data-lesson="${index}"><span class="lesson-check">${isDone ? "✓" : index + 1}</span><span style="flex:1">${escapeHtml(lessonTitle)}${index >= course.syllabus.length ? ` · Part ${Math.floor(index / course.syllabus.length) + 1}` : ""}</span><span>${isDone ? "Completed" : "Mark complete"}</span></button>`;
    }).join("")}
    ${progress(id) === 100 && !state.quizPassed[id] ? `<p class="form-note">All lessons complete! Pass the short course quiz to unlock your certificate.</p><button class="button button-lime" data-action="quiz" data-id="${course.id}">Take course quiz ↗</button>` : ""}
    ${progress(id) === 100 && state.quizPassed[id] ? `<p class="success-message">🎉 Course complete! Your certificate is ready.</p><button class="button button-lime" data-action="certificate" data-id="${course.id}">View certificate ↗</button>` : ""}
  `);
}

function showQuiz(id, result = null) {
  const course = getCourse(id);
  if (!course || progress(id) !== 100) return;
  const questions = quizzes[course.category];
  if (!questions) return;
  const resultMarkup = result === null ? "" : `<p class="${result >= 60 ? "success-message" : "form-note"}">You scored ${result}% — ${result >= 60 ? "well done, you passed!" : "you need 60% to pass. Give it another go!"}</p>`;
  openModal(`
    <div class="modal-kicker">QUICK KNOWLEDGE CHECK</div>
    <h2 id="modal-title">${escapeHtml(course.title)} quiz</h2>
    <p>Three questions, one small step closer to your certificate. You need 60% to pass.</p>
    ${resultMarkup}
    <form id="quiz-form" data-id="${course.id}">
      ${questions.map((question, questionIndex) => `<fieldset style="margin:15px 0;padding:0;border:0"><legend style="margin-bottom:8px;font-size:12px;font-weight:700">${questionIndex + 1}. ${escapeHtml(question.question)}</legend>${question.options.map((option, optionIndex) => `<label style="display:block;margin:7px 0;font-size:11px"><input type="radio" name="question-${questionIndex}" value="${optionIndex}" required> ${escapeHtml(option)}</label>`).join("")}</fieldset>`).join("")}
      <button class="button button-dark" type="submit">Check my answers ↗</button>
    </form>
  `);
}

function showCertificate(id) {
  const course = getCourse(id);
  if (!course || progress(id) !== 100) return;
  const certificateId = `LY-${id.slice(0, 4).toUpperCase()}-${new Date().getFullYear()}-${String((completedCount(id) * 137 + course.lessons * 13) % 10000).padStart(4, "0")}`;
  openModal(`<div style="padding:18px;border:1px solid #c8d494;text-align:center;background:#fff"><div class="modal-kicker">LEARNLY CERTIFICATE OF COMPLETION</div><div style="font-size:37px;margin:17px">✳</div><h2 id="modal-title" style="font-family:var(--serif);font-weight:400;font-style:italic">A thing worth celebrating.</h2><p>This is to recognise that</p><h2>${escapeHtml(state.user?.name || "Curious Learner")}</h2><p>has completed the course</p><h3 style="font-family:var(--display)">${escapeHtml(course.title)}</h3><p>Issued ${new Date().toLocaleDateString()} · Certificate ID: ${certificateId}</p><button class="button button-dark" data-action="print-certificate">Print / Save as PDF ↗</button></div>`);
}

function showInstructor() {
  openModal(`
    <div class="modal-kicker">TEACH WHAT YOU KNOW</div>
    <h2 id="modal-title">Let’s make something that matters.</h2>
    <p>Share your expertise with curious learners. Start with a course idea and our instructor team will help you take it from there.</p>
    <form id="instructor-form">
      <label class="form-field">Your name<input name="name" required minlength="2" placeholder="Your name"></label>
      <label class="form-field">Email address<input name="email" type="email" required placeholder="you@example.com"></label>
      <label class="form-field">What would you love to teach?<textarea name="idea" required minlength="8" placeholder="Tell us a little about your course idea..."></textarea></label>
      <button class="button button-dark" type="submit">Send course idea ↗</button>
    </form>
    <p class="form-note">Demo form only — no information is sent to a server.</p>
  `);
}

document.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (actionElement) {
    const { action, id } = actionElement.dataset;
    if (action === "close-modal") closeModal();
    if (action === "account") showAccount("signup");
    if (action === "dashboard") showDashboard();
    if (action === "teach") showInstructor();
    if (action === "login" || action === "signup") showAccount(action, id || null);
    if (action === "focus-search") document.querySelector("#course-search").focus();
    if (action === "show-all") {
      activeCategory = "All";
      document.querySelector("#course-search").value = "";
      document.querySelector("#sort-courses").value = "popular";
      document.querySelector("#filter-level").value = "All";
      document.querySelector("#filter-price").value = "All";
      document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.category === "All"));
      renderCourses();
      document.querySelector("#courses").scrollIntoView({ behavior: "smooth" });
    }
    if (action === "clear-filters") {
      activeCategory = "All";
      document.querySelector("#course-search").value = "";
      document.querySelector("#filter-level").value = "All";
      document.querySelector("#filter-price").value = "All";
      document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.category === "All"));
      renderCourses();
    }
    if (action === "bookmark") {
      event.stopPropagation();
      state.saved = state.saved.includes(id) ? state.saved.filter((savedId) => savedId !== id) : [...state.saved, id];
      saveState(); renderCourses();
    }
    if (action === "enroll") enroll(id);
    if (action === "learn") showLearning(id);
    if (action === "complete-lesson") {
      const index = Number(actionElement.dataset.lesson);
      const done = state.completed[id] || [];
      state.completed[id] = done.includes(index) ? done : [...done, index];
      saveState(); showLearning(id);
    }
    if (action === "certificate") showCertificate(id);
    if (action === "quiz") showQuiz(id);
    if (action === "print-certificate") window.print();
    if (action === "logout") { state.user = null; saveState(); closeModal(); showNotice("You’ve been logged out."); }
    if (action === "close-and-explore") { closeModal(); document.querySelector("#courses").scrollIntoView({ behavior: "smooth" }); }
    return;
  }
  const card = event.target.closest(".course-card");
  if (card && !event.target.closest(".bookmark")) showCourse(card.dataset.course);
  if (event.target === document.querySelector("#modal-backdrop")) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.querySelector("#modal-backdrop").hidden) closeModal();
  const card = event.target.closest(".course-card");
  if (card && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); showCourse(card.dataset.course); }
});

document.querySelector("#course-search").addEventListener("input", renderCourses);
document.querySelector("#sort-courses").addEventListener("change", renderCourses);
document.querySelector("#filter-level").addEventListener("change", renderCourses);
document.querySelector("#filter-price").addEventListener("change", renderCourses);
document.querySelectorAll(".filter-chip").forEach((chip) => chip.addEventListener("click", () => {
  activeCategory = chip.dataset.category;
  document.querySelectorAll(".filter-chip").forEach((filter) => filter.classList.toggle("selected", filter === chip));
  renderCourses();
}));

document.addEventListener("submit", (event) => {
  if (event.target.id === "account-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = String(formData.get("email")).trim();
    const name = event.target.dataset.mode === "signup" ? String(formData.get("name")).trim() : email.split("@")[0];
    state.user = { name, email };
    saveState();
    const returnCourse = event.target.dataset.returnCourse;
    if (returnCourse && !state.enrolled[returnCourse]) {
      closeModal();
      enroll(returnCourse);
    } else {
      closeModal();
      showNotice(`Welcome${event.target.dataset.mode === "login" ? " back" : ""}, ${name.split(" ")[0]}!`);
    }
  }
  if (event.target.id === "instructor-form") {
    event.preventDefault();
    openModal('<div class="modal-kicker">THANK YOU FOR SHARING</div><h2 id="modal-title">That’s a lovely place to start.</h2><p>Your course idea is noted in this demo. In a live platform, our instructor team would be in touch soon.</p><button class="button button-dark" data-action="close-modal">Sounds good</button>');
  }
  if (event.target.id === "quiz-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const course = getCourse(event.target.dataset.id);
    const questions = quizzes[course.category];
    const score = Math.round(questions.reduce((total, question, index) =>
      total + (Number(formData.get(`question-${index}`)) === question.answer ? 1 : 0), 0) / questions.length * 100);
    if (score >= 60) {
      state.quizPassed[course.id] = true;
      saveState();
    }
    showQuiz(course.id, score);
  }
});

renderCourses();
