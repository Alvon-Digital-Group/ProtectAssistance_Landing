import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import logo from "../image/logoProtectAssistance.jpg";
import appMobileImg from "../image/app_mobile.jpeg";
import { featureCatalog, featureMap } from "./data/features";

const reasons = [
  {
    title: "Alerte anti-enlèvement",
    text: "Un système d’alerte dédié pour réagir rapidement en cas de risque d’enlèvement.",
    icon: "🛡️",
    tag: "Alerte prioritaire",
  },
  {
    title: "Sécurité à la personne",
    text: "Une protection quotidienne pensée pour rassurer et assister la personne en situation de danger.",
    icon: "🧭",
    tag: "Protection humaine",
  },
  {
    title: "Personnes âgées vivant seules",
    text: "Un accompagnement discret et fiable pour réagir dès qu’une situation devient dangereuse.",
    icon: "👵",
    tag: "Assistance senior",
  },
  {
    title: "Sécurité personnelle",
    text: "Une protection pensée pour les situations d’urgence, du simple incident à l’urgence critique.",
    icon: "⚡",
    tag: "Réactivité",
  },
];

const workflow = [
  {
    icon: "bi-hand-index-thumb-fill",
    badge: "En un geste",
    title: "Je l’active en un instant",
    description:
      "Un simple appui suffit pour envoyer un signal de secours, sans chercher longtemps ni paniquer.",
    accent: "accent-red",
  },
  {
    icon: "bi-shield-fill-check",
    badge: "Avec calme",
    title: "Le système se met en mouvement",
    description:
      "La plateforme rassemble position, contacts et contexte pour aider immédiatement, sans complication.",
    accent: "accent-blue",
  },
  {
    icon: "bi-people-fill",
    badge: "Avec vous",
    title: "Les proches sont prévenus",
    description:
      "Les personnes concernées reçoivent une aide claire et rassurante, au bon moment.",
    accent: "accent-gold",
  },
];

const securityPillars = [
  "JWT authentication",
  "APIs protégées",
  "Permissions basées sur les rôles",
  "Mots de passe hashés",
  "Validation robuste",
  "Infrastructure cloud sécurisée",
];

const plans = [
  {
    name: "Essai gratuit",
    price: "0€ pendant 7 jours",
    description:
      "Testez Protect Assistance gratuitement pendant 7 jours avant de choisir un forfait.",
    features: [
      "Accès complet aux fonctionnalités",
      "Aucun engagement pendant l'essai",
      "Choix du forfait à la fin de l'essai",
    ],
    featured: false,
  },
  {
    name: "À la carte",
    price: "7€ / bouton (par fonction)",
    description:
      "Idéal pour activer uniquement les fonctions dont vous avez besoin.",
    features: [
      "Paiement par fonction activée",
      "Activation flexible des boutons",
      "Sans engagement",
    ],
    featured: false,
  },

  {
    name: "Essentiel",
    price: "19€ / mois",
    description:
      "Pour une protection de base avec alertes prioritaires et suivi simple.",
    features: [
      "Alerte personnalisée",
      "Contacts de confiance",
      "Suivi de position",
    ],
    featured: false,
  },
  {
    name: "Premium",
    price: "39€ / mois",
    description:
      "La solution complète pour une sécurité renforcée au quotidien.",
    features: [
      "Tout du plan Essentiel",
      "Capture audio/vidéo",
      "Détection avancée",
    ],
    featured: true,
  },
  {
    name: "Pack Famille",
    price: "30€ / mois (3 pers.)",
    description:
      "30 €/mois pour 3 personnes, puis 12 €/mois par personne supplémentaire, jusqu'à 5 personnes.",
    features: [
      "De 3 à 5 personnes",
      "Gestion des profils famille",
      "Alertes partagées en temps réel",
    ],
    featured: false,
  },
];

const alertModes = [
  {
    title: "Phrase secrète",
    text: "Un mot-clé discret pour envoyer une alerte sans attirer l’attention en situation sensible.",
    icon: "bi-chat-left-quote-fill",
  },
  {
    title: "Secouement du téléphone",
    text: "Un geste rapide pour déclencher l’alerte quand vous ne pouvez pas naviguer dans l’application.",
    icon: "bi-phone-vibrate-fill",
  },
  {
    title: "Jet du téléphone",
    text: "Détection d’un mouvement violent pour lancer automatiquement une procédure d’assistance.",
    icon: "bi-exclamation-triangle-fill",
  },
  {
    title: "Bouton SOS",
    text: "Un accès immédiat à l’alerte principale avec partage de position et notification des proches.",
    icon: "bi-bell-fill",
  },
];

