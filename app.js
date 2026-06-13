const categories = [
  { id: "huruf", name: "Huruf & Perkataan", icon: "ABC", color: "#ffbd36" },
  { id: "nombor", name: "Nombor & Mengira", icon: "123", color: "#2dc5b4" },
  { id: "warna", name: "Warna & Bentuk", icon: "●■", color: "#ff7096" },
  { id: "haiwan", name: "Haiwan", icon: "🐾", color: "#8f73e6" },
  { id: "badan", name: "Tubuh Saya", icon: "☺", color: "#4d9cff" },
  { id: "harian", name: "Kehidupan Harian", icon: "⌂", color: "#ff9d42" },
  { id: "makanan", name: "Makanan Sihat", icon: "🍎", color: "#54bd75" },
  { id: "alam", name: "Alam & Cuaca", icon: "☀", color: "#54aee8" },
  { id: "emosi", name: "Emosi & Sosial", icon: "♥", color: "#ed6f91" },
  { id: "logik", name: "Logik Mudah", icon: "◆", color: "#7b73d1" },
];

const letters = [
  ["A", "🐔", "Ayam"], ["B", "⚽", "Bola"], ["C", "🍒", "Ceri"], ["D", "🎲", "Dadu"],
  ["E", "🍦", "Eskrim"], ["G", "🐘", "Gajah"], ["I", "🐟", "Ikan"], ["K", "🐱", "Kucing"],
  ["M", "👁️", "Mata"], ["P", "🌳", "Pokok"], ["R", "🍞", "Roti"], ["S", "🐄", "Susu"],
];
const animals = [["Kucing", "🐱"], ["Anjing", "🐶"], ["Ayam", "🐔"], ["Ikan", "🐟"], ["Gajah", "🐘"], ["Singa", "🦁"], ["Monyet", "🐵"], ["Arnab", "🐰"], ["Katak", "🐸"], ["Burung", "🐦"]];
const body = [["Mata", "👁️"], ["Telinga", "👂"], ["Hidung", "👃"], ["Mulut", "👄"], ["Tangan", "✋"], ["Kaki", "🦶"], ["Gigi", "🦷"], ["Rambut", "👧"]];
const daily = [["Berus gigi", "🪥"], ["Mandi", "🛁"], ["Tidur", "🛏️"], ["Makan", "🍽️"], ["Basuh tangan", "🧼"], ["Kemas mainan", "🧸"], ["Pakai baju", "👕"], ["Baca buku", "📖"]];
const foods = [["Epal", "🍎"], ["Pisang", "🍌"], ["Oren", "🍊"], ["Anggur", "🍇"], ["Lobak", "🥕"], ["Brokoli", "🥦"], ["Susu", "🥛"], ["Telur", "🥚"], ["Nasi", "🍚"], ["Air", "💧"]];
const nature = [["Matahari", "☀️"], ["Bulan", "🌙"], ["Bintang", "⭐"], ["Awan", "☁️"], ["Hujan", "🌧️"], ["Pelangi", "🌈"], ["Pokok", "🌳"], ["Bunga", "🌸"], ["Gunung", "⛰️"], ["Laut", "🌊"]];
const emotions = [["Gembira", "😊"], ["Sedih", "😢"], ["Marah", "😠"], ["Takut", "😨"], ["Terkejut", "😮"], ["Mengantuk", "😴"]];
const colors = [["Merah", "#ff647f"], ["Biru", "#4d9cff"], ["Kuning", "#ffd34f"], ["Hijau", "#48ce9b"], ["Ungu", "#9b75e9"], ["Oren", "#ff9d42"], ["Merah jambu", "#ff91ba"], ["Coklat", "#9b6b4f"]];
const shapes = [["Bulatan", "●"], ["Segi empat", "■"], ["Segi tiga", "▲"], ["Bintang", "★"], ["Hati", "♥"], ["Bujur", "⬭"]];

const vocab = (items) => items.map(([name, icon]) => ({ name, icon }));
const letterItems = (items) => items.map(([letter, icon, word]) => ({ name: word, icon, letter }));
const makeLesson = (id, category, title, icon, type, pool, prompt) => ({ id, category, title, icon, type, pool, prompt });

