// ══════════════════════════════════════════════════
//   Al Mahjoub – data.js
//   Data Layer (localStorage → Firebase ready)
//
//   لما تيجي تحول لـ Firebase:
//   1. uncomment الـ Firebase functions تحت
//   2. comment الـ localStorage functions
//   3. خلاص - باقي الكود مش هيتغير
// ══════════════════════════════════════════════════


// ── STORAGE KEYS ───────────────────────────────────
const KEYS = {
  USERS    : 'almahjoub_users',
  SESSION  : 'almahjoub_session',
  PROGRESS : 'almahjoub_progress',
  QUIZZES  : 'almahjoub_quiz_results',
};


// ══════════════════════════════════════════════════
//   HELPERS
// ══════════════════════════════════════════════════

function getStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function setStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function timestamp() {
  return new Date().toISOString();
}


// ══════════════════════════════════════════════════
//   USERS
// ══════════════════════════════════════════════════

const Users = {

  // تسجيل مستخدم جديد
  register(name, email, password, role = 'student') {
    const users = getStore(KEYS.USERS);

    if (users[email]) {
      return { success: false, error: 'Email already registered.' };
    }

    const user = {
      id        : 'user_' + Date.now(),
      name,
      email,
      password,        // ⚠️ في Production استخدم hashing
      role,            // 'student' or 'instructor'
      createdAt : timestamp(),
      avatar    : name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
    };

    users[email] = user;
    setStore(KEYS.USERS, users);

    // حفظ session تلقائياً بعد التسجيل
    Session.save(user);

    return { success: true, user };
  },

  // تسجيل دخول
  login(email, password) {
    const users = getStore(KEYS.USERS);
    const user  = users[email];

    if (!user)                    return { success: false, error: 'Email not found.' };
    if (user.password !== password) return { success: false, error: 'Wrong password.' };

    Session.save(user);
    return { success: true, user };
  },

  // جيب مستخدم بالإيميل
  getByEmail(email) {
    return getStore(KEYS.USERS)[email] || null;
  },

  // جيب كل المستخدمين (للإنستراكتور)
  getAll() {
    return Object.values(getStore(KEYS.USERS));
  },

  // عدّل بيانات المستخدم
  update(email, updates) {
    const users = getStore(KEYS.USERS);
    if (!users[email]) return { success: false, error: 'User not found.' };
    users[email] = { ...users[email], ...updates, updatedAt: timestamp() };
    setStore(KEYS.USERS, users);
    return { success: true };
  },
};


// ══════════════════════════════════════════════════
//   SESSION (المستخدم الحالي)
// ══════════════════════════════════════════════════

const Session = {

  save(user) {
    // مش بنحفظ الباسورد في الـ session
    const { password, ...safeUser } = user;
    setStore(KEYS.SESSION, safeUser);
  },

  get() {
    return getStore(KEYS.SESSION).id ? getStore(KEYS.SESSION) : null;
  },

  clear() {
    localStorage.removeItem(KEYS.SESSION);
  },

  isLoggedIn() {
    return !!this.get();
  },

  isInstructor() {
    const u = this.get();
    return u && u.role === 'instructor';
  },
};


// ══════════════════════════════════════════════════
//   PROGRESS (تقدم الطالب)
// ══════════════════════════════════════════════════

