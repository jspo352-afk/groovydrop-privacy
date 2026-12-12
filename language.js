"use strict";
(() => {
 const picker=document.querySelector(".langrow");
 const select=document.getElementById("language");
 const label=document.getElementById("lang-label");
 if(!picker||!select||!label)return;
 const languages=Array.from(select.options,o=>o.value);
 const panels=Array.from(document.querySelectorAll("[data-language-panel]"));
 const localized=Array.from(document.querySelectorAll("[data-language-only]"));
 const labels={ko:"언어",en:"Language"};
 if(!languages.every(key=>panels.some(panel=>panel.dataset.languagePanel===key)))return;
 const normalize=value=>/^ko(?:[-_]|$)/i.test(value||"")&&languages.includes("ko")?"ko":languages.includes("en")?"en":languages[0];
 function fragmentLanguage(){
  let id=location.hash.slice(1);
  try{id=decodeURIComponent(id)}catch{}
  if(!id)return null;
  const target=document.getElementById(id);
  if(!target)return null;
  const container=target.closest("[data-language-panel],[data-language-only]");
  return container?(container.dataset.languagePanel||container.dataset.languageOnly):null;
 }
 function render(value){
  const key=languages.includes(value)?value:normalize(value);
  for(const panel of panels){const active=panel.dataset.languagePanel===key;panel.hidden=!active;if(panel.tagName==="DETAILS")panel.open=active}
  for(const node of localized)node.hidden=node.dataset.languageOnly!==key;
  const active=panels.find(panel=>panel.dataset.languagePanel===key);
  document.documentElement.lang=key;
  const heading=active.querySelector("h1")||document.querySelector('[data-language-only="'+key+'"] h1');
  if(heading)document.title=heading.textContent+" | "+(document.documentElement.dataset.product||"Groovy Drop");
  select.value=key;
  label.textContent=labels[key]||"Language";
  select.setAttribute("aria-label",label.textContent);
  document.documentElement.classList.add("language-enhanced");
  picker.hidden=false;
  return key;
 }
 function fromLocation(){
  const explicit=new URLSearchParams(location.search).get("lang");
  render(explicit?normalize(explicit):fragmentLanguage()||normalize(navigator.language));
 }
 fromLocation();
 select.addEventListener("change",()=>{
  if(!languages.includes(select.value))return;
  const key=render(select.value);
  try{const url=new URL(location.href);url.searchParams.set("lang",key);url.hash="";history.replaceState(null,"",url)}catch{}
 });
 window.addEventListener("popstate",fromLocation);
 window.addEventListener("hashchange",fromLocation);
})();
