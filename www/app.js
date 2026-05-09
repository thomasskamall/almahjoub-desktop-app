// ══════════════════════════════════════
//   Al Mahjoub – Learning Platform
//   app.js
// ══════════════════════════════════════

// ── DATA ──────────────────────────────
const courses = [
  {
    id: 1,
    title: 'Algebra Fundamentals',
    subject: 'Mathematics',
    instructor: 'Dr. Ahmed Mahjoub',
    thumb: 'cthumb-1',
    rating: '4.9',
    students: 320,
    progress: 65,
    videos: [
      { name: 'What is Algebra?',      dur: '12:30', yt: 'LwCRRUa8yTU' },
      { name: 'Linear Equations',      dur: '18:45', yt: 'LwCRRUa8yTU' },
      { name: 'Quadratic Equations',   dur: '22:10', yt: 'LwCRRUa8yTU' },
      { name: 'Inequalities',          dur: '15:00', yt: 'LwCRRUa8yTU' },
    ],
  },
  {
    id: 2,
    title: 'Python for Beginners',
    subject: 'Programming',
    instructor: 'Ms. Sara Ali',
    thumb: 'cthumb-2',
    rating: '4.8',
    students: 581,
    progress: 30,
    videos: [
      { name: 'Intro to Python',       dur: '10:00', yt: 'LwCRRUa8yTU' },
      { name: 'Variables & Types',     dur: '16:20', yt: 'LwCRRUa8yTU' },
      { name: 'Loops & Conditions',    dur: '20:00', yt: 'LwCRRUa8yTU' },
      { name: 'Functions & Modules',   dur: '25:30', yt: 'LwCRRUa8yTU' },
    ],
  },
  {
    id: 3,
    title: 'Physics Explained',
    subject: 'Physics',
    instructor: 'Mr. Omar Rami',
    thumb: 'cthumb-3',
    rating: '4.7',
    students: 214,
    progress: 0,
    videos: [
      { name: 'Motion & Speed',        dur: '14:00', yt: 'LwCRRUa8yTU' },
      { name: "Newton's Laws",         dur: '19:30', yt: 'LwCRRUa8yTU' },
      { name: 'Energy & Work',         dur: '17:45', yt: 'LwCRRUa8yTU' },
    ],
  },
  {
    id: 4,
    title: 'Chemistry Basics',
    subject: 'Chemistry',
    instructor: 'Dr. Nour Hassan',
    thumb: 'cthumb-4',
    rating: '4.6',
    students: 178,
    progress: 0,
    videos: [
      { name: 'Intro to Chemistry',    dur: '11:00', yt: 'LwCRRUa8yTU' },
      { name: 'Elements & Atoms',      dur: '15:00', yt: 'LwCRRUa8yTU' },
      { name: 'Chemical Reactions',    dur: '18:00', yt: 'LwCRRUa8yTU' },
    ],
  },
];

const quizzes = [
  {
    id: 1, courseId: 1, title: 'Algebra Quiz',
    questions: [
      { q: 'What is the value of x in: 2x + 4 = 10?',
        opts: ['x = 2', 'x = 3', 'x = 4', 'x = 5'], ans: 1 },
      { q: 'Which of these is a quadratic equation?',
        opts: ['2x + 1 = 0', 'x² + 3x + 2 = 0', '3x = 9', 'x/2 = 4'], ans: 1 },
      { q: 'Solve: x² = 25. What are the values of x?',
        opts: ['x = 5 only', 'x = −5 only', 'x = ±5', 'x = ±25'], ans: 2 },
      { q: 'What is the slope of the line y = 3x + 7?',
        opts: ['7', '3', '−3', '1/3'], ans: 1 },
    ],
  },
  {
    id: 2, courseId: 2, title: 'Python Quiz',
    questions: [
      { q: 'Which keyword defines a function in Python?',
        opts: ['function', 'def', 'fun', 'define'], ans: 1 },
      { q: 'What does len("hello") return?',
        opts: ['4', '5', '6', 'Error'], ans: 1 },
      { q: 'Which creates a list in Python?',
        opts: ['{1,2,3}', '(1,2,3)', '[1,2,3]', '<1,2,3>'], ans: 2 },
      { q: 'What is the output of: print(2 ** 3)?',
        opts: ['6', '8', '9', '23'], ans: 1 },
    ],
  },
  {
    id: 3, courseId: 3, title: 'Physics Quiz',
    questions: [
      { q: 'What is the SI unit of force?',
        opts: ['Watt', 'Joule', 'Newton', 'Pascal'], ans: 2 },
      { q: "An object at rest stays at rest — which law is this?",
        opts: ["Newton's 1st Law", "Newton's 2nd Law", "Newton's 3rd Law", "Gravity Law"], ans: 0 },
      { q: 'What is the formula for kinetic energy?',
        opts: ['KE = mgh', 'KE = ½mv²', 'KE = Fd', 'KE = ma'], ans: 1 },
    ],
  },
];

