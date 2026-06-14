import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Navbar from "../components/Navbar/Navbar";
import MobileMenu from "../components/MobileMenu/MobileMenu";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Services from "../components/Services/Services";
import Projects from "../components/Projects/Projects";
import Education from "../components/Education/Education";
import Certificates from "../components/Certificates/Certificates";
import Resume from "../components/Resume/Resume";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import { NAV_LINKS } from "../data/navLinks";
import { SKILLS } from "../data/skills";
import { SERVICES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { EDUCATION } from "../data/education";
import { CERTS } from "../data/certificates";
import "../styles/global.css";

function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [typed, setTyped] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const roles = useMemo(() => ["Web Developer", "Mobile App Developer", "Software Engineer", "UI/UX Enthusiast"], []);
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const role = roles[roleRef.current];
      if (!deletingRef.current) {
        if (charRef.current < role.length) {
          charRef.current += 1;
          setTyped(role.slice(0, charRef.current));
        } else {
          setTimeout(() => {
            deletingRef.current = true;
          }, 1500);
        }
      } else {
        if (charRef.current > 0) {
          charRef.current -= 1;
          setTyped(role.slice(0, charRef.current));
        } else {
          deletingRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
    }, 80);

    return () => clearInterval(timer);
  }, [roles]);

  const filteredProjects = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.tag === filter)),
    [filter]
  );

  const scrollToSection = useCallback((section) => {
    setActive(section);
    setMenuOpen(false);
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setFormSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      window.setTimeout(() => setFormSent(false), 4000);
    },
    []
  );

  const handleFormChange = useCallback((field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  }, []);

  return (
    <div className="page-shell">
      <Navbar
        links={NAV_LINKS}
        activeItem={active}
        onNavigate={scrollToSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((current) => !current)}
      />
      {menuOpen && <MobileMenu links={NAV_LINKS} activeItem={active} onNavigate={scrollToSection} onClose={() => setMenuOpen(false)} />}
      <main>
        <Hero typed={typed} onNavigate={scrollToSection} />
        <About onNavigate={scrollToSection} />
        <Skills skills={SKILLS} />
        <Services services={SERVICES} />
        <Projects projects={filteredProjects} filter={filter} onFilterChange={setFilter} />
        <Education items={EDUCATION} />
        <Certificates items={CERTS} />
        <Resume />
        <Contact formData={formData} formSent={formSent} onChange={handleFormChange} onSubmit={handleSubmit} />
      </main>
      <Footer links={NAV_LINKS} onNavigate={scrollToSection} />
    </div>
  );
}

export default Portfolio;
