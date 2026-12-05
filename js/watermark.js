/* Floating logo watermark — shared component.
   Add to ANY page with:  <script src="js/watermark.js" defer></script>
   To change the logo, replace assets/logo.jpg (or edit LOGO_SRC). */
(function () {
  "use strict";
  var LINK = "https://www.instagram.com/invites/contact/?utm_content=10y5v4es&srtk=2od0mn8c877b";
  var script = document.currentScript;
  var LOGO_SRC = window.WATERMARK_LOGO ||
    new URL("../assets/logo.jpg", script && script.src ? script.src : location.href).href;

  function init() {
    if (document.getElementById("love-watermark")) return;
    var style = document.createElement("style");
    style.textContent =
      "#love-watermark{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));animation:wm-float 4.5s ease-in-out infinite;width:84px;height:84px;z-index:2147483647;display:block;border-radius:50%;-webkit-tap-highlight-color:transparent;touch-action:manipulation;outline:none}" +
      "#love-watermark .wm-face{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#fcf0cb;box-shadow:0 0 0 2px rgba(231,201,138,.95),0 0 22px 4px rgba(231,201,138,.45),0 8px 22px rgba(0,0,0,.45);transition:transform .35s ease,box-shadow .35s ease}" +
      "#love-watermark img{width:100%;height:100%;object-fit:contain;transform:scale(1.1);display:block;pointer-events:none}" +
      "#love-watermark:hover .wm-face,#love-watermark:focus-visible .wm-face{transform:scale(1.12);box-shadow:0 0 0 3px #f4dfab,0 0 34px 10px rgba(231,201,138,.7),0 10px 26px rgba(0,0,0,.5)}" +
      "#love-watermark:focus-visible{outline:3px solid #fff;outline-offset:6px}" +
      "#love-watermark .wm-missing{font:700 10px/1.3 sans-serif;color:#0b3a2c;text-align:center;padding:8px}" +
      "@keyframes wm-float{0%,100%{transform:translate(0,0)}25%{transform:translate(-5px,-7px)}50%{transform:translate(-1px,-11px)}75%{transform:translate(3px,-5px)}}" +
      "#love-watermark:hover,#love-watermark:focus-visible{animation-play-state:paused}" +
      "@media (max-width:700px){#love-watermark{width:64px;height:64px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px))}}" +
      "@media (prefers-reduced-motion:reduce){#love-watermark{animation:none}}" +
      "@media print{#love-watermark{display:none}}";
    document.head.appendChild(style);

    var a = document.createElement("a");
    a.id = "love-watermark";
    a.href = LINK;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "EvnQ on Instagram (opens in a new tab)");
    a.title = "EvnQ on Instagram";
    var face = document.createElement("span");
    face.className = "wm-face";
    var img = new Image();
    img.alt = "";
    img.onerror = function () {
      face.innerHTML = '<span class="wm-missing">LOGO HERE<br>assets/logo.jpg</span>';
    };
    img.src = LOGO_SRC;
    face.appendChild(img);
    a.appendChild(face);
    document.body.appendChild(a);

  }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