// ── STATE ──────────────────────────────
let currentRole    = 'student';
let currentCourse  = null;
let activeFilter   = 'all';
let uploadedVideos = [];
let quiz = { data: null, q: 0, selected: null, score: 0 };
let currentUser    = null;

// ══════════════════════════════════════
//   INIT — check existing session
// ══════════════════════════════════════

window.addEventListener('DOMContentLoaded', () => {
  const session = Session.get();
  if (session) {
    currentUser = session;
    applySession(session);
  }
});

function applySession(user) {
  setStudentName(user.name);
  currentRole = user.role;
  if (user.role === 'instructor') {
    showPage('pageInstructor');
    buildInstrGrid();
  } else {
    showPage('pageStudent');
    buildStudentGrids();
  }
}

// ══════════════════════════════════════
//   AUTH
// ══════════════════════════════════════

function switchTab(t) {
  document.getElementById('loginForm').style.display    = t === 'login'    ? '' : 'none';
  document.getElementById('registerForm').style.display = t === 'register' ? '' : 'none';
  document.querySelectorAll('.tab').forEach((el, i) =>
    el.classList.toggle('active', (t === 'login' && i === 0) || (t === 'register' && i === 1))
  );
}

function selectRole(r) {
  currentRole = r;
  document.getElementById('roleStudent').classList.toggle('selected', r === 'student');
  document.getElementById('roleInstr').classList.toggle('selected',   r === 'instructor');
}

function doLogin() {
  const e = document.getElementById('loginEmail').value.trim();
  const p = document.getElementById('loginPass').value;
  if (!e || !p) { showNotif('Please fill in all fields'); return; }

  const result = Users.login(e, p);
  if (!result.success) { showNotif(result.error); return; }

  currentUser = result.user;
  applySession(result.user);
  showNotif('Welcome back, ' + result.user.name.split(' ')[0] + '! ✓');
  setTimeout(() => { window.location.href = 'home.html'; }, 800);
}

function doRegister() {
  const n = document.getElementById('regName').value.trim();
  const e = document.getElementById('regEmail').value.trim();
  const p = document.getElementById('regPass').value;
  if (!n || !e || !p) { showNotif('Please fill in all fields'); return; }

  // Validate password strength
  const { level } = getStrength(p);
  if (level === 'weak') {
    showNotif('Password is too weak — please make it stronger');
    return;
  }

  // Validate confirm password
  const pc = document.getElementById('regPassConfirm').value;
  if (p !== pc) {
    showNotif('Passwords do not match');
    return;
  }

  const phone = document.getElementById('regPhone') ? document.getElementById('regPhone').value.trim() : '';
  const grade = document.getElementById('regGrade') ? document.getElementById('regGrade').value : '';
  const result = Users.register(n, e, p, currentRole);
  if (result.success) Users.update(e, { phone, grade });
  if (!result.success) { showNotif(result.error); return; }

  currentUser = result.user;
  applySession(result.user);
  showNotif('Account created! Welcome ' + n.split(' ')[0] + ' ✓');
  setTimeout(() => { window.location.href = 'home.html'; }, 800);
}

function logout() {
  Session.clear();
  currentUser = null;
  showPage('pageAuth');
  document.querySelectorAll('#pageStudent .dtab')[0].click();
}

function setStudentName(name) {
  const cap = name.charAt(0).toUpperCase() + name.slice(1);
  const first = cap.split(' ')[0];
  document.getElementById('studentName').textContent = first;
  document.getElementById('navName').textContent     = first;
}

// ══════════════════════════════════════
//   PAGE SWITCHING
// ══════════════════════════════════════

function showPage(id) {
  ['pageAuth', 'pageStudent', 'pageInstructor'].forEach(p =>
    document.getElementById(p).classList.toggle('hidden', p !== id)
  );
}

