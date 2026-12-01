# ÉTUDE DE CAS TECHNIQUE & FONCTIONNELLE : NeuralConsult Sevrage

* **Titre du Projet :** NeuralConsult Sevrage — Plateforme Prédictive et Conversationnelle d'Aide au Sevrage par Intelligence Artificielle
* **Auteur / Architecte :** Ayman TANTANI (Développeur Full-Stack & Ingénieur IA)
* **Reconnaissance & Compétition :** Projet sélectionné en phase de candidature officielle pour la **17ème Édition du Concours National de l'Innovation (R&D Maroc)** — Catégorie *"Inventeurs et innovateurs individuels"*.
* **Domaine d'Application :** HealthTech, E-Santé, Addictologie Clinique, Intelligence Artificielle Appliquée (NLP & Predictive Analytics).
* **Statut du Développement :** MVP (Minimum Viable Product) fonctionnel, architecture modulaire prête pour la mise à l'échelle.

---

## 1. Résumé Exécutif (Executive Summary)

**NeuralConsult Sevrage** est un écosystème numérique intelligent conçu pour révolutionner la prise en charge des addictions (tabagisme, substances psychoactives, addictions comportementales). Contrairement aux solutions traditionnelles qui se limitent à un suivi passif, NeuralConsult agit comme un **copilote thérapeutique actif** disponible 24h/24. 

En combinant le **Traitement du Langage Naturel (NLP)**, des modèles de **Machine Learning prédictif** et une architecture **RAG (Retrieval-Augmented Generation)** ancrée dans la littérature médicale validée, la plateforme détecte les signaux faibles de rechute (*cravings*), accompagne le patient en temps réel via des protocoles de Thérapie Cognitive et Comportementale (TCC), et fournit aux médecins addictologues un outil d'aide à la décision clinique basé sur des données longitudinales précises.

---

## 2. Analyse Approfondie de la Problématique

### 2.1. Le "Trou Noir" Thérapeutique Inter-Consultations
Dans un parcours de sevrage classique, le patient voit son praticien en moyenne 30 minutes toutes les 2 à 4 semaines. Or, les crises de manque (*cravings*) sont aiguës, imprévisibles et durent généralement entre 15 et 30 minutes. L'absence de soutien immédiat durant ces fenêtres critiques explique un taux de rechute supérieur à 70 % au cours des premiers mois.

### 2.2. Limites des Solutions Existantes sur le Marché
* **Approche générique :** Compteurs de jours sobres ou calculateurs d'économies sans aucune intelligence adaptative.
* **Absence de lien clinique :** Les données saisies par le patient sur les applications grand public ne sont ni structurées, ni exploitables par le médecin traitant.
* **Risques des IA généralistes :** L'utilisation directe de LLM publics (comme ChatGPT) présente des risques majeurs d'hallucinations médicales, d'absence de mémoire longitudinale clinique et de non-conformité sur la confidentialité des données de santé.

### 2.3. La Proposition de Valeur de NeuralConsult
Créer une **boucle de rétroaction clinique fermée** : le patient interagit naturellement avec l'IA $\rightarrow$ le système quantifie son état psychophysiologique $\rightarrow$ l'IA délivre une micro-intervention adaptée $\rightarrow$ le médecin visualise des indicateurs clés de performance (KPI) cliniques pour ajuster le traitement.

---

## 3. Spécifications Fonctionnelles Détaillées

### Module 1 : L'Écosystème Patient (Mobile-First & UX Empathique)

1. **Agent Conversationnel Thérapeutique (NeuralCoach) :**
   * **Approche Clinique :** Entraîné sur les principes de l'**Entretien Motivationnel (EM)** et de la **Thérapie Cognitive et Comportementale (TCC)**.
   * **Analyse de Sentiment & Détection d'Intention :** Chaque message est analysé en temps réel pour évaluer la valence émotionnelle, le niveau d'anxiété, l'irritabilité et l'imminence d'une consommation.
   * **Mémoire Contextuelle :** Se souvient des déclencheurs spécifiques du patient (ex. : stress au travail, soirées, solitude) et des stratégies qui ont fonctionné pour lui par le passé.

