import { html, React, ReactDOM } from "./lib/react.js";
import { PORTFOLIO_DATA } from "./data/portfolioData.js";
import { BootSequence } from "./components/BootSequence.js";
import { Navbar } from "./components/Navbar.js";
import { Hero } from "./components/Hero.js";
import { About } from "./components/About.js";
import { Skills } from "./components/Skills.js";
import { Projects } from "./components/Projects.js";
import { Education } from "./components/Education.js";
import { CareerInterests } from "./components/CareerInterests.js";
import { Contact } from "./components/Contact.js";
import { JarvisAssistant } from "./components/JarvisAssistant.js";
import { Footer } from "./components/Footer.js";
import { AresParticleOverlay } from "./components/AresTransition.js";

function triggerSectionMaterialize(sectionEl) {
  if (!sectionEl) return;
  const items = sectionEl.querySelectorAll(".panel, .edu-stat, .skill-pill");
  items.forEach((el, idx) => {
    el.style.setProperty("--ares-delay", `${Math.min(idx * 75, 650)}ms`);
  });
  sectionEl.classList.remove("ares-materialize");
  // Force reflow so clicking a category replays the atomic assembly cleanly
  void sectionEl.offsetWidth;
  sectionEl.classList.add("is-visible", "ares-materialize");
}

function App() {
  const [activeId, setActiveId] = React.useState("home");
  const [bootDone, setBootDone] = React.useState(false);
  const [atomTrigger, setAtomTrigger] = React.useState(null);

  const handleCategoryActivate = React.useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      triggerSectionMaterialize(el);
      setAtomTrigger({ targetId: sectionId, ts: Date.now() });
    }, 180);
  }, []);

  React.useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.classList.contains("is-visible")) {
            triggerSectionMaterialize(entry.target);
            setAtomTrigger({ targetId: entry.target.id, ts: Date.now() });
          }
        });
      },
      { threshold: 0.12 }
    );

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id === "vision" ? "education" : entry.target.id;
            setActiveId(id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => {
      revealObserver.observe(sec);
      navObserver.observe(sec);
    });

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return html`
    <div className="app-shell">
      <div className="hud-scanline" aria-hidden="true"></div>
      <${AresParticleOverlay} trigger=${atomTrigger} />
      <${BootSequence} system=${PORTFOLIO_DATA.system} onComplete=${() => setBootDone(true)} />
      <${Navbar}
        system=${PORTFOLIO_DATA.system}
        navItems=${PORTFOLIO_DATA.navItems}
        activeId=${activeId}
        onNavigate=${handleCategoryActivate}
      />

      <main>
        <${Hero} system=${PORTFOLIO_DATA.system} hero=${PORTFOLIO_DATA.hero} contact=${PORTFOLIO_DATA.contact} />
        <${About} about=${PORTFOLIO_DATA.about} />
        <${Skills} skills=${PORTFOLIO_DATA.skills} />
        <${Projects} projects=${PORTFOLIO_DATA.projects} />
        <${Education} education=${PORTFOLIO_DATA.education} />
        <${CareerInterests}
          interests=${PORTFOLIO_DATA.careerInterests}
          objective=${PORTFOLIO_DATA.careerObjective}
        />
        <${Contact} contact=${PORTFOLIO_DATA.contact} />
      </main>

      <${JarvisAssistant}
        suggestions=${PORTFOLIO_DATA.jarvisSuggestions}
        bootDone=${bootDone}
        onNavigate=${handleCategoryActivate}
      />
      <${Footer} system=${PORTFOLIO_DATA.system} />
    </div>
  `;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
