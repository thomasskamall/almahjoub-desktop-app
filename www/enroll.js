// ══════════════════════════════════════════════════
//   Al Mahjoub – enroll.js
//   Handles course enrollment, popup, and My Learning
// ══════════════════════════════════════════════════

const ENROLLED_KEY = 'almahjoub_enrolled';

// ── Get enrolled courses ───────────────────────────
function getEnrolled() {
  try { return JSON.parse(localStorage.getItem(ENROLLED_KEY) || '[]'); }
  catch(e) { return []; }
}

// ── Save enrolled course ───────────────────────────
function enrollCourse(courseId, courseName, grade, icon) {
  const list = getEnrolled();
  const exists = list.find(c => c.id === courseId);
  if (exists) return; // already enrolled

  list.push({
    id:        courseId,
    name:      courseName,
    grade:     grade,
    icon:      icon,
    enrolledAt: new Date().toISOString(),
    progress:  0,
  });
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(list));
}

// ── Check if enrolled ──────────────────────────────
function isEnrolled(courseId) {
  return getEnrolled().some(c => c.id === courseId);
}

// ── Update all buttons on page load ───────────────
function refreshEnrollButtons() {
  document.querySelectorAll('.gc-enroll').forEach(btn => {
    const courseId = btn.getAttribute('data-id');
    if (courseId && isEnrolled(courseId)) {
      btn.textContent = 'Open →';
      btn.classList.add('enrolled');
      const page = btn.getAttribute('data-page') || 'my-learning.html';
      btn.href = page;
      btn.onclick = null;
    }
  });
}

// ── Show popup ─────────────────────────────────────
let _pendingCourse = null;

function handleEnroll(btn, courseId, courseName, grade, icon, page) {
  // Not logged in → go to login
  const session = JSON.parse(localStorage.getItem('almahjoub_session') || '{}');
  if (!session || !session.id) {
    window.location.href = 'index.html';
    return;
  }

  // Already enrolled → open course page
  if (isEnrolled(courseId)) {
    window.location.href = page || 'my-learning.html';
    return;
  }

  // Show popup
  _pendingCourse = { courseId, courseName, grade, icon, btn, page };
  document.getElementById('popupCourseName').textContent = courseName;
  document.getElementById('enrollPopup').classList.add('show');
}

function confirmEnroll() {
  if (!_pendingCourse) return;
  const { courseId, courseName, grade, icon, btn } = _pendingCourse;

  enrollCourse(courseId, courseName, grade, icon);

  // Change button
  btn.textContent = 'Open →';
  btn.classList.add('enrolled');
  btn.href = page || 'my-learning.html';
  btn.setAttribute('data-page', page || 'my-learning.html');
  btn.onclick = null;

  // Close popup
  document.getElementById('enrollPopup').classList.remove('show');
  if (page) setTimeout(() => { window.location.href = page; }, 300);
  _pendingCourse = null;
}

function cancelEnroll() {
  document.getElementById('enrollPopup').classList.remove('show');
  _pendingCourse = null;
}

// close on backdrop click
document.addEventListener('click', e => {
  const popup = document.getElementById('enrollPopup');
  if (popup && e.target === popup) cancelEnroll();
});
