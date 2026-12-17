(() => {
  "use strict";
  const subjectSearch = document.getElementById("subject-search");
  const subjectGrid = document.getElementById("subject-grid");
  const subjectCards = [...document.querySelectorAll(".subject-card")];
  const subjectEmpty = document.getElementById("subject-empty");
  const subjectFilters = document.getElementById("subject-filters");
  let activeSubjectFilter = "all";

  function filterSubjects() {
    const term = (subjectSearch?.value || "").trim().toLowerCase();
    let visible = 0;
    subjectCards.forEach(card => {
      const matchesGroup = activeSubjectFilter === "all" || card.dataset.group === activeSubjectFilter;
      const matchesText = !term || card.textContent.toLowerCase().includes(term);
      const show = matchesGroup && matchesText;
      card.hidden = !show;
      if (show) visible++;
    });
    subjectEmpty.hidden = visible !== 0;
  }
  subjectSearch?.addEventListener("input", filterSubjects);
  subjectFilters?.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeSubjectFilter = button.dataset.filter;
    subjectFilters.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("selected", chip === button));
    filterSubjects();
  });

  const courseFilters = document.getElementById("course-filters");
  const courseCards = [...document.querySelectorAll(".course-card")];
  courseFilters?.addEventListener("click", event => {
    const button = event.target.closest("button[data-course]");
    if (!button) return;
    const level = button.dataset.course;
    courseFilters.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("selected", chip === button));
    courseCards.forEach(card => card.hidden = level !== "all" && card.dataset.level !== level);
  });

  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());
})();
