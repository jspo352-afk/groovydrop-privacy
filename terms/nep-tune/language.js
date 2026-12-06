"use strict";
const languages=["ko","en"];
function normalize(value){return /^ko(?:[-_]|$)/i.test(value||"")?"ko":"en"}
const languageLabels={ko:"언어",en:"Language"};
const picker=document.querySelector(".langrow");
const select=document.getElementById("language");
const panels=languages.map(key=>document.getElementById(key));
function render(lang){
 const key=languages.includes(lang)?lang:normalize(lang);
 for(const panel of panels){const active=panel.id===key;panel.hidden=!active;panel.open=active;}
 document.documentElement.lang=key;
 document.title=document.getElementById(key).querySelector("section h1").textContent+" | Groovy Drop";
 select.value=key;
 document.getElementById("lang-label").textContent=languageLabels[key];
 select.setAttribute("aria-label",languageLabels[key]);
}
const explicit=new URLSearchParams(location.search).get("lang");
const fragment=location.hash.slice(1);
render(explicit?normalize(explicit):languages.includes(fragment)?fragment:normalize(navigator.language));
document.documentElement.classList.add("language-enhanced");
picker.hidden=false;
select.addEventListener("change",()=>{
 const lang=select.value;
 render(lang);
 try{const u=new URL(location.href);u.searchParams.set("lang",lang);u.hash="";history.replaceState(null,"",u)}catch{}
});
