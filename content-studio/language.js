"use strict";
(() => {
 const languages=["ko","en"];
 const normalize=value=>/^ko(?:[-_]|$)/i.test(value||"")?"ko":"en";
 const labels={ko:"언어",en:"Language"};
 const picker=document.querySelector(".langrow");
 const fallback=document.querySelector(".lang");
 const select=document.getElementById("language");
 const label=document.getElementById("lang-label");
 const panels=languages.map(key=>document.getElementById(key));
 if(!picker||!fallback||!select||!label||panels.some(panel=>!panel))return;
 const links=Array.from(document.querySelectorAll('a[href="./index.html"],a[href="./privacy.html"],a[href="./terms.html"]')).map(a=>[a,a.getAttribute("href")]);
 function render(key){
  for(const panel of panels)panel.hidden=panel.id!==key;
  document.documentElement.lang=key;
  document.title=document.getElementById(key).querySelector("h1").textContent+" | Groovy Drop";
  select.value=key;
  label.textContent=labels[key];
  select.setAttribute("aria-label",labels[key]);
  for(const [a,href] of links)a.setAttribute("href",href+"?lang="+key);
 }
 const explicit=new URLSearchParams(location.search).get("lang");
 const fragment=location.hash.slice(1);
 render(languages.includes(explicit)?explicit:languages.includes(fragment)?fragment:normalize(navigator.language));
 document.documentElement.classList.add("language-enhanced");
 fallback.hidden=true;
 picker.hidden=false;
 select.addEventListener("change",()=>{
  if(!languages.includes(select.value))return;
  render(select.value);
  try{const url=new URL(location.href);url.searchParams.set("lang",select.value);url.hash="";history.replaceState(null,"",url)}catch{}
 });
})();
