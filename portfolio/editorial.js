
const imageLinks = Array.from(document.querySelectorAll("a[data-lightbox]"));

if (imageLinks.length && typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const viewer = document.createElement("dialog");
  viewer.className = "image-viewer";
  viewer.setAttribute("aria-label", "Fullscreen image viewer");
  viewer.innerHTML = `
    <div class="image-viewer-bar">
      <p class="image-viewer-count" aria-live="polite"></p>
      <form method="dialog"><button autofocus>Close</button></form>
    </div>
    <figure>
      <img alt="" />
      <figcaption></figcaption>
    </figure>
    <div class="image-viewer-actions">
      <button type="button" data-step="-1">Previous</button>
      <button type="button" data-step="1">Next</button>
    </div>
  `;
  document.body.append(viewer);

  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  const count = viewer.querySelector(".image-viewer-count");
  const actions = viewer.querySelector(".image-viewer-actions");
  let group = [];
  let index = 0;

  function show() {
    const link = group[index];
    const description = link.querySelector("img").alt;
    image.src = link.href;
    image.alt = description;
    caption.textContent = description;
    count.textContent = `${index + 1} of ${group.length}`;
    actions.hidden = group.length < 2;
  }

  function step(delta) {
    index = (index + delta + group.length) % group.length;
    show();
  }

  for (const link of imageLinks) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      group = imageLinks.filter((item) => item.dataset.lightbox === link.dataset.lightbox);
      index = group.indexOf(link);
      show();
      viewer.showModal();
    });
  }

  actions.addEventListener("click", (event) => {
    if (event.target.dataset.step) step(Number(event.target.dataset.step));
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  });
}

const article = document.querySelector("main.article, main.reading-page, main.research-report");
if (article) {
  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  function updateProgress() {
    const page = article.getBoundingClientRect();
    const distance = page.height - window.innerHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, -page.top / distance)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  new ResizeObserver(updateProgress).observe(article);
  updateProgress();
}

const controls = document.querySelector("[data-project-filter]");
if (controls) {
  const select = controls.querySelector("select");
  const status = controls.querySelector("[role=status]");
  const projects = Array.from(document.querySelectorAll("[data-project-category]"));
  controls.hidden = false;

  function updateFilter() {
    let matches = 0;
    for (const project of projects) {
      project.hidden = select.value !== "all" && select.value !== project.dataset.projectCategory;
      if (!project.hidden) matches += 1;
    }
    status.textContent = matches + (matches === 1 ? " project" : " projects");
  }

  select.addEventListener("change", updateFilter);
  updateFilter();
}