const lessons = [
  makeLesson("huruf-1", "huruf", "Huruf A hingga D", "ABCD", "letter", letterItems(letters.slice(0, 4))),
  makeLesson("huruf-2", "huruf", "Huruf E hingga K", "EGIK", "letter", letterItems(letters.slice(4, 8))),
  makeLesson("huruf-3", "huruf", "Huruf M hingga S", "MPRS", "letter", letterItems(letters.slice(8))),
  makeLesson("huruf-4", "huruf", "Cari Perkataan", "Aa", "identify", letterItems(letters.slice(0, 6))),
  makeLesson("huruf-5", "huruf", "Huruf Besar", "ABC", "letter-name", letterItems(letters)),

  makeLesson("nombor-1", "nombor", "Kira 1 hingga 3", "123", "count", { min: 1, max: 3 }),
  makeLesson("nombor-2", "nombor", "Kira 1 hingga 5", "1–5", "count", { min: 1, max: 5 }),
  makeLesson("nombor-3", "nombor", "Kira 6 hingga 10", "6–10", "count", { min: 6, max: 10 }),
  makeLesson("nombor-4", "nombor", "Kenal Nombor", "5", "number", { min: 1, max: 10 }),
  makeLesson("nombor-5", "nombor", "Mana Lebih Banyak?", "++", "compare", { min: 1, max: 8 }),

  makeLesson("warna-1", "warna", "Warna Asas", "●", "color", colors.slice(0, 4)),
  makeLesson("warna-2", "warna", "Warna Pelangi", "🌈", "color", colors.slice(2, 7)),
  makeLesson("warna-3", "warna", "Kenal Bentuk", "●■", "shape", shapes.slice(0, 4)),
  makeLesson("warna-4", "warna", "Bentuk Istimewa", "★♥", "shape", shapes.slice(2)),
  makeLesson("warna-5", "warna", "Bentuk & Warna", "▲", "shape-color", shapes.slice(0, 4)),

  makeLesson("haiwan-1", "haiwan", "Haiwan Peliharaan", "🐱", "identify", vocab(animals.slice(0, 4))),
  makeLesson("haiwan-2", "haiwan", "Haiwan Liar", "🦁", "identify", vocab(animals.slice(4, 8))),
  makeLesson("haiwan-3", "haiwan", "Cari Haiwan", "🐾", "find", vocab(animals)),
  makeLesson("haiwan-4", "haiwan", "Bunyi Haiwan", "♪", "find", vocab(animals.slice(0, 6))),
  makeLesson("haiwan-5", "haiwan", "Anak Haiwan Bijak", "🐰", "identify", vocab(animals.slice(2))),

  makeLesson("badan-1", "badan", "Bahagian Muka", "☺", "identify", vocab(body.slice(0, 4))),
  makeLesson("badan-2", "badan", "Tangan & Kaki", "✋", "identify", vocab(body.slice(4))),
  makeLesson("badan-3", "badan", "Cari Anggota Badan", "👁️", "find", vocab(body)),
  makeLesson("badan-4", "badan", "Jaga Gigi", "🦷", "find", vocab([["Berus gigi", "🪥"], ["Ubat gigi", "🧴"], ["Gigi", "🦷"], ["Air", "💧"]])),
  makeLesson("badan-5", "badan", "Lima Deria", "👂", "identify", vocab(body.slice(0, 5))),

  makeLesson("harian-1", "harian", "Rutin Pagi", "☀", "identify", vocab(daily.slice(0, 4))),
  makeLesson("harian-2", "harian", "Diri Bersih", "🧼", "find", vocab([daily[0], daily[1], daily[4], ["Sikat rambut", "🪮"]])),
  makeLesson("harian-3", "harian", "Masa Tidur", "🌙", "find", vocab([daily[2], daily[6], daily[7], ["Tutup lampu", "💡"]])),
  makeLesson("harian-4", "harian", "Bantu Di Rumah", "⌂", "identify", vocab([daily[5], ["Sapu lantai", "🧹"], ["Siram pokok", "🪴"], ["Susun baju", "👕"]])),
  makeLesson("harian-5", "harian", "Keselamatan Mudah", "!", "find", vocab([["Berhenti", "🛑"], ["Lintas jalan", "🚸"], ["Pakai topi keledar", "⛑️"], ["Pegang tangan", "🤝"]])),

  makeLesson("makanan-1", "makanan", "Kenal Buah", "🍎", "identify", vocab(foods.slice(0, 4))),
  makeLesson("makanan-2", "makanan", "Sayur Sihat", "🥕", "identify", vocab(foods.slice(4, 6).concat([["Tomato", "🍅"], ["Jagung", "🌽"]]))),
  makeLesson("makanan-3", "makanan", "Sarapan Saya", "🥛", "find", vocab(foods.slice(6, 10))),
  makeLesson("makanan-4", "makanan", "Pilih Minuman", "💧", "find", vocab([["Air", "💧"], ["Susu", "🥛"], ["Jus", "🧃"], ["Air kelapa", "🥥"]])),
  makeLesson("makanan-5", "makanan", "Makanan Berwarna", "🍇", "identify", vocab(foods)),

  makeLesson("alam-1", "alam", "Langit Kita", "☀", "identify", vocab(nature.slice(0, 4))),
  makeLesson("alam-2", "alam", "Cuaca Hari Ini", "🌧️", "identify", vocab(nature.slice(3, 6))),
  makeLesson("alam-3", "alam", "Tumbuhan", "🌳", "identify", vocab(nature.slice(6, 8).concat([["Daun", "🍃"], ["Benih", "🌱"]]))),
  makeLesson("alam-4", "alam", "Tempat Semula Jadi", "⛰️", "find", vocab(nature.slice(8).concat([["Hutan", "🌲"], ["Sungai", "🏞️"]]))),
  makeLesson("alam-5", "alam", "Siang & Malam", "🌙", "find", vocab(nature.slice(0, 4))),

  makeLesson("emosi-1", "emosi", "Kenal Perasaan", "😊", "identify", vocab(emotions.slice(0, 4))),
  makeLesson("emosi-2", "emosi", "Muka Gembira", "😊", "find", vocab(emotions)),
  makeLesson("emosi-3", "emosi", "Berkawan Baik", "🤝", "find", vocab([["Berkongsi", "🎁"], ["Membantu", "🤝"], ["Mendengar", "👂"], ["Bermain bersama", "🧸"]])),
  makeLesson("emosi-4", "emosi", "Kata Sopan", "♥", "find", vocab([["Terima kasih", "🙏"], ["Tolong", "🤲"], ["Maaf", "💛"], ["Hai", "👋"]])),
  makeLesson("emosi-5", "emosi", "Tenangkan Diri", "🌬", "find", vocab([["Tarik nafas", "🌬️"], ["Minum air", "💧"], ["Peluk", "🤗"], ["Rehat", "🛋️"]])),

  makeLesson("logik-1", "logik", "Besar atau Kecil", "Aa", "size", vocab([["Bola", "●"], ["Bintang", "★"], ["Hati", "♥"]])),
  makeLesson("logik-2", "logik", "Panjang atau Pendek", "—", "length", null),
  makeLesson("logik-3", "logik", "Sambung Corak", "●■", "pattern", null),
  makeLesson("logik-4", "logik", "Yang Berbeza", "◆", "odd", null),
  makeLesson("logik-5", "logik", "Susunan Nombor", "123", "sequence", { min: 1, max: 8 }),
];

