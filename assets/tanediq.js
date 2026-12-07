// tanediq.com — shared page behaviour: language, e-mail links, copy button, hero network
(function () {
  var EMAIL = "Edijs.Tanons@datakom.lv";
  var LANG = (document.documentElement.lang || "lv").slice(0, 2);
  var T = LANG === "en"
    ? { copied: "Copied", select: "Selected, press Ctrl+C" }
    : { copied: "Nokopēts", select: "Iezīmēts, nospiediet Ctrl+C" };

  // Language: remember an explicit choice; suggest the other language once, never redirect
  var KEY = "tq-lang";
  function getPref() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setPref(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function countEvent(path) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, event: true }); } catch (e) {} }
  var switches = document.querySelectorAll("a[data-lang-switch]");
  switches.forEach(function (a) {
    a.addEventListener("click", function () { setPref(a.getAttribute("data-lang-switch")); });
  });
  var other = switches[0];
  if (other && !getPref()) {
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""])
      .map(function (l) { return String(l).toLowerCase().slice(0, 2); });
    var target = other.getAttribute("data-lang-switch");
    var suggest = LANG === "lv" ? langs.indexOf("lv") === -1 : langs[0] === "lv";
    if (suggest) {
      var bar = document.createElement("div");
      bar.className = "lang-bar"; bar.setAttribute("lang", target);
      var note = other.getAttribute("data-lang-note") || (target === "en" ? "This page is also available in English." : "Šī lapa ir pieejama arī latviešu valodā.");
      var go = target === "en" ? "Read in English" : "Lasīt latviski";
      var close = target === "en" ? "Close" : "Aizvērt";
      bar.innerHTML = '<div class="wrap"><p></p><a></a><button type="button">×</button></div>';
      bar.querySelector("p").textContent = note;
      var link = bar.querySelector("a"); link.href = other.href; link.hreflang = target; link.textContent = go + " →";
      var btn0 = bar.querySelector("button"); btn0.setAttribute("aria-label", close); btn0.title = close;
      link.addEventListener("click", function () { setPref(target); countEvent("valoda/josla-" + target); });
      btn0.addEventListener("click", function () { setPref(LANG); bar.remove(); countEvent("valoda/josla-aizvert-" + target); });
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }

  // Links with data-subject open an e-mail with a prefilled subject
  document.querySelectorAll("a.write[data-subject]").forEach(function (a) {
    a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Tanediq: " + a.getAttribute("data-subject"));
  });

  // Copy e-mail address
  var btn = document.getElementById("copy-email"), msg = document.getElementById("copied");
  function selectEmail() {
    var el = document.getElementById("email"); if (!el) return;
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  if (btn && msg) {
    btn.addEventListener("click", function () {
      try {
        navigator.clipboard.writeText(EMAIL).then(
          function () { msg.textContent = T.copied; },
          function () { selectEmail(); msg.textContent = T.select; });
      } catch (e) { selectEmail(); msg.textContent = T.select; }
      setTimeout(function () { msg.textContent = ""; }, 3000);
    });
  }

  // Hero network: faint nodes and links
  var c = document.getElementById("net"); if (!c) return;
  var ctx = c.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), color = "147,228,60";
  function readColor() {
    var v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    var m = v.match(/^#([0-9a-f]{6})$/i);
    if (m) { var n = parseInt(m[1], 16); color = [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(","); }
  }
  function size() {
    var r = c.getBoundingClientRect(); W = r.width; H = r.height;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(70, W * H / 16000)); pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({ x: W * (0.35 + Math.random() * 0.65), y: Math.random() * H, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18 });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 13000) { ctx.strokeStyle = "rgba(" + color + "," + (0.16 * (1 - d / 13000)).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      ctx.fillStyle = "rgba(" + color + ",.45)"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  readColor(); size(); draw();
  window.addEventListener("resize", function () { size(); if (reduce) draw(); });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { readColor(); if (reduce) draw(); });
})();
