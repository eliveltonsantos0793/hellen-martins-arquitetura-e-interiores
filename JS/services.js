export function renderServices(services) {
  const container = document.querySelector("#services-list");
  const dialog = document.querySelector("#detail-dialog");
  const content = document.querySelector("#dialog-content");
  if (!container) return;
  const approved = services.filter(service => service.status === "approved" || service.status === "example");
  if (!approved.length) {
    container.innerHTML = '<p class="empty-state">As áreas de atuação estão em fase de confirmação. Nenhum serviço será divulgado antes da validação.</p>';
    return;
  }
  container.innerHTML = (approved.some(service => service.status === "example") ? '<p class="service-example-label">Sugestões demonstrativas — confirmar serviços com a empresa cliente</p>' : "") + approved.map((service, index) =>
    '<article class="service-item"><span class="service-item__number">0' + (index + 1) + '</span><h3>' + escapeHTML(service.title) + '</h3><p>' + escapeHTML(service.summary || "") + '</p><button type="button" data-service-item="' + index + '" aria-label="Mais informações sobre ' + escapeHTML(service.title) + '">↗</button></article>'
  ).join("");

  container.addEventListener("click", event => {
    const button = event.target.closest("[data-service-item]");
    if (!button || !dialog || !content) return;
    const service = approved[Number(button.dataset.serviceItem)];
    if (!service) return;
    content.innerHTML = '<p class="eyebrow">Serviços</p><h2 id="dialog-title">' + escapeHTML(service.title) + '</h2><p>' + escapeHTML(service.description || service.summary || "") + '</p>';
    dialog.showModal();
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}