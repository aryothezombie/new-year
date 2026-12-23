// ===== EDIT THIS PART =====
const title = "Our Story";
const startDate = "2025-01-01"; // year-month-day
const songFile = "";            // e.g. "song.mp3"
const memories = [
  { file: "1.jpg", title: "Where it began", text: "write something here" },
  { file: "2.jpg", title: "That one day", text: "write something here" },
  { file: "3.jpg", title: "Us", text: "write something here" },
];
const reasons = ["your laugh", "how you care", "your silly faces", "you chose me"];
const letter = "Happy new year, my love.\nHere's to many more.";
const question = "Will you spend 2027 with me?";
// ==========================

const $ = id => document.getElementById(id);
const make = (tag, props) => Object.assign(document.createElement(tag), props);
const slides = [];

function slide(time, ...children) {
  const s = make("section", { className: "slide" });
  s.append(...children);
  s.time = time; // seconds, 0 = wait for her tap
  slides.push(s);
  $("stage").append(s);
  $("bars").append(make("span"));
  $("bars").lastChild.append(make("i"));
  return s;
}

// words appear one by one
function words(tag, text, start = 0.5, gap = 0.25) {
  const el = make(tag);
  let n = 0;
  text.split(/(\s+)/).forEach(part => {
    if (!part.trim()) return el.append(part);
    const w = make("span", { className: "word", textContent: part });
    w.style.animationDelay = start + n++ * gap + "s";
    el.append(w);
  });
  return el;
}

const timer = make("div", { className: "timer" });
slide(7, words("h1", title), words("p", "together for", 1.5), timer);
function tick() {
  const s = Math.max(0, Math.floor((Date.now() - new Date(startDate + "T00:00:00")) / 1000));
  timer.textContent = `${Math.floor(s / 86400)} days · ${Math.floor(s / 3600) % 24} h · ${Math.floor(s / 60) % 60} m · ${s % 60} s`;
}
tick();
setInterval(tick, 1000);

memories.forEach(m => {
  const caption = make("div", { className: "caption" });
  caption.append(words("h2", m.title, 1), words("p", m.text, 1.8));
  slide(8, make("img", { src: "photos/" + m.file, alt: m.title }), caption).classList.add("photo");
});

slide(3 + reasons.length * 1.6, words("h2", "Reasons I love you"),
  ...reasons.map((r, i) => words("p", r, 1.5 + i * 1.6)));

slide(0, words("p", letter, 0.5, 0.3));

const yes = make("button", { textContent: "Yes" });
const no = make("button", { textContent: "No" });
const answer = make("h2");
const buttons = make("div");
buttons.append(yes, no);
slide(0, words("h2", question), buttons, answer);
no.onclick = () => (no.style.transform = `translate(${Math.random() * 140 - 70}px, ${Math.random() * 100}px)`);
yes.onclick = () => {
  buttons.hidden = true;
  answer.replaceChildren(...words("h2", "I knew it. I love you ♥", 0).childNodes);
};

// ===== STORY CONTROLS =====
let now = 0;
function go(n) {
  now = Math.min(Math.max(n, 0), slides.length - 1);
  slides.forEach((s, i) => s.classList.toggle("on", i === now));
  [...$("bars").children].forEach((bar, i) => {
    bar.className = "";
    void bar.offsetWidth; // restarts the animation
    if (i < now) bar.className = "done";
    if (i === now) {
      bar.className = slides[i].time ? "now" : "still";
      bar.style.setProperty("--time", slides[i].time + "s");
    }
  });
}
$("bars").addEventListener("animationend", () => go(now + 1));

let startX, startTime;
const stage = $("stage");
stage.onpointerdown = e => {
  startX = e.clientX;
  startTime = Date.now();
  document.body.classList.add("paused"); // hold to pause
};
stage.onpointercancel = () => document.body.classList.remove("paused");
stage.onpointerup = e => {
  document.body.classList.remove("paused");
  if (e.target.closest("button")) return;
  const move = e.clientX - startX;
  if (Math.abs(move) > 50) go(now + (move < 0 ? 1 : -1));
  else if (Date.now() - startTime < 300) go(now + (e.clientX < innerWidth / 3 ? -1 : 1));
};
addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(now + 1);
  if (e.key === "ArrowLeft") go(now - 1);
});

const song = $("song");
if (songFile) { song.src = songFile; $("sound").hidden = false; }
$("sound").onclick = () => (song.paused ? song.play() : song.pause());
$("open").onclick = () => {
  $("cover").classList.add("gone");
  if (songFile) song.play().catch(() => {});
  go(0);
};
