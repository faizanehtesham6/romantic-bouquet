(function () {
  "use strict";

  var overlay = document.getElementById("note-overlay");
  var trigger = document.querySelector(".note-trigger");
  var closeTargets = document.querySelectorAll("[data-close-note]");
  var closeButton = document.querySelector(".close-note");
  var lastFocusedElement = null;
  var closeTimer = null;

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
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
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