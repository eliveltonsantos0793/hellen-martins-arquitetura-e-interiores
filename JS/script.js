import { siteData } from "./data.js";
import { initNavigation } from "./navigation.js";
import { initResponsiveBehaviors } from "./responsive.js";
import { renderGallery } from "./gallery.js";
import { renderServices } from "./services.js";

function applyCentralData() {
  document.title = siteData.seo.title || siteData.identity.brandLabel;
  const description = document.querySelector('meta[name="description"]');
  if (description && siteData.seo.description) description.content = siteData.seo.description;

  const developer = siteData.developer;
  const credit = document.querySelector("#developer-credit");
  if (credit && developer.name && developer.cnpj && developer.website) {
    const link = document.createElement("a");
    link.href = developer.website;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Desenvolvido por " + developer.name;
    const registration = document.createElement("span");
    registration.textContent = " · CNPJ " + developer.cnpj;
    credit.replaceChildren(link, registration);
    credit.hidden = false;
  }
}

function initDialog() {
  const dialog = document.querySelector("#detail-dialog");
  if (!dialog) return;
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

function init() {
  applyCentralData();
  initNavigation();
  initResponsiveBehaviors();
  renderGallery(siteData.visualReferences, siteData.projects);
  renderServices(siteData.services);
  initDialog();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}