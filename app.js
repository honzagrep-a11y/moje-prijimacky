const bank = [
 {math:{title:"Zlomky",question:"V krabici je 36 pastelek. Tři čtvrtiny pastelek jsou modré. Kolik pastelek je modrých?",options:["9","18","27","30"],answer:2,explain:"Nejprve vypočítáme jednu čtvrtinu: 36 ÷ 4 = 9. Tři čtvrtiny jsou 9 × 3 = 27."},
  czech:{title:"Shoda přísudku s podmětem",question:"Vyber větu, ve které je pravopis správně.",options:["Děti si hrály na zahradě.","Děti si hráli na zahradě.","Děti si hrály na zahraděmi."],answer:0,explain:"Podmětem jsou děti. U tohoto podmětu píšeme v minulém čase v příčestí činném -y: děti si hrály."}},
 {math:{title:"Počítání s penězi",question:"Sešit stojí 28 Kč. Petr koupil 3 sešity a zaplatil stokorunou. Kolik korun dostal zpět?",options:["16 Kč","18 Kč","24 Kč","28 Kč"],answer:1,explain:"Tři sešity stojí 3 × 28 = 84 Kč. Zpět dostal 100 − 84 = 16 Kč. Správná možnost je 16 Kč."},
  czech:{title:"Vyjmenovaná slova",question:"Které slovo je napsáno správně?",options:["přibít hřebík","přibýt hřebík","přibít na váze"],answer:0,explain:"Ve spojení „přibít hřebík“ píšeme měkké i. Sloveso znamená připevnit údery."}},
 {math:{title:"Obvod obdélníku",question:"Obdélník má délku 8 cm a šířku 5 cm. Jaký je jeho obvod?",options:["13 cm","26 cm","40 cm","80 cm"],answer:1,explain:"Obvod obdélníku je 2 × (8 + 5) = 26 cm."},
  czech:{title:"Slovní druhy",question:"Urči slovní druh zvýrazněného slova: „Petr **rychle** běžel domů.“",options:["podstatné jméno","přídavné jméno","příslovce","sloveso"],answer:2,explain:"Slovo „rychle“ vyjadřuje, jak Petr běžel. Je to příslovce."}},
 {math:{title:"Jednotky délky",question:"Kolik centimetrů je 2 metry a 35 centimetrů?",options:["205 cm","230 cm","235 cm","250 cm"],answer:2,explain:"2 metry = 200 cm. 200 + 35 = 235 cm."},
  czech:{title:"Psaní předpon",question:"Doplň správně i/y: „Chlapci včera ___ na hřišti.“",options:["hrály","hráli","hrálii"],answer:1,explain:"Podmětem jsou chlapci, tedy rod mužský životný. V minulém čase proto píšeme -i: chlapci hráli."}}
];
const dayKey = new Date().toLocaleDateString("sv-SE");
const dayIndex = Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000) % bank.length;
const today = bank[dayIndex];
document.getElementById("today").textContent = new Date().toLocaleDateString("cs-CZ",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const state = JSON.parse(localStorage.getItem("prijimacky-state")||"{}");
state.days ||= {};
state.days[dayKey] ||= {};
function renderTask(subject, data){
 const prefix=subject==="math"?"math":"czech";
 document.getElementById(prefix+"-title").textContent=data.title;
 document.getElementById(prefix+"-question").textContent=data.question;
 const opts=document.getElementById(prefix+"-options");
 opts.innerHTML="";
 data.options.forEach((value,i)=>{
  const label=document.createElement("label");label.className="option";
  const input=document.createElement("input");input.type="radio";input.name=prefix;input.value=i;
  input.addEventListener("change",()=>document.getElementById(prefix+"-submit").disabled=false);
  label.append(input,document.createTextNode(value));opts.append(label);
 });
 const submit=document.getElementById(prefix+"-submit");
 const saved=state.days[dayKey][subject];
 if(saved){showResult(prefix,data,saved);submit.disabled=true;submit.textContent="Již vyhodnoceno";document.getElementById(prefix+"-status").textContent="Dokončeno";}
 submit.addEventListener("click",()=>{
  const selected=document.querySelector(`input[name="${prefix}"]:checked`);
  if(!selected)return;
  const result={choice:Number(selected.value),correct:Number(selected.value)===data.answer};
  state.days[dayKey][subject]=result;localStorage.setItem("prijimacky-state",JSON.stringify(state));
  showResult(prefix,data,result);submit.disabled=true;submit.textContent="Již vyhodnoceno";document.getElementById(prefix+"-status").textContent="Dokončeno";updateStats();
 });
}
function showResult(prefix,data,result){
 document.querySelectorAll(`#${prefix}-options input`).forEach(i=>{i.disabled=true;i.checked=Number(i.value)===result.choice});
 const fb=document.getElementById(prefix+"-feedback");fb.className="feedback "+(result.correct?"good":"bad");
 fb.innerHTML=(result.correct?"✓ Správně! ":"✗ Tentokrát ne. ")+"<strong>"+data.options[data.answer]+"</strong><br>"+data.explain;
}
function updateStats(){
 const todays=state.days[dayKey]||{};const done=Number(!!todays.math)+Number(!!todays.czech);
 document.getElementById("done").textContent=done;document.getElementById("bar").style.width=(done*50)+"%";
 const days=Object.values(state.days);document.getElementById("total-days").textContent=days.filter(d=>d.math&&d.czech).length;
 document.getElementById("total-correct").textContent=days.reduce((n,d)=>n+Number(!!d.math?.correct)+Number(!!d.czech?.correct),0);
}
renderTask("math",today.math);renderTask("czech",today.czech);updateStats();
document.getElementById("reset").addEventListener("click",()=>{if(confirm("Opravdu chceš vymazat celou historii v tomto telefonu?")){localStorage.removeItem("prijimacky-state");location.reload();}});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
