const STORAGE_KEYS = {
  users: 'hskmp_users',
  currentUser: 'hskmp_current_user',
  typing: 'hskmp_typing_results',
  flash: 'hskmp_flash_progress',
  history: 'hskmp_history',
  exercise: 'hskmp_exercise',
};

const HSK1_VOCAB = [
  { id: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'xin chào', example: '你好！很高兴认识你。' },
  { id: 2, hanzi: '谢谢', pinyin: 'xiè xie', meaning: 'cảm ơn', example: '谢谢你帮助我。' },
  { id: 3, hanzi: '再见', pinyin: 'zài jiàn', meaning: 'tạm biệt', example: '我们明天见，再见！' },
  { id: 4, hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc', example: '我想去中国。' },
  { id: 5, hanzi: '人', pinyin: 'rén', meaning: 'người', example: '他是中国人。' },
  { id: 6, hanzi: '我', pinyin: 'wǒ', meaning: 'tôi', example: '我是学生。' },
  { id: 7, hanzi: '你', pinyin: 'nǐ', meaning: 'bạn', example: '你好吗？' },
  { id: 8, hanzi: '他', pinyin: 'tā', meaning: 'anh ấy', example: '他是老师。' },
  { id: 9, hanzi: '学生', pinyin: 'xué shēng', meaning: 'học sinh', example: '我是学生。' },
  { id: 10, hanzi: '老师', pinyin: 'lǎo shī', meaning: 'giáo viên', example: '她是老师。' },
];

const SENTENCES = [
  { id: 1, vi: 'Bạn khỏe không?', hanzi: '你好吗？', pinyin: 'nǐ hǎo ma?' },
  { id: 2, vi: 'Tôi là học sinh.', hanzi: '我是学生。', pinyin: 'wǒ shì xué shēng.' },
  { id: 3, vi: 'Anh ấy là giáo viên.', hanzi: '他是老师。', pinyin: 'tā shì lǎo shī.' },
  { id: 4, vi: 'Cảm ơn bạn.', hanzi: '谢谢你。', pinyin: 'xiè xie nǐ.' },
  { id: 5, vi: 'Tạm biệt, hẹn gặp lại.', hanzi: '再见，下次见。', pinyin: 'zài jiàn, xià cì jiàn.' },
  { id: 6, vi: 'Tôi là người Việt Nam.', hanzi: '我是越南人。', pinyin: 'wǒ shì Yuènán rén.' },
];

const DIALOGUE = [
  { role: 'male', speaker: 'Nam', hanzi: '你好！我叫明。', pinyin: 'nǐ hǎo! wǒ jiào Míng.', vi: 'Xin chào! Tôi tên là Minh.' },
  { role: 'female', speaker: 'Nữ', hanzi: '你好！我叫兰。', pinyin: 'nǐ hǎo! wǒ jiào Lán.', vi: 'Xin chào! Tôi tên là Lan.' },
  { role: 'male', speaker: 'Nam', hanzi: '你是越南人吗？', pinyin: 'nǐ shì Yuènán rén ma?', vi: 'Bạn là người Việt Nam à?' },
  { role: 'female', speaker: 'Nữ', hanzi: '是，我是越南人。你呢？', pinyin: 'shì, wǒ shì Yuènán rén. nǐ ne?', vi: 'Đúng, tôi là người Việt Nam. Còn bạn?' },
  { role: 'male', speaker: 'Nam', hanzi: '我是中国人。很高兴认识你。', pinyin: 'wǒ shì Zhōngguó rén. hěn gāo xìng rèn shi nǐ.', vi: 'Tôi là người Trung Quốc. Rất vui được gặp bạn.' },
  { role: 'female', speaker: 'Nữ', hanzi: '我也很高兴认识你！', pinyin: 'wǒ yě hěn gāo xìng rèn shi nǐ!', vi: 'Tôi cũng rất vui được gặp bạn!' },
];

const EXERCISES = [
  { q: '“你好” nghĩa là gì?', options: ['xin chào', 'cảm ơn', 'tạm biệt', 'giáo viên'], answer: 0, explanation: '“你好” là lời chào cơ bản.' },
  { q: 'Pinyin đúng của “谢谢” là gì?', options: ['zài jiàn', 'xiè xie', 'nǐ hǎo', 'lǎo shī'], answer: 1, explanation: '“谢谢” đọc là xiè xie.' },
  { q: '“老师” nghĩa là gì?', options: ['học sinh', 'người', 'giáo viên', 'tôi'], answer: 2, explanation: '“老师” có nghĩa là giáo viên.' },
  { q: 'Câu nào nghĩa là “Bạn khỏe không?”', options: ['我是学生。', '你好吗？', '谢谢你。', '我是中国人。'], answer: 1, explanation: '“你好吗？” là “Bạn khỏe không?”.' },
];

const el = (id) => document.getElementById(id);
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

const state = {
  authTab: 'login',
  currentUser: null,
  flashIndex: 0,
  vocabIndex: 0,
  sentenceIndex: 0,
  exerciseIndex: 0,
  selectedExercise: null,
  selectedExerciseAnswer: null,
  dialogueTimer: null,
};

function seedUsers() {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || 'null');
  if (!existing) {
    const now = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify([
      { username: 'demo', fullName: 'Demo User', password: '123456', role: 'user', createdAt: now, lastAccessAt: now, premium: false, status: 'active' },
      { username: 'admin', fullName: 'Admin HSK', password: 'admin123', role: 'admin', createdAt: now, lastAccessAt: now, premium: true, status: 'active' },
    ]));
  }
}

