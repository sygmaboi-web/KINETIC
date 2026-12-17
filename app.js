const pages = ["feed","explore","record","squads","you"];
const toast = document.getElementById("toast");
let toastTimer;
function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2600);
}
function showPage(name){
  if(!pages.includes(name)) return;
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
  document.querySelectorAll("[data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>showPage(el.dataset.page)));
document.querySelectorAll(".activity-option").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".activity-option").forEach(b=>b.classList.remove("selected"));
    btn.classList.add("selected");
    document.getElementById("selectedActivity").textContent=btn.dataset.activity.toUpperCase();
  });
});
document.getElementById("squadInfo").addEventListener("click",()=>notify("Squad creation, member roles, shared targets, and leaderboards are planned for a later phase."));
document.getElementById("themeHint").addEventListener("click",()=>notify("KINETIC Phase 01 preview — interface navigation is active; accounts and live fitness integrations are not connected."));
