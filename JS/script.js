import { siteData } from "./data.js";
import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initResponsiveBehaviors } from "./responsive.js";
import { renderGallery } from "./gallery.js";
import { renderServices } from "./services.js";

function applyCentralData() {
  const identity = siteData.identity;
  const brandLabel = identity.officialName + " — " + identity.professionalLabel;
  document.title = brandLabel;

  const description = document.querySelector('meta[name="description"]');
  if (description && siteData.seo.description) description.content = siteData.seo.description;

  const words = identity.officialName.trim().split(/\s+/);
  const firstName = words.shift() || identity.officialName;
  const remainingName = words.join(" ");
  document.querySelectorAll("[data-brand-name]").forEach(element => { element.textContent = identity.officialName; });
  document.querySelectorAll("[data-brand-first]").forEach(element => { element.textContent = firstName; });
  document.querySelectorAll("[data-brand-rest]").forEach(element => { element.textContent = remainingName; });
  document.querySelectorAll("[data-brand-label]").forEach(element => { element.textContent = brandLabel; });
  document.querySelectorAll("[data-professional-label]").forEach(element => { element.textContent = identity.professionalLabel; });
  document.querySelectorAll("[data-brand-monogram]").forEach(element => {
    element.textContent = identity.officialName.trim().split(/\s+/).map(part => part[0]).join("").slice(0, 2).toLowerCase();
  });

  const mapsLink = document.querySelector("[data-location-link]");
  if (mapsLink && siteData.location.mapsUrl) mapsLink.href = siteData.location.mapsUrl;

  const channels = document.querySelector("#contact-channels");
  const pending = document.querySelector("#contact-pending");
  if (channels) {
    const entries = [];
    if (siteData.contact.whatsapp) {
      const number = siteData.contact.whatsapp.replace(/\D/g, "");
      if (number) {
        const message = siteData.contact.whatsappMessage ? "?text=" + encodeURIComponent(siteData.contact.whatsappMessage) : "";
        entries.push({ label: "WhatsApp", href: "https://wa.me/" + number + message });
      }
    }
    if (siteData.contact.phone) entries.push({ label: "Telefone", href: "tel:" + siteData.contact.phone.replace(/[^+\d]/g, "") });
    if (siteData.contact.email) entries.push({ label: "E-mail", href: "mailto:" + siteData.contact.email });
    entries.forEach(entry => {
      if (siteData.contact.isExample) {
        const sample = document.createElement("span");
        sample.className = "contact-example";
        sample.textContent = entry.label + " (exemplo): " + (entry.label === "WhatsApp" ? siteData.contact.whatsapp : entry.label === "Telefone" ? siteData.contact.phone : siteData.contact.email);
        channels.append(sample);
        return;
      }
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = entry.href;
      link.textContent = entry.label;
      if (entry.href.startsWith("https://")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      channels.append(link);
    });
    if (entries.length) {
      channels.hidden = false;
      if (pending) pending.hidden = true;
    }
  }

  const cnpj = document.querySelector("#client-cnpj");
  if (cnpj && siteData.identity.cnpj) { cnpj.textContent = "CNPJ (exemplo): " + siteData.identity.cnpj; cnpj.hidden = false; }

  const developer = siteData.developer;
  const credit = document.querySelector("#developer-credit");
  if (credit && developer.name && developer.website) {
    const link = document.createElement("a");
    link.href = developer.website;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Desenvolvido por " + developer.name;
    credit.append(link);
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
  document.documentElement.classList.add("js-enabled");
  applyCentralData();
  initTheme();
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