const defaultProgress = { stars: 0, completed: {}, lastLesson: "huruf-1" };
let progress = loadProgress();
let currentLesson = lessons[0];
let activeCategory = "semua";
let round = 1;
let answer = "";
let instructionText = "";
let acceptingAnswer = true;

const screens = [...document.querySelectorAll(".screen")];
const starTotal = document.querySelector("#star-total");
const gameTitle = document.querySelector("#game-title");
const gameEyebrow = document.querySelector("#game-eyebrow");
const roundNow = document.querySelector("#round-now");
const progressBar = document.querySelector("#progress-bar");
const instruction = document.querySelector("#instruction");
const questionArea = document.querySelector("#question-area");
const answerArea = document.querySelector("#answer-area");
const feedback = document.querySelector("#feedback");

function freshProgress() { return JSON.parse(JSON.stringify(defaultProgress)); }
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("jom-belajar-progress"));
    if (!saved) return freshProgress();
    const validIds = new Set(lessons.map((lesson) => lesson.id));
    const completed = Object.fromEntries(Object.entries(saved.completed || {}).filter(([id]) => validIds.has(id)));
    return { stars: saved.stars || 0, completed, lastLesson: validIds.has(saved.lastLesson) ? saved.lastLesson : "huruf-1" };
  } catch { return freshProgress(); }
}
function saveProgress() {
  localStorage.setItem("jom-belajar-progress", JSON.stringify(progress));
  updateHome();
}
function shuffle(items) { return [...items].sort(() => Math.random() - 0.5); }
function sample(items, amount) { return shuffle(items).slice(0, amount); }
function categoryOf(id) { return categories.find((category) => category.id === id); }
function lessonOf(id) { return lessons.find((lesson) => lesson.id === id); }

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const message = new SpeechSynthesisUtterance(text);
  message.lang = "ms-MY";
  message.rate = 0.78;
  message.pitch = 1.1;
  speechSynthesis.speak(message);
}

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  document.querySelector("#app").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "home-screen") updateHome();
}

