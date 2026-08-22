(function () {
  "use strict";

  var overlay = document.getElementById("note-overlay");
  var trigger = document.querySelector(".note-trigger");
  var closeTargets = document.querySelectorAll("[data-close-note]");
  var closeButton = document.querySelector(".close-note");
  var lastFocusedElement = null;
  var closeTimer = null;
  var heartScene = document.getElementById("heart-scene");
  var heartLines = heartScene ? heartScene.querySelectorAll(".heart-line") : [];
  var finalSceneShown = false;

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
  }

  function openNote() {
    if (!overlay) return;
    lastFocusedElement = document.activeElement;
    window.clearTimeout(closeTimer);
    overlay.hidden = false;
    overlay.classList.remove("is-closing");
    document.body.classList.add("note-is-open");
    window.requestAnimationFrame(function () {
      if (closeButton) closeButton.focus();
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
  closeTargets.forEach(function (target) {
    target.addEventListener("click", closeNote);
  });
  document.addEventListener("keydown", handleKeydown);
}());