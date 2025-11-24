// Gestion du menu mobile
const menuToggle = document.querySelector(".menu-toggle")
const navLinks = document.querySelector(".nav-links")
const navLinkItems = document.querySelectorAll(".nav-link")
const themeToggle = document.querySelector(".theme-toggle")

// Toggle menu mobile
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  navLinks.classList.toggle("active")
})

// Fermer le menu quand on clique sur un lien
navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    navLinks.classList.remove("active")
  })
})

// Navigation active scroll
function updateActiveLink() {
  const sections = document.querySelectorAll("section")
  const navItems = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navItems.forEach((item) => {
    item.classList.remove("active")
    if (item.getAttribute("href").slice(1) === current) {
      item.classList.add("active")
    }
  })
}

window.addEventListener("scroll", updateActiveLink)

// Gestion du mode sombre/clair
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")
const currentTheme = localStorage.getItem("theme") || (prefersDark.matches ? "dark" : "light")

document.documentElement.setAttribute("data-theme", currentTheme)

themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.getAttribute("data-theme")
  const newTheme = theme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
})

// Gestion du formulaire de contact
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  // Vous pouvez ici envoyer les données à un serveur ou utiliser Formspree
  console.log("Form submitted:", { name, email, message })

  // Afficher un message de succès
  alert("Merci pour votre message! Je vous répondrai bientôt.")
  contactForm.reset()
})

// Animation des barres de compétences au scroll
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".skill-progress")
      progressBars.forEach((bar) => {
        const width = bar.style.width
        bar.style.width = "0"
        setTimeout(() => {
          bar.style.width = width
        }, 100)
      })
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

const skillsSection = document.querySelector(".skills")
if (skillsSection) {
  observer.observe(skillsSection)
}

// Smooth scroll animation pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      const target = document.querySelector(href)
      const offsetTop = target.offsetTop - 70 // Hauteur de la navbar

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer pour les animations au scroll
const elements = document.querySelectorAll(".project-card, .skill-category, .social-link")

const elementObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
        elementObserver.unobserve(entry.target)
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  },
)

elements.forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "var(--transition)"
  elementObserver.observe(el)
})

// Project Data
const projects = [
  {
    id: 1,
    title: "Analyse Dashboard Monétaire",
    category: "Power BI",
    description: "Dashboard interactif pour le suivi d'opérations monétaires",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    tags: ["Power BI", "SQL", "Excel"],
    details: {
      overview:
        "Conception et implémentation d'un dashboard interactif permettant le suivi en temps réel des opérations monétaires pour une institution bancaire.",
      objectives: [
        "Centraliser les données monétaires dispersées",
        "Créer des visualisations exploitables",
        "Automatiser le reporting mensuel",
        "Réduire le temps d'analyse de 80%",
      ],
      technologies: ["Power BI", "SQL Server", "Excel VBA"],
      impact: "Réduction de 80% du temps d'analyse et augmentation de la détection d'anomalies de 45%",
      results: [
        "40+ indicateurs clés supervisés en temps réel",
        "Économies estimées : 20 000$ par année",
        "Adoption par 15+ utilisateurs finaux",
      ],
    },
  },
  {
    id: 2,
    title: "Analyse Prédictive de Défaillance de Prêts",
    category: "Python & Machine Learning",
    description: "Modèle ML pour prédire les défaillances de prêts",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    tags: ["Python", "ML", "Statistiques"],
    details: {
      overview:
        "Développement d'un modèle de machine learning pour prédire les risques de défaillance de prêts avec une précision de 87%.",
      objectives: [
        "Identifier les clients à risque",
        "Réduire les pertes sur prêts",
        "Améliorer la stratégie de prêt",
        "Analyser les facteurs de défaillance",
      ],
      technologies: ["Python", "Scikit-learn", "Pandas", "SQL"],
      impact: "Amélioration de 35% de la précision de prédiction vs ancien modèle",
      results: [
        "Précision du modèle : 87%",
        "Recall : 84%",
        "Économies potentielles : 50 000$ par année",
        "5000+ prêts analysés",
      ],
    },
  },
  {
    id: 3,
    title: "Tableau de Bord Financier Interactif",
    category: "Tableau",
    description: "Visualisation complète de la performance financière",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    tags: ["Tableau", "SQL", "Finance"],
    details: {
      overview: "Création d'un dashboard financier complet offrant une vue à 360° de la performance de l'entreprise.",
      objectives: [
        "Consolider les données financières",
        "Fournir des insights en temps réel",
        "Améliorer la prise de décision",
        "Automatiser les rapports mensuels",
      ],
      technologies: ["Tableau", "SQL", "Salesforce Data Cloud"],
      impact: "Réduction de 65% du temps de reporting et amélioration de 50% de la précision",
      results: [
        "30+ KPIs suivis",
        "Économies de 15 000$ annuelles",
        "15+ utilisateurs décisionnels",
        "Temps de reporting: 2h vs 6h avant",
      ],
    },
  },
  {
    id: 4,
    title: "Analyse de Segmentation Client",
    category: "Python & Statistics",
    description: "Segmentation avancée de la base clients",
    image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    tags: ["Python", "Analytics", "Clustering"],
    details: {
      overview: "Segmentation statistique de 50,000+ clients en utilisant des techniques avancées de clustering.",
      objectives: [
        "Identifier les groupes clients homogènes",
        "Optimiser les stratégies marketing",
        "Améliorer la rétention client",
        "Augmenter le ROI des campagnes",
      ],
      technologies: ["Python", "K-Means", "Pandas", "Matplotlib"],
      impact: "Augmentation de 28% du taux de conversion marketing",
      results: [
        "5 segments clients identifiés",
        "28% d'augmentation des conversions",
        "40% d'amélioration du ROI marketing",
        "Économies: 35 000$ par année",
      ],
    },
  },
  {
    id: 5,
    title: "Pipeline ETL Automatisé",
    category: "SQL & Python",
    description: "Système ETL pour l'intégration des données",
    image: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    tags: ["SQL", "Python", "ETL"],
    details: {
      overview:
        "Conception et implémentation d'un pipeline ETL automatisé traitant 10 millions+ d'enregistrements quotidiens.",
      objectives: [
        "Automatiser l'extraction des données",
        "Nettoyer et transformer les données",
        "Charger en entrepôt de données",
        "Réduire les erreurs manuelles à zéro",
      ],
      technologies: ["Python", "SQL", "Apache Airflow", "PostgreSQL"],
      impact: "Réduction de 90% des erreurs de données et économies de 25 000$",
      results: [
        "10M+ enregistrements traités/jour",
        "Précision des données: 99.9%",
        "Temps de traitement: 2h vs 8h avant",
        "Zéro erreurs manuelles",
      ],
    },
  },
  {
    id: 6,
    title: "Analyse des Tendances de Marché",
    category: "Exploratory Analysis",
    description: "Analyse exploratoire des tendances de marché",
    image: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
    tags: ["Analytics", "Python", "Visualization"],
    details: {
      overview: "Analyse complète des tendances de marché sur 5 années avec identification de patterns et prédictions.",
      objectives: [
        "Identifier les tendances long terme",
        "Prédire les futurs mouvements",
        "Analyser la concurrence",
        "Recommander des actions stratégiques",
      ],
      technologies: ["Python", "Time Series Analysis", "Tableau"],
      impact: "Identification de 5 opportunités stratégiques majeures",
      results: [
        "5 nouveaux marchés identifiés",
        "Croissance revenue projetée: 25%",
        "Réduction des risques: 40%",
        "ROI estimé: 200%",
      ],
    },
  },
]

