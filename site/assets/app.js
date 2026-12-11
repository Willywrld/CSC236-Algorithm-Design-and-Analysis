// Small progressive enhancements. The site works without this file.
(function () {
  "use strict";

  // Mobile sidebar.
  var btn = document.getElementById("navbtn");
  var sidebar = document.getElementById("sidebar");
  if (btn && sidebar) {
    var backdrop = document.getElementById("nav-backdrop");
    function setNav(open) {
      document.body.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });
    sidebar.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setNav(false);
    });
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setNav(false);
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  // Collapse / expand every past-paper answer on the page.
  var toggle = document.getElementById("toggle-answers");
  if (toggle) {
    var answers = Array.prototype.slice.call(
      document.querySelectorAll("details.qa-answer")
    );
    toggle.addEventListener("click", function () {
      // Open every answer if any is closed; otherwise close them all.
      var anyClosed = answers.some(function (d) {
        return !d.open;
      });
      answers.forEach(function (d) {
        d.open = anyClosed;
      });
      toggle.textContent = anyClosed ? "Hide all answers" : "Reveal all answers";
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
