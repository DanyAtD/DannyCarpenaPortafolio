const translations = {
  es: {
    /* NAV */
    nav_home: "Inicio",
    nav_about: "Sobre mí",
    nav_services: "Servicios",
    nav_portfolio: "Portafolio",
    nav_contact: "Contacto",

    /* HOME */
    home_hello: "¡Hola!",
    home_name: "Soy Danny Carpena.",
    home_role: "Ingeniero de Software",

    /* ABOUT */
    about_title: "Sobre mí",
    about_who: "¿Quién soy?",
    about_heading: "Ingeniero de Software y Desarrollador Web",
    about_text:
      "Soy egresado de Diseño y Desarrollo Web y actualmente curso la carrera de Ingeniería de Software en la UTP. Me especializo en el desarrollo de sitios web adaptados a las necesidades del cliente, funcionales y responsivos, con un interés constante en aprender nuevas tecnologías y fortalecer mis habilidades como programador.",

    about_cv: "Descargar CV",

    /* SERVICES */
    services_title: "Servicios",
    services_subtitle: "Soluciones digitales que ofrezco",

    service_responsive: "Diseño Web Responsive",
    service_responsive_text:
      "Desarrollo sitios web adaptables a cualquier dispositivo, garantizando una experiencia óptima en computadoras, tablets y celulares.",

    service_design: "Diseño Creativo",
    service_design_text:
      "Diseños atractivos y modernos enfocados en la experiencia del usuario, reflejando la identidad digital de tu negocio.",

    service_development: "Desarrollo Web",
    service_development_text:
      "Creación de páginas web y sistemas utilizando tecnologías modernas como HTML, CSS, JavaScript, PHP y frameworks actuales.",

    service_social: "Integración con Redes Sociales",
    service_social_text:
      "Integración de plataformas sociales para fortalecer la presencia digital de tu marca y mejorar la interacción con los usuarios.",

    service_performance: "Optimización de Rendimiento",
    service_performance_text:
      "Optimización del rendimiento del sitio para mejorar la velocidad, retención de usuarios y tasas de conversión.",

    service_seo: "SEO",
    service_seo_text:
      "Optimización del sitio web mediante estrategias de posicionamiento en buscadores para aumentar visibilidad y generar leads.",

    /* PORTFOLIO */
    portfolio_title: "Portafolio",
    portfolio_subtitle: "Proyectos y trabajos realizados",

    /* STATS */
    stats_projects: "PROYECTOS DESARROLLADOS",
    stats_clients: "EMPRESAS COLABORADAS",
    stats_courses: "CERTIFICACIONES",

    /* CONTACT */
    contact_title: "Contacto",
    contact_subtitle:
      "Disponible para proyectos freelance y oportunidades laborales.<br>¡Conversemos!",

    contact_phone: "Teléfono",
    contact_mail: "Correo",
    contact_text: "Enviar mensaje",
    contact_follow: "Sígueme",

    /* FOOTER */
    footer_text: "© 2026 Danny Carpena. Todos los derechos reservados."
  },


  en: {
    /* NAV */
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",

    /* HOME */
    home_hello: "Hello!",
    home_name: "I'm Danny Carpena.",
    home_role: "Software Engineer",

    /* ABOUT */
    about_title: "About Me",
    about_who: "Who am I?",
    about_heading: "Software Engineer & Web Developer",
    about_text:
      "I am a graduate in Web Design and Development and currently studying Software Engineering at UTP. I specialize in building websites tailored to client needs, modern, functional, and responsive, with a constant interest in learning new technologies and improving my programming skills.",

    about_cv: "Download CV",

    /* SERVICES */
    services_title: "Services",
    services_subtitle: "Digital solutions I provide",

    service_responsive: "Responsive Web Design",
    service_responsive_text:
      "I develop websites that adapt seamlessly to any device, ensuring an optimal user experience across desktops, tablets, and mobile phones.",

    service_design: "Creative Design",
    service_design_text:
      "Attractive and modern designs focused on user experience, reflecting your brand’s digital identity.",

    service_development: "Web Development",
    service_development_text:
      "Development of websites and web systems using modern technologies such as HTML, CSS, JavaScript, PHP, and current frameworks.",

    service_social: "Social Media Integration",
    service_social_text:
      "Integration of social media platforms to strengthen your brand’s digital presence and user engagement.",

    service_performance: "Performance Optimization",
    service_performance_text:
      "Website performance optimization to improve speed, user retention, and conversion rates.",

    service_seo: "SEO",
    service_seo_text:
      "Website optimization through search engine strategies to increase visibility and generate leads.",

    /* PORTFOLIO */
    portfolio_title: "Portfolio",
    portfolio_subtitle: "Projects and work I've done",

    /* STATS */
    stats_projects: "PROJECTS COMPLETED",
    stats_clients: "COMPANIES WORKED WITH",
    stats_courses: "CERTIFICATIONS",

    /* CONTACT */
    contact_title: "Contact",
    contact_subtitle:
      "Available for freelance projects and job opportunities.<br>Let's get in touch!",

    contact_phone: "Phone",
    contact_mail: "Email",
    contact_text: "Send Message",
    contact_follow: "Follow Me",

    /* FOOTER */
    footer_text: "© 2026 Danny Carpena. All rights reserved."
  },
};

function setLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  localStorage.setItem("lang", lang);
}

document.querySelectorAll("[data-lang-btn]").forEach(btn => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.langBtn);
  });
});

// Inicializar el idioma al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "en";
  setLanguage(savedLang);
});