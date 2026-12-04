export function renderGallery(references, projects = []) {
  const gallery = document.querySelector("#project-gallery");
  const dialog = document.querySelector("#detail-dialog");
  const content = document.querySelector("#dialog-content");
  if (!gallery || !dialog || !content) return;

  const entries = projects.length ? projects : references;
  if (!entries.length) {
    gallery.innerHTML = '<p class="empty-state">Os projetos serão apresentados após seleção e autorização de divulgação.</p>';
    return;
  }

  gallery.innerHTML = entries.map((entry, index) => {
    const label = projects.length ? entry.title : "Referência visual";
    const alt = projects.length ? (entry.imageAlt || entry.title) : "Imagem ilustrativa: " + entry.title;
    return '<article class="gallery-card"><button type="button" data-gallery-item="' + index + '" aria-label="Abrir ' + escapeHTML(label) + '"><img src="' + escapeHTML(entry.image) + '" alt="' + escapeHTML(alt) + '" loading="lazy"><span class="gallery-card__label"><span>' + escapeHTML(label) + '</span><span aria-hidden="true">↗</span></span></button></article>';
  }).join("");

  gallery.addEventListener("click", event => {
    const button = event.target.closest("[data-gallery-item]");
    if (!button) return;
    const entry = entries[Number(button.dataset.galleryItem)];
    if (!entry) return;
    const isProject = projects.length > 0;
    content.innerHTML = '<p class="eyebrow">' + (isProject ? "Projeto selecionado" : "Referência visual ilustrativa") + '</p><h2 id="dialog-title">' + escapeHTML(entry.title) + '</h2><img class="dialog-image" src="' + escapeHTML(entry.image) + '" alt="' + escapeHTML(isProject ? (entry.imageAlt || entry.title) : "Imagem ilustrativa: " + entry.title) + '"><p>' + escapeHTML(entry.description || "") + '</p>' + (isProject ? "" : '<p class="text-note">Esta imagem é apenas uma referência visual e não representa projeto executado por Hellen Martins.</p>');
    dialog.showModal();
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}