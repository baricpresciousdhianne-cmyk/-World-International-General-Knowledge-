const data = [
["Languages & English","🗣️","English grammar, writing, vocabulary, French, German, Japanese, Korean, Arabic, Portuguese, Russian, Italian, Hindi, Turkish, Dutch, Indonesian, Thai and Vietnamese."],
["Literature & Poetry","📖","World literature, novels, poetry, drama, Shakespeare and Philippine literature."],
["Religion & Mythology","🕊️","Comparative religion, philosophy, Greek, Roman, Egyptian, Norse, Chinese, Japanese and Philippine mythology."],
["Mathematics","➗","Pure and applied mathematics, statistics, actuarial science, data science and financial mathematics."],
["Natural Sciences","🔬","Genetics, astronomy, astrophysics, geology, environmental science, marine biology, zoology, botany and ecology."],
["Medicine & Health","🩺","Medical laboratory science, physical therapy, radiologic technology, nutrition, psychology, public health and health informatics."],
["Engineering","⚙️","Civil, chemical, petroleum, aerospace, biomedical, industrial, environmental, materials, mining, marine and robotics engineering."],
["Computing & Technology","💻","Computer science, software development, databases, networking, game development, AI, robotics and cybersecurity."],
["Psychology & Neuroscience","🧠","Cognitive, developmental, social, forensic and educational psychology; neuroscience and psychometrics."],
["Business & Finance","💹","Banking, investing, accounting, business analytics, risk management, entrepreneurship and financial economics."],
["Law & Government","⚖️","Legal systems, criminology, diplomacy, public policy, human rights, governance and international relations."],
["Arts & Design","🎨","Music, theater, film, fine arts, architecture, interior design, graphic design and photography."],
["Society & History","🏛️","Anthropology, sociology, archaeology, cultural studies, civilizations and world history."],
["Education","🎓","Early childhood education, educational psychology, leadership, curriculum and educational technology."],
["Agriculture & Environment","🌱","Horticulture, agribusiness, veterinary science, environmental management and sustainability."],
["Sports","🏅","International sports, rules, techniques, sports science, competition formats and Olympic history."],
["Leadership & Royalty","👑","Leadership, public administration, monarchies, dynasties, protocol and diplomacy."],
["Media & Journalism","📡","Journalism, broadcasting, media ethics, content creation, public relations and digital communication."],
["Security Studies","🛡️","Public safety, criminal justice, ethical interviewing, decision-making and lawful security studies."]
];
const $ = id => document.getElementById(id);
let saved = [];
try { saved = JSON.parse(localStorage.getItem("wk_saved") || "[]").filter(n => Number.isInteger(n) && n >= 0 && n < data.length); } catch {}
function render(items=data) {
  $("count").textContent = `${items.length} collections`;
  $("grid").replaceChildren();
  items.forEach((x) => {
    const i=data.indexOf(x), b=document.createElement("button");
    b.className="card";
    const emoji=document.createElement("span"); emoji.className="emoji"; emoji.textContent=x[1];
    const title=document.createElement("strong"); title.textContent=x[0];
    const desc=document.createElement("small"); desc.textContent=x[2].slice(0,90)+"…";
    b.append(emoji,title,desc); b.addEventListener("click",()=>openItem(i)); $("grid").append(b);
  });
}
function openItem(i) {
  const x=data[i], d=$("detail"); d.style.display="block"; d.replaceChildren();
  const back=document.createElement("button"); back.className="tool"; back.textContent="← Back to library"; back.onclick=closeDetail;
  const h=document.createElement("h2"); h.textContent=`${x[1]} ${x[0]}`;
  const p=document.createElement("p"); p.className="lesson"; p.textContent=x[2];
  const h3=document.createElement("h3"); h3.textContent="Suggested study routine";
  const ol=document.createElement("ol"); ol.className="lesson";
  ["Start with definitions and basic concepts.","Study one topic at a time and write short notes.","Use a trusted textbook or course for detailed lessons.","Create flashcards and test yourself."].forEach(t=>{const li=document.createElement("li");li.textContent=t;ol.append(li)});
  const save=document.createElement("button"); save.className="primary"; save.textContent=saved.includes(i)?"★ Remove saved":"☆ Save collection"; save.onclick=()=>toggleSave(i);
  d.append(back,h,p,h3,ol,save); d.scrollIntoView({behavior:"smooth",block:"start"});
}
function closeDetail(){ $("detail").style.display="none"; }
function toggleSave(i){saved=saved.includes(i)?saved.filter(n=>n!==i):[...saved,i];localStorage.setItem("wk_saved",JSON.stringify(saved));openItem(i);}
function showSaved(){const items=saved.map(i=>data[i]);render(items);closeDetail();}
function showAll(){ $("search").value="";render(data);closeDetail();}
function quiz(){
 const qs=[
  {q:"Which branch studies data collection and analysis?",a:["Geology","Statistics","Botany"],correct:1},
  {q:"Which subject studies the mind and behavior?",a:["Psychology","Astronomy","Accounting"],correct:0},
  {q:"What is the study of stars and the universe?",a:["Sociology","Astronomy","Law"],correct:1},
  {q:"Which field focuses on designing and building structures?",a:["Civil engineering","Literature","Linguistics"],correct:0}
 ];
 const q=qs[Math.floor(Math.random()*qs.length)], choice=prompt(q.q+"\nA. "+q.a[0]+"\nB. "+q.a[1]+"\nC. "+q.a[2]+"\n\nType A, B or C");
 if(choice===null)return;const n="ABC".indexOf(choice.trim().toUpperCase());
 alert(n===q.correct?"Correct!":`Not quite. Correct answer: ${q.a[q.correct]}`);
}
$("search").addEventListener("input",e=>{const q=e.target.value.toLowerCase();render(data.filter(x=>(x[0]+" "+x[2]).toLowerCase().includes(q)));});
$("allBtn").addEventListener("click",showAll);$("savedBtn").addEventListener("click",showSaved);$("quizBtn").addEventListener("click",quiz);
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
