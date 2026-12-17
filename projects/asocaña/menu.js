/* Menú superior plegable en pantallas pequeñas o táctiles: botón «☰ Menú» que despliega los enlaces en vertical. */
(function () {
  var mq = window.matchMedia("(max-width:820px),(pointer:coarse)");
  var bar = document.querySelector(".appbar"), nav = bar && bar.querySelector("nav");
  if (!nav) return;
  var st = document.createElement("style");
  st.textContent =
    ".appbar .menu-btn{display:none;margin-left:auto;font:500 14px Roboto,Arial,sans-serif;border:0;border-radius:999px;background:#f1f3f4;color:#3c4043;padding:8px 14px;cursor:pointer;white-space:nowrap}" +
    "@media (max-width:820px),(pointer:coarse){" +
    ".appbar{position:sticky;overflow:visible!important;flex-wrap:nowrap!important}" +
    ".appbar .menu-btn{display:block}" +
    ".appbar nav{display:none!important;position:absolute;left:0;right:0;top:100%;background:#fff;border-bottom:1px solid #e3e6ea;box-shadow:0 8px 16px rgba(0,0,0,.18);flex-direction:column!important;flex-wrap:nowrap!important;overflow:visible!important;padding:6px 10px 10px;margin:0!important;max-height:80vh;overflow-y:auto!important;z-index:1300}" +
    ".appbar.menu-open nav{display:flex!important}" +
    ".appbar nav a{display:block;padding:12px 14px!important;font-size:15px!important;border-radius:8px!important;white-space:normal!important}" +
    "}";
  document.head.appendChild(st);
  var b = document.createElement("button");
  b.type = "button"; b.className = "menu-btn"; b.setAttribute("aria-expanded", "false"); b.textContent = "☰ Menú";
  bar.insertBefore(b, nav);
  function set(open) { bar.classList.toggle("menu-open", open); b.setAttribute("aria-expanded", open); b.textContent = open ? "✕ Cerrar" : "☰ Menú"; }
  b.onclick = function () { set(!bar.classList.contains("menu-open")); };
  document.addEventListener("click", function (e) { if (!bar.contains(e.target)) set(false); });
  nav.addEventListener("click", function () { set(false); });
  mq.addEventListener && mq.addEventListener("change", function () { set(false); });
})();
