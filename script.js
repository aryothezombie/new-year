// ===== EDIT THIS PART =====
const title = "Our Story";
const startDate = "2025-01-01"; // year-month-day you got together
const songFile = "";            // e.g. "song.mp3" (put it next to index.html)
const letter = "Happy new year, my love.\nHere's to many more.";
const reasons = ["your laugh", "how you care", "your silly faces", "you chose me"];
const memories = [
  { file: "1.jpg", title: "Where it began", text: "write something here" },
  { file: "2.jpg", title: "That one day", text: "write something here" },
  { file: "3.jpg", title: "Us", text: "write something here" },
];
// ==========================

const $ = id => document.getElementById(id);
const make = (tag, props) => Object.assign(document.createElement(tag), props);
$("title").textContent = title;


function tick() {
  let s = Math.max(0, Math.floor((Date.now() - new Date(startDate + "T00:00:00")) / 1000));
  const parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, min: Math.floor(s / 60) % 60, sec: s % 60 };
  $("timer").replaceChildren(...Object.entries(parts).map(([name, value]) => {
    const box = make("span");
    box.append(make("b", { textContent: value }), name);
    return box;
  }));
}
tick();
setInterval(tick, 1000);

let loop = [];
while (memories.length && loop.length < 8) loop = loop.concat(memories);
[...loop, ...loop].forEach(m => $("track").append(make("img", { src: "photos/" + m.file, alt: "" })));

const seen = new IntersectionObserver(items =>
  items.forEach(i => i.isIntersecting && i.target.classList.add("on")), { threshold: 0.2 });
memories.forEach(m => {
  const card = make("article");
  card.append(make("img", { src: "photos/" + m.file, alt: m.title }),
    make("h2", { textContent: m.title }), make("p", { textContent: m.text }));
  $("story").append(card);
  seen.observe(card);
});

const song = $("song"), player = $("player");
if (songFile) { song.src = songFile; player.hidden = false; }
song.onplay = () => (player.textContent = "❚❚ pause");
song.onpause = () => (player.textContent = "♫ play");
const play = () => song.play().catch(() => {});
player.onclick = () => (song.paused ? play() : song.pause());
$("open").onclick = () => { $("cover").classList.add("gone"); if (songFile) play(); };

setInterval(() => {
  const heart = make("i", { textContent: "♥" });
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 10 + Math.random() * 20 + "px";
  heart.style.animationDuration = 6 + Math.random() * 6 + "s";
  heart.onanimationend = () => heart.remove();
  if (!document.hidden) $("hearts").append(heart);
}, 700);

for (let i = 0; i < 70; i++) {
  const star = make("i");
  star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 2}s`;
  $("stars").append(star);
}

reasons.forEach(reason => {
  const card = make("button", { className: "card" });
  card.append(make("span", { textContent: "♥" }), make("span", { textContent: reason }));
  card.onclick = () => card.classList.toggle("flip");
  $("reasons").append(card);
});

$("envelope").onclick = () => {
  $("envelope").hidden = true;
  let i = 0;
  const typing = setInterval(() => {
    $("letter").textContent = letter.slice(0, ++i);
    if (i >= letter.length) clearInterval(typing);
  }, 55);
};

// tap a photo to enlarge it
$("story").onclick = e => {
  if (e.target.tagName !== "IMG") return;
  $("zoom").querySelector("img").src = e.target.src;
  $("zoom").hidden = false;
};
$("zoom").onclick = () => ($("zoom").hidden = true);

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("bar").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
});

let yesSize = 1;
$("no").onclick = () => {
  yesSize += 0.3;
  $("yes").style.transform = `scale(${yesSize > 2.5 ? 2.5 : yesSize})`;
  $("no").style.transform = `translate(${Math.random() * 120 - 60}px, ${Math.random() * 80}px)`;
};
$("yes").onclick = () => {
  $("answer").textContent = "I knew it ♥";
  $("no").hidden = true;
  for (let i = 0; i < 90; i++) {
    const spark = make("i", { className: "spark", textContent: ["♥", "✨", "🎉"][i % 3] });
    document.body.append(spark);
    const angle = Math.random() * Math.PI * 2, far = 100 + Math.random() * 300;
    spark.animate(
      [{ transform: "translate(0,0)" }, { transform: `translate(${Math.cos(angle) * far}px,${Math.sin(angle) * far}px) rotate(360deg)`, opacity: 0 }],
      { duration: 1200 + Math.random() * 1200, easing: "ease-out" }
    ).onfinish = () => spark.remove();
  }
};

// ===== PAGES =====
const sections = [...document.querySelectorAll("body > section")];
const groups = [[document.querySelector("header"), document.querySelector(".strip")], [$("story")], ...sections.map(s => [s])];
const pages = groups.map(items => {
  const page = make("div", { className: "page" });
  items[0].before(page);
  page.append(...items);
  return page;
});
function show() {
  const n = Math.min(Math.max(parseInt(location.hash.slice(1)) || 1, 1), pages.length);
  pages.forEach((p, i) => (p.hidden = i !== n - 1));
  $("count").textContent = n + " / " + pages.length;
  $("back").disabled = n === 1;
  $("next").disabled = n === pages.length;
  $("back").onclick = () => (location.hash = n - 1);
  $("next").onclick = () => (location.hash = n + 1);
  scrollTo(0, 0);
}
addEventListener("hashchange", show);
show();
