import type {Project} from '@/types';

export const projects: Project[] = [
  {
    id: 'torath-quest',
    name: 'Torath Quest',
    category: 'ai',
    tags_en: ['AI', 'Computer Vision', 'Mobile', 'Tourism'],
    tags_fr: ['IA', 'Vision par ordinateur', 'Mobile', 'Tourisme'],
    description_en:
      'AI-powered cultural heritage platform transforming historical site visits into interactive quests through gamification, photo challenges, and AI-generated cultural content. Tested on Skala of Essaouira and Koutoubia Mosque. Partnership with Aji Nsafro and Yalla Visit Morocco. Selected at national hackathon — Ministere de la Transition Numerique.',
    description_fr:
      "Plateforme de patrimoine culturel propulsée par l'IA, transformant les visites de sites historiques en quêtes interactives via la gamification, des défis photo et du contenu culturel généré par IA. Testé sur la Skala d'Essaouira et la Mosquée Koutoubia. Partenariat avec Aji Nsafro et Yalla Visit Morocco. Sélectionné au hackathon national — Ministère de la Transition Numérique.",
    stack: ['TypeScript', 'React Native', 'Expo', 'YOLOv8', 'FastAPI', 'Python'],
    github: null,
    featured: true
  },
  {
    id: 'pharmaai',
    name: 'PharmaAI',
    category: 'ai',
    tags_en: ['AI', 'NLP', 'OCR', 'HealthTech'],
    tags_fr: ['IA', 'NLP', 'OCR', 'HealthTech'],
    description_en:
      'AI-powered B2B2C logistics platform for nocturnal pharmacy access in Morocco. Three AI modules: OCR/NLP for handwritten prescriptions, inDrive-style real-time patient-pharmacy matching (Firebase), and predictive stock-break ML model. Pitched at RabHacks 2026 Health Track, Residence de France, Rabat. Target: 12,000 pharmacies, 36.8M Moroccans.',
    description_fr:
      "Plateforme logistique B2B2C propulsée par l'IA pour l'accès nocturne aux pharmacies au Maroc. Trois modules IA : OCR/NLP pour ordonnances manuscrites, matching temps réel patient-pharmacie style inDrive (Firebase), et modèle ML prédictif de rupture de stock. Présenté à RabHacks 2026 Health Track, Résidence de France, Rabat. Cible : 12 000 pharmacies, 36,8M de Marocains.",
    stack: ['Python', 'React Native', 'FastAPI', 'Firebase', 'scikit-learn', 'spaCy'],
    github: null,
    featured: true
  },
  {
    id: 'airboard',
    name: 'AIRBOARD',
    category: 'ai',
    tags_en: ['AI', 'Data Science', 'Dashboard'],
    tags_fr: ['IA', 'Data Science', 'Tableau de bord'],
    description_en:
      'Full-stack AI environmental monitoring platform. XGBoost/LSTM predictive analytics, LLM integration for automated reporting, 3D wind map with Cesium.js, weather scenario recommendations, and AI weather chatbot.',
    description_fr:
      'Plateforme full-stack de surveillance environnementale par IA. Analyses prédictives XGBoost/LSTM, intégration LLM pour rapports automatisés, carte des vents 3D avec Cesium.js, recommandations de scénarios météo et chatbot météo IA.',
    stack: ['React', 'Flask', 'Node.js', 'Cesium.js', 'PyTorch', 'Transformers', 'Python'],
    github: 'https://github.com/Ayman-cell/Airboard-project',
    featured: true
  },
  {
    id: 'mars-rover',
    name: 'Mars Rover',
    category: 'robotics',
    tags_en: ['Robotics', 'Embedded', 'Computer Vision'],
    tags_fr: ['Robotique', 'Embarqué', 'Vision par ordinateur'],
    description_en:
      'Mecanum-wheel rover with autonomous navigation via neural network, FreeRTOS real-time multi-sensor control, PID control, YOLO-based QR code detection sending G-code movement commands in real time, and a Streamlit monitoring dashboard.',
    description_fr:
      'Rover à roues Mecanum avec navigation autonome via réseau de neurones, contrôle multi-capteurs temps réel FreeRTOS, commande PID, détection de codes QR YOLO envoyant des commandes G-code en temps réel, et tableau de bord Streamlit.',
    stack: ['Python', 'ESP32', 'FreeRTOS', 'OpenCV', 'Arduino', 'PyQt'],
    github: 'https://github.com/Ayman-cell/robotics',
    featured: true
  },
  {
    id: 'bipedal-robot',
    name: 'Bipedal Robot — NRC/URC 2026',
    category: 'robotics',
    tags_en: ['Robotics', 'Kinematics', 'Arduino'],
    tags_fr: ['Robotique', 'Cinématique', 'Arduino'],
    description_en:
      '6-servo bipedal robot via PCA9685. 2R inverse kinematics with configurable knee-up/down, stance/swing gait state machine with 4-second cycle, full serial command interface for live control.',
    description_fr:
      'Robot bipède 6 servos via PCA9685. Cinématique inverse 2R configurable genou-haut/bas, machine à états de marche stance/swing avec cycle de 4 secondes, interface de commande série complète pour contrôle en direct.',
    stack: ['C++', 'Arduino', 'PCA9685'],
    github: 'https://github.com/Ayman-cell/robotics'
  },
  {
    id: 'xlm-roberta',
    name: 'XLM-RoBERTa Multilingual Sentiment',
    category: 'ai',
    tags_en: ['NLP', 'Fine-tuning', 'HuggingFace', 'Darija'],
    tags_fr: ['NLP', 'Fine-tuning', 'HuggingFace', 'Darija'],
    description_en:
      'Fine-tuned XLM-RoBERTa on 40,000+ samples across 5 languages including Moroccan Darija (Arabic script and Arabizi). Global accuracy: 94.01%, AUC-ROC: 0.9839. Published on HuggingFace Hub.',
    description_fr:
      'XLM-RoBERTa fine-tuné sur 40 000+ échantillons en 5 langues dont le Darija marocain (script arabe et Arabizi). Précision globale : 94,01%, AUC-ROC : 0,9839. Modèle publié sur HuggingFace Hub.',
    stack: ['Python', 'PyTorch', 'HuggingFace', 'XLM-RoBERTa', 'scikit-learn'],
    github: 'https://github.com/Ayman-cell/Finetuning-XLM-Roberta',
    huggingface: 'https://huggingface.co/ChillyKuw/xlm-roberta-multilingual-sentiment',
    featured: true
  },
  {
    id: 'autoresearch',
    name: 'AutoResearch Metagenomique',
    category: 'ai',
    tags_en: ['AI Agent', 'Bioinformatics', 'LLM', 'RAG'],
    tags_fr: ['Agent IA', 'Bioinformatique', 'LLM', 'RAG'],
    description_en:
      'Self-optimizing AI agent for metagenomics genome assembly. Multi-LLM reasoning council (Claude Opus 4.6, Kimi K2.5, DeepSeek R1) with Analyst/Strategist/Validator roles. Achieved 85-95% success rate vs 60-70% manual tuning.',
    description_fr:
      "Agent IA auto-optimisant pour l'assemblage de génomes métagénomiques. Conseil multi-LLM (Claude Opus 4.6, Kimi K2.5, DeepSeek R1) avec rôles Analyste/Stratège/Validateur. Taux de succès de 85-95% contre 60-70% en réglage manuel.",
    stack: ['Python', 'Streamlit', 'CrewAI', 'LangChain', 'Claude API', 'Ollama'],
    github: 'https://github.com/Ayman-cell/research-bioinformatics'
  },
  {
    id: 'fake-news',
    name: 'Fake News Detection',
    category: 'ai',
    tags_en: ['NLP', 'BERT', 'LLM', 'Epidemiological Modeling'],
    tags_fr: ['NLP', 'BERT', 'LLM', 'Modélisation épidémiologique'],
    description_en:
      'Three-approach fake news detection: NLP + traditional models, BERT fine-tuning, and LLM API. Social network propagation simulation using SIS, SIR, and SEIR epidemiological models.',
    description_fr:
      'Système de détection de fausses informations en 3 approches : NLP + modèles traditionnels, fine-tuning BERT, et API LLM. Simulation de propagation sur réseau social avec modèles épidémiologiques SIS, SIR et SEIR.',
    stack: ['Python', 'Flask', 'Streamlit', 'NLTK', 'spaCy', 'PyTorch', 'TogetherAI'],
    github: 'https://github.com/Ayman-cell/fake-news-detection'
  },
  {
    id: 'yuuinsight',
    name: 'YuuInsight',
    category: 'ai',
    tags_en: ['NLP', 'MLOps', 'Sentiment Analysis', 'YouTube'],
    tags_fr: ['NLP', 'MLOps', 'Analyse de sentiment', 'YouTube'],
    description_en:
      'End-to-end NLP platform for YouTube comment analysis. Hybrid sentiment engine (87% accuracy, 84% F1). LDA topic modeling, K-Means clustering, recommendation engine. Full MLOps pipeline with MLflow, Docker, GitHub Actions, automated retraining, drift detection.',
    description_fr:
      "Plateforme NLP de bout en bout pour l'analyse de commentaires YouTube. Moteur de sentiment hybride (87% de précision, 84% F1). Modélisation de sujets LDA, clustering K-Means, moteur de recommandation. Pipeline MLOps complet avec MLflow, Docker, GitHub Actions, réentraînement automatique, détection de dérive.",
    stack: ['Python', 'MLflow', 'Docker', 'GitHub Actions', 'scikit-learn'],
    github: null
  },
  {
    id: 'nexus-explorers',
    name: 'NEXUS EXPLORERS',
    category: 'ai',
    tags_en: ['ML', 'Exoplanet Detection', 'NASA Kepler'],
    tags_fr: ['ML', "Détection d'exoplanètes", 'NASA Kepler'],
    description_en:
      'Full-stack exoplanet detection platform using real NASA Kepler data. Multi-model ML pipeline (XGBoost, Random Forest, SVM, KNN). Deployed on Vercel. 3rd place NASA Space Apps Challenge 2025.',
    description_fr:
      "Plateforme full-stack de détection d'exoplanètes avec les vraies données NASA Kepler. Pipeline ML multi-modèles (XGBoost, Random Forest, SVM, KNN). Déployé sur Vercel. 3ème place NASA Space Apps Challenge 2025.",
    stack: ['FastAPI', 'Next.js', 'Python', 'scikit-learn', 'React'],
    github: 'https://github.com/Ayman-cell/nasa-project'
  },
  {
    id: 'emotions-detector',
    name: 'Emotions Detector',
    category: 'ai',
    tags_en: ['Computer Vision', 'DeepFace', 'MediaPipe'],
    tags_fr: ['Vision par ordinateur', 'DeepFace', 'MediaPipe'],
    description_en:
      'Real-time facial analytics dashboard, cyberpunk theme. Face Mesh tracking 468 3D landmarks. Multi-model engine: DeepFace, VGG-Face, FaceNet, ResNet50. UTKFace benchmark on 20,000+ images with MAE, accuracy, and confusion matrices.',
    description_fr:
      "Tableau de bord d'analyse faciale en temps réel, thème cyberpunk. Face Mesh suivant 468 points 3D. Moteur multi-modèles : DeepFace, VGG-Face, FaceNet, ResNet50. Benchmark UTKFace sur 20 000+ images avec MAE, précision et matrices de confusion.",
    stack: ['Python', 'OpenCV', 'MediaPipe', 'DeepFace', 'PyTorch', 'scikit-learn'],
    github: 'https://github.com/Mohamed-amri-am/EMOTIONS-DETECTOR'
  },
  {
    id: 'ai-vs-me',
    name: 'AI vs ME',
    category: 'ai',
    tags_en: ['Computer Vision', 'Emotion Recognition', 'Game'],
    tags_fr: ['Vision par ordinateur', "Reconnaissance d'émotions", 'Jeu'],
    description_en:
      'Interactive real-time game where the user must reproduce emotions requested by the AI via webcam.',
    description_fr:
      "Jeu interactif en temps réel où l'utilisateur doit reproduire les émotions demandées par l'IA via webcam.",
    stack: ['Python', 'OpenCV', 'Emotion Recognition'],
    github: 'https://github.com/Mohamed-amri-am/AI-vs-ME-'
  },
  {
    id: 'canon-detection',
    name: 'Canon Detection',
    category: 'ai',
    tags_en: ['Computer Vision', 'YOLO', 'OWLv2'],
    tags_fr: ['Vision par ordinateur', 'YOLO', 'OWLv2'],
    description_en:
      'Computer vision system detecting and counting bronze cannons in images for Torath Quest. Web-scraped dataset construction, semi-automatic OWLv2 annotation, YOLOv8 fine-tuning.',
    description_fr:
      "Système de vision par ordinateur détectant et comptant les canons en bronze sur des images pour Torath Quest. Construction de dataset par web scraping, annotation semi-automatique OWLv2, fine-tuning YOLOv8.",
    stack: ['Python', 'YOLO', 'PyTorch', 'OWLv2', 'fiftyone', 'Flask'],
    github: 'https://github.com/Jalkyn/canon-detection'
  },
  {
    id: 'agentic-rag',
    name: 'Agentic RAG — CrewAI',
    category: 'ai',
    tags_en: ['RAG', 'Multi-Agent', 'LLM', 'CrewAI'],
    tags_fr: ['RAG', 'Multi-Agent', 'LLM', 'CrewAI'],
    description_en:
      'Multi-agent RAG system: PDF search first, web search fallback. Qdrant, SemanticChunker, Serper/FireCrawl tools. Local LLM support via Ollama.',
    description_fr:
      "Système RAG multi-agents : recherche dans les PDFs d'abord, puis repli sur la recherche web. Qdrant, SemanticChunker, outils Serper/FireCrawl. Support LLM local via Ollama.",
    stack: ['Python', 'CrewAI', 'Qdrant', 'LangChain', 'Ollama'],
    github: 'https://github.com/Ayman-cell/agentic-rag'
  },
  {
    id: 'video-rag',
    name: 'Video RAG — Gemini',
    category: 'ai',
    tags_en: ['RAG', 'Video Analysis', 'Gemini'],
    tags_fr: ['RAG', 'Analyse vidéo', 'Gemini'],
    description_en:
      'Natural language Q&A on uploaded videos using Google Gemini and a RAG architecture. Precise answer retrieval from any video content.',
    description_fr:
      "Questions-réponses en langage naturel sur des vidéos uploadées via Google Gemini et une architecture RAG. Récupération précise de réponses depuis n'importe quel contenu vidéo.",
    stack: ['Python', 'Streamlit', 'Google Gemini'],
    github: 'https://github.com/Ayman-cell/video-rag'
  },
  {
    id: 'supplytrack',
    name: 'Supplytrack',
    category: 'data',
    tags_en: ['Supply Chain', 'ML', 'Prediction'],
    tags_fr: ['Chaîne logistique', 'ML', 'Prédiction'],
    description_en:
      'Supply chain tracking system with predictive model integration for stock forecasting and anomaly detection.',
    description_fr:
      "Système de suivi de chaîne logistique avec intégration de modèle prédictif pour la prévision des stocks et la détection d'anomalies.",
    stack: ['Python', 'Flask', 'scikit-learn'],
    github: 'https://github.com/Blink-emines/Supplytrack'
  },
  {
    id: 'transdev',
    name: 'TransDev',
    category: 'web',
    tags_en: ['Web', 'TypeScript', 'Fleet Tracking'],
    tags_fr: ['Web', 'TypeScript', 'Suivi de flotte'],
    description_en:
      'Intelligent fleet tracking application with AI integration for RATP Dev Casablanca.',
    description_fr:
      'Application intelligente de suivi de flotte avec intégration IA pour RATP Dev Casablanca.',
    stack: ['TypeScript', 'React'],
    github: 'https://github.com/Blink-emines/TransDev'
  },
  {
    id: 'sticker-track',
    name: 'Sticker-Track',
    category: 'web',
    tags_en: ['Web', 'TypeScript', 'Workflow Automation'],
    tags_fr: ['Web', 'TypeScript', 'Automatisation des flux'],
    description_en:
      'Automated workflow management application to streamline service operations and reduce manual tracking overhead.',
    description_fr:
      "Application de gestion automatisée des flux de travail pour optimiser les opérations de service et réduire la charge de suivi manuel.",
    stack: ['TypeScript', 'React'],
    github: 'https://github.com/Blink-emines/Sticker-Track-for-Ratp-dev'
  },
  {
    id: 'olivest',
    name: 'Olivest',
    category: 'web',
    tags_en: ['Web', 'Bilingual', 'RTL', 'Agriculture'],
    tags_fr: ['Web', 'Bilingue', 'RTL', 'Agriculture'],
    description_en:
      'Bilingual Arabic/French platform connecting olive grove farmers with agricultural workers for pruning, harvesting, and treatment tasks. Features worker directory with filters, admin dashboard, and full RTL support.',
    description_fr:
      "Plateforme bilingue arabe/français connectant les agriculteurs oléiculteurs avec les ouvriers agricoles pour la taille, la récolte et le traitement. Annuaire de travailleurs avec filtres, tableau de bord admin et support RTL complet.",
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: null
  },
  {
    id: 'icodex',
    name: 'ICODEX',
    category: 'ai',
    tags_en: ['LLM', 'Education', 'Quiz Generation'],
    tags_fr: ['LLM', 'Éducation', 'Génération de quiz'],
    description_en:
      'Educational platform using Cerebras Llama 3.1-8B to convert PDFs and text into structured quizzes with AI-based grading and advanced scoring logic.',
    description_fr:
      "Plateforme éducative utilisant Cerebras Llama 3.1-8B pour convertir des PDFs et textes en quiz structurés avec notation IA et logique de scoring avancée.",
    stack: ['Python', 'Flask', 'Cerebras', 'Llama 3.1'],
    github: 'https://github.com/Ayman-cell/icodex'
  },
  {
    id: 'urc-interface',
    name: 'URC Competition Interface',
    category: 'web',
    tags_en: ['Web', 'Next.js', 'TypeScript', 'Robotics'],
    tags_fr: ['Web', 'Next.js', 'TypeScript', 'Robotique'],
    description_en:
      'Official competition management platform for the University Robotics Competition. Team management, match randomization, real-time score tracking, live rankings.',
    description_fr:
      'Plateforme officielle de gestion de compétition pour le Championnat Universitaire de Robotique. Gestion des équipes, randomisation des matchs, suivi des scores en temps réel, classements en direct.',
    stack: ['Next.js', 'TypeScript'],
    github: 'https://github.com/Ayman-cell/front-end'
  },
  {
    id: 'robodog',
    name: 'X-Ibition 2025 Robodog',
    category: 'robotics',
    tags_en: ['Robotics', 'Quadruped', 'Gesture Control'],
    tags_fr: ['Robotique', 'Quadrupède', 'Contrôle gestuel'],
    description_en:
      '8-servo quadruped robot with three control modes: manual GUI (Cyberpunk theme), MediaPipe hand gesture recognition (5 gestures), and YOLO autonomous obstacle avoidance. Bluetooth and USB serial.',
    description_fr:
      'Robot quadrupède 8 servos avec trois modes de contrôle : GUI manuelle (thème Cyberpunk), reconnaissance de gestes MediaPipe (5 gestes), et évitement autonome d\'obstacles YOLO. Bluetooth et série USB.',
    stack: ['Python', 'Arduino', 'OpenCV', 'MediaPipe', 'YOLO'],
    github: 'https://github.com/Ayman-cell/robotics'
  },
  {
    id: 'pick-place',
    name: 'Forum 2028 — Pick & Place Robot',
    category: 'robotics',
    tags_en: ['Robotics', 'G-code', 'Gesture Control'],
    tags_fr: ['Robotique', 'G-code', 'Contrôle gestuel'],
    description_en:
      '3-axis pick and place robot (250x300x100mm) with G-code firmware, trajectory drawing in Processing, joystick control panel, and MediaPipe gesture control mapping 6 gestures to axis movements.',
    description_fr:
      "Robot pick and place 3 axes (250x300x100mm) avec firmware G-code, dessin de trajectoires sous Processing, panneau de commande joystick, et contrôle gestuel MediaPipe mappant 6 gestes aux mouvements d'axes.",
    stack: ['Arduino C++', 'Processing', 'Python', 'MediaPipe'],
    github: 'https://github.com/Ayman-cell/robotics'
  },
  {
    id: 'chess-arm',
    name: 'Chess Robotic Arm',
    category: 'robotics',
    tags_en: ['Robotics', 'Dynamixel', 'Stockfish', 'Chess'],
    tags_fr: ['Robotique', 'Dynamixel', 'Stockfish', 'Échecs'],
    description_en:
      'Robotic arm playing chess against a human. Dynamixel and stepper motor control, Stockfish engine integration, automatic chess move to trajectory conversion.',
    description_fr:
      "Bras robotique jouant aux échecs contre un humain. Commande moteurs Dynamixel et pas à pas, intégration du moteur Stockfish, conversion automatique des coups en trajectoires précises.",
    stack: ['Python', 'Arduino', 'Processing', 'Stockfish'],
    github: null
  }
];