// ── Student tabs ───────────────────────
function switchSTab(tab, el) {
  const map = { courses: 'sTabCourses', explore: 'sTabExplore', quizzes: 'sTabQuizzes' };
  Object.values(map).forEach(id => document.getElementById(id).classList.add('hidden'));
  document.getElementById(map[tab]).classList.remove('hidden');
  document.querySelectorAll('#pageStudent .dtab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ── Instructor tabs ────────────────────
function switchITab(tab, el) {
  const map = { upload: 'iTabUpload', mycourses: 'iTabMycourses' };
  Object.values(map).forEach(id => document.getElementById(id).classList.add('hidden'));
  document.getElementById(map[tab]).classList.remove('hidden');
  document.querySelectorAll('#pageInstructor .dtab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ══════════════════════════════════════
//   GRIDS / CARDS
// ══════════════════════════════════════

function buildStudentGrids() {
  // Enrolled courses (those with progress)
  const enrolled = courses.filter(c => c.progress > 0);
  document.getElementById('enrolledGrid').innerHTML =
    enrolled.length
      ? enrolled.map(c => cardHTML(c, true)).join('')
      : '<p style="color:var(--text2);font-size:13px;">No courses yet. Explore and enroll!</p>';

  // Explore grid + filter chips
  buildExploreGrid(courses);
  const subjects = [...new Set(courses.map(c => c.subject))];
  document.getElementById('filterChips').innerHTML =
    ['All', ...subjects].map((s, i) =>
      `<div class="chip ${i === 0 ? 'active' : ''}"
            onclick="filterChipClick(this, '${s === 'All' ? 'all' : s}')">${s}</div>`
    ).join('');

  // Quiz grid
  document.getElementById('quizGrid').innerHTML = quizzes.map(q => {
    const c = courses.find(x => x.id === q.courseId);
    return `<div class="ccard" onclick="openQuiz(${q.id})">
      <div class="cthumb ${c.thumb}" style="justify-content:center;">
        <div style="font-size:36px;">📝</div>
        <div class="vid-badge">${q.questions.length} questions</div>
      </div>
      <div class="cbody">
        <div class="ctag">${c.subject}</div>
        <div class="ctitle">${q.title}</div>
        <div class="cinstr">${c.instructor}</div>
        <div class="cmeta">
          <span style="font-size:12px;color:var(--green);font-weight:500;">Start Quiz →</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function buildExploreGrid(list) {
  document.getElementById('exploreGrid').innerHTML = list.map(c => cardHTML(c, false)).join('');
}

function buildInstrGrid() {
  document.getElementById('instrGrid').innerHTML = courses.slice(0, 3).map(c => cardHTML(c, false)).join('');
}

function cardHTML(c, enrolled) {
  return `<div class="ccard" onclick="openPlayer(${c.id})">
    <div class="cthumb ${c.thumb}">
      <div class="play-circle"><div class="play-tri"></div></div>
      <div class="vid-badge">${c.videos.length} videos</div>
    </div>
    <div class="cbody">
      <div class="ctag">${c.subject}</div>
      <div class="ctitle">${c.title}</div>
      <div class="cinstr">${c.instructor}</div>
      <div class="cmeta">
        <span class="crating">★ ${c.rating}</span>
        <span class="cdur">${c.students.toLocaleString()} students</span>
      </div>
      ${enrolled && c.progress > 0
        ? `<div class="progress-bar"><div class="progress-fill" style="width:${c.progress}%"></div></div>
           <div class="prog-label">${c.progress}% complete</div>`
        : ''}
    </div>
  </div>`;
}

// ── Filter ─────────────────────────────
function filterChipClick(el, val) {
  activeFilter = val;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  filterExplore();
}

function filterExplore() {
  const q = document.getElementById('exploreSearch').value.toLowerCase();
  let list = courses;
  if (activeFilter !== 'all') list = list.filter(c => c.subject === activeFilter);
  if (q) list = list.filter(c =>
    c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q)
  );
  buildExploreGrid(list);
}

// ══════════════════════════════════════
//   VIDEO PLAYER
// ══════════════════════════════════════

function openPlayer(id) {
  currentCourse = courses.find(c => c.id === id);
  document.getElementById('modalTitle').textContent = currentCourse.title;
  loadVid(0);
  document.getElementById('playerModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function loadVid(idx) {
  const v = currentCourse.videos[idx];
  document.getElementById('ytFrame').src =
    `https://www.youtube.com/embed/${v.yt}?autoplay=1`;

  document.getElementById('vidList').innerHTML = currentCourse.videos.map((x, i) => `
    <div class="vid-row ${i === idx ? 'active' : ''}" onclick="loadVid(${i})">
      <div class="vnum">${i === idx ? '▶' : i + 1}</div>
      <div class="vinfo">
        <div class="vname">${x.name}</div>
        <div class="vdur">${x.dur}</div>
      </div>
    </div>`).join('');
}

function closePlayer() {
  document.getElementById('playerModal').classList.remove('open');
  document.getElementById('ytFrame').src = '';
  document.body.style.overflow = '';
}

// ══════════════════════════════════════
//   QUIZ
// ══════════════════════════════════════

function openQuiz(id) {
  quiz.data     = quizzes.find(q => q.id === id);
  quiz.q        = 0;
  quiz.score    = 0;
  quiz.selected = null;

  const c = courses.find(x => x.id === quiz.data.courseId);
  document.getElementById('quizTitle').textContent = quiz.data.title;
  document.getElementById('quizSub').textContent   = c.subject + ' · ' + c.instructor;

  renderQuiz();
  document.getElementById('quizModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderQuiz() {
  const d = quiz.data;

  // Progress dots
  document.getElementById('quizProgress').innerHTML = d.questions.map((_, i) =>
    `<div class="qp-dot ${i < quiz.q ? 'done' : i === quiz.q ? 'current' : ''}"></div>`
  ).join('');

  // Score screen
  if (quiz.q >= d.questions.length) {
    const pct = Math.round((quiz.score / d.questions.length) * 100);
    document.getElementById('quizBody').innerHTML = `
      <div class="score-wrap">
        <div class="score-emoji">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚'}</div>
        <div class="score-num">${pct}%</div>
        <div class="score-lbl">${quiz.score} / ${d.questions.length} correct</div>
        <div class="score-msg">${
          pct >= 80 ? 'Excellent work! You have mastered this topic.'
          : pct >= 50 ? 'Good effort! Review the material and try again.'
          : "Keep studying — you'll get there!"
        }</div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:1.5rem;">
          <button class="qbtn" onclick="openQuiz(${d.id})">Try Again</button>
          <button class="qbtn" style="background:var(--text2);" onclick="closeQuiz()">Done</button>
        </div>
      </div>`;
    return;
  }

  // Question screen
  const curr = d.questions[quiz.q];
  document.getElementById('quizBody').innerHTML = `
    <div class="question">${quiz.q + 1}. ${curr.q}</div>
    <div class="options">
      ${curr.opts.map((o, i) =>
        `<div class="opt" id="opt${i}" onclick="selectOpt(${i})">${o}</div>`
      ).join('')}
    </div>
    <div class="quiz-foot">
      <div class="quiz-num">Question ${quiz.q + 1} of ${d.questions.length}</div>
      <button class="qbtn" id="nextBtn" onclick="nextQ()" disabled>Next →</button>
    </div>`;
  quiz.selected = null;
}

function selectOpt(i) {
  if (quiz.selected !== null) return;
  quiz.selected = i;
  const ans = quiz.data.questions[quiz.q].ans;

  document.querySelectorAll('.opt').forEach((el, idx) => {
    el.classList.add('disabled');
    if (idx === ans)           el.classList.add('correct');
    else if (idx === i && i !== ans) el.classList.add('wrong');
  });

  if (i === ans) quiz.score++;
  document.getElementById('nextBtn').disabled = false;
}

function nextQ()    { quiz.q++; renderQuiz(); }

function closeQuiz() {
  document.getElementById('quizModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ══════════════════════════════════════
//   UPLOAD
// ══════════════════════════════════════

function triggerUpload() {
  document.getElementById('fileInput').click();
}

function onFileChosen(e) {
  const file = e.target.files[0];
  if (!file) return;
  uploadedVideos.push(file.name);
  renderUploaded();
  showNotif('File "' + file.name + '" ready to publish');
}

function renderUploaded() {
  document.getElementById('uploadedList').innerHTML = uploadedVideos.map((name, i) => `
    <div class="uploaded-item">
      <span class="vi-icon">🎬</span>
      <span class="vi-name">${name}</span>
      <span class="vi-del" onclick="removeUploaded(${i})">✕</span>
    </div>`).join('');
}

function removeUploaded(i) {
  uploadedVideos.splice(i, 1);
  renderUploaded();
}

function submitVideo() {
  const t      = document.getElementById('vidTitle').value.trim();
  const course = document.getElementById('vidCourse').value;
  if (!t) { showNotif('Please add a video title'); return; }
  showNotif('"' + t + '" published to ' + course + ' ✓');
  document.getElementById('vidTitle').value  = '';
  document.getElementById('vidDesc').value   = '';
  document.getElementById('ytLink').value    = '';
  uploadedVideos = [];
  renderUploaded();
}

// ══════════════════════════════════════
//   NOTIFICATION
// ══════════════════════════════════════

function showNotif(msg) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.classList.add('show');
  clearTimeout(n._t);
  n._t = setTimeout(() => n.classList.remove('show'), 3200);
}

// ══════════════════════════════════════
//   CLOSE MODALS ON BACKDROP CLICK
// ══════════════════════════════════════

document.getElementById('playerModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closePlayer();
});
document.getElementById('quizModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeQuiz();
});


// ══════════════════════════════════════
//   DATA.JS INTEGRATION OVERRIDES
// ══════════════════════════════════════

// Override nextQ to save quiz results
const _nextQ = nextQ;
window.nextQ = function() {
  quiz.q++;
  if (quiz.q >= quiz.data.questions.length && currentUser) {
    QuizResults.save(
      currentUser.id,
      quiz.data.id,
      quiz.data.courseId,
      quiz.score,
      quiz.data.questions.length
    );
  }
  renderQuiz();
};

// Override loadVid to save progress
const _loadVid = loadVid;
window.loadVid = function(idx) {
  _loadVid(idx);
  if (currentUser && currentCourse) {
    Progress.markVideoWatched(
      currentUser.id,
      currentCourse.id,
      idx,
      currentCourse.videos.length
    );
  }
};

// Update dashboard stats from real data
function refreshStats() {
  if (!currentUser) return;
  const stats = Progress.getStats(currentUser.id);
  const avg   = QuizResults.getAvgScore(currentUser.id);
  const els   = document.querySelectorAll('.stat-num');
  if (els[0]) els[0].textContent = stats.enrolledCount  || 0;
  if (els[1]) els[1].textContent = stats.totalVideos    || 0;
  if (els[2]) els[2].textContent = (avg || 0) + '%';
}


// ══════════════════════════════════════
//   PASSWORD STRENGTH
// ══════════════════════════════════════

function getStrength(pass) {
  const checks = {
    length  : pass.length >= 8,
    upper   : /[A-Z]/.test(pass),
    lower   : /[a-z]/.test(pass),
    number  : /[0-9]/.test(pass),
    special : /[^A-Za-z0-9]/.test(pass),
  };
  const score = Object.values(checks).filter(Boolean).length;
  let level = 'weak';
  if (score >= 5)      level = 'strong';
  else if (score >= 3) level = 'medium';
  return { score, level, checks };
}

function checkStrength(val) {
  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  const hints = document.getElementById('strengthHints');
  if (!fill) return;

  if (!val) {
    fill.style.width = '0%';
    label.textContent = '';
    hints.innerHTML = '';
    return;
  }

  const { level, checks } = getStrength(val);

  const colors = { weak: '#E84A2F', medium: '#f0a500', strong: '#1a9e5c' };
  const widths  = { weak: '33%',    medium: '66%',     strong: '100%' };
  const labels  = { weak: 'Weak',   medium: 'Medium',  strong: 'Strong' };

  fill.style.width      = widths[level];
  fill.style.background = colors[level];
  label.textContent     = labels[level];
  label.style.color     = colors[level];

  const hintList = [
    { key: 'length',  text: '8+ chars' },
    { key: 'upper',   text: 'Uppercase' },
    { key: 'lower',   text: 'Lowercase' },
    { key: 'number',  text: 'Number' },
    { key: 'special', text: 'Symbol (!@#)' },
  ];

  hints.innerHTML = hintList.map(h =>
    `<span class="hint-chip ${checks[h.key] ? 'done' : 'missing'}">
      ${checks[h.key] ? '✓' : '○'} ${h.text}
    </span>`
  ).join('');

  // recheck confirm if already typed
  const conf = document.getElementById('regPassConfirm');
  if (conf && conf.value) checkConfirm();
}

function checkConfirm() {
  const pass    = document.getElementById('regPass').value;
  const confirm = document.getElementById('regPassConfirm').value;
  const msg     = document.getElementById('confirmMsg');
  if (!msg) return;

  if (!confirm) { msg.innerHTML = ''; return; }

  if (pass === confirm) {
    msg.innerHTML = '<span style="color:#1a9e5c;">✓ Passwords match</span>';
  } else {
    msg.innerHTML = '<span style="color:#E84A2F;">✕ Passwords do not match</span>';
  }
}
