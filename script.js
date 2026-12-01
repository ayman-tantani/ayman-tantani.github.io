(() => {
  'use strict';

  // ---- i18n ----
  const translations = {
    en: {
      nav_about: "About", nav_competencies: "Competencies", nav_hackathon: "Hackathon", nav_projects: "Projects", nav_timeline: "Journey", nav_certs: "Certifications", nav_contact: "Contact",
      hero_status: "Open to engineering, AI & research opportunities",
      hero_eyebrow: "Big Data & AI Engineering · Software Architecture · MLOps",
      hero_lead: "I build production-oriented systems at the intersection of artificial intelligence, statistical modeling, and software engineering. From mathematical foundations to deployed APIs, I turn complex problems into reliable, scalable solutions.",
      hero_cta_contact: "Get in touch", hero_cta_work: "View my work",
      fc_award_title: "1st Prize", fc_award_sub: "Code212Prize Hackathon",
      fc_stack_title: "AI + MLOps", fc_stack_sub: "Research to Production",
      stat_exp: "Professional experiences", stat_award: "Prize Code212 Hackathon", stat_certs: "Certifications & credentials", stat_domains: "Engineering domains",
      about_eyebrow: "About me",
      about_title: 'Engineering intelligence, <span class="text-gradient">from theory to production</span>',
      about_p1: "I'm Ayman Tantani, a software engineer and Big Data & AI engineering student with a strong foundation in mathematics, computer science, and applied machine learning. My work sits where rigorous modeling meets real-world system design.",
      about_p2: "I care about building systems that are not just technically impressive, but reliable, auditable, and useful. Whether it's a multi-agent RAG platform for healthcare, a time-series forecasting pipeline for public finance, or a full-stack data product, I approach each project with engineering discipline and curiosity.",
      about_seo: "Ayman Tantani is an AI engineer and software developer trained at Université Ibn Tofaïl (UIT Kénitra), EMG, and BTS. Winner of 1st Prize at Code212Prize / Code 212 Hackathon for NeuralConsult Sevrage.",
      about_badge: "Data & Engineering",
      ah1_title: "Full-Stack + AI", ah1_desc: "From data pipelines to user-facing products",
      ah2_title: "Research-minded", ah2_desc: "Statistical rigor and experimental validation",
      ah3_title: "Production-ready", ah3_desc: "Docker, CI/CD, testing, and observability",
      comp_eyebrow: "Core competencies",
      comp_title: 'Technical domains grounded in <span class="text-gradient">engineering practice</span>',
      comp_intro: "Capabilities organized by domain — reflecting the systems, models, and delivery practices I use across academic, research, and professional work.",
      cap1_title: "AI, Deep Learning & Statistical Modeling", cap1_desc: "Designing predictive and intelligent systems with mathematical validity, careful model selection, and explainability.",
      cap2_title: "Backend & Distributed Architectures", cap2_desc: "Building robust APIs and backends with clear boundaries, security-aware design, and maintainable structure.",
      cap3_title: "Data Engineering & MLOps", cap3_desc: "Operationalizing data workflows from ingestion to deployment with reproducibility, observability, and automation.",
      cap4_title: "Frontend & Product Delivery", cap4_desc: "Delivering usable interfaces and complete product flows that make technical systems accessible to users and stakeholders.",
      cap5_title: "Methods, Quality & Collaboration", cap5_desc: "Applying structured engineering practices to move from problem framing to tested, documented, and maintainable solutions.",
      
      hack_eyebrow: "Hackathon Spotlight",
      hack_title: 'Code212Prize Winner — <span class="text-gradient">NeuralConsult Sevrage</span>',
      hack_intro: "1st Prize at the Code212Prize Hackathon (Web & Mobile App / AI - HealthTech), organized at the Center for AI & Programming - Code 212, Ibn Tofaïl University. 8 weeks of intensive work to build a robust, production-oriented HealthTech solution.",
      hack_badge: "🏆 1st Prize Winner — Code212Prize",
      hack_caption: "Developed at the Center for AI & Programming - Code 212, Ibn Tofaïl University.",
      nc_label: "Case Study · HealthTech / Clinical AI",
      nc_title: "NeuralConsult Sevrage",
      nc_sub: "Predictive & Conversational AI Platform for Smoking Cessation Support",
      nc_desc: "NeuralConsult Sevrage is an intelligent digital ecosystem designed to support addiction cessation with continuous, clinically grounded assistance. It combines a RAG medical assistant, predictive relapse signals, personalized roadmaps, and a doctor dashboard for longitudinal follow-up.",
      nc_k1: "AI Clinical Assistant", nc_k2: "Grounded Medical Answers", nc_k3: "Relapse Risk Modeling", nc_k4: "Security-minded Design",
      nc_prob_t: "The Problem", nc_prob_d: "The critical gap in cessation care happens between consultations: cravings are acute, unpredictable, and often unsupported. Generic apps lack clinical linkage, and generic LLMs risk hallucinations and poor privacy handling.",
      nc_sol_t: "The Solution", nc_sol_d: "A closed clinical feedback loop: patient interacts with NeuralCoach → system quantifies psycho-physiological state → AI delivers adapted micro-interventions → clinician sees actionable indicators for treatment adjustment.",
      nc_arch_t: "Technical Architecture",
      nc_a1: "<strong>Frontend:</strong> React/Vite, premium UX, responsive clinical interface.",
      nc_a2: "<strong>Backend:</strong> Java 21 / Spring Boot 3, JWT security, REST API, PostgreSQL/Supabase.",
      nc_a3: "<strong>AI Service:</strong> Python FastAPI, LangChain RAG, ChromaDB, Google/Groq LLM integration, document-grounded answers.",
      nc_a4: "<strong>ML Vision:</strong> Predictive relapse scoring (IRR) combining NLP sentiment, craving history, stress variation, and SOS frequency.",
      nc_repo: "View Repository", nc_demo: "Live Demo", nc_doc: "Case Study MD",
            nc_impact_eyebrow: "Impact & recognition",
      nc_impact_title: "Built in 8 weeks, awarded 1st place",
      nc_i1: "1st Prize Winner — Web & Mobile App / AI - HealthTech",
      nc_i2: "Developed at the Center for AI & Programming, Ibn Tofaïl University",
      nc_i3: "Selected for the 17th National Innovation Competition (Morocco R&D)",
      projsec_eyebrow: "GitHub Projects",
      projsec_title: 'Projects built, shipped, and <span class="text-gradient">continuously improved</span>',
      projsec_intro: "A curated selection from my GitHub repositories. Each card links to source code and demos where available; detailed case studies and documentation can be added progressively.",
      refs_eyebrow: "Clinical references & resources",
      refs_title: "Built on recognized public-health and tabacology references",
      refs_intro: "NeuralConsult Sevrage's clinical framing, prevention messaging, and cessation support flows were informed by public documents and resources from recognized health institutions and organizations. These references are cited for scientific grounding; logos identify the source organizations of the consulted materials.",
      ref_lalla: "Guide d’aide au sevrage tabagique (Morocco)",
      ref_inpes: "Questionnaire & cessation support material",
      ref_has_name: "HAS / Santé publique France",
      ref_has: "Bonne pratique: arrêt du tabac",
      ref_am: "Cessation care pathway reference",
      ref_sft: "Consultation & tabacology dossier",
      ref_respadd: "Addiction prevention & care practices",
      refs_disclaimer: "Reference materials are used for educational and product-grounding purposes. Organization logos identify the source of consulted public documents and do not imply endorsement or formal partnership.",

      work_eyebrow: "Featured engineering & research work",
      work_title: 'Projects with <span class="text-gradient">technical depth</span> and real impact',
      work_intro: "A selection of work where architecture decisions, modeling rigor, and production constraints shaped the outcome.",
      proj1_badge: "🏆 1st Prize Winner", proj1_label: "Code212Prize Hackathon · HealthTech / AI",
      proj1_title: "NeuralConsult Sevrage", proj1_subtitle: "Multi-Agent RAG Platform for Smoking Cessation",
      proj1_desc: "A production-oriented HealthTech ecosystem supporting continuous smoking cessation care through teleconsultation, medical follow-up, and an always-available AI assistant. Built end-to-end during 8 intensive weeks at the Center for AI & Programming - Code 212, Ibn Tofaïl University.",
      proj1_p1: "<strong>Multi-Agent RAG:</strong> 24/7 patient support, medical assessment guidance, and risk-aware interactions.",
      proj1_p2: "<strong>Product scope:</strong> Teleconsultations, appointment management, patient monitoring, and psychological support.",
      proj1_p3: "<strong>Real-world focus:</strong> Designed as a robust, fully production-oriented software solution, not a demo.",
      proj2_badge: "TGR · Public Sector", proj2_label: "Internship · Trésorerie Générale du Royaume",
      proj2_title: "SmartPrediction-Audit", proj2_subtitle: "Budget Forecasting & Anomaly Detection Platform",
      proj2_desc: "An intelligent budget prediction and audit platform for the public sector, combining statistical rigor, deep learning, and industrialized MLOps deployment. Internal data details remain confidential.",
      proj2_p1: "<strong>Modeling:</strong> Automated arbitration across ARIMA, SARIMAX, VARMA, Prophet, LSTM, GRU using ADF/KPSS, ACF/PACF, AIC, RMSE.",
      proj2_p2: "<strong>System:</strong> FastAPI service, Streamlit dashboard, SQLModel persistence, anomaly detection on residual deviations.",
      proj2_p3: "<strong>MLOps:</strong> Docker, GitHub Actions CI/CD, structured logging, API security, and production deployment.",
      pvs_models: "ML/DL Models", pvs_pipeline: "Automated Pipeline", pvs_audit: "Audit & Explainability",
      proj3_label: "Engineering Project", proj3_title: "MercatoPULSE", proj3_sub: "Real-Time Football Transfer Intelligence Platform",
      proj3_desc: "Data platform collecting and processing football transfer intelligence from dynamic sources in near real time, using web scraping, NLP extraction, and API-driven delivery.",
      proj4_label: "Systems Project", proj4_title: "MailInfluence-ONA", proj4_sub: "Organizational Network Analysis & Influence Engine",
      proj4_desc: "A C-based analysis engine modeling organizational communication patterns to surface influence and network structure from email data, emphasizing performance and low-level control.",
      time_eyebrow: "Experience & education",
      time_title: 'A journey from <span class="text-gradient">fundamentals to production</span>',
      time_intro: "Professional experience and academic training shaping a profile oriented toward rigorous engineering and applied AI.",
      exp_col_title: "Experience", edu_col_title: "Education",
      t1_date: "Nov 2026 — Present", t1_title: "Full-Stack & Data Engineer", t1_org: "Confidential · Internship · Remote, France",
      t1_desc: "Pipeline design, APIs, and production-ready delivery across Python, FastAPI, data workflows, and software architecture patterns.",
      t2_date: "Oct — Dec 2025", t2_title: "Fullstack Data & MLOps Developer", t2_org: "Trésorerie Générale du Royaume · Rabat",
      t2_desc: "Built SmartPrediction-Audit: budget forecasting and anomaly detection with ARIMA/LSTM/Prophet, FastAPI, Docker, CI/CD, and auditability.",
      t3_date: "May — Jun 2025", t3_title: "Web Developer", t3_org: "DMSI · Rabat, Morocco",
      t3_desc: "HR management web app with role-based access, real-time dashboard, PHP OOP, Vue.js, MySQL, Scrum, and Git.",
      t4_date: "Aug — Oct 2024", t4_title: "Application Developer", t4_org: "Ministère de la Justice · Rabat",
      t4_desc: "Desktop app for employees, projects, and statistics with MySQL, interactive dashboards, and role management using VB.NET/ADO.NET.",
      t5_date: "Current", t5_title: "Engineering Cycle — Big Data & AI", t5_org: "École Marocaine de Génie (EMG)",
      t5_desc: "Engineering training in Big Data, AI, software architecture, and applied data systems.",
      t5b_date: "2025 — 2026", t5b_title: "Bachelor's in Fundamental Computer Science", t5b_org: "Université Ibn Tofaïl — Kénitra",
      t5b_desc: "Software design (UML), Oracle/PLSQL, AI/ML, UNIX systems, cybersecurity, and advanced networks. Code 212 participant.",
      t6_date: "2025 — 2026", t6_title: "DEUG in Mathematics & Computer Science", t6_org: "Université Ibn Tofaïl — Kénitra",
      t6_desc: "Mathematical and computer science foundations supporting specialization in AI and engineering.",
      t7_date: "2023 — 2025", t7_title: "BTS — Information Systems Development", t7_org: "Brevet de Technicien Supérieur",
      t7_desc: "Practical training in software development, databases, web technologies, and systems analysis.",
      cert_eyebrow: "Certifications & credentials",
      cert_title: 'Continuous learning, <span class="text-gradient">verified skills</span>',
      cert_intro: "Professional certifications and training spanning AI, data science, cloud, and project management.",
      cert_ai_rag: "AI Agents & RAG Systems", cert_quantum: "Emerging Technologies", cert_pm: "Project Management Skillpath",
      cert_more_label: "Also certified in:",
      contact_eyebrow: "Contact",
      contact_title: 'Let\'s build something <span class="text-gradient">meaningful</span>',
      contact_intro: "Open to engineering roles, AI/data collaborations, research discussions, and internship opportunities. The fastest way to reach me is by email or LinkedIn.",
      cc_name: "Name", cc_focus: "Focus", cc_focus_val: "AI, Data Science, Software Architecture, MLOps",
      cc_location: "Location", cc_location_val: "Morocco · Open to Remote", cc_langs: "Languages",
      footer_tagline: "Computer Engineering · AI · Data Science", footer_rights: "All rights reserved."
    },
    fr: {
      nav_about: "À propos", nav_competencies: "Compétences", nav_hackathon: "Hackathon", nav_projects: "Projets", nav_timeline: "Parcours", nav_certs: "Certifications", nav_contact: "Contact",
      hero_status: "Ouvert aux opportunités en ingénierie, IA & recherche",
      hero_eyebrow: "Ingénierie Big Data & IA · Architecture Logicielle · MLOps",
      hero_lead: "Je construis des systèmes orientés production à l'intersection de l'intelligence artificielle, de la modélisation statistique et du génie logiciel. Des fondations mathématiques aux APIs déployées, je transforme des problèmes complexes en solutions fiables et scalables.",
      hero_cta_contact: "Me contacter", hero_cta_work: "Voir mes projets",
      fc_award_title: "1er Prix", fc_award_sub: "Hackathon Code212Prize",
      fc_stack_title: "IA + MLOps", fc_stack_sub: "De la recherche à la production",
      stat_exp: "Expériences professionnelles", stat_award: "Prix Hackathon Code212", stat_certs: "Certifications & accréditations", stat_domains: "Domaines d'ingénierie",
      about_eyebrow: "À propos",
      about_title: 'L\'ingénierie au service de l\'intelligence, <span class="text-gradient">de la théorie à la production</span>',
      about_p1: "Je suis Ayman Tantani, ingénieur logiciel et étudiant en cycle d'ingénieur Big Data & IA, avec une solide base en mathématiques, informatique et apprentissage automatique. Mon travail se situe là où la modélisation rigoureuse rencontre la conception de systèmes réels.",
      about_p2: "Je m'attache à construire des systèmes non seulement performants techniquement, mais aussi fiables, auditables et utiles. Qu'il s'agisse d'une plateforme RAG multi-agents pour la santé, d'un pipeline de prévision pour les finances publiques, ou d'un produit data full-stack, j'aborde chaque projet avec discipline et curiosité.",
      about_seo: "Ayman Tantani est ingénieur IA et développeur logiciel formé à l'Université Ibn Tofaïl (UIT Kénitra), à l'EMG et au BTS. Lauréat du 1er Prix Code212Prize / Hackathon Code 212 pour NeuralConsult Sevrage.",
      about_badge: "Data & Ingénierie",
      ah1_title: "Full-Stack + IA", ah1_desc: "Des pipelines data aux produits utilisateur",
      ah2_title: "Esprit recherche", ah2_desc: "Rigueur statistique et validation expérimentale",
      ah3_title: "Prêt pour la production", ah3_desc: "Docker, CI/CD, tests et observabilité",
      comp_eyebrow: "Compétences clés",
      comp_title: 'Domaines techniques ancrés dans <span class="text-gradient">la pratique d\'ingénierie</span>',
      comp_intro: "Compétences organisées par domaine — reflétant les systèmes, modèles et pratiques de livraison utilisés en contexte académique, recherche et professionnel.",
      cap1_title: "IA, Deep Learning & Modélisation Statistique", cap1_desc: "Conception de systèmes prédictifs et intelligents avec validité mathématique, sélection rigoureuse des modèles et explicabilité.",
      cap2_title: "Backend & Architectures Distribuées", cap2_desc: "Construction d'APIs robustes et de backends maintenables avec des frontières claires et une conception sécurisée.",
      cap3_title: "Data Engineering & MLOps", cap3_desc: "Opérationnalisation des workflows data de l'ingestion au déploiement avec reproductibilité, observabilité et automatisation.",
      cap4_title: "Frontend & Delivery Produit", cap4_desc: "Création d'interfaces utilisables et de parcours produit complets rendant les systèmes techniques accessibles.",
      cap5_title: "Méthodes, Qualité & Collaboration", cap5_desc: "Application de pratiques d'ingénierie structurées pour passer du cadrage à des solutions testées et maintenables.",
      
      hack_eyebrow: "Hackathon en vedette",
      hack_title: 'Lauréat Code212Prize — <span class="text-gradient">NeuralConsult Sevrage</span>',
      hack_intro: "1er Prix au Hackathon Code212Prize (Web & Mobile App / IA - HealthTech), organisé au Center for AI & Programming - Code 212, Université Ibn Tofaïl. 8 semaines de travail intensif pour construire une solution HealthTech robuste et orientée production.",
      hack_badge: "🏆 1er Prix — Code212Prize",
      hack_caption: "Développé au Center for AI & Programming - Code 212, Université Ibn Tofaïl.",
      nc_label: "Étude de cas · HealthTech / IA Clinique",
      nc_title: "NeuralConsult Sevrage",
      nc_sub: "Plateforme IA prédictive & conversationnelle pour le sevrage tabagique",
      nc_desc: "NeuralConsult Sevrage est un écosystème numérique intelligent conçu pour soutenir le sevrage avec une assistance continue et cliniquement fondée. Il combine un assistant médical RAG, des signaux prédictifs de rechute, des parcours personnalisés et un tableau de bord médecin.",
      nc_k1: "Assistant IA Clinique", nc_k2: "Réponses Médicales Fondées", nc_k3: "Modélisation Risque Rechute", nc_k4: "Conception Sécurisée",
      nc_prob_t: "Le problème", nc_prob_d: "Le vide critique du sevrage se situe entre les consultations : les cravings sont aigus, imprévisibles et souvent sans soutien. Les apps génériques manquent de lien clinique, et les LLM génériques présentent des risques d'hallucinations et de confidentialité.",
      nc_sol_t: "La solution", nc_sol_d: "Une boucle clinique fermée : le patient interagit avec NeuralCoach → le système quantifie l'état psycho-physiologique → l'IA délivre des micro-interventions adaptées → le clinicien obtient des indicateurs actionnables.",
      nc_arch_t: "Architecture technique",
      nc_a1: "<strong>Frontend :</strong> React/Vite, UX premium, interface clinique responsive.",
      nc_a2: "<strong>Backend :</strong> Java 21 / Spring Boot 3, sécurité JWT, API REST, PostgreSQL/Supabase.",
      nc_a3: "<strong>Service IA :</strong> Python FastAPI, RAG LangChain, ChromaDB, intégration LLM Google/Groq, réponses fondées sur documents.",
      nc_a4: "<strong>Vision ML :</strong> Score prédictif de rechute (IRR) combinant sentiment NLP, historique cravings, variation du stress et fréquence SOS.",
      nc_repo: "Voir le dépôt", nc_demo: "Démo live", nc_doc: "Étude de cas MD",
            nc_impact_eyebrow: "Impact & reconnaissance",
      nc_impact_title: "Construit en 8 semaines, primé 1er prix",
      nc_i1: "1er Prix — Web & Mobile App / IA - HealthTech",
      nc_i2: "Développé au Center for AI & Programming, Université Ibn Tofaïl",
      nc_i3: "Sélectionné au 17e Concours National de l’Innovation (R&D Maroc)",
      projsec_eyebrow: "Projets GitHub",
      projsec_title: 'Projets conçus, livrés et <span class="text-gradient">améliorés en continu</span>',
      projsec_intro: "Une sélection de mes dépôts GitHub. Chaque carte renvoie au code source et aux démos disponibles ; les études de cas détaillées seront ajoutées progressivement.",
      refs_eyebrow: "Références cliniques & ressources",
      refs_title: "Fondé sur des références reconnues en santé publique et tabacologie",
      refs_intro: "Le cadrage clinique, la prévention et les parcours d'accompagnement de NeuralConsult Sevrage s'appuient sur des documents publics et ressources d'institutions et organisations de santé reconnues. Ces références servent de base scientifique ; les logos identifient les sources consultées.",
      ref_lalla: "Guide d’aide au sevrage tabagique (Maroc)",
      ref_inpes: "Questionnaire & supports d’aide au sevrage",
      ref_has_name: "HAS / Santé publique France",
      ref_has: "Bonne pratique : arrêt du tabac",
      ref_am: "Référence parcours de prise en charge",
      ref_sft: "Dossier de consultation en tabacologie",
      ref_respadd: "Prévention des addictions & pratiques de soins",
      refs_disclaimer: "Ces ressources sont utilisées à des fins éducatives et de fondation produit. Les logos identifient les sources des documents publics consultés et n’impliquent pas d’endorsement ou de partenariat formel.",

      work_eyebrow: "Projets d'ingénierie & recherche",
      work_title: 'Des projets à <span class="text-gradient">forte profondeur technique</span> et impact réel',
      work_intro: "Une sélection de travaux où les choix d'architecture, la rigueur de modélisation et les contraintes de production ont façonné le résultat.",
      proj1_badge: "🏆 1er Prix", proj1_label: "Hackathon Code212Prize · HealthTech / IA",
      proj1_title: "NeuralConsult Sevrage", proj1_subtitle: "Plateforme RAG Multi-Agents pour le Sevrage Tabagique",
      proj1_desc: "Écosystème HealthTech orienté production soutenant le sevrage tabagique via téléconsultation, suivi médical et assistant IA disponible 24/7. Construit de bout en bout en 8 semaines intensives au Center for AI & Programming - Code 212, Université Ibn Tofaïl.",
      proj1_p1: "<strong>RAG Multi-Agents :</strong> Support patient 24/7, guidance d'évaluation médicale et interactions sensibles au risque.",
      proj1_p2: "<strong>Périmètre produit :</strong> Téléconsultations, gestion des rendez-vous, suivi patient et support psychologique.",
      proj1_p3: "<strong>Focus réel :</strong> Conçu comme une solution logicielle robuste et prête pour la production, pas une démo.",
      proj2_badge: "TGR · Secteur Public", proj2_label: "Stage · Trésorerie Générale du Royaume",
      proj2_title: "SmartPrediction-Audit", proj2_subtitle: "Plateforme de Prévision Budgétaire & Détection d'Anomalies",
      proj2_desc: "Plateforme intelligente de prédiction budgétaire et d'audit pour le secteur public, combinant rigueur statistique, deep learning et déploiement MLOps industrialisé. Les détails des données internes restent confidentiels.",
      proj2_p1: "<strong>Modélisation :</strong> Arbitrage automatisé entre ARIMA, SARIMAX, VARMA, Prophet, LSTM, GRU via ADF/KPSS, ACF/PACF, AIC, RMSE.",
      proj2_p2: "<strong>Système :</strong> Service FastAPI, dashboard Streamlit, persistance SQLModel, détection d'anomalies sur déviations résiduelles.",
      proj2_p3: "<strong>MLOps :</strong> Docker, CI/CD GitHub Actions, logs structurés, sécurité API et déploiement production.",
      pvs_models: "Modèles ML/DL", pvs_pipeline: "Pipeline Automatisé", pvs_audit: "Audit & Explicabilité",
      proj3_label: "Projet d'ingénierie", proj3_title: "MercatoPULSE", proj3_sub: "Plateforme d'Intelligence Temps Réel sur les Transferts Football",
      proj3_desc: "Plateforme data collectant et traitant l'intelligence sur les transferts football depuis des sources dynamiques en quasi temps réel, avec scraping, extraction NLP et livraison API.",
      proj4_label: "Projet Systèmes", proj4_title: "MailInfluence-ONA", proj4_sub: "Analyse de Réseau Organisationnel & Moteur d'Influence",
      proj4_desc: "Moteur d'analyse en C modélisant les communications organisationnelles pour révéler l'influence et la structure réseau à partir d'emails, avec focus performance et contrôle bas niveau.",
      time_eyebrow: "Expérience & formation",
      time_title: 'Un parcours des <span class="text-gradient">fondamentaux à la production</span>',
      time_intro: "Expérience professionnelle et formation académique façonnant un profil orienté ingénierie rigoureuse et IA appliquée.",
      exp_col_title: "Expérience", edu_col_title: "Formation",
      t1_date: "Nov. 2026 — Présent", t1_title: "Ingénieur Full-Stack & Data", t1_org: "Confidentiel · Stage · Remote, France",
      t1_desc: "Conception de pipelines, APIs et livraison production avec Python, FastAPI, workflows data et patterns d'architecture logicielle.",
      t2_date: "Oct. — Déc. 2025", t2_title: "Développeur Fullstack Data & MLOps", t2_org: "Trésorerie Générale du Royaume · Rabat",
      t2_desc: "SmartPrediction-Audit : prévision budgétaire et détection d'anomalies avec ARIMA/LSTM/Prophet, FastAPI, Docker, CI/CD et auditabilité.",
      t3_date: "Mai — Juin 2025", t3_title: "Développeur Web", t3_org: "DMSI · Rabat, Maroc",
      t3_desc: "Application web de gestion RH avec accès par rôles, tableau de bord temps réel, PHP OOP, Vue.js, MySQL, Scrum et Git.",
      t4_date: "Août — Oct. 2024", t4_title: "Développeur d'Applications", t4_org: "Ministère de la Justice · Rabat",
      t4_desc: "Application desktop pour employés, projets et statistiques avec MySQL, tableaux de bord interactifs et gestion des rôles en VB.NET/ADO.NET.",
      t5_date: "En cours", t5_title: "Cycle d'Ingénieur — Big Data & IA", t5_org: "École Marocaine de Génie (EMG)",
      t5_desc: "Formation d'ingénieur en Big Data, IA, architecture logicielle et systèmes data appliqués.",
      t5b_date: "2025 — 2026", t5b_title: "Licence en Informatique Fondamentale", t5b_org: "Université Ibn Tofaïl — Kénitra",
      t5b_desc: "Conception logicielle (UML), Oracle/PLSQL, IA/ML, systèmes UNIX, cybersécurité et réseaux avancés. Participant Code 212.",
      t6_date: "2025 — 2026", t6_title: "DEUG Mathématiques & Informatique", t6_org: "Université Ibn Tofaïl — Kénitra",
      t6_desc: "Fondations mathématiques et informatiques soutenant la spécialisation en IA et ingénierie.",
      t7_date: "2023 — 2025", t7_title: "BTS — Développement des Systèmes d'Information", t7_org: "Brevet de Technicien Supérieur",
      t7_desc: "Formation pratique en développement logiciel, bases de données, technologies web et analyse des systèmes.",
      cert_eyebrow: "Certifications & accréditations",
      cert_title: 'Apprentissage continu, <span class="text-gradient">compétences vérifiées</span>',
      cert_intro: "Certifications professionnelles et formations couvrant l'IA, la data science, le cloud et la gestion de projet.",
      cert_ai_rag: "Agents IA & Systèmes RAG", cert_quantum: "Technologies Émergentes", cert_pm: "Parcours Gestion de Projet",
      cert_more_label: "Également certifié en :",
      contact_eyebrow: "Contact",
      contact_title: 'Construisons quelque chose de <span class="text-gradient">significatif</span>',
      contact_intro: "Ouvert aux rôles en ingénierie, collaborations IA/data, échanges recherche et opportunités de stage. Le moyen le plus rapide pour me joindre est par email ou LinkedIn.",
      cc_name: "Nom", cc_focus: "Focus", cc_focus_val: "IA, Data Science, Architecture Logicielle, MLOps",
      cc_location: "Localisation", cc_location_val: "Maroc · Ouvert au Remote", cc_langs: "Langues",
      footer_tagline: "Génie Informatique · IA · Data Science", footer_rights: "Tous droits réservés."
    }
  };

  // ---- Language switcher ----
  const langBtns = document.querySelectorAll('[data-set-lang]');
  const i18nEls = document.querySelectorAll('[data-i18n]');
  function setLang(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    i18nEls.forEach(el => { const k = el.dataset.i18n; if (dict[k] !== undefined) el.innerHTML = dict[k]; });
    langBtns.forEach(b => { const on = b.dataset.setLang === lang; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
    try { localStorage.setItem('lang', lang); } catch(_) {}
  }
  langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  try { const saved = localStorage.getItem('lang'); if (saved && translations[saved]) setLang(saved); } catch(_) {}

  // ---- Header scroll ----
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (backToTop) backToTop.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ---- Reveal on scroll ----
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // ---- Active nav link ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(s => navObs.observe(s));
  }

  // ---- Close mobile nav on click ----
  const navCollapse = document.getElementById('siteNav');
  if (navCollapse) {
    navCollapse.querySelectorAll('a.nav-link').forEach(a => {
      a.addEventListener('click', () => {
        if (navCollapse.classList.contains('show') && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  // ---- Hackathon carousel counter ----
  const hackCarousel = document.getElementById('hackCarousel');
  const hackCount = document.getElementById('hackCarouselCount');
  if (hackCarousel && hackCount) {
    const items = hackCarousel.querySelectorAll('.carousel-item').length;
    hackCarousel.addEventListener('slid.bs.carousel', (e) => {
      hackCount.textContent = `${e.to + 1} / ${items}`;
    });
  }

  // ---- Year ----
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