const faqItems = [
  {
    question: "Comment fonctionne un SOS ?",
    answer:
      "Un simple geste dans l’application déclenche une alerte sécurisée, enregistre la position et notifie immédiatement les contacts prioritaires.",
  },
  {
    question: "Qui reçoit les notifications ?",
    answer:
      "Les proches désignés par l’utilisateur reçoivent des notifications en temps réel ainsi qu’un accès à l’historique de l’alerte.",
  },
  {
    question: "Est-ce que mes données sont sécurisées ?",
    answer:
      "Oui. Protect Assistance s’appuie sur l’authentification JWT, des APIs protégées, des mots de passe chiffrés, un serveur sécurisé et un stockage cloud contrôlé.",
  },
  {
    question: "Peut-on ajouter plusieurs membres de la famille ?",
    answer:
      "Oui. La plateforme permet de lier plusieurs personnes et de gérer les permissions selon le rôle de chaque membre.",
  },
  {
    question: "L’application fonctionne-t-elle hors ligne ?",
    answer:
      "La détection et l’envoi de certaines alertes restent possibles lorsque la connexion réseau est faible, avec synchronisation dès que la connexion revient.",
  },
];

const CONTACT_MAILTO =
  "mailto:serviceclient@protectassistance-app.fr?subject=Demande%20Protect%20Assistance";
const STORAGE_KEY = "protect-assistance-maintenance-mode";
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "admin-2026";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

function readMaintenanceModeLocal() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "true";
  } catch {
    return false;
  }
}

function writeMaintenanceModeLocal(nextValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Boolean(nextValue)));
  } catch {
    // Ignored: browser storage may be unavailable.
  }
}

