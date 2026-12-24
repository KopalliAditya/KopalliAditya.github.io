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
  about: "Muhurtham at 10:30 in the morning.",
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

// ---------- Replay ----------
// Every animation on the page is CSS, so setting each back to its start plays the invitation again.
document.querySelector("[data-replay]").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => document.getAnimations().forEach((a) => { a.currentTime = 0; }), 450);
});
