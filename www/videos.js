// ══════════════════════════════════════════════════
//   Al Mahjoub – videos.js
//   ⬇️ هنا بتضيف روابط الفيديوهات بتاعتك
//
//   الـ format:
//   'course-id': {
//     title: 'اسم الكورس',
//     icon:  'emoji',
//     sessions: [
//       { title: 'Session 1', url: 'YouTube or MP4 link' },
//       ...
//     ]
//   }
//
//   YouTube: استخدم رابط الـ embed
//   مثال:  https://www.youtube.com/embed/VIDEO_ID
//
//   MP4:    ضع الرابط المباشر للفيديو
//   مثال:  https://example.com/video.mp4
// ══════════════════════════════════════════════════

const VIDEOS = {
  "chemical-fundamentals": {
    title: "Chemical Fundamentals",
    grade: "Grade 12 STEM",
    sessions: [
      { title: "Introduction to Chemistry", url: "" }
    ]
  }
};

  'stoichiometry': {
    title: 'Stoichiometry',
    icon: '⚖️',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'solutions': {
    title: 'Solutions',
    icon: '🧪',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'thermochemistry': {
    title: 'Thermochemistry',
    icon: '🔥',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'gases': {
    title: 'Gases',
    icon: '💨',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'periodicity': {
    title: 'Periodicity',
    icon: '🔬',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'bonding': {
    title: 'Bonding',
    icon: '🔗',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'kinetics': {
    title: 'Kinetics',
    icon: '⏱️',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'chemical-equilibrium': {
    title: 'Chemical Equilibrium',
    icon: '⚖️',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'acid-base-equilibria': {
    title: 'Acid & Base Equilibria',
    icon: '🧫',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'electrochemistry': {
    title: 'Electrochemistry',
    icon: '⚡',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 1', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

  'organic-chemistry': {
    title: 'Organic Chemistry',
    icon: '🌿',
    grade: 'Grade 12 STEM',
    sessions: [
      { title: 'Session 7 Part 1', url: 'Organic Session 7 part 1 G12.mp4' },
      { title: 'Session 2', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 3', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
      { title: 'Session 4', url: 'https://www.youtube.com/embed/LwCRRUa8yTU?autoplay=1' },
    ]
  },

};