function renderCategories() {
  const tabs = [{ id: "semua", name: "Semua", icon: "50" }, ...categories];
  document.querySelector("#category-tabs").innerHTML = tabs.map((category) => `
    <button class="category-tab ${activeCategory === category.id ? "active" : ""}" data-category="${category.id}">
      <span>${category.icon}</span>${category.name}
    </button>`).join("");
  document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    renderCategories();
    renderLessons();
  }));
}

function renderLessons() {
  const shown = activeCategory === "semua" ? lessons : lessons.filter((lesson) => lesson.category === activeCategory);
  document.querySelector("#lesson-grid").innerHTML = shown.map((lesson, index) => {
    const category = categoryOf(lesson.category);
    const done = progress.completed[lesson.id] || 0;
    return `<button class="lesson-card" data-lesson="${lesson.id}" style="--lesson-color:${category.color}">
      <span class="lesson-number">${activeCategory === "semua" ? lessons.indexOf(lesson) + 1 : index + 1}</span>
      <span class="lesson-icon">${lesson.icon}</span>
      <span class="lesson-copy"><strong>${lesson.title}</strong><small>${category.name}</small></span>
      <span class="lesson-status">${done ? "✓" : "›"}</span>
    </button>`;
  }).join("");
  document.querySelectorAll("[data-lesson]").forEach((button) => button.addEventListener("click", () => startLesson(button.dataset.lesson)));
}

function updateHome() {
  starTotal.textContent = progress.stars;
  const uniqueCompleted = Object.keys(progress.completed).filter((id) => progress.completed[id] > 0).length;
  document.querySelector("#lesson-complete-count").textContent = uniqueCompleted;
  const next = lessonOf(progress.lastLesson) || lessons[0];
  const category = categoryOf(next.category);
  const button = document.querySelector("#continue-button");
  button.dataset.lesson = next.id;
  button.style.setProperty("--lesson-color", category.color);
  button.innerHTML = `<span class="continue-icon">${next.icon}</span><span><small>Sambung belajar</small><strong>${next.title}</strong></span><b>›</b>`;
  button.onclick = () => startLesson(next.id);
  renderLessons();
}

function startLesson(id) {
  currentLesson = lessonOf(id) || lessons[0];
  round = 1;
  progress.lastLesson = currentLesson.id;
  saveProgress();
  gameTitle.textContent = currentLesson.title;
  gameEyebrow.textContent = categoryOf(currentLesson.category).name;
  showScreen("game-screen");
  makeQuestion();
}

function makeQuestion() {
  acceptingAnswer = true;
  feedback.textContent = "";
  roundNow.textContent = round;
  progressBar.style.width = `${round * (100 / 3)}%`;
  answerArea.innerHTML = "";
  questionArea.innerHTML = "";
  const makers = {
    letter: makeLetter, "letter-name": makeLetterName, identify: makeIdentify, find: makeFind,
    count: makeCount, number: makeNumber, compare: makeCompare, color: makeColor, shape: makeShape,
    "shape-color": makeShapeColor, size: makeSize, length: makeLength, pattern: makePattern,
    odd: makeOdd, sequence: makeSequence,
  };
  makers[currentLesson.type]();
  instruction.textContent = instructionText;
}

function addAnswer(label, value, options = {}) {
  const button = document.createElement("button");
  button.className = `answer-button ${options.className || ""}`;
  button.dataset.value = value;
  button.innerHTML = options.html || label;
  if (options.style) button.style.cssText = options.style;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", () => checkAnswer(button));
  answerArea.appendChild(button);
}

