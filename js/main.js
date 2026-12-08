import { profile } from "./data/profile.js";
import { brand, navLinks } from "./data/navigation.js";
import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";

document.getElementById("navbar").innerHTML = renderNavbar(brand, navLinks);
document.getElementById("hero").innerHTML = renderHero(profile);

initNavbar();