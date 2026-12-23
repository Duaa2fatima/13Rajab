const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const names = [
  {ar:"عَلِيّ",ur:"علی",en:"Ali",meaning:"Exalted · elevated",type:"name",desc:"The personal name by which he is most widely known."},
  {ar:"حَيْدَر",ur:"حیدر",en:"Haider",meaning:"Lion",type:"name",desc:"A well-known name associated with courage and strength."},
  {ar:"الْمُرْتَضَى",ur:"مرتضیٰ",en:"Al-Murtaza",meaning:"The chosen · the one who is pleased with",type:"title",desc:"An honoured title used in devotional and historical traditions."},
  {ar:"أَسَدُ الله",ur:"اسد اللہ",en:"Asadullah",meaning:"Lion of Allah",type:"title",desc:"A title expressing bravery and devotion to God."},
  {ar:"أَبُو تُرَاب",ur:"ابو تراب",en:"Abu Turab",meaning:"Father of dust",type:"title",desc:"A famous kunyah associated with an account involving the Prophet."},
  {ar:"أَمِيرُ الْمُؤْمِنِينَ",ur:"امیرالمؤمنین",en:"Amir-ul-Momineen",meaning:"Commander of the faithful",type:"title",desc:"An honorific title used for Imam Ali in Islamic tradition."},
  {ar:"وَلِيُّ الله",ur:"ولی اللہ",en:"Waliullah",meaning:"Friend / close servant of Allah",type:"honorific",desc:"A devotional expression of spiritual closeness to God."},
  {ar:"شِيرِ خُدَا",ur:"شیرِ خدا",en:"Sher-e-Khuda",meaning:"Lion of God",type:"honorific",desc:"A widely used Persian and Urdu devotional epithet."},
  {ar:"مُشْكِل كُشَا",ur:"مشکل کشا",en:"Mushkil Kusha",meaning:"Remover of difficulties",type:"honorific",desc:"A devotional honorific used in poetry and popular reverence."},
  {ar:"كَرَّار",ur:"کرار",en:"Karrar",meaning:"One who repeatedly advances",type:"title",desc:"A title associated with steadfastness and courage."},
  {ar:"شَاهِ مَرْدَان",ur:"شاہِ مرداں",en:"Shah-e-Mardan",meaning:"King of the brave",type:"honorific",desc:"A Persianate devotional title found in poetry and praise."},
  {ar:"ابْنُ أَبِي طَالِب",ur:"ابنِ ابی طالب",en:"Ibn Abi Talib",meaning:"Son of Abu Talib",type:"name",desc:"A lineage-based form of identification."}
];

function renderNames(filter = "all", query = "") {
  const grid = $("#namesGrid");
  const term = query.trim().toLocaleLowerCase();
  const matches = names.filter(item => (filter === "all" || item.type === filter) &&
    [item.en,item.ur,item.ar,item.meaning,item.desc].some(value => value.toLocaleLowerCase().includes(term)));
  grid.innerHTML = matches.length ? matches.map(item => `
    <article class="name-card">
      <span class="name-type">${item.type}</span>
      <div class="arabic" lang="ar" dir="rtl">${item.ar}</div>
      <h3>${item.en}</h3><span class="meaning">${item.meaning}</span>
      <p>${item.desc}</p>
    </article>`).join("") : '<p class="small-note">No matching names found. Try another search.</p>';
}
renderNames();
$("#nameSearch").addEventListener("input", e => renderNames($(".filter-chip.selected").dataset.filter, e.target.value));
$$(".filter-chip").forEach(button => button.addEventListener("click", () => {
  $$(".filter-chip").forEach(item => item.classList.remove("selected"));
  button.classList.add("selected");
  renderNames(button.dataset.filter, $("#nameSearch").value);
}));

