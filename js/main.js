import { profile } from "./data/profile.js";
import { about } from "./data/about.js";
import { services } from "./data/services.js";
import { skills } from "./data/skills.js";
import { projects } from "./data/projects.js";
import { experience } from "./data/experience.js";
import { certificates } from "./data/certificates.js";
import { contact } from "./data/contact.js";
import { brand, navLinks } from "./data/navigation.js";

import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";
import { renderAbout } from "./components/about.js";
import { renderServices } from "./components/services.js";
import { renderSkills } from "./components/skills.js";
import { renderProjects } from "./components/projects.js";
import { renderExperience } from "./components/experience.js";
import { renderCertificates } from "./components/certificates.js";
import { renderContact } from "./components/contact.js";
import { renderFooter } from "./components/footer.js";

import { initContactForm } from "./services/contactForm.js";
import { initLightbox } from "./services/lightbox.js";
import { initReveal } from "./services/reveal.js";
import { initScrollEffects } from "./services/scrollEffects.js";
import { initPhotoSlider } from "./services/photoSlider.js";
import { initWorldMap } from "./services/worldMap.js";
import { initProjectModal } from "./services/projectModal.js";

const mount = (id, html) => {
  document.getElementById(id).innerHTML = html;
};

mount("navbar", renderNavbar(brand, navLinks));
mount("hero", renderHero(profile));
mount("about", renderAbout(about));
mount("services", renderServices(services));
mount("skills", renderSkills(skills));
mount("projects", renderProjects(projects));
mount("experience", renderExperience(experience));
mount("certificates", renderCertificates(certificates));
mount("contact", renderContact(contact));
mount("footer", renderFooter(brand, navLinks, services, profile));

initNavbar();
initContactForm(contact.email);
initLightbox();
initReveal();
initScrollEffects();
initPhotoSlider(profile.photoInterval);
initWorldMap();
initProjectModal(projects.items);