function makeLetter() {
  const choices = sample(currentLesson.pool, Math.min(3, currentLesson.pool.length));
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target.letter;
  instructionText = `${target.name} bermula dengan huruf apa?`;
  questionArea.innerHTML = `<div class="picture-prompt">${target.icon}</div>`;
  choices.forEach((item) => addAnswer(item.letter, item.letter));
}
function makeLetterName() {
  const choices = sample(currentLesson.pool, 3);
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target.letter;
  instructionText = `Cari huruf ${target.letter}`;
  questionArea.innerHTML = `<div class="word-prompt">Huruf <strong>${target.letter}</strong></div>`;
  choices.forEach((item) => addAnswer(item.letter, item.letter));
}
function makeIdentify() {
  const choices = sample(currentLesson.pool, Math.min(3, currentLesson.pool.length));
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target.name;
  instructionText = "Apakah gambar ini?";
  questionArea.innerHTML = `<div class="picture-prompt">${target.icon}</div>`;
  choices.forEach((item) => addAnswer(item.name, item.name));
}
function makeFind() {
  const choices = sample(currentLesson.pool, Math.min(3, currentLesson.pool.length));
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target.name;
  instructionText = `Cari ${target.name}`;
  questionArea.innerHTML = `<div class="word-prompt">Pilih gambar yang betul</div>`;
  choices.forEach((item) => addAnswer(item.name, item.name, { html: `<span class="answer-emoji">${item.icon}</span><small>${item.name}</small>` }));
}
function makeCount() {
  const amount = Math.floor(Math.random() * (currentLesson.pool.max - currentLesson.pool.min + 1)) + currentLesson.pool.min;
  const icon = sample(["●", "★", "♥", "◆", "▲"], 1)[0];
  answer = String(amount);
  instructionText = "Ada berapa bentuk?";
  questionArea.innerHTML = `<div class="count-objects">${Array(amount).fill(`<span>${icon}</span>`).join("")}</div>`;
  const range = Array.from({ length: currentLesson.pool.max - currentLesson.pool.min + 1 }, (_, i) => i + currentLesson.pool.min);
  sample(range.filter((n) => n !== amount), 2).concat(amount).sort(() => Math.random() - 0.5).forEach((n) => addAnswer(String(n), String(n)));
}
function makeNumber() {
  const target = Math.floor(Math.random() * 10) + 1;
  answer = String(target);
  instructionText = `Cari nombor ${target}`;
  questionArea.innerHTML = `<div class="word-prompt">Nombor berapakah ini?</div>`;
  sample(Array.from({ length: 10 }, (_, i) => i + 1).filter((n) => n !== target), 2).concat(target).sort(() => Math.random() - 0.5).forEach((n) => addAnswer(String(n), String(n)));
}
function makeCompare() {
  let left = Math.floor(Math.random() * 7) + 1;
  let right = Math.floor(Math.random() * 7) + 1;
  if (left === right) right = right === 7 ? 6 : right + 1;
  answer = left > right ? "Kiri" : "Kanan";
  instructionText = "Yang mana lebih banyak?";
  questionArea.innerHTML = `<div class="compare-prompt"><span>${"●".repeat(left)}</span><span>${"●".repeat(right)}</span></div>`;
  addAnswer("Kiri", "Kiri"); addAnswer("Kanan", "Kanan");
}
function makeColor() {
  const choices = sample(currentLesson.pool, 3);
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target[0];
  instructionText = `Cari warna ${target[0]}`;
  questionArea.innerHTML = `<div class="color-blob" style="background:${target[1]}"></div>`;
  choices.forEach(([name, value]) => addAnswer(name, name, { className: "color-answer", style: `background:${value}` }));
}
function makeShape() {
  const choices = sample(currentLesson.pool, 3);
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target[0];
  instructionText = "Apakah bentuk ini?";
  questionArea.innerHTML = `<div class="shape-prompt">${target[1]}</div>`;
  choices.forEach(([name]) => addAnswer(name, name));
}
function makeShapeColor() {
  const shape = sample(currentLesson.pool, 1)[0];
  const choices = sample(colors, 3);
  const target = choices[Math.floor(Math.random() * choices.length)];
  answer = target[0];
  instructionText = `Apakah warna bentuk ${shape[0]} ini?`;
  questionArea.innerHTML = `<div class="shape-prompt" style="color:${target[1]}">${shape[1]}</div>`;
  choices.forEach(([name, value]) => addAnswer(name, name, { className: "color-answer", style: `background:${value}` }));
}
function makeSize() {
  const target = sample(currentLesson.pool, 1)[0];
  const askBig = Math.random() > 0.5;
  answer = askBig ? "Besar" : "Kecil";
  instructionText = `Cari ${target.name.toLowerCase()} yang ${answer.toLowerCase()}`;
  questionArea.innerHTML = `<div class="word-prompt">Besar atau kecil?</div>`;
  addAnswer("Besar", "Besar", { html: `<span class="size-big">${target.icon}</span>` });
  addAnswer("Kecil", "Kecil", { html: `<span class="size-small">${target.icon}</span>` });
}
function makeLength() {
  const askLong = Math.random() > 0.5;
  answer = askLong ? "Panjang" : "Pendek";
  instructionText = `Cari garisan ${answer.toLowerCase()}`;
  questionArea.innerHTML = `<div class="word-prompt">Lihat panjang garisan</div>`;
  addAnswer("Panjang", "Panjang", { html: `<span class="line-long"></span>` });
  addAnswer("Pendek", "Pendek", { html: `<span class="line-short"></span>` });
}
function makePattern() {
  const sets = [["●", "■"], ["★", "♥"], ["▲", "●"]];
  const set = sample(sets, 1)[0];
  answer = set[0];
  instructionText = "Apakah bentuk seterusnya?";
  questionArea.innerHTML = `<div class="pattern-prompt">${set[0]} ${set[1]} ${set[0]} ${set[1]} ?</div>`;
  addAnswer(set[0], set[0]); addAnswer(set[1], set[1]); addAnswer("◆", "◆");
}
function makeOdd() {
  const base = sample(["●", "■", "▲", "★"], 1)[0];
  const odd = sample(["♥", "◆", "⬟"].filter((x) => x !== base), 1)[0];
  answer = odd;
  instructionText = "Yang mana berbeza?";
  questionArea.innerHTML = `<div class="word-prompt">Cari bentuk berlainan</div>`;
  shuffle([base, base, odd]).forEach((item) => addAnswer(item, item));
}
function makeSequence() {
  const start = Math.floor(Math.random() * 5) + 1;
  answer = String(start + 3);
  instructionText = "Apakah nombor seterusnya?";
  questionArea.innerHTML = `<div class="pattern-prompt">${start}, ${start + 1}, ${start + 2}, ?</div>`;
  shuffle([start + 3, start + 4, Math.max(1, start - 1)]).forEach((n) => addAnswer(String(n), String(n)));
}

