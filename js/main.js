(() => {
  const data = window.PORTFOLIO_DATA;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // View switching keeps navigation inside the single document.
  function showView(name) {
    $$(".view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
    $$(".nav-link").forEach(link => {
      const active = link.dataset.view === name;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", `#${name}`);
  }

  $$("[data-view]").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));

  // Mobile navigation.
  const menuToggle = $("#menu-toggle");
  const nav = $("#primary-nav");
  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  // Project cards and the master-detail panel are generated from data.js.
  const projectDetail = $("#project-detail");
  const projectNavigation = $("#project-detail-navigation");
  const projectOrder = [
    ...data.projects.filter(project => project.category === "professional"),
    ...data.projects.filter(project => project.category === "personal")
  ];
  let selectedProjectId = null;

  function renderProjects() {
    ["professional", "personal"].forEach(category => {
      const target = $(`#${category}-projects`);
      target.innerHTML = "";
      data.projects.filter(project => project.category === category).forEach(project => {
        const card = document.createElement("button");
        card.className = "project-card";
        card.type = "button";
        card.dataset.projectId = project.id;
        card.innerHTML = `<img src="${project.image}" alt=""><div class="project-card-copy"><span>${project.label} · ${project.year}</span><h3>${project.title}</h3></div>`;
        card.addEventListener("click", () => selectProject(project.id, false, true));
        target.append(card);
      });
    });
    if (data.projects.length) selectProject(data.projects[0].id);
  }

  function selectProject(id, scrollRail = false, revealDetail = false) {
    const project = data.projects.find(item => item.id === id);
    if (!project) return;
    selectedProjectId = id;
    $$(".project-card").forEach(card => card.classList.toggle("selected", card.dataset.projectId === id));
    if (scrollRail) {
      const card = $$(".project-card").find(item => item.dataset.projectId === id);
      if (card) {
        const rail = card.parentElement;
        const cardRect = card.getBoundingClientRect();
        const railRect = rail.getBoundingClientRect();
        const left = rail.scrollLeft + cardRect.left - railRect.left - (rail.clientWidth - card.clientWidth) / 2;
        rail.scrollTo({ left, behavior: "smooth" });
      }
    }
    const links = [
      project.youtube ? `<a class="text-link" href="${project.youtube}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>` : "",
      project.link ? `<a class="text-link" href="${project.link}" target="_blank" rel="noopener noreferrer">Check out ↗</a>` : ""
    ].filter(Boolean).join("");
    projectDetail.innerHTML = `<img src="${project.image}" alt="Preview image for ${project.title}"><div class="detail-copy"><p class="eyebrow">${project.label} / ${project.year}</p><h2>${project.title}</h2><p>${project.description}</p><div class="tag-list">${project.stack.map(tag => `<span class="tag">${tag}</span>`).join("")}</div><div class="detail-links">${links || '<span class="eyebrow">PROJECT LINKS TO BE ADDED</span>'}</div></div>`;
    if (revealDetail) projectDetail.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  $$("[data-project-step]", projectNavigation).forEach(button => {
    button.addEventListener("click", () => {
      const currentIndex = projectOrder.findIndex(item => item.id === selectedProjectId);
      if (currentIndex < 0 || !projectOrder.length) return;
      const direction = Number(button.dataset.projectStep);
      const nextIndex = (currentIndex + direction + projectOrder.length) % projectOrder.length;
      selectProject(projectOrder[nextIndex].id, true);
    });
  });

  // Skill categories remain editable as simple arrays in data.js.
  function renderSkills() {
    $("#skills-content").innerHTML = data.skills.map((section, index) => `
      <section class="skill-section">
        <div class="skill-section-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div>
        <div class="skill-cards">${section.items.map(item => `<span class="skill-chip">${item}</span>`).join("")}</div>
      </section>`).join("");
  }

  // Career milestones behave like tabs and update the detail panel.
  function renderCareer() {
    const track = $("#career-timeline");
    track.innerHTML = "";
    data.career.forEach((item, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "timeline-item";
      tab.setAttribute("role", "tab");
      tab.innerHTML = `<span class="timeline-dot"></span><span class="timeline-date">${item.date}</span><span class="timeline-title">${item.title}</span>`;
      tab.addEventListener("click", () => selectCareer(index));
      track.append(tab);
    });
    if (data.career.length) selectCareer(0);
  }

  function selectCareer(index) {
    const item = data.career[index];
    $$(".timeline-item").forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    $("#career-detail").innerHTML = `<div class="career-detail-copy"><p class="eyebrow">${item.date} / MILESTONE ${String(index + 1).padStart(2, "0")}</p><h2>${item.heading}</h2><p>${item.description}</p></div>`;
  }

  // Accessible image carousel with previous/next and direct dot navigation.
  let slideIndex = 0;
  let slideRequest = 0;
  function renderSlide() {
    const request = ++slideRequest;
    const slide = data.slides[slideIndex];
    const image = new Image();
    image.onload = () => {
      if (request !== slideRequest) return;
      const currentImage = $("#about-slide-image");
      currentImage.src = slide.image;
      currentImage.alt = slide.alt;
      $("#slide-caption").textContent = slide.caption;
      $("#slide-count").textContent = `${String(slideIndex + 1).padStart(2, "0")} / ${String(data.slides.length).padStart(2, "0")}`;
      $("#slide-dots").innerHTML = data.slides.map((_, index) => `<button class="slide-dot ${index === slideIndex ? "active" : ""}" aria-label="Show photo ${index + 1}" aria-current="${index === slideIndex ? "true" : "false"}"></button>`).join("");
      $$(".slide-dot").forEach((dot, index) => dot.addEventListener("click", () => { slideIndex = index; renderSlide(); }));
    };
    image.onerror = () => {
      if (request === slideRequest) console.error(`Unable to load slideshow image: ${slide.image}`);
    };
    image.src = slide.image;
  }
  $("#slide-prev").addEventListener("click", () => { slideIndex = (slideIndex - 1 + data.slides.length) % data.slides.length; renderSlide(); });
  $("#slide-next").addEventListener("click", () => { slideIndex = (slideIndex + 1) % data.slides.length; renderSlide(); });

  // Contact dialog works with native dialog support; backdrop click closes it.
  const dialog = $("#contact-dialog");
  const backdrop = $("#dialog-backdrop");
  function openContact() { dialog.showModal(); backdrop.classList.add("visible"); }
  function closeContact() { dialog.close(); backdrop.classList.remove("visible"); }
  $$("[data-contact]").forEach(button => button.addEventListener("click", openContact));
  dialog.addEventListener("close", () => backdrop.classList.remove("visible"));
  backdrop.addEventListener("click", closeContact);
  document.addEventListener("keydown", event => { if (event.key === "Escape" && dialog.open) closeContact(); });

  $("#year").textContent = new Date().getFullYear();
  renderProjects();
  renderSkills();
  renderCareer();
  renderSlide();

  const initialView = location.hash.replace("#", "");
  if (["home", "projects", "skills", "career", "about"].includes(initialView)) showView(initialView);
})();
