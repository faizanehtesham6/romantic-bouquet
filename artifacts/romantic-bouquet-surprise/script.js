(function () {
  "use strict";

  var overlay = document.getElementById("note-overlay");
  var trigger = document.querySelector(".note-trigger");
  var closeTargets = document.querySelectorAll("[data-close-note]");
  var nextButton = document.getElementById("next-note");
  var lastFocusedElement = null;
  var closeTimer = null;
  var heroScene = document.getElementById("hero-scene");
  var heartScene = document.getElementById("heart-scene");
  var finalSky = document.getElementById("final-sky");
  var songControl = document.getElementById("song-control");
  var heartLines = heartScene ? heartScene.querySelectorAll(".heart-line") : [];
  var finalSceneShown = false;
  var nightSkyTimer = null;
  var nightTransitionTimer = null;
  var messageTimers = [];
  var finalMessages = heartScene ? heartScene.querySelectorAll(".heart-message p") : [];

  if (finalSky) {
    finalSky.hidden = true;
    finalSky.classList.remove("is-visible");
  }
  if (songControl) {
    songControl.hidden = true;
  }

  function prepareHeartDrawing() {
    heartLines.forEach(function (line) {
      // The SVG paths use pathLength="1", giving every stroke the same
      // normalized draw range regardless of its geometric length.
      line.style.strokeDasharray = "1";
      line.style.strokeDashoffset = "1";
    });
  }

  function showHeartScene() {
    if (!heartScene || finalSceneShown) return;
    finalSceneShown = true;
    prepareHeartDrawing();
    heartScene.hidden = false;
    heartScene.classList.add("is-visible");
    document.body.classList.add("note-is-open");
    window.clearTimeout(nightSkyTimer);
    window.clearTimeout(nightTransitionTimer);
    revealFinalMessages();
  }

  function revealFinalMessages() {
    finalMessages.forEach(function (message) {
      message.classList.remove("is-visible");
    });
    messageTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    messageTimers = [
      window.setTimeout(function () {
        finalMessages[0].classList.add("is-visible");
      }, 7050),
      window.setTimeout(function () {
        finalMessages[0].classList.remove("is-visible");
        finalMessages[1].classList.add("is-visible");
      }, 8650),
      window.setTimeout(function () {
        finalMessages[1].classList.remove("is-visible");
        finalMessages[2].classList.add("is-visible");
        nightTransitionTimer = window.setTimeout(beginNightSkyTransition, 2500);
      }, 10050)
    ];
  }

  function beginNightSkyTransition() {
    if (!heartScene || !finalSky) return;
    heartScene.classList.add("is-exiting");
    window.setTimeout(function () {
      heartScene.hidden = true;
      heartScene.classList.remove("is-visible", "is-exiting");
      if (heroScene) heroScene.hidden = true;
      finalSky.classList.remove("is-visible");
      finalSky.hidden = false;
      window.requestAnimationFrame(function () {
        finalSky.classList.add("is-visible");
        window.requestAnimationFrame(function () {
          if (songControl) songControl.hidden = false;
        });
      });
    }, 1350);
  }

  function openNote() {
    if (!overlay) return;
    lastFocusedElement = document.activeElement;
    window.clearTimeout(closeTimer);
    overlay.hidden = false;
    overlay.classList.remove("is-closing");
    document.body.classList.add("note-is-open");
    window.requestAnimationFrame(function () {
      if (nextButton) nextButton.focus();
    });
  }

  function closeNote() {
    if (!overlay || overlay.hidden) return;
    overlay.classList.add("is-closing");
    document.body.classList.remove("note-is-open");
    closeTimer = window.setTimeout(function () {
      overlay.hidden = true;
      overlay.classList.remove("is-closing");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function" && !finalSceneShown) {
        lastFocusedElement.focus();
      }
      showHeartScene();
    }, 390);
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeNote();
    }
  }

  if (trigger) trigger.addEventListener("click", openNote);
  if (nextButton) nextButton.addEventListener("click", closeNote);
  closeTargets.forEach(function (target) {
    target.addEventListener("click", closeNote);
  });
  document.addEventListener("keydown", handleKeydown);
}());