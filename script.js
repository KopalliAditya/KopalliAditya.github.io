// ---------- Personal greeting ----------
// A link like ?to=Lakshmi%20Aunty opens with "Dear Lakshmi Aunty,". Names are cut at 40 characters.
const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 40);
if (guest) {
  const greet = document.getElementById("greet");
  greet.textContent = `Dear ${guest},`;
  greet.hidden = false;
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

// ---------- Gift registry ----------
// Keep the ?to= greeting when a guest goes to the causes and comes back.
document.querySelector("[data-keep-guest]").search = location.search;

// ---------- Share ----------
// Phones open their share sheet; elsewhere the link is copied. The guest's own name is left off the link.
const share = document.querySelector("[data-share]");
share.addEventListener("click", async () => {
  const url = location.origin + location.pathname;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url }); } catch { /* the guest closed the share sheet */ }
    return;
  }
  await navigator.clipboard.writeText(url);
  share.textContent = "Link copied";
  setTimeout(() => { share.textContent = "Share"; }, 2000);
});

// ---------- Music ----------
// Always on, softly: nadaswaram and thavil recorded at a wedding in Chennai. Browsers only allow sound after a tap,
// so it starts on the guest's first tap, click or key press. Web Audio loops the track without a gap; the file repeats
// seamlessly between 0.1 s and 67.1 s.
let audio;
const track = fetch("assets/music.m4a").then((r) => r.arrayBuffer());
function startMusic() {
  if (!audio) {
    // Plays through the silent switch on iPhone, like a video would
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const gain = audio.createGain();
    gain.gain.value = 0;
    gain.connect(audio.destination);
    track
      .then((data) => new Promise((ok, fail) => audio.decodeAudioData(data, ok, fail)))
      .then((buffer) => {
        const source = Object.assign(audio.createBufferSource(), { buffer, loop: true, loopStart: 0.1, loopEnd: 67.1 });
        source.connect(gain);
        source.start(0, 0.1);
        gain.gain.setTargetAtTime(0.45, audio.currentTime, 1.5);
      });
  }
  audio.resume();
}
// Any tap, click or key press counts as the tap the browser waits for (a swipe to scroll does not)
for (const type of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) document.addEventListener(type, () => { if (!audio || audio.state !== "running") startMusic(); });
// Quiet while the guest is in another tab or app
document.addEventListener("visibilitychange", () => {
  if (!audio) return;
  if (document.hidden) audio.suspend(); else audio.resume();
});

// ---------- Falling petals ----------
// Rose, jasmine and marigold, a few at a time, from the moment the card is finished. They fall behind the words.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const sky = Object.assign(document.createElement("div"), { className: "petals" });
  sky.setAttribute("aria-hidden", "true");
  const kinds = ["rose", "jasmine", "marigold"];
  const between = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 10; i++) {
    const p = document.createElement("span");
    p.className = `petal petal-${kinds[i % 3]}`;
    const dur = between(13, 19);
    p.style.cssText = [
      `--x:${between(2, 96).toFixed(1)}vw`,
      `--size:${between(0.8, 1.2).toFixed(2)}`,
      `--drift:${between(3, 9).toFixed(1)}vw`,
      `--spin:${Math.round(between(200, 540)) * (Math.random() < 0.5 ? -1 : 1)}deg`,
      `--dur:${dur.toFixed(1)}s`,
      // three fall as the words appear, the rest follow on
      `--delay:${(3.5 + (i < 3 ? between(0, 1.5) : between(1.5, dur))).toFixed(2)}s`,
    ].join(";");
    sky.append(p);
  }
  document.body.append(sky);
}
