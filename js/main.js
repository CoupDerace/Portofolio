import { profile } from "./data/profile.js";
import { about } from "./data/about.js";
import { services } from "./data/services.js";
import { skills } from "./data/skills.js";
import { brand, navLinks } from "./data/navigation.js";

import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";
import { renderAbout } from "./components/about.js";
import { renderServices } from "./components/services.js";
import { renderSkills } from "./components/skills.js";

const mount = (id, html) => {
  document.getElementById(id).innerHTML = html;
};

mount("navbar", renderNavbar(brand, navLinks));
mount("hero", renderHero(profile));
mount("about", renderAbout(about));
mount("services", renderServices(services));
mount("skills", renderSkills(skills));

initNavbar();
