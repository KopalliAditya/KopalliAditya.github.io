// ---------- A personal greeting ----------
// A link like ?to=Lakshmi%20Aunty opens the invitation with "Dear Lakshmi Aunty,".
const guest = new URLSearchParams(location.search).get("to");
if (guest && guest.trim()) {
  const line = document.getElementById("greet");
  line.textContent = `Dear ${guest.trim().slice(0, 40)},`;
  line.hidden = false;
}

// ---------- Add to calendar (.ics) ----------
const EVENT = {
  title: "Wedding (muhurtham), Aishwarya Acharya & Aditya Kopalli",
  start: "20270222T183000Z", end: "20270222T213000Z",
  where: "Shiva-Vishnu Temple, 1232 Arrowhead Ave, Livermore, CA 94551",
  about: "Muhurtham at 10:30 AM.",
};

document.querySelector("[data-ics]").addEventListener("click", (e) => {
  e.preventDefault();
  const esc = (s) => s.replace(/[,;\\]/g, (c) => "\\" + c);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//aishu-aditya//wedding//EN",
    "BEGIN:VEVENT",
    "UID:muhurtham-2027@aishu-aditya",
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART:${EVENT.start}`, `DTEND:${EVENT.end}`,
    `SUMMARY:${esc(EVENT.title)}`, `LOCATION:${esc(EVENT.where)}`, `DESCRIPTION:${esc(EVENT.about)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "aishu-aditya-wedding.ics" });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// ---------- Gift catalogue ----------
// Keep the ?to= greeting when a guest goes to the causes and comes back.
document.querySelector("[data-keep-guest]").search = location.search;

// ---------- Music ----------
// On unless the guest turns it off. Browsers only allow sound after a tap, so it starts on the guest's first tap
// or key press anywhere on the page.
// Web Audio loops the track without a gap; the file repeats seamlessly between 0.1 s and 80.1 s.
const music = document.querySelector("[data-music]");
const musicLabel = music.querySelector(".music-label");
const track = fetch("assets/music.m4a").then((r) => r.arrayBuffer());
let audio, volume, wantMusic = sessionStorage.getItem("music") !== "off";

function showMusic() {
  music.dataset.on = wantMusic;
  musicLabel.textContent = wantMusic ? "Pause music" : "Play music";
}
function setMusic(on) {
  wantMusic = on;
  sessionStorage.setItem("music", on ? "on" : "off");
  showMusic();
  if (!on && !audio) return;
  if (!audio) {
    // Plays through the silent switch on iPhone, like a video would
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const gain = audio.createGain();
    gain.gain.value = 0;
    gain.connect(audio.destination);
    volume = track
      .then((data) => new Promise((ok, fail) => audio.decodeAudioData(data, ok, fail)))
      .then((buffer) => {
        const source = Object.assign(audio.createBufferSource(), { buffer, loop: true, loopStart: 0.1, loopEnd: 80.1 });
        source.connect(gain);
        source.start(0, 0.1);
        return gain.gain;
      });
  }
  if (on) {
    audio.resume();
    volume.then((v) => v.setTargetAtTime(0.6, audio.currentTime, 0.6));
  } else {
    volume.then((v) => v.setTargetAtTime(0, audio.currentTime, 0.12));
    setTimeout(() => { if (!wantMusic) audio.suspend(); }, 600);
  }
}
showMusic();

// Until the sound has started, a tap on the button starts it rather than turning it off
music.addEventListener("click", () => setMusic(!audio || audio.state !== "running" ? true : !wantMusic));
// Any tap or key press counts as the tap the browser waits for (a swipe to scroll does not)
const unlock = (e) => {
  if (music.contains(e.target) || !wantMusic || (audio && audio.state === "running")) return;
  setMusic(true);
};
for (const type of ["pointerup", "keydown"]) document.addEventListener(type, unlock);
// Quiet while the guest is in another tab or app
document.addEventListener("visibilitychange", () => {
  if (!audio || !wantMusic) return;
  if (document.hidden) audio.suspend(); else audio.resume();
});

// ---------- Falling petals ----------
// Rose, jasmine and marigold, a few at a time, from the moment the card is finished.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const sky = Object.assign(document.createElement("div"), { className: "petals" });
  sky.setAttribute("aria-hidden", "true");
  const kinds = ["rose", "jasmine", "marigold"];
  const between = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("span");
    p.className = `petal petal-${kinds[i % 3]}`;
    const dur = between(10, 16);
    p.style.cssText = [
      `--x:${between(2, 96).toFixed(1)}vw`,
      `--size:${between(0.8, 1.2).toFixed(2)}`,
      `--drift:${between(3, 9).toFixed(1)}vw`,
      `--spin:${Math.round(between(200, 540)) * (Math.random() < 0.5 ? -1 : 1)}deg`,
      `--dur:${dur.toFixed(1)}s`,
      // the first few fall together as the words appear, the rest follow on
      `--delay:${(3.5 + (i < 9 ? between(0, 1.5) : between(1.5, dur))).toFixed(2)}s`,
    ].join(";");
    sky.append(p);
  }
  document.body.append(sky);
}
