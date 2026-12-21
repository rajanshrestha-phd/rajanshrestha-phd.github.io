(() => {
 const header = document.querySelector(".site-header"), menu = document.querySelector(".menu-toggle"), nav = document.getElementById("main-nav");
 const close = () => { header.classList.remove("menu-open"); menu.setAttribute("aria-expanded","false"); };
 menu.hidden = false; header.classList.add("has-menu");
 menu.addEventListener("click", () => { const open = header.classList.toggle("menu-open"); menu.setAttribute("aria-expanded", String(open)); });
 nav.addEventListener("click", e => { if(e.target.closest("a")) close(); });
 document.addEventListener("keydown",e=>{ if(e.key==="Escape" && header.classList.contains("menu-open")){close();menu.focus();} });
 const legacy = { about:"research.html#about", research:"research.html#research", cobin:"research.html#cobin", publications:"publications.html", recognition:"professional.html#recognition", collaborations:"professional.html#collaborations", presentations:"presentations.html" };
 if ((location.pathname === "/" || location.pathname.endsWith("/index.html")) && legacy[location.hash.slice(1)]) location.replace(legacy[location.hash.slice(1)]);
})();