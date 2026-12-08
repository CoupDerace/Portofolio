import { profile } from "./data/profile.js";
import { about } from "./data/about.js";
import { brand, navLinks } from "./data/navigation.js";
import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";
import { renderAbout } from "./components/about.js";

document.getElementById("navbar").innerHTML = renderNavbar(brand, navLinks);
document.getElementById("hero").innerHTML = renderHero(profile);
document.getElementById("about").innerHTML = renderAbout(about);

initNavbar();