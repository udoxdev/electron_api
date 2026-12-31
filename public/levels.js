// Рівні уроку: один список для сторінки учня, панелі адміна і сервера.
// type: "quiz"  — тест, бали ставляться автоматично;
//       "auto"  — інтерактивна вправа з автоперевіркою, бали автоматично;
//       "photo" — учень надсилає скрін або фото, бали ставить адмін.
// sos: архів проєкту після етапу — учень може взяти готовий розвʼязок («🆘»), тоді бали за рівень не нараховуються.
(function (root) {
  var LESSON = {
    course: 'Desktop · Модуль Electron',
    title: 'Шпалери дня',
    short: 'Шпалери дня',
    num: 8,
    kahoot: ''
  };
  var LEVELS = [
    { id: 'l1',  icon: '📦', title: 'Каркас і запуск',                tag: 'Разом',    type: 'photo', points: 5 },
    { id: 'l2',  icon: '🌐', title: 'Мережа в Electron',              tag: 'Теорія',   type: 'quiz',  points: 10 },
    { id: 'l3',  icon: '🖼', title: 'Практика 1. Галерея з API',      tag: 'Практика', type: 'photo', points: 10, sos: 'wallpapers-step1.zip' },
    { id: 'l4',  icon: '🌅', title: 'Практика 2. Фото дня',           tag: 'Практика', type: 'photo', points: 10, sos: 'wallpapers-step2.zip' },
    { id: 'l5',  icon: '📴', title: 'Офлайн і кеш',                   tag: 'Теорія',   type: 'quiz',  points: 10 },
    { id: 'l6',  icon: '💾', title: 'Практика 3. Офлайн-режим',       tag: 'Практика', type: 'photo', points: 10, sos: 'wallpapers-step3.zip' },
    { id: 'l7',  icon: '⬇️', title: 'Завантаження файлів',            tag: 'Теорія',   type: 'quiz',  points: 10 },
    { id: 'l8',  icon: '📥', title: 'Практика 4. Менеджер завантажень', tag: 'Практика', type: 'photo', points: 15, sos: 'wallpapers-step4.zip' },
    { id: 'l9',  icon: '🖥', title: 'Практика 5 ⭐. Встановити як шпалери', tag: 'Практика', type: 'photo', points: 10, sos: 'wallpapers-step5.zip' },
    { id: 'l10', icon: '🏆', title: 'Фінальний тест',                 tag: 'Фінал',    type: 'quiz',  points: 10 }
  ];
  function quizPoints(max, mistakes) {
    return Math.max(Math.ceil(max / 2), max - 2 * Math.max(0, mistakes | 0));
  }
  var api = { LESSON: LESSON, LEVELS: LEVELS, quizPoints: quizPoints,
    MAX: LEVELS.reduce(function (a, l) { return a + l.points; }, 0) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CREATOR = api;
})(this);
