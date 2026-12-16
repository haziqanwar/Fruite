/* FRUITE background music player.
   Adds a small music button and volume slider to the page.
   1. Put your music file in the "media" folder and name it music.mp3 (or change MUSIC_FILE below).
   2. Browsers do not let sound start by itself, so the visitor presses the button.
   3. If the music was on, it tries to continue on the next page (after the first click if the browser blocks it). */
(function () {
  var MUSIC_FILE = "GFRIEND(여자친구) - Sunny Summer (여름여름해) LYRICS (Color Coded Eng Rom Han 가사).mp3";

  var box = document.createElement("div");
  box.className = "music-player";
  box.innerHTML =
    '<button type="button" id="musicBtn" aria-pressed="false">&#9835; Music off</button>' +
    '<input type="range" id="musicVol" min="0" max="1" step="0.05" value="0.4" aria-label="Music volume" />' +
    '<audio id="bgMusic" loop preload="none"><source src="' + MUSIC_FILE + '" type="audio/mpeg"></audio>';
  document.body.appendChild(box);

  var audio = document.getElementById("bgMusic");
  var btn = document.getElementById("musicBtn");
  var vol = document.getElementById("musicVol");

  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function label(on) { btn.innerHTML = on ? "&#9835; Music on" : "&#9835; Music off"; btn.setAttribute("aria-pressed", on); }

  function play() {
    var p = audio.play();
    if (p && p.then) {
      p.then(function () { label(true); set("musicOn", "1"); }).catch(function () { label(false); });
    }
  }
  function pause() { audio.pause(); label(false); set("musicOn", "0"); }

  audio.volume = parseFloat(get("musicVol", "0.4"));
  vol.value = audio.volume;
  vol.addEventListener("input", function () { audio.volume = parseFloat(vol.value); set("musicVol", vol.value); });
  btn.addEventListener("click", function () { if (audio.paused) { play(); } else { pause(); } });

  /* continue from where the music stopped on the previous page */
  audio.addEventListener("loadedmetadata", function () {
    var t = parseFloat(get("musicTime", "0"));
    if (t > 0 && t < audio.duration) { audio.currentTime = t; }
  });
  setInterval(function () { if (!audio.paused) { set("musicTime", audio.currentTime); } }, 1000);

  /* if the music file is missing, say so */
  audio.querySelector("source").addEventListener("error", function () {
    btn.textContent = "\u266B Add " + MUSIC_FILE;
    btn.disabled = true;
  });

  /* if the music was on before, try to continue; if the browser blocks it, continue on the first click */
  if (get("musicOn", "0") === "1") {
    var p = audio.play();
    if (p && p.then) {
      p.then(function () { label(true); }).catch(function () {
        document.addEventListener("click", function once(e) {
          if (e.target === btn) { return; }
          if (get("musicOn", "0") === "1") { play(); }
        }, { once: true });
      });
    }
  }
})();