function getUsers() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]'); }
function saveUsers(users) { localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users)); }
function getStore(key, fallback) { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
function setStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function showModal(title, text) {
  el('modalTitle').textContent = title;
  el('modalText').textContent = text;
  el('modal').classList.remove('hidden');
}

function hideModal() { el('modal').classList.add('hidden'); }

function switchScreen(screenId) {
  qsa('.screen').forEach(s => s.classList.remove('active'));
  el(screenId).classList.add('active');
}

function setAuthTab(tab) {
  state.authTab = tab;
  qsa('[data-auth-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.authTab === tab));
  el('loginForm').classList.toggle('hidden', tab !== 'login');
  el('registerForm').classList.toggle('hidden', tab !== 'register');
  el('authTitle').textContent = tab === 'login' ? 'Đăng nhập' : 'Đăng ký';
}

function login(username, password) {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return false;
  user.lastAccessAt = new Date().toISOString();
  saveUsers(users);
  state.currentUser = user;
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  renderApp();
  return true;
}

function register(fullName, username, password) {
  const users = getUsers();
  if (users.some(u => u.username === username)) return { ok: false, msg: 'Tài khoản đã tồn tại.' };
  const user = { username, fullName, password, role: 'user', premium: false, status: 'active', createdAt: new Date().toISOString(), lastAccessAt: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  state.currentUser = user;
  return { ok: true };
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  state.currentUser = null;
  switchScreen('authScreen');
}

function initSession() {
  seedUsers();
  const current = JSON.parse(localStorage.getItem(STORAGE_KEYS.currentUser) || 'null');
  if (current) {
    state.currentUser = current;
    renderApp();
  } else {
    switchScreen('authScreen');
  }
}

function renderLevels() {
  const levels = [
    { code: 'HSK1', title: 'HSK1', free: true },
    { code: 'HSK2', title: 'HSK2', free: false },
    { code: 'HSK3', title: 'HSK3', free: false },
    { code: 'HSK4', title: 'HSK4', free: false },
    { code: 'HSK5', title: 'HSK5', free: false },
    { code: 'HSK6', title: 'HSK6', free: false },
    { code: 'HSK7', title: 'HSK7', free: false },
    { code: 'HSK8', title: 'HSK8', free: false },
    { code: 'HSK9', title: 'HSK9', free: false },
    { code: 'HSKK', title: 'HSKK', free: false },
  ];
  el('levelList').innerHTML = levels.map(level => `
    <button class="level-btn ${level.free ? 'active' : 'locked'}" data-level="${level.code}">
      <strong>${level.title}</strong>
      <small>${level.free ? 'Miễn phí' : 'Premium required'}</small>
    </button>`).join('');
  qsa('.level-btn').forEach(btn => btn.addEventListener('click', () => {
    if (btn.dataset.level !== 'HSK1') {
      showModal('Nội dung Premium', 'Bản test này chỉ mở trải nghiệm HSK1. HSK2 đến HSK9 sẽ mở khi build full hệ thống Premium.');
      return;
    }
    showView('homeView');
  }));
}

function renderApp() {
  switchScreen('appScreen');
  el('welcomeText').textContent = `Xin chào, ${state.currentUser.fullName || state.currentUser.username}`;
  el('adminBtn').classList.toggle('hidden', state.currentUser.role !== 'admin');
  renderLevels();
  renderTyping();
  renderFlashcard();
  renderReaction('vocab');
  renderReaction('sentence');
  renderDialogue();
  pickExercise();
  renderHistory();
  updateGlobalProgress();
}

function showView(id) {
  qsa('.view').forEach(v => v.classList.remove('active'));
  el(id).classList.add('active');
  if (id === 'homeView') renderHistory();
}

function getTypingState() { return getStore(STORAGE_KEYS.typing, {}); }
function saveTypingState(obj) { setStore(STORAGE_KEYS.typing, obj); updateGlobalProgress(); }
function getFlashState() { return getStore(STORAGE_KEYS.flash, {}); }
function saveFlashState(obj) { setStore(STORAGE_KEYS.flash, obj); updateGlobalProgress(); }
function getHistory() { return getStore(STORAGE_KEYS.history, []); }
function addHistory(module, action) {
  const items = getHistory();
  items.unshift({ module, action, time: new Date().toLocaleString('vi-VN') });
  setStore(STORAGE_KEYS.history, items.slice(0, 20));
  renderHistory();
}

function renderHistory() {
  const items = getHistory();
  el('historyCount').textContent = items.length;
  el('historyList').innerHTML = items.length ? items.map(item => `
    <div class="history-item"><strong>${item.module}</strong> — ${item.action}<br><span class="muted">${item.time}</span></div>
  `).join('') : '<div class="muted">Chưa có hoạt động nào.</div>';
}

function updateGlobalProgress() {
  const typing = Object.values(getTypingState()).filter(v => v === 'correct').length / HSK1_VOCAB.length;
  const flash = Object.keys(getFlashState()).length / HSK1_VOCAB.length;
  const historyCount = Math.min(getHistory().length / 10, 1);
  const percent = Math.round(((typing + flash + historyCount) / 3) * 100);
  el('globalProgressBar').style.width = `${percent}%`;
  el('globalProgressText').textContent = `${percent}% hoàn thành`;
}

function renderTyping() {
  const stateMap = getTypingState();
  const showHanzi = el('toggleHanzi').checked;
  const showPinyin = el('togglePinyin').checked;
  el('typingBody').innerHTML = HSK1_VOCAB.map((item, index) => {
    const current = stateMap[item.id] || { status: 'empty', typedText: '' };
    const label = current.status === 'correct' ? 'Đúng rồi' : current.status === 'wrong' ? 'Học lại đi' : 'Đoán xem';
    const color = current.status === 'correct' ? 'green' : current.status === 'wrong' ? 'red' : 'yellow';
    return `
      <tr>
        <td>${index + 1}</td>
        <td class="hanzi-cell">${showHanzi ? item.hanzi : '***'}</td>
        <td>${showPinyin ? item.pinyin : '***'}</td>
        <td><input class="typing-input" data-typing-id="${item.id}" value="${current.typedText || ''}" placeholder="Nhập Hán tự"></td>
        <td class="status-badge">${label}</td>
        <td><span class="light ${color}"></span></td>
      </tr>`;
  }).join('');
  qsa('[data-typing-id]').forEach(input => {
    input.addEventListener('input', () => {
      const id = Number(input.dataset.typingId);
      const item = HSK1_VOCAB.find(v => v.id === id);
      const map = getTypingState();
      const value = input.value.trim();
      let status = 'empty';
      if (value) status = value === item.hanzi ? 'correct' : 'wrong';
      map[id] = { typedText: value, status };
      saveTypingState(map);
      if (status === 'correct') addHistory('Luyện gõ', `Gõ đúng từ “${item.hanzi}”`);
      renderTyping();
    });
  });
  const correct = Object.values(stateMap).filter(v => v.status === 'correct').length;
  const percent = Math.round((correct / HSK1_VOCAB.length) * 100);
  el('typingProgressBar').style.width = `${percent}%`;
  el('typingProgressText').textContent = `${percent}% hoàn thành`;
}

function renderFlashcard() {
  const item = HSK1_VOCAB[state.flashIndex];
  el('flashHanzi').textContent = item.hanzi;
  el('flashPinyin').textContent = item.pinyin;
  el('flashMeaning').textContent = item.meaning;
  el('flashExample').textContent = item.example;
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    showModal('Trình duyệt không hỗ trợ audio', 'Thiết bị hiện tại không hỗ trợ speechSynthesis.');
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = 0.8;
  window.speechSynthesis.speak(u);
}

function renderReaction(type) {
  if (type === 'vocab') {
    const item = HSK1_VOCAB[state.vocabIndex];
    el('vocabMeaning').textContent = item.meaning;
    el('vocabHanzi').textContent = item.hanzi;
    el('vocabPinyin').textContent = item.pinyin;
    el('vocabCountdown').textContent = '3';
    el('vocabAnswer').classList.add('hidden');
  } else {
    const item = SENTENCES[state.sentenceIndex];
    el('sentenceMeaning').textContent = item.vi;
    el('sentenceHanzi').textContent = item.hanzi;
    el('sentencePinyin').textContent = item.pinyin;
    el('sentenceCountdown').textContent = '3';
    el('sentenceAnswer').classList.add('hidden');
  }
}

function startReaction(type) {
  let countdown = 3;
  const countEl = type === 'vocab' ? el('vocabCountdown') : el('sentenceCountdown');
  const answerEl = type === 'vocab' ? el('vocabAnswer') : el('sentenceAnswer');
  renderReaction(type);
  const timer = setInterval(() => {
    countdown -= 1;
    if (countdown <= 0) {
      clearInterval(timer);
      countEl.textContent = '0';
      answerEl.classList.remove('hidden');
      if (type === 'vocab') {
        const item = HSK1_VOCAB[state.vocabIndex];
        speak(item.hanzi);
        addHistory('Phản xạ từ vựng', `Xem đáp án từ “${item.hanzi}”`);
      } else {
        const item = SENTENCES[state.sentenceIndex];
        speak(item.hanzi);
        addHistory('Phản xạ câu', `Xem đáp án câu “${item.hanzi}”`);
      }
    }
    countEl.textContent = String(countdown);
  }, 1000);
}

function renderDialogue() {
  el('dialogueList').innerHTML = DIALOGUE.map((line, idx) => {
    const highlight = line.hanzi.replace(/你好|越南人|中国人/g, '<span class="highlight-word">$&</span>');
    return `
      <div class="dialogue-line ${line.role}">
        <div class="dialogue-bubble" data-dialogue-index="${idx}">
          <div class="dialogue-speaker">${line.speaker}</div>
          <div class="sentence-hanzi" style="font-size:34px">${highlight}</div>
          <div>${line.pinyin}</div>
          <div class="muted" style="margin-top:8px">${line.vi}</div>
        </div>
      </div>`;
  }).join('');
  qsa('[data-dialogue-index]').forEach(node => node.addEventListener('click', () => {
    const line = DIALOGUE[Number(node.dataset.dialogueIndex)];
    speak(line.hanzi);
    addHistory('Hội thoại', `Nghe câu “${line.hanzi}”`);
  }));
}

function autoplayDialogue() {
  window.speechSynthesis.cancel();
  clearTimeout(state.dialogueTimer);
  let idx = 0;
  const playNext = () => {
    if (idx >= DIALOGUE.length) return;
    speak(DIALOGUE[idx].hanzi);
    addHistory('Hội thoại', `Tự động phát “${DIALOGUE[idx].hanzi}”`);
    idx += 1;
    state.dialogueTimer = setTimeout(playNext, 2600);
  };
  playNext();
}

function pickExercise() {
  state.selectedExercise = EXERCISES[state.exerciseIndex % EXERCISES.length];
  state.selectedExerciseAnswer = null;
  el('exerciseQuestion').textContent = state.selectedExercise.q;
  el('exerciseOptions').innerHTML = state.selectedExercise.options.map((opt, i) => `
    <button class="exercise-option" data-option="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`).join('');
  el('exerciseResult').textContent = '';
  qsa('.exercise-option').forEach(btn => btn.addEventListener('click', () => {
    qsa('.exercise-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedExerciseAnswer = Number(btn.dataset.option);
  }));
}

function submitExercise() {
  if (state.selectedExerciseAnswer == null) {
    showModal('Chưa chọn đáp án', 'Bạn hãy chọn một đáp án trước khi nộp bài.');
    return;
  }
  const correct = state.selectedExerciseAnswer === state.selectedExercise.answer;
  el('exerciseResult').textContent = correct
    ? `✅ Chính xác! ${state.selectedExercise.explanation}`
    : `❌ Chưa đúng. ${state.selectedExercise.explanation}`;
  addHistory('Bài tập', `${correct ? 'Làm đúng' : 'Làm sai'} câu “${state.selectedExercise.q}”`);
}

function renderAdmin() {
  const users = getUsers();
  el('adminUserTable').innerHTML = users.map(u => `
    <tr>
      <td>${u.username}</td>
      <td>${u.fullName}</td>
      <td>${u.role}</td>
      <td>${formatDate(u.createdAt)}</td>
      <td>${formatDate(u.lastAccessAt)}</td>
      <td>${u.status || 'active'}</td>
      <td>${u.premium || u.role === 'admin' ? 'Có' : 'Không'}</td>
    </tr>
  `).join('');
}

function formatDate(val) {
  if (!val) return '-';
  const d = new Date(val);
  return d.toLocaleString('vi-VN');
}

function resetDemo() {
  [STORAGE_KEYS.typing, STORAGE_KEYS.flash, STORAGE_KEYS.history, STORAGE_KEYS.exercise].forEach(k => localStorage.removeItem(k));
  state.flashIndex = 0;
  state.vocabIndex = 0;
  state.sentenceIndex = 0;
  state.exerciseIndex = 0;
  renderApp();
  addHistory('Hệ thống', 'Reset demo thành công');
}

function bindEvents() {
  qsa('[data-auth-tab]').forEach(btn => btn.addEventListener('click', () => setAuthTab(btn.dataset.authTab)));

  el('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!login(fd.get('username').trim(), fd.get('password').trim())) {
      showModal('Đăng nhập thất bại', 'Sai tài khoản hoặc mật khẩu.');
    }
  });

  el('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const result = register(fd.get('fullName').trim(), fd.get('username').trim(), fd.get('password').trim());
    if (!result.ok) return showModal('Không thể đăng ký', result.msg);
    addHistory('Tài khoản', 'Đăng ký tài khoản mới');
    renderApp();
  });

  el('forgotBtn').addEventListener('click', () => {
    showModal('Quên mật khẩu', 'Hệ thống không hỗ trợ tự khôi phục mật khẩu. Vui lòng liên hệ Admin để được cấp lại mật khẩu mới.');
  });

  el('modalClose').addEventListener('click', hideModal);
  el('logoutBtn').addEventListener('click', logout);
  el('adminBtn').addEventListener('click', () => {
    renderAdmin();
    switchScreen('adminScreen');
  });
  el('backAppBtn').addEventListener('click', () => switchScreen('appScreen'));
  el('resetDemoBtn').addEventListener('click', resetDemo);

  qsa('.menu-card').forEach(btn => btn.addEventListener('click', () => showView(btn.dataset.view)));
  qsa('.back-btn').forEach(btn => btn.addEventListener('click', () => showView('homeView')));

  el('toggleHanzi').addEventListener('change', renderTyping);
  el('togglePinyin').addEventListener('change', renderTyping);
  el('resetTypingBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.typing);
    renderTyping();
    addHistory('Luyện gõ', 'Reset ô luyện gõ');
  });

  el('prevFlashcard').addEventListener('click', () => { state.flashIndex = (state.flashIndex - 1 + HSK1_VOCAB.length) % HSK1_VOCAB.length; renderFlashcard(); });
  el('nextFlashcard').addEventListener('click', () => { state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length; renderFlashcard(); });
  el('markRemembered').addEventListener('click', () => {
    const map = getFlashState();
    map[HSK1_VOCAB[state.flashIndex].id] = 'remembered';
    saveFlashState(map);
    addHistory('Flashcard', `Đánh dấu đã nhớ “${HSK1_VOCAB[state.flashIndex].hanzi}”`);
    state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length;
    renderFlashcard();
  });
  el('markReview').addEventListener('click', () => {
    const map = getFlashState();
    map[HSK1_VOCAB[state.flashIndex].id] = 'review_later';
    saveFlashState(map);
    addHistory('Flashcard', `Đánh dấu học lại “${HSK1_VOCAB[state.flashIndex].hanzi}”`);
    state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length;
    renderFlashcard();
  });
  el('speakFlashcard').addEventListener('click', () => speak(HSK1_VOCAB[state.flashIndex].hanzi));

  el('startVocabReaction').addEventListener('click', () => startReaction('vocab'));
  el('nextVocabReaction').addEventListener('click', () => { state.vocabIndex = (state.vocabIndex + 1) % HSK1_VOCAB.length; renderReaction('vocab'); });
  el('speakVocabReaction').addEventListener('click', () => speak(HSK1_VOCAB[state.vocabIndex].hanzi));

  el('startSentenceReaction').addEventListener('click', () => startReaction('sentence'));
  el('nextSentenceReaction').addEventListener('click', () => { state.sentenceIndex = (state.sentenceIndex + 1) % SENTENCES.length; renderReaction('sentence'); });
  el('speakSentenceReaction').addEventListener('click', () => speak(SENTENCES[state.sentenceIndex].hanzi));

  el('autoplayDialogue').addEventListener('click', autoplayDialogue);
  el('stopDialogue').addEventListener('click', () => { window.speechSynthesis.cancel(); clearTimeout(state.dialogueTimer); });

  el('submitExercise').addEventListener('click', submitExercise);
  el('nextExercise').addEventListener('click', () => { state.exerciseIndex += 1; pickExercise(); });
}

bindEvents();
initSession();