const Progress = {

  // جيب تقدم مستخدم في كورس معين
  get(userId, courseId) {
    const all = getStore(KEYS.PROGRESS);
    return all[`${userId}_${courseId}`] || {
      userId,
      courseId,
      watchedVideos : [],   // [0, 1, 2, ...]  أرقام الفيديوهات اللي اتشافت
      percent       : 0,
      lastWatched   : null,
      startedAt     : null,
      completedAt   : null,
    };
  },

  // سجّل إن فيديو اتشاف
  markVideoWatched(userId, courseId, videoIndex, totalVideos) {
    const all  = getStore(KEYS.PROGRESS);
    const key  = `${userId}_${courseId}`;
    const prog = this.get(userId, courseId);

    if (!prog.watchedVideos.includes(videoIndex)) {
      prog.watchedVideos.push(videoIndex);
    }

    prog.percent      = Math.round((prog.watchedVideos.length / totalVideos) * 100);
    prog.lastWatched  = videoIndex;
    prog.updatedAt    = timestamp();

    if (!prog.startedAt)             prog.startedAt   = timestamp();
    if (prog.percent === 100)        prog.completedAt = timestamp();

    all[key] = prog;
    setStore(KEYS.PROGRESS, all);

    return prog;
  },

  // جيب كل تقدم مستخدم في كل الكورسات
  getAllForUser(userId) {
    const all = getStore(KEYS.PROGRESS);
    return Object.values(all).filter(p => p.userId === userId);
  },

  // إحصائيات سريعة للداشبورد
  getStats(userId) {
    const progList = this.getAllForUser(userId);
    return {
      enrolledCount   : progList.length,
      completedCount  : progList.filter(p => p.percent === 100).length,
      totalVideos     : progList.reduce((sum, p) => sum + p.watchedVideos.length, 0),
      avgProgress     : progList.length
        ? Math.round(progList.reduce((sum, p) => sum + p.percent, 0) / progList.length)
        : 0,
    };
  },
};


// ══════════════════════════════════════════════════
//   QUIZ RESULTS (نتايج الكويزات)
// ══════════════════════════════════════════════════

const QuizResults = {

  // احفظ نتيجة كويز
  save(userId, quizId, courseId, score, total) {
    const all = getStore(KEYS.QUIZZES);
    const key = `${userId}_${quizId}_${Date.now()}`;

    all[key] = {
      userId,
      quizId,
      courseId,
      score,
      total,
      percent   : Math.round((score / total) * 100),
      passed    : Math.round((score / total) * 100) >= 60,
      takenAt   : timestamp(),
    };

    setStore(KEYS.QUIZZES, all);
    return all[key];
  },

  // جيب آخر نتيجة لمستخدم في كويز معين
  getLatest(userId, quizId) {
    const all     = getStore(KEYS.QUIZZES);
    const results = Object.values(all)
      .filter(r => r.userId === userId && r.quizId === quizId)
      .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt));
    return results[0] || null;
  },

  // جيب كل نتايج مستخدم
  getAllForUser(userId) {
    const all = getStore(KEYS.QUIZZES);
    return Object.values(all)
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt));
  },

  // متوسط الدرجات
  getAvgScore(userId) {
    const results = this.getAllForUser(userId);
    if (!results.length) return 0;
    return Math.round(results.reduce((sum, r) => sum + r.percent, 0) / results.length);
  },
};


// ══════════════════════════════════════════════════
//   DEBUG HELPERS (شيلهم في Production)
// ══════════════════════════════════════════════════

const DB = {
  // شوف كل الداتا المحفوظة
  inspect() {
    console.table({ 
      users    : Users.getAll(),
      session  : Session.get(),
      progress : getStore(KEYS.PROGRESS),
      quizzes  : getStore(KEYS.QUIZZES),
    });
  },

  // امسح كل الداتا (للتجربة)
  clear() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    console.log('✓ All data cleared');
  },
};


// ══════════════════════════════════════════════════
//   🔥 FIREBASE MIGRATION GUIDE
//   لما تيجي تحول - بس غير الجوه هنا
// ══════════════════════════════════════════════════

/*

// 1. أضف script الـ Firebase في index.html:
// <script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js"></script>

// 2. ابدل Users.register بـ:
async register(name, email, password, role = 'student') {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'users', cred.user.uid), { name, email, role, createdAt: serverTimestamp() });
  return { success: true, user: cred.user };
}

// 3. ابدل Users.login بـ:
async login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return { success: true, user: cred.user };
}

// 4. ابدل Progress.markVideoWatched بـ:
async markVideoWatched(userId, courseId, videoIndex, totalVideos) {
  const ref = doc(db, 'progress', `${userId}_${courseId}`);
  await updateDoc(ref, { watchedVideos: arrayUnion(videoIndex), updatedAt: serverTimestamp() });
}

// 5. ابدل QuizResults.save بـ:
async save(userId, quizId, courseId, score, total) {
  await addDoc(collection(db, 'quiz_results'), { userId, quizId, score, total, takenAt: serverTimestamp() });
}

*/