async function readMaintenanceMode() {
  if (!supabase) {
    return readMaintenanceModeLocal();
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("maintenance_mode")
    .eq("id", "app")
    .maybeSingle();

  if (error || !data) {
    return readMaintenanceModeLocal();
  }

  return Boolean(data.maintenance_mode);
}

async function writeMaintenanceMode(nextValue) {
  if (!supabase) {
    writeMaintenanceModeLocal(nextValue);
    return;
  }

  const { error } = await supabase.from("site_settings").upsert(
    {
      id: "app",
      maintenance_mode: Boolean(nextValue),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (error) {
    writeMaintenanceModeLocal(nextValue);
  }
}

function MaintenancePage() {
  return (
    <div className="maintenance-page">
      <div className="maintenance-card">
        <img
          src={logo}
          alt="Logo Protect Assistance"
          className="maintenance-logo"
        />
        <p className="eyebrow maintenance-eyebrow">Site en maintenance</p>
        <h1>Nous revenons très vite.</h1>
        <p className="maintenance-copy">
          Protect Assistance est actuellement en cours de mise à jour pour
          améliorer la sécurité, la qualité de l’expérience et la préparation du
          lancement officiel.
        </p>
        <div className="maintenance-actions">
          <a
            href={CONTACT_MAILTO}
            className="btn btn-primary"
            onClick={(event) => openMailClient(event)}
          >
            Nous contacter
          </a>
        </div>
        <p className="maintenance-meta">Merci pour votre patience.</p>
      </div>
    </div>
  );
}

function openMailClient(event) {
  if (event) {
    event.preventDefault();
  }

  try {
    const link = document.createElement("a");
    link.href = CONTACT_MAILTO;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch {
    window.location.href = CONTACT_MAILTO;
  }
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-copy">{text}</p>
    </div>
  );
}

function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const securityRef = useRef(null);
  const workflowRef = useRef(null);
  const firstRowPlans = plans.slice(0, 3);
  const secondRowPlans = plans.slice(3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-security");
          observer.disconnect();
        }
      },
      {
        threshold: 0.4,
      },
    );

    if (securityRef.current) {
      observer.observe(securityRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      },
    );

    if (workflowRef.current) {
      observer.observe(workflowRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navigateToSection = (id) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <nav className="navbar container">
          <Link to="/" className="brand">
            <img
              src={logo}
              alt="Logo Protect Assistance"
              className="logo-img"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div>
              <h1>Protect Assistance</h1>
              <p>Sécurité personnelle intelligente</p>
            </div>
          </Link>

          <button
            type="button"
            className="navbar-toggle"
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <i className={`bi ${isMenuOpen ? "bi-x-lg" : "bi-list"}`} />
          </button>

          <div className={`nav-links${isMenuOpen ? " open" : ""}`}>
            <button
              type="button"
              onClick={() => navigateToSection("fonctionnalites")}
            >
              Fonctionnalités
            </button>
            <button type="button" onClick={() => navigateToSection("tarifs")}>
              Tarifs
            </button>
            <button type="button" onClick={() => navigateToSection("pourquoi")}>
              Pourquoi
            </button>
            <button type="button" onClick={() => navigateToSection("contact")}>
              Contact
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="container hero-shell">
            <div className="hero-copy">
              <p className="hero-badge">
                Protection intelligente • Réactivité immédiate
              </p>
              <h2>
                Le but de Protect Assistance : alerter vite pour protéger un
                proche.
              </h2>
              <p className="hero-description">
                En cas de danger, l’alerte peut être déclenchée par phrase
                secrète, secouement, jet du téléphone ou bouton SOS. Les proches
                sont prévenus immédiatement avec la position GPS en temps réel.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => scrollToSection("alertes")}
                  style={{ cursor: "pointer" }}
                >
                  Voir les types d’alerte
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => scrollToSection("tarifs")}
                  style={{ cursor: "pointer" }}
                >
                  Voir les tarifs
                </button>
              </div>
              <div className="hero-highlights">
                <span>Phrase secrète</span>
                <span>Secouement</span>
                <span>Jet du téléphone</span>
                <span>SOS instantané</span>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen hero-mockup-screen">
                  <div className="screen-top">
                    <span className="chip">SOS actif</span>
                    <span className="signal-dot" />
                  </div>
                  <div className="screen-card main-card">
                    <p>État de sécurité</p>
                    <h3>Tout va bien</h3>
                    <div className="mini-bars">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <div className="screen-card">
                    <p>Dernière alerte</p>
                    <strong>12:43 • Localisation partagée</strong>
                  </div>
                  <div className="screen-card">
                    <p>Contacts</p>
                    <strong>M. Dupont • Famille</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="fonctionnalites" className="section section-surface">
          <div className="container">
            <SectionTitle
              eyebrow="Fonctionnalités"
              title="9 fonctionnalités clés pour protéger en temps réel"
              text="Chaque carte ouvre une page dédiée pour comprendre le scénario, le déclenchement et la valeur de la fonctionnalité."
            />
            <div className="feature-grid">
              {featureCatalog.map((feature) => (
                <Link
                  to={`/fonctionnalites/${feature.slug}`}
                  className="feature-card-link"
                  key={feature.slug}
                >
                  <article className="feature-card">
                    <img
                      src={feature.image}
                      alt={`Capture ${feature.title}`}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                    <div className="feature-overlay">
                      <span className="feature-icon-chip">
                        <i
                          className={`bi ${feature.icon}`}
                          aria-hidden="true"
                        />
                        {feature.title}
                      </span>
                      <h3>{feature.title}</h3>
                      <p>{feature.shortDescription}</p>
                      <span className="feature-card-cta">
                        Voir la fonctionnalité
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="tarifs" className="section section-surface">
          <div className="container">
            <SectionTitle
              eyebrow="Abonnements"
              title="Des offres simples pour une protection de qualité"
              text="La solution grandit avec les besoins de chaque utilisateur ou de chaque structure."
            />
            <div className="pricing-grid pricing-grid-top">
              {firstRowPlans.map((plan) => (
                <article
                  className={`pricing-card${plan.featured ? " featured" : ""}`}
                  key={plan.name}
                >
                  {plan.featured && (
                    <span className="pricing-badge">Le plus populaire</span>
                  )}
                  <h3>{plan.name}</h3>
                  <p className="price">{plan.price}</p>
                  <p className="plan-description">{plan.description}</p>
                  <ul>
                    {plan.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="btn btn-primary"
                    style={{ cursor: "pointer" }}
                  >
                    Nous contacter
                  </button>
                </article>
              ))}
            </div>
            <div className="pricing-grid pricing-grid-bottom">
              {secondRowPlans.map((plan) => (
                <article
                  className={`pricing-card${plan.featured ? " featured" : ""}`}
                  key={plan.name}
                >
                  {plan.featured && (
                    <span className="pricing-badge">Le plus populaire</span>
                  )}
                  <h3>{plan.name}</h3>
                  <p className="price">{plan.price}</p>
                  <p className="plan-description">{plan.description}</p>
                  <ul>
                    {plan.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="btn btn-primary"
                    style={{ cursor: "pointer" }}
                  >
                    Nous contacter
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pourquoi" className="section">
          <div className="container">
            <div className="premium-story-shell">
              <div className="story-panel">
                <SectionTitle
                  eyebrow="Pourquoi Protect Assistance"
                  title="Une réponse moderne à l’urgence réelle"
                  text="Le produit a été pensé pour les personnes qui ont besoin d’un soutien instantané, sans complication et sans délai."
                />
                <div className="reason-grid premium-reasons">
                  {reasons.map((reason) => (
                    <article className="reason-card" key={reason.title}>
                      <div className="reason-icon" aria-hidden="true">
                        {reason.icon}
                      </div>
                      <div>
                        <span className="reason-tag">{reason.tag}</span>
                        <h3>{reason.title}</h3>
                        <p>{reason.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="story-panel about-panel">
                <div className="about-card premium-about">
                  <div>
                    <SectionTitle
                      eyebrow="À propos"
                      title="Notre mission : protéger sans compliquer"
                      text="Protect Assistance veut offrir une protection discrète, fiable et rapide à ceux qui ont besoin d’un soutien en cas d’urgence."
                    />
                    <p className="about-intro">
                      Chaque interaction a été pensée pour simplifier chaque
                      démarche, donner confiance et permettre une réaction
                      rapide dans les moments critiques.
                    </p>
                    <div className="about-pill-list">
                      <span>Réactivité immédiate</span>
                      <span>Protection discrète</span>
                      <span>Confiance renforcée</span>
                    </div>
                  </div>

                  <div className="about-visual">
                    <div className="about-stat-stack">
                      <div className="about-stat-chip">
                        <strong>24/7</strong>
                        <span>réactivité</span>
                      </div>
                      <div className="about-stat-chip">
                        <strong>100%</strong>
                        <span>sécurisé</span>
                      </div>
                      <div className="about-stat-chip">
                        <strong>1</strong>
                        <span>application</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-surface">
          <SectionTitle
            eyebrow="Sécurité"
            title="Une protection robuste, pensée pour l’urgence"
            text="Protect Assistance allie une architecture fiable, des mécanismes
          d’authentification solides et une expérience sécurisée, pour
          agir vite sans compromettre la sécurité."
          />

          <div ref={securityRef} className="container security-revamp">
            <div className="security-hero-card">
              <div className="security-metrics">
                <div>
                  <strong className="security-number">24/7</strong>
                  <span>Réactivité</span>
                </div>

                <div>
                  <strong className="security-number">100%</strong>
                  <span>Confiance</span>
                </div>

                <div>
                  <strong className="security-number">0</strong>
                  <span>Compromis</span>
                </div>
              </div>

              <div className="security-stack">
                {securityPillars.map((item, index) => (
                  <div className="security-pill-card" key={item}>
                    <span className="security-index">0{index + 1}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="telechargement" className="section container">
          <div className="split-grid">
            <div>
              <SectionTitle
                eyebrow="Application mobile"
                title="Une expérience mobile élégante et utile"
                text="L'application mobile a été pensé pour rester simple, instinctif et rassurant dans les moments critiques."
              />
              <div className="feature-list">
                <div>
                  <strong>Utilisateur protégé</strong>
                  <p>
                    Profil, santé, contacts d’urgence et historique des alertes.
                  </p>
                </div>
                <div>
                  <strong>Membre de la famille</strong>
                  <p>
                    Visualisation des alertes et suivi de la position partagée.
                  </p>
                </div>
                <div>
                  <strong>Alertes en direct</strong>
                  <p>
                    GPS, notifications et zones de sécurité en une seule
                    solution.
                  </p>
                </div>
              </div>
            </div>
            <div className="mockup-stage">
              <div className="download-qr-card">
                <div
                  className="app-preview"
                  aria-label="Capture de l'application mobile"
                >
                  <img
                    src={appMobileImg}
                    alt="Capture de l'application mobile Protect Assistance"
                    className="app-preview-image"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
                <p className="qr-caption">
                  Disponible prochainement sur Google Play
                </p>
                {/* <a
                  href="mailto:serviceclient@protectassistance-app.fr?subject=Demande%20Protect%20Assistance"
                  className="btn btn-primary"
                  onClick={(event) => openMailClient(event)}
                >
                  Télécharger l’application
                </a> */}
              </div>
            </div>
          </div>
        </section>
        <section className="section workflow-section">
          <div className="container">
            <div ref={workflowRef} className="workflow-shell">
              <div className="workflow-grid">
                <div className="workflow-story-card">
                  <div className="workflow-intro-copy">
                    <p className="eyebrow">Comment ça marche</p>
                    <h2 className="workflow-title">
                      Une protection simple, humaine et prête à agir
                    </h2>
                    <p className="workflow-description">
                      Quand l’urgence se présente, l’expérience se simplifie
                      pour guider chaque étape avec calme, clarté et présence.
                    </p>
                  </div>

                  <div className="workflow-timeline compact-timeline">
                    {workflow.map((step, index) => (
                      <article
                        className={`workflow-step-card ${index === 1 ? "is-active" : ""}`}
                        key={step.title}
                      >
                        <div className="workflow-step-marker">
                          <div className={`workflow-icon-wrap ${step.accent}`}>
                            <i className={`bi ${step.icon}`} />
                          </div>
                          <span className="workflow-step-badge">
                            {step.badge}
                          </span>
                        </div>
                        <div className="workflow-step-content">
                          <h3>{step.title}</h3>
                          <p>{step.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="workflow-visual-card">
                  <div className="workflow-orb orb-one" />
                  <div className="workflow-orb orb-two" />
                  <div className="workflow-visual-pill">
                    <i className="bi bi-heart-fill" />
                    <span>Un accompagnement rassurant</span>
                  </div>
                  <div className="workflow-support-stack">
                    <div className="support-bubble">
                      <strong>1</strong>
                      <span>Je clique</span>
                    </div>
                    <div className="support-bubble">
                      <strong>2</strong>
                      <span>Le système agit</span>
                    </div>
                    <div className="support-bubble">
                      <strong>3</strong>
                      <span>Les proches sont prévenus</span>
                    </div>
                  </div>
                  <p className="workflow-visual-caption">
                    Pas de jargon, juste une aide simple, rapide et à portée de
                    main.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section container">
          <SectionTitle
            eyebrow="FAQ"
            title="Questions fréquentes"
            text="Tout ce qu’il faut savoir pour mieux comprendre le service et sa valeur."
          />
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <article
                className={`faq-item${openFaq === index ? " open" : ""}`}
                key={item.question}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">+</span>
                </button>
                {openFaq === index && <p>{item.answer}</p>}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-shell">
          <div id="contact" className="footer-contact-card">
            <div>
              <p className="eyebrow">Contact</p>
              <h3>Une question, un besoin ou un partenariat ?</h3>
              <p>
                L’équipe Protect Assistance vous répond rapidement pour vous
                accompagner dans votre projet de sécurité personnelle.
              </p>
            </div>
            <button
              type="button"
              className="btn"
              style={{
                background: "#d91f26",
                color: "white",
                cursor: "pointer",
              }}
              onClick={(event) => openMailClient(event)}
            >
              Écrire à l’équipe
            </button>
          </div>

          <div className="footer-content">
            <p>© 2026 Protect Assistance. Tous droits réservés.</p>
            <div className="footer-links">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/politique-confidentialite">
                Politique de confidentialité
              </Link>
              <Link to="/cgv">CGV</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function FeatureDetailPage() {
  const { slug } = useParams();
  const feature = featureMap.get(slug);

  const navigateToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!feature) {
    return (
      <div className="legal-page-shell">
        <header className="header legal-header">
          <nav className="navbar container">
            <Link to="/" className="brand">
              <img
                src={logo}
                alt="Logo Protect Assistance"
                className="logo-img"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <div>
                <h1>Protect Assistance</h1>
                <p>Sécurité personnelle intelligente</p>
              </div>
            </Link>
          </nav>
        </header>
        <main className="container legal-content">
          <div className="legal-intro">
            <p className="eyebrow">Fonctionnalité introuvable</p>
            <h2>Cette fonctionnalité n'existe pas</h2>
            <p>
              Retournez à la page d'accueil pour consulter les modules
              disponibles.
            </p>
            <Link to="/" className="btn btn-primary">
              Retour à l'accueil
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <>
      <header className="header">
        <nav className="navbar container">
          <Link to="/" className="brand">
            <img
              src={logo}
              alt="Logo Protect Assistance"
              className="logo-img"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div>
              <h1>Protect Assistance</h1>
              <p>Sécurité personnelle intelligente</p>
            </div>
          </Link>

          <div className="feature-nav-links">
            <Link to="/">Accueil</Link>
            <button type="button" onClick={() => navigateToSection("contact")}>
              Contact
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero feature-hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="container hero-shell">
            <div className="hero-copy">
              <p className="hero-badge">Fonctionnalité mobile</p>
              <h2>{feature.title}</h2>
              <p className="hero-description">{feature.heroDescription}</p>
              <div className="hero-actions">
                <Link to="/" className="btn btn-secondary">
                  Retour aux fonctionnalités
                </Link>
                <a
                  href={CONTACT_MAILTO}
                  className="btn btn-primary"
                  onClick={(event) => openMailClient(event)}
                >
                  Nous contacter
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen is-photo">
                  <img
                    src={feature.image}
                    alt={`Capture écran ${feature.title}`}
                    className="phone-screen-image"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="feature-detail-shell">
            <div className="feature-phone-showcase" aria-hidden="true">
              <div className="phone-frame feature-phone-large">
                <div className="phone-notch" />
                <div className="phone-screen is-photo">
                  <img
                    src={feature.image}
                    alt={`Grand visuel ${feature.title}`}
                    className="phone-screen-image"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
              </div>
            </div>

            <article className="feature-detail-copy">
              <p className="eyebrow">Explication détaillée</p>
              <h3>{feature.title}</h3>
              <p>{feature.detailedExplanation}</p>
            </article>
          </div>
        </section>

        <section className="section section-surface">
          <div className="container">
            <SectionTitle
              eyebrow="Comment ça fonctionne ?"
              title="Un déclenchement clair et progressif"
              text="Chaque étape est pensée pour agir vite, sans complexifier l'usage en situation sensible."
            />
            <div className="feature-flow-grid">
              {feature.howItWorks.map((step, index) => (
                <article className="feature-flow-card" key={step}>
                  <span className="feature-step-index">0{index + 1}</span>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <SectionTitle
            eyebrow="Pourquoi utiliser cette fonctionnalité ?"
            title="Des bénéfices concrets pour la protection quotidienne"
            text="Cette fonctionnalité renforce la capacité de réaction des proches dans les moments critiques."
          />
          <div className="feature-value-grid">
            {feature.whyUse.map((reason) => (
              <article className="feature-value-card" key={reason}>
                <i className={`bi ${feature.icon}`} aria-hidden="true" />
                <p>{reason}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-shell">
          <div id="contact" className="footer-contact-card">
            <div>
              <p className="eyebrow">Contact</p>
              <h3>Besoin d'une démo de cette fonctionnalité ?</h3>
              <p>
                L'équipe Protect Assistance vous accompagne pour configurer ce
                module selon vos besoins.
              </p>
            </div>
            <button
              type="button"
              className="btn"
              style={{
                background: "#d91f26",
                color: "white",
                cursor: "pointer",
              }}
              onClick={(event) => openMailClient(event)}
            >
              Écrire à l'équipe
            </button>
          </div>

          <div className="footer-content">
            <p>© 2026 Protect Assistance. Tous droits réservés.</p>
            <div className="footer-links">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/politique-confidentialite">
                Politique de confidentialité
              </Link>
              <Link to="/cgv">CGV</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function LegalPage({ title, intro, sections }) {
  return (
    <div className="legal-page-shell">
      <header className="header legal-header">
        <nav className="navbar container">
          <Link to="/" className="brand">
            <img
              src={logo}
              alt="Logo Protect Assistance"
              className="logo-img"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div>
              <h1>Protect Assistance</h1>
              <p>Sécurité personnelle intelligente</p>
            </div>
          </Link>
        </nav>
      </header>

      <main className="container legal-content">
        <div className="legal-intro">
          <p className="eyebrow">Protection et transparence</p>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>

        {sections.map((section) => (
          <section key={section.title} className="legal-card">
            <h3>{section.title}</h3>
            <p>{section.text}</p>
          </section>
        ))}
      </main>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AdminPage({ maintenanceMode, setMaintenanceMode, adminPassword }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    if (password === adminPassword) {
      setIsAuthenticated(true);
      setError("");
      return;
    }

    setError("Mot de passe incorrect.");
  };

  const toggleMode = async (nextValue) => {
    await writeMaintenanceMode(nextValue);
    setMaintenanceMode(nextValue);
  };

  if (!isAuthenticated) {
    return (
      <div className="maintenance-page admin-page">
        <div className="maintenance-card">
          <img
            src={logo}
            alt="Logo Protect Assistance"
            className="maintenance-logo"
          />
          <p className="eyebrow maintenance-eyebrow">Administration</p>
          <h1>Accès au mode maintenance</h1>
          <form onSubmit={handleLogin} className="admin-login-form">
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Mot de passe admin"
              className="admin-password-input"
            />
            {error && <p className="admin-error">{error}</p>}
            <button type="submit" className="btn btn-primary">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="maintenance-page admin-page">
      <div className="maintenance-card">
        <img
          src={logo}
          alt="Logo Protect Assistance"
          className="maintenance-logo"
        />
        <p className="eyebrow maintenance-eyebrow">Administration</p>
        <h1>État du site</h1>
        <p className="maintenance-copy">
          {maintenanceMode
            ? "Le site est actuellement en mode maintenance."
            : "Le site est actuellement en mode normal."}
        </p>

        <div className="maintenance-actions admin-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => toggleMode(true)}
          >
            Mettre en maintenance
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => toggleMode(false)}
          >
            Reprendre le site
          </button>
        </div>

        <button
          type="button"
          className="admin-logout"
          onClick={() => setIsAuthenticated(false)}
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  useEffect(() => {
    let active = true;

    const syncMaintenanceMode = async () => {
      const mode = await readMaintenanceMode();
      if (active) {
        setMaintenanceMode(mode);
      }
    };

    syncMaintenanceMode();

    const intervalId = window.setInterval(() => {
      syncMaintenanceMode();
    }, 5000);

    const handleStorageChange = () => {
      syncMaintenanceMode();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  if (location.pathname === "/admin") {
    return (
      <AdminPage
        maintenanceMode={maintenanceMode}
        setMaintenanceMode={setMaintenanceMode}
        adminPassword={ADMIN_PASSWORD}
      />
    );
  }

  if (maintenanceMode) {
    return <MaintenancePage />;
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/admin"
          element={
            <AdminPage
              maintenanceMode={maintenanceMode}
              setMaintenanceMode={setMaintenanceMode}
              adminPassword={ADMIN_PASSWORD}
            />
          }
        />
        <Route path="/fonctionnalites/:slug" element={<FeatureDetailPage />} />
        <Route
          path="/mentions-legales"
          element={
            <LegalPage
              title="Mentions légaux"
              intro="Les informations ci-dessous décrivent l’identité et les conditions d’utilisation du service Protect Assistance."
              sections={[
                {
                  title: "Éditeur du site",
                  text: "Protect Assistance est édité par la société Protect Assistance, responsable du site et du service proposé.",
                },
                {
                  title: "Hébergement",
                  text: "Le site est hébergé sur un serveur sécurisé dans le respect des standards de sécurité applicables.",
                },
                {
                  title: "Contact",
                  text: "Pour toute demande, vous pouvez nous contacter à l’adresse serviceclient@protectassistance-app.fr.",
                },
              ]}
            />
          }
        />
        <Route
          path="/mentions-legales.html"
          element={
            <LegalPage
              title="Mentions légales"
              intro="Les informations ci-dessous décrivent l’identité et les conditions d’utilisation du service Protect Assistance."
              sections={[
                {
                  title: "Éditeur du site",
                  text: "Protect Assistance est édité par la société Protect Assistance, responsable du site et du service proposé.",
                },
                {
                  title: "Hébergement",
                  text: "Le site est hébergé sur un serveur sécurisé dans le respect des standards de sécurité applicables.",
                },
                {
                  title: "Contact",
                  text: "Pour toute demande, vous pouvez nous contacter à l’adresse serviceclient@protectassistance-app.fr.",
                },
              ]}
            />
          }
        />
        <Route
          path="/politique-confidentialite"
          element={
            <LegalPage
              title="Politique de confidentialité"
              intro="Protect Assistance traite vos données avec rigueur et transparence, dans le respect du Règlement Général sur la Protection des Données (RGPD) et des exigences applicables aux services mobiles."
              sections={[
                {
                  title: "1. Responsable du traitement",
                  text: (
                    <>
                      Le service Protect Assistance est édité par :
                      <br />
                      <br />
                      Société : Alvon Digital Group
                      <br />
                      Adresse : 163 rue Becquerel, 59500 Douai, France
                      <br />
                      Contact confidentialité :{" "}
                      <a href="mailto:alvondigitalgroup@gmail.com">
                        alvondigitalgroup@gmail.com
                      </a>
                    </>
                  ),
                },
                {
                  title: "2. Collecte des données",
                  text: (
                    <>
                      Nous collectons uniquement les données strictement
                      nécessaires au fonctionnement du service, à la gestion de
                      l'accès et à la sécurité des utilisateurs.
                      <br />
                      <br />
                      <strong>Compte et accès :</strong> adresse e-mail,
                      identifiants de connexion, date d'inscription (pour le
                      suivi de la période d'essai) et statut d'abonnement.
                      <br />
                      <br />
                      <strong>Alertes et sécurité :</strong> selon les fonctions
                      activées par l'utilisateur, position géographique (précise
                      ou approximative), contacts d'urgence désignés, messages
                      ou alertes déclenchés par l'utilisateur et signaux de
                      déclenchement (boutons physiques, alertes domicile ou
                      détection de mouvement/chute si activés).
                      <br />
                      <br />
                      <strong>Abonnements et paiements :</strong> informations
                      de facturation et d'abonnement traitées par notre
                      prestataire de paiement sécurisé Stripe lors de la
                      souscription sur notre site web. Les coordonnées bancaires
                      complètes ne sont pas stockées directement sur nos
                      serveurs applicatifs.
                      <br />
                      <br />
                      <strong>Technique et diagnostics :</strong> informations
                      techniques de base (type d'appareil, version du système
                      d'exploitation, journaux d'erreurs) nécessaires à la
                      stabilité et à la sécurité de l'application.
                    </>
                  ),
                },
                {
                  title: "3. Utilisation des données",
                  text: (
                    <>
                      Les données collectées sont utilisées pour :
                      <br />
                      <br />
                      • Créer et gérer votre compte utilisateur, vérifier votre
                      période d'essai et confirmer l'état de votre abonnement
                      actif.
                      <br />
                      <br />
                      • Déclencher et transmettre les alertes et informations
                      d'assistance vers les destinataires ou canaux configurés
                      par l'utilisateur.
                      <br />
                      <br />• Prévenir les abus, sécuriser l'accès au service et
                      maintenir la fiabilité technique de l'application.
                    </>
                  ),
                },
                {
                  title: "4. Protection, partage et sous-traitants",
                  text: (
                    <>
                      Des mesures techniques et organisationnelles adaptées,
                      notamment le chiffrement des communications en transit via
                      HTTPS et le contrôle strict des accès, protègent vos
                      données et votre vie privée.
                      <br />
                      <br />
                      <strong>Aucune vente de données :</strong> Alvon Digital
                      Group ne vend ni ne loue vos données personnelles à des
                      tiers.
                      <br />
                      <br />
                      <strong>Prestataires techniques :</strong> vos données
                      peuvent être traitées par des prestataires intervenant
                      uniquement pour le compte d'Alvon Digital Group
                      (hébergement et base de données, traitement des paiements
                      sur le site web, envoi de notifications ou alertes),
                      soumis à des obligations strictes de confidentialité et de
                      sécurité.
                    </>
                  ),
                },
                {
                  title: "5. Conservation et vos droits",
                  text: (
                    <>
                      <strong>Durée de conservation :</strong> les données liées
                      au compte et à l'abonnement sont conservées pendant la
                      durée d'utilisation active du service, puis supprimées ou
                      archivées selon les délais nécessaires au suivi du service
                      et aux obligations légales applicables.
                      <br />
                      <br />
                      <strong>Vos droits :</strong> conformément au RGPD, vous
                      disposez d'un droit d'accès, de rectification,
                      d'effacement, de limitation et d'opposition concernant vos
                      données personnelles.
                      <br />
                      <br />
                      <strong>Suppression de compte :</strong> vous pouvez
                      demander la suppression de votre compte et des données
                      associées à tout moment depuis l'application (lorsque
                      l'option est disponible) ou en écrivant à{" "}
                      <a href="mailto:alvondigitalgroup@gmail.com">
                        alvondigitalgroup@gmail.com
                      </a>
                      .
                    </>
                  ),
                },
                {
                  title: "6. Recommandations concernant les tests SMS",
                  text: (
                    <>
                      Lors de vos tests sur un forfait mobile personnel, évitez
                      d'enchaîner plusieurs envois de SMS d'affilée, car
                      certains opérateurs appliquent des filtres anti-spam
                      automatiques.
                    </>
                  ),
                },
              ]}
            />
          }
        />
        <Route
          path="/politique-confidentialite.html"
          element={
            <LegalPage
              title="Politique de confidentialité"
              intro="Protect Assistance traite vos données avec rigueur et transparence, dans le respect du Règlement Général sur la Protection des Données (RGPD) et des exigences applicables aux services mobiles."
              sections={[
                {
                  title: "Responsable du traitement",
                  text: "Le service Protect Assistance est édité par :\n\nSociété : Alvon Digital Group\nAdresse : 163 rue Becquerel, 59500 Douai, France\nContact confidentialité : alvondigitalgroup@gmail.com",
                },
                {
                  title: "Collecte des données",
                  text: "Nous collectons uniquement les données nécessaires au bon fonctionnement du service et à la sécurité des utilisateurs.",
                },
                {
                  title: "Utilisation",
                  text: "Les données sont utilisées pour fournir les services demandés, améliorer l’expérience et sécuriser l’accès.",
                },
                {
                  title: "Protection",
                  text: "Des mesures de sécurité adaptées sont mises en œuvre pour protéger vos données et votre vie privée.",
                },
              ]}
            />
          }
        />
        <Route
          path="/cgv"
          element={
            <LegalPage
              title="Conditions générales de vente"
              intro="Les CGV définissent les conditions de souscription et d’utilisation des services Protect Assistance."
              sections={[
                {
                  title: "Souscription",
                  text: "L’abonnement est souscrit pour une durée définie selon la formule choisie par l’utilisateur.",
                },
                {
                  title: "Paiements",
                  text: "Les paiements sont traités selon les conditions détaillées lors de la souscription.",
                },
                {
                  title: "Résiliation",
                  text: "L’utilisateur peut mettre fin à son abonnement selon les conditions décrites dans l’offre contractuelle.",
                },
              ]}
            />
          }
        />
        <Route
          path="/cgv.html"
          element={
            <LegalPage
              title="Conditions générales de vente"
              intro="Les CGV définissent les conditions de souscription et d’utilisation des services Protect Assistance."
              sections={[
                {
                  title: "Souscription",
                  text: "L’abonnement est souscrit pour une durée définie selon la formule choisie par l’utilisateur.",
                },
                {
                  title: "Paiements",
                  text: "Les paiements sont traités selon les conditions détaillées lors de la souscription.",
                },
                {
                  title: "Résiliation",
                  text: "L’utilisateur peut mettre fin à son abonnement selon les conditions décrites dans l’offre contractuelle.",
                },
              ]}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