function initializeProjects() {
  const projectsGrid = document.getElementById("projectsGrid")
  if (!projectsGrid) return

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
    <div class="project-card" data-project-id="${project.id}">
      <div class="project-image" style="background: ${project.image};"></div>
      <div class="project-content">
        <span class="project-category">${project.category}</span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">
          ${project.description}
        </p>
        <div class="project-tags">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <button class="btn-see-details" onclick="openProjectDetail(${project.id})">
          Voir les détails
          <span class="btn-icon">→</span>
        </button>
      </div>
    </div>
  `,
    )
    .join("")
}

function openProjectDetail(projectId) {
  const project = projects.find((p) => p.id === projectId)
  if (!project) return

  const modal = document.getElementById("projectModal")
  const detailContainer = document.getElementById("projectDetail")

  detailContainer.innerHTML = `
    <h2>${project.title}</h2>
    <div class="project-detail-image" style="background: ${project.image}; height: 300px; border-radius: 8px; margin-bottom: 1.5rem;"></div>

    <div class="project-detail-section">
      <h3>Vue d'ensemble</h3>
      <p>${project.details.overview}</p>
    </div>

    <div class="project-detail-section">
      <h3>Objectifs</h3>
      <ul>
        ${project.details.objectives.map((obj) => `<li>${obj}</li>`).join("")}
      </ul>
    </div>

    <div class="project-detail-section">
      <h3>Technologies utilisées</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${project.details.technologies
          .map(
            (tech) => `
          <span class="tag" style="background: rgba(59, 130, 246, 0.2); color: var(--accent);">${tech}</span>
        `,
          )
          .join("")}
      </div>
    </div>

    <div class="project-detail-section">
      <h3>Impact</h3>
      <p style="color: var(--accent); font-weight: 600; font-size: 1.1rem;">${project.details.impact}</p>
    </div>

    <div class="project-detail-section">
      <h3>Résultats clés</h3>
      <ul>
        ${project.details.results.map((result) => `<li>${result}</li>`).join("")}
      </ul>
    </div>
  `

  modal.classList.add("active")
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal")
  modal.classList.remove("active")
}

const modal = document.getElementById("projectModal")
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeProjectModal()
  }
})

document.querySelector(".modal-close").addEventListener("click", closeProjectModal)

document.addEventListener("DOMContentLoaded", () => {
  initializeProjects()
  console.log("Portfolio data analyst chargé avec succès! 📊")
})