2. **Le "Bouton SOS / Craving" (Intervention d'Urgence < 3 secondes) :**
   * Interface minimaliste déclenchable en un tap lors d'une pulsion forte.
   * Protocole immédiat en 3 étapes :
     1. *Régulation physiologique :* Guide visuel et haptique de cohérence cardiaque (respiration 4-7-8 ou boîte 4-4-4-4).
     2. *Défocalisation cognitive :* Micro-exercices d'ancrage sensoriel (technique 5-4-3-2-1).
     3. *Restructuration cognitive rapide :* Rappel personnalisé des motivations profondes enregistrées par le patient au jour 1.

3. **Journal Biométrique & Psychologique Dynamique :**
   * Check-in quotidien rapide (moins de 45 secondes) évaluant 5 axes : Qualité du sommeil, Niveau de stress, Intensité des *cravings*, Énergie physique, Contexte social.
   * Corrélation automatique entre les habitudes de vie et les pics de manque.

4. **Visualisation de la Régénération Physiologique :**
   * Algorithme calculant en temps réel la récupération biologique du corps (ex. : élimination du monoxyde de carbone, amélioration de la capacité pulmonaire, stabilisation dopaminergique) basée sur des courbes médicales établies.

### Module 2 : Le Cockpit Praticien (Tableau de Bord Clinique)

1. **Triage Intelligent & Système d'Alerte Prédictive :**
   * Liste des patients triée dynamiquement par **Indice de Risque de Rechute (IRR)**.
   * Notifications prioritaires si un patient présente une chute brutale de son score de bien-être ou déclenche plusieurs alertes SOS en moins de 24h.

2. **Générateur de Synthèse Pré-Consultation (IA Générative) :**
   * Avant chaque rendez-vous, le médecin accède à un résumé structuré en 5 points clés généré automatiquement à partir des centaines d'interactions du mois écoulé (gain de temps estimé : 10 minutes par consultation).

3. **Gestionnaire de Protocoles & Posologie :**
   * Interface permettant au médecin d'ajuster les paliers de réduction (ex. : diminution progressive des substituts nicotiniques ou ajustement comportemental), instantanément synchronisée avec l'application du patient.

---

## 4. Architecture Technique & Ingénierie Logicielle

### 4.1. Architecture Globale (Microservices / Modulaire)
Le système repose sur une architecture découplée garantissant haute disponibilité, scalabilité horizontale et isolation des données sensibles :
* **Couche Présentation (Frontend) :** Application Web Progressive (PWA) et interface responsive conçue avec **React.js / Next.js**, **TypeScript** et **Tailwind CSS**. Gestion d'état complexe via **Zustand / React Query**. Visualisation de données cliniques via **Recharts / D3.js**.
* **Couche Passerelle & API (Backend) :** API RESTful haute performance développée sous **Python (FastAPI)** pour la partie IA/Data et **Node.js (Express / NestJS)** pour la gestion des utilisateurs, notifications temps réel (**WebSockets / Socket.io**) et orchestration.
* **Moteur d'Intelligence Artificielle (AI Core) :**
  * **Orchestration LLM :** LangChain / LlamaIndex.
  * **Architecture RAG (Retrieval-Augmented Generation) :** Base vectorielle (**Pinecone / Qdrant / ChromaDB**) indexant des guides cliniques validés (OMS, HAS, protocoles de sevrage tabagique et addictologique) pour éliminer les hallucinations.
  * **Modèle Prédictif (ML) :** Modèle de classification supervisée (**XGBoost / Random Forest**) et analyse de séries temporelles calculant la probabilité de rechute $P(R)$ sur une fenêtre glissante de 48 heures.

### 4.2. Modélisation Mathématique du Score de Risque (IRR)
L'Indice de Risque de Rechute ($IRR \in [0, 100]$) est calculé par une fonction pondérée combinant les données déclaratives, l'analyse NLP et l'historique temporel :

$$IRR(t) = \alpha \cdot S_{NLP}(t) + \beta \cdot \frac{1}{N}\sum_{i=1}^{N} C_{ déclarés}(t-i) + \gamma \cdot \Delta V_{stress}(t) + \delta \cdot F_{SOS}(t)$$

*Où :*
* $S_{NLP}(t)$ : Score de négativité et de détresse extrait des conversations récentes via analyse sémantique.
* $C_{déclarés}$ : Moyenne mobile de l'intensité des *cravings* déclarés sur les $N$ derniers jours.
* $\Delta V_{stress}(t)$ : Dérivée (vitesse d'augmentation) du niveau de stress perçu.
* $F_{SOS}(t)$ : Fréquence d'activation du bouton d'urgence sur les dernières 24 heures.
* $\alpha, \beta, \gamma, \delta$ : Hyperparamètres calibrés selon le profil d'addiction du patient.

### 4.3. Architecture des Données (Schéma Conceptuel)
* **Base Relationnelle (PostgreSQL) :** Stockage structuré et transactionnel des profils (`Users`, `Patients`, `Practitioners`), des protocoles médicaux (`Protocols`), des métriques quotidiennes (`DailyLogs`) et des journaux d'audit (`AuditLogs`).
* **Base Vectorielle (Vector DB) :** Stockage des *embeddings* des conversations passées (mémoire à long terme du patient) et des documents médicaux de référence.
* **Cache & Files d'Attente (Redis) :** Gestion des sessions JWT, limitation de débit (*Rate Limiting*) et traitement asynchrone des tâches lourdes (génération de rapports PDF cliniques).

---

## 5. Sécurité, Éthique & Conformité Réglementaire

En tant que solution HealthTech manipulatrice de données de santé à caractère personnel (DSCP), l'architecture intègre le principe de *Privacy by Design* :

1. **Conformité Légale :** Alignement avec la **Loi marocaine n° 09-08** relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel (CNDP) et les standards internationaux **RGPD / HIPAA**.
2. **Chiffrement de Bout en Bout :**
   * *En transit :* TLS 1.3 obligatoire sur tous les endpoints.
   * *Au repos :* Chiffrement AES-256 des colonnes sensibles en base de données (identités, notes cliniques, historiques de conversation).
3. **Anonymisation avant Inférence IA :** Un middleware de désidentification (*PII Scrubber*) supprime automatiquement les noms, prénoms, numéros de téléphone et adresses avant l'envoi des prompts aux modèles de langage.
4. **Garde-fous Cliniques (Safety Guardrails) :** Détection automatique des idéations suicidaires ou de détresse psychologique majeure déclenchant immédiatement l'affichage des numéros d'urgence nationaux et une alerte critique au praticien référent, bloquant toute réponse générative hasardeuse.

---

## 6. Défis Techniques & Solutions d'Ingénierie Apportées

| Défi Technique | Problème Rencontré | Solution Implémentée |
| :--- | :--- | :--- |
| **Latence de l'IA en crise** | Les modèles LLM complexes mettent parfois 4 à 6 secondes à répondre, ce qui est trop long pour un patient en crise. | Implémentation du **Streaming de tokens (Server-Sent Events)** dès les premières 300ms + pré-chargement de réponses d'ancrage immédiates côté client. |
| **Hallucinations Médicales** | Risque que l'IA invente une posologie médicamenteuse ou donne un conseil clinique dangereux. | Verrouillage par **System Prompting strict**, architecture **RAG** avec seuil de similarité cosinus élevé, et interdiction formelle de prescription. |
| **Adhésion sur le long terme** | Fatigue des utilisateurs face aux formulaires médicaux longs et répétitifs. | Remplacement des formulaires statiques par une **collecte conversationnelle fluide** intégrée au chat et des micro-interactions gamifiées. |

---

## 7. Feuille de Route (Roadmap) & Vision Future

* **Phase 1 (Actuelle - MVP) :** Validation fonctionnelle, architecture web/PWA complète, moteur RAG et tableau de bord praticien.
* **Phase 2 (Intégration IoT & Biométrie) :** Connexion aux API **Apple HealthKit** et **Google Fit / Garmin** pour ingérer la variabilité de la fréquence cardiaque (HRV) et la qualité du sommeil afin de prédire les *cravings* de manière passive (avant même que l'utilisateur ne le ressente).
* **Phase 3 (Validation Clinique) :** Partenariat avec des centres hospitaliers universitaires (CHU) et centres d'addictologie au Maroc pour mener une étude pilote comparative sur l'amélioration du taux de maintien de l'abstinence à 6 mois.
* **Phase 4 (Modèles Multimodaux) :** Analyse vocale (prosodie et tonalité de la voix lors de notes vocales) pour détecter le stress aigu sans que le patient ait besoin d'écrire.

---

## 8. Directives de Design & Intégration pour OpenCode (Portfolio)

*Cette section est destinée à l'agent IA de développement (OpenCode) pour structurer la page de présentation du projet dans le portfolio d'Ayman TANTANI.*

### 8.1. Structure de la Page "Case Study"
1. **Hero Section :**
   * Badge : `🏆 Candidat Concours National de l'Innovation - R&D Maroc`
   * Titre : **NeuralConsult Sevrage**
   * Sous-titre : *L'Intelligence Artificielle prédictive et empathique au service de la lutte contre les addictions.*
   * Visuel : Mockup interactif ou double écran montrant l'interface mobile Patient (Bouton SOS + Chat) à gauche et le Dashboard Médecin (Courbes de risque) à droite.
2. **Bandeau de Métriques / Impact Clé (KPIs) :**
   * `24/7` Accompagnement Continu | `< 300ms` Temps de réponse IA (Streaming) | `100%` Données Chiffrées (AES-256) | `RAG + ML` Architecture Hybride.
3. **Section "Le Problème vs La Solution" :** Grille comparative en 2 colonnes avec icônes minimalistes.
4. **Section "Architecture Technique Interactive" :** Schéma visuel (ou diagramme Mermaid/SVG) illustrant le flux de données : *Patient App $\rightarrow$ API Gateway & PII Scrubber $\rightarrow$ Moteur RAG + Modèle Prédictif XGBoost $\rightarrow$ Dashboard Praticien*.
5. **Section "Fonctionnalités Clés" :** Onglets interactifs permettant de basculer entre la **Vue Patient** et la **Vue Médecin**.
6. **Stack Technique (Badges stylisés) :**
   * *Frontend :* `React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `Recharts`
   * *Backend :* `Python`, `FastAPI`, `Node.js`, `PostgreSQL`, `Redis`
   * *IA & Data :* `LLM / RAG`, `LangChain`, `Vector DB`, `Scikit-Learn / XGBoost`, `NLP`
   * *Sécurité :* `JWT / OAuth2`, `AES-256`, `Conformité Loi 09-08 / RGPD`

### 8.2. Direction Artistique (UI/UX)
* **Palette Chromatique :**
  * Couleur Primaire (Confiance & Technologie Médicale) : `#0284C7` (Sky Blue 600) / `#38BDF8` (Sky Blue 400 en mode sombre).
  * Couleur Secondaire (Apaisement & Santé) : `#10B981` (Emerald 500).
  * Couleur d'Alerte (Bouton SOS / Craving) : `#F43F5E` (Rose 500 - doux mais visible).
  * Arrière-plan : Mode sombre élégant (`#0F172A` Slate 900) avec cartes en *Glassmorphism* (`bg-slate-800/50 backdrop-blur-md border-slate-700`).
* **Typographie :** Sans-serif moderne et lisible (`Inter` ou `Plus Jakarta Sans`) pour le texte, `JetBrains Mono` pour les formules, métriques et tags techniques.