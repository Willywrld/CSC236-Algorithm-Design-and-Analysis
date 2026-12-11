// Small progressive enhancements. The site works without this file.
(function () {
  "use strict";

  // Mobile sidebar.
  var btn = document.getElementById("navbtn");
  var sidebar = document.getElementById("sidebar");
  if (btn && sidebar) {
    btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    sidebar.addEventListener("click", function (e) {
      if (e.target.tagName === "A") document.body.classList.remove("nav-open");
    });
  }

  // Collapse / expand every past-paper answer on the page.
  var toggle = document.getElementById("toggle-answers");
  if (toggle) {
    var answers = Array.prototype.slice.call(
      document.querySelectorAll("details.qa-answer")
    );
    var collapsed = false;
    toggle.addEventListener("click", function () {
      collapsed = !collapsed;
      answers.forEach(function (d) {
        d.open = !collapsed;
      });
      toggle.textContent = collapsed ? "Reveal all answers" : "Hide all answers";
    });
  }

  // Bring the current chapter into view in the sidebar, without moving the page.
  var current = document.querySelector(".nav-list a.active");
  if (current && sidebar) {
    var top = current.offsetTop - sidebar.offsetTop;
    if (top < sidebar.scrollTop || top + current.offsetHeight > sidebar.scrollTop + sidebar.clientHeight) {
      sidebar.scrollTop = Math.max(0, top - sidebar.clientHeight / 2);
    }
  }
})();