function checkAnswer(button) {
  if (!acceptingAnswer) return;
  if (button.dataset.value !== answer) {
    button.classList.remove("wrong"); void button.offsetWidth; button.classList.add("wrong");
    feedback.textContent = "Hampir! Cuba lagi."; speak("Hampir. Cuba lagi."); return;
  }
  acceptingAnswer = false;
  button.classList.add("correct");
  feedback.textContent = "Betul! Pandainya!"; speak("Betul! Pandainya!");
  setTimeout(() => round < 3 ? (round += 1, makeQuestion()) : completeLesson(), 850);
}

function completeLesson() {
  progress.stars += 3;
  progress.completed[currentLesson.id] = (progress.completed[currentLesson.id] || 0) + 1;
  const currentIndex = lessons.indexOf(currentLesson);
  progress.lastLesson = lessons[(currentIndex + 1) % lessons.length].id;
  saveProgress(); makeConfetti(); showScreen("complete-screen");
}
function makeConfetti() {
  const holder = document.querySelector("#confetti"); holder.innerHTML = "";
  const shades = ["#ff647f", "#ffd34f", "#48ce9b", "#6c5ce7", "#4d9cff"];
  for (let i = 0; i < 35; i += 1) {
    const piece = document.createElement("span"); piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = shades[i % shades.length]; piece.style.animationDelay = `${Math.random() * 0.7}s`; holder.appendChild(piece);
  }
  setTimeout(() => { holder.innerHTML = ""; }, 2600);
}
function openParentScreen() {
  document.querySelector("#parent-stars").textContent = progress.stars;
  document.querySelector("#stats-grid").innerHTML = categories.map((category) => {
    const total = lessons.filter((lesson) => lesson.category === category.id).length;
    const done = lessons.filter((lesson) => lesson.category === category.id && progress.completed[lesson.id]).length;
    return `<div class="stat"><span>${category.icon}</span><strong>${done}/${total}</strong><span>${category.name}</span></div>`;
  }).join("");
  showScreen("parent-screen");
}

document.querySelectorAll("[data-go-home]").forEach((button) => button.addEventListener("click", () => showScreen("home-screen")));
document.querySelector("#sound-button").addEventListener("click", () => speak(instructionText));
document.querySelector("#play-again").addEventListener("click", () => startLesson(currentLesson.id));
document.querySelector("#next-lesson").addEventListener("click", () => startLesson(progress.lastLesson));
document.querySelector("#parent-button").addEventListener("click", openParentScreen);
document.querySelector("#stars-button").addEventListener("click", openParentScreen);
document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!window.confirm("Kosongkan semua bintang dan rekod pembelajaran?")) return;
  progress = freshProgress(); saveProgress(); openParentScreen();
});

renderCategories(); updateHome();
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
