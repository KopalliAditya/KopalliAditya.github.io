// ---------- English and Telugu ----------
// The తెలుగు button in the corner switches every line of the page; the site remembers the guest's pick.
// The names stay in English. A link like ?to=Lakshmi%20Aunty opens with "Dear Lakshmi Aunty,".
const TEXT = {
  en: {
    "invite-page": "Wedding invitation, Aishwarya Acharya & Aditya Kopalli",
    "gifts-page": "The causes we care about, Aishwarya Acharya & Aditya Kopalli",
    dear: (name) => `Dear ${name},`,
    invite: "Together with our families, we invite you to celebrate our wedding.",
    muhurtham: "Muhurtham",
    venue: "Venue",
    when: 'Monday<span class="wide">,</span> <br class="narrow">22 February 2027<br>10:30 AM PST',
    where: 'Shiva-Vishnu Temple<br>Livermore<span class="wide">,</span> <br class="narrow">California 94551',
    calendar: "Add to calendar",
    directions: "Directions",
    registry: "Gift registry",
    share: "Share",
    copied: "Link copied",
    night: "Night mode",
    "gifts-title": "The causes we care about",
    "gifts-note": "If you would like to give us a gift, please give to one of these.",
    cause1: "Meditation, seva and relief work",
    cause2: "School meals for children in India",
    cause3: "One-teacher schools in India's villages",
    cause4: "Schooling, health and safety for children",
    cause5: "The temple where we marry",
    cause6: "Food banks across the United States",
    back: "Back to the invitation",
    switch: "తెలుగు", switchLang: "te", switchLabel: "తెలుగులో చదవండి",
  },
  te: {
    "invite-page": "వివాహ ఆహ్వానం, Aishwarya Acharya & Aditya Kopalli",
    "gifts-page": "మాకు ప్రియమైన సేవా సంస్థలు, Aishwarya Acharya & Aditya Kopalli",
    dear: (name) => `ప్రియమైన ${name},`,
    invite: "మా కుటుంబాలతో కలిసి, మా వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.",
    muhurtham: "ముహూర్తం",
    venue: "వేదిక",
    when: 'సోమవారం<span class="wide">,</span> <br class="narrow">22 ఫిబ్రవరి 2027<br>ఉదయం 10:30 PST',
    where: 'శివ-విష్ణు దేవాలయం<br>లివర్‌మోర్<span class="wide">,</span> <br class="narrow">కాలిఫోర్నియా 94551',
    calendar: "క్యాలెండర్‌లో చేర్చండి",
    directions: "దారి చూపండి",
    registry: "కానుకల జాబితా",
    share: "షేర్ చేయండి",
    copied: "లింక్ కాపీ అయింది",
    night: "రాత్రి మోడ్",
    "gifts-title": "మాకు ప్రియమైన సేవా సంస్థలు",
    "gifts-note": "మాకు కానుక ఇవ్వాలనుకుంటే, దయచేసి వీటిలో ఒక సంస్థకు విరాళం ఇవ్వండి.",
    cause1: "ధ్యానం, సేవ, సహాయ కార్యక్రమాలు",
    cause2: "భారతదేశంలో పిల్లలకు బడి భోజనం",
    cause3: "భారత గ్రామాల్లో ఏకోపాధ్యాయ పాఠశాలలు",
    cause4: "పిల్లల చదువు, ఆరోగ్యం, రక్షణ",
    cause5: "మా పెళ్లి జరిగే దేవాలయం",
    cause6: "అమెరికా అంతటా ఆహార బ్యాంకులు",
    back: "ఆహ్వానానికి తిరిగి వెళ్ళండి",
    switch: "English", switchLang: "en", switchLabel: "Read in English",
  },
};
let lang = localStorage.getItem("lang") === "te" ? "te" : "en";
const say = (key) => TEXT[lang][key];

const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 40);
function showLang() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t[document.body.dataset.page + "-page"];
  // the strings are this file's own, never the guest's, so they can carry line breaks
  for (const el of document.querySelectorAll("[data-i18n]")) el.innerHTML = t[el.dataset.i18n];
  for (const el of document.querySelectorAll("[data-i18n-label]")) el.setAttribute("aria-label", t[el.dataset.i18nLabel]);
  const greet = document.getElementById("greet");
  if (greet && guest) { greet.textContent = t.dear(guest); greet.hidden = false; }
  const button = document.querySelector("[data-lang]");
  button.textContent = t.switch;
  button.lang = t.switchLang;
  button.setAttribute("aria-label", t.switchLabel);
}
document.querySelector("[data-lang]").addEventListener("click", () => {
  lang = lang === "en" ? "te" : "en";
  localStorage.setItem("lang", lang);
  showLang();
});
showLang();