const quotes = [
  {text:"The worth of every person is in what they do well.",category:"CHARACTER",source:"Attributed to Imam Ali (A.S.); wording varies by translation."},
  {text:"People are of two kinds: they are either your brothers in faith or your equals in humanity.",category:"HUMANITY",source:"Nahj al-Balagha, Letter 53 (instruction to Malik al-Ashtar); translation varies."},
  {text:"Knowledge is better than wealth; knowledge guards you, while you have to guard wealth.",category:"KNOWLEDGE",source:"Attributed in collections of sayings; verify wording in the edition being cited."},
  {text:"Do not be a slave to others when God has created you free.",category:"DIGNITY",source:"Nahj al-Balagha, Letter 31; translation wording varies."},
  {text:"The tongue is a scale: ignorance makes it light, and knowledge gives it weight.",category:"WISDOM",source:"Paraphrased devotional sentiment; not presented as a verbatim authenticated quotation."}
];
let quoteIndex = 0;
function showQuote(index) {
  quoteIndex = (index + quotes.length) % quotes.length;
  const quote = quotes[quoteIndex];
  const content = $(".quote-content");
  content.animate?.([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(8px)"}],{duration:140,fill:"forwards"});
  setTimeout(() => {
    $("#quoteText").textContent = quote.text;
    $("#quoteCategory").textContent = quote.category;
    $("#quoteSource").textContent = quote.source;
    $("#quoteCount").textContent = `${String(quoteIndex+1).padStart(2,"0")} / ${String(quotes.length).padStart(2,"0")}`;
    content.animate?.([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:260,fill:"forwards"});
  }, 150);
}
$("#prevQuote").addEventListener("click", () => showQuote(quoteIndex - 1));
$("#nextQuote").addEventListener("click", () => showQuote(quoteIndex + 1));

const header = $(".site-header"), progress = $(".scroll-progress"), backTop = $("#backTop");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  header.classList.toggle("scrolled", scrollY > 35);
  backTop.classList.toggle("visible", scrollY > 500);
  const sections = $$("main section[id]");
  let current = "home";
  sections.forEach(section => { if (scrollY >= section.offsetTop - 180) current = section.id; });
  $$(".main-nav a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
addEventListener("scroll", onScroll, {passive:true}); onScroll();
backTop.addEventListener("click", () => scrollTo({top:0,behavior:"smooth"}));

const menuButton = $(".menu-toggle"), nav = $(".main-nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded","false");
}));

const themeButton = $(".theme-toggle");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const light = document.body.classList.contains("light-theme");
  themeButton.textContent = light ? "☾" : "☼";
  themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
});

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("in-view"); revealObserver.unobserve(entry.target); }
}), {threshold:.12});
$$(".reveal").forEach(element => revealObserver.observe(element));

function displayIslamicDate() {
  const target = $("#islamicDate");
  try {
    const date = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {day:"numeric",month:"short",year:"numeric"}).format(new Date());
    target.textContent = `${date} AH · Umm al-Qura`;
    target.title = "Calculated by the browser's Umm al-Qura calendar; local moon-sighting dates may differ.";
  } catch { target.textContent = "Islamic calendar · date may vary"; }
}
displayIslamicDate();
$("#year").textContent = new Date().getFullYear();

const galleryItems = $$(".gallery-item");
const lightbox = $("#lightbox"), lightboxImage = $("#lightboxImage"), lightboxCaption = $("#lightboxCaption");
let galleryIndex = 0;
function openLightbox(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[galleryIndex];
  lightboxImage.src = item.dataset.image; lightboxImage.alt = item.querySelector("img").alt;
  lightboxCaption.textContent = item.dataset.caption;
  lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden"; $(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
galleryItems.forEach((item,index) => item.addEventListener("click", () => openLightbox(index)));
$(".lightbox-close").addEventListener("click", closeLightbox);
$(".lightbox-prev").addEventListener("click", () => openLightbox(galleryIndex - 1));
$(".lightbox-next").addEventListener("click", () => openLightbox(galleryIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") openLightbox(galleryIndex + 1);
  if (event.key === "ArrowLeft") openLightbox(galleryIndex - 1);
});

addEventListener("load", () => setTimeout(() => $(".page-loader").classList.add("done"), 450));
