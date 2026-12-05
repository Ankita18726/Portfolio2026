import plagiarismPreview from '../assets/projects/plagiarism-preview.svg';
import fraudGraphPreview from '../assets/projects/fraud-graph-preview.svg';
import awsServerlessPreview from '../assets/projects/aws-project.png';
import elderCarePreview from '../assets/projects/elder-care-preview.png';
import slot05Preview from '../assets/projects/no-way-out.png';
import slot07Preview from '../assets/projects/deepfake.png';


/**
 * Portfolio Projects Registry
 * To add or update a project:
 * 1. Place a 16:9 image/screenshot inside src/assets/projects/ and import it above.
 * 2. Update an existing slot or append a new object matching the schema below.
 * 3. Set `githubUrl` / `liveUrl` when repositories or deployments are public.
 */
export const PROJECT_FILTER_CATEGORIES = [
  'All',
  'AI / ML',
  'Full-Stack',
  'Cloud',
  'Other',
];

export const projectsData = [
  {
    id: 'plagiarism-detection-platform',
    number: '01',
    title: 'AI-Powered Plagiarism Detection & Text Humanization Platform',
    category: 'AI / Full-Stack Development',
    filterGroups: ['AI / ML', 'Full-Stack'],
    year: '2026',
    shortDescription:
      'An AI-powered platform focused on plagiarism detection and text humanization, with RESTful services and JWT authentication.',
    fullDescription:
      'Designed and documented end-to-end RESTful services with JWT authentication for an AI-powered plagiarism detection and text humanization platform. Developed API workflows and automated API test suites using Postman to validate edge cases and optimize latency.',
    problem:
      'Content verification and AI text humanization workflows require secure user boundaries, consistent request validation across edge cases, and predictable endpoint latency.',
    solution:
      'Architected modular RESTful endpoints in Node.js secured via JWT bearer authentication, connected to a React client interface, and validated request workflows through automated Postman test suites.',
    features: [
      'End-to-end RESTful API services for plagiarism scanning and text humanization',
      'JWT-based user authentication and protected API routes',
      'Automated Postman API test suites covering edge-case validation',
      'Latency-focused request and response workflow optimization',
    ],
    technologies: ['React', 'Node.js', 'REST APIs', 'JWT', 'Postman'],
    image: plagiarismPreview,
    githubUrl: "https://github.com/Ankita18726/AI-Powered-Plagiarism-Detection---Text-Humanization-Platform",
    liveUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'financial-fraud-detection-gnn',
    number: '02',
    title: 'Financial Fraud Detection via Transaction Graphs',
    category: 'AI / Machine Learning',
    filterGroups: ['AI / ML'],
    year: '2025–2026',
    shortDescription:
      'A graph-based fraud detection system modeling financial transactions using Graph Neural Networks.',
    fullDescription:
      'Solo major project focused on modeling financial transactions as a graph, where accounts and cards represent nodes and transactions represent edges. Uses Graph Neural Networks such as GraphSAGE and GAT to detect fraudulent transaction patterns and fraud rings, and benchmarks GNN performance against traditional tabular machine learning baselines.',
    problem:
      'Traditional tabular machine learning baselines inspect individual transactions in isolation, struggling to capture multi-hop relational patterns and coordinated fraud rings spanning shared accounts and cards.',
    solution:
      'Represented payment networks as structured transaction graphs and trained GraphSAGE and Graph Attention Network (GAT) models to learn neighborhood embeddings, benchmarking directly against tabular ML baselines.',
    features: [
      'Graph modeling with accounts/cards as nodes and transactions as edges',
      'Fraud pattern and fraud-ring detection via GraphSAGE and GAT architectures',
      'Structured benchmarking against traditional tabular ML baselines',
      'Quantified comparison of relational graph features vs. transaction-level features',
    ],
    technologies: ['Python', 'GraphSAGE', 'GAT', 'Machine Learning'],
    image: fraudGraphPreview,
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'serverless-data-analytics-pipeline',
    number: '03',
    title: 'Event-Driven Serverless Data Analytics Pipeline',
    category: 'Cloud / AWS',
    filterGroups: ['Cloud'],
    year: '2026',
    shortDescription:
      'An event-driven serverless analytics pipeline optimized for execution speed, reliability and running costs.',
    fullDescription:
      'Developed and optimized an event-driven serverless data analytics pipeline using AWS services. Troubleshot and benchmarked AWS Lambda memory and timeout configurations to optimize pipeline execution speed under 3 minutes while maintaining high data reliability, alongside S3 storage class tuning to control running costs at scale.',
    problem:
      'Serverless ETL and analytics pipelines can face execution bottlenecks, Lambda timeouts, and unnecessary storage or compute costs when memory, concurrency, and storage tiers are left uncalibrated.',
    solution:
      'Built an event-driven AWS workflow orchestrating S3, Lambda, Glue, and IAM; benchmarked Lambda memory and timeout settings to bring pipeline execution under 3 minutes while optimizing S3 storage classes.',
    features: [
      'Event-driven ingestion and transformation triggered via AWS S3 and Lambda',
      'Cataloged analytics processing powered by AWS Glue and scoped IAM policies',
      'Benchmarked Lambda memory and timeout configurations for < 3 minute execution',
      'S3 storage class optimization to control running costs at scale',
    ],
    technologies: ['AWS Lambda', 'S3', 'Glue', 'IAM'],
    image: awsServerlessPreview,
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'elder-care-harmony',
    number: '04',
    title: 'Elder Care Harmony',
    category: 'Full-Stack / Healthcare',
    filterGroups: ['Full-Stack'],
    year: '2024',
    shortDescription:
      'A full-stack healthcare platform supporting geolocation search and secure booking for nursing professionals.',
    fullDescription:
      'Built and deployed a full-stack healthcare platform using React, Node.js, MongoDB and Firebase. Implemented a relational data layer powering geolocation search and secure booking for 50+ nursing professionals, with Google Maps API integration and fallback handling for degraded third-party conditions.',
    problem:
      'Families searching for nearby caregiving support need accurate geolocation matching and reliable booking flows that stay operational even when external mapping APIs respond slowly or fail.',
    solution:
      'Engineered a React + Node.js + MongoDB + Firebase application with a relational data layer for 50+ nursing professionals and integrated Google Maps API with graceful fallback handling.',
    features: [
      'Geolocation-based search and filtering across 50+ nursing professionals',
      'Relational data layer backing secure care booking workflows',
      'Google Maps API integration with resilience fallback for slow or failed calls',
      'Full-stack authentication and persistence using Firebase and MongoDB',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Firebase', 'Google Maps API'],
    image: elderCarePreview,
    githubUrl: "https://github.com/Ankita18726/ElderCare-Harmony",
    liveUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'project-slot-05',
    number: '05',
    title: 'No Way Out – Horror Maze Game',
    category: "Other",
    filterGroups: ['Game Development'],
    year: '2025',
    shortDescription:
      'An immersive horror maze game featuring progressive difficulty levels, jump scares and challenging maze navigation.',
    fullDescription:
      'No Way Out is an interactive horror-maze game developed and published on the Google Play Store. The game features 5+ progressively challenging difficulty levels, immersive jump-scare mechanics and an engaging maze exploration experience. Its underlying game logic handles complex pathfinding, obstacle collision detection and dynamic difficulty scaling, delivering an engaging gameplay experience optimized for mobile devices.',
    problem: 'Creating an engaging mobile horror game requires balancing challenging maze navigation, immersive gameplay mechanics and performance across mobile devices.',
    solution: 'Developed an interactive horror-maze experience using Unity, implementing pathfinding, collision detection and dynamic difficulty scaling to create progressively challenging gameplay.',
    features: [
      "5+ progressive difficulty levels",
      "Immersive jump-scare mechanics",
      "Complex maze navigation and pathfinding",
      "Obstacle collision detection",
      "Dynamic difficulty scaling",
      "Optimized mobile gameplay",
      "Published on Google Play Store"
    ],
    technologies: ["Unity",
      "C#",
      "Game Development",
      "Pathfinding",
      "Mobile Optimization"],
    image: slot05Preview,
    githubUrl: "https://github.com/Ankita18726/No-Way-Out",
    liveUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'project-slot-06',
    number: '06',
    title: 'Deepfake Detection via Body Gestures',
    category: 'AI / Machine Learning',
    filterGroups: ['AI / ML'],
    year: '2025-2026',
    shortDescription:
      'A hybrid CNN-GNN deepfake detection system combining facial features and body-gesture cues to improve cross-dataset detection.',
    fullDescription:
      'Engineered a hybrid deepfake video detection architecture combining CNN-based facial feature extraction and GNN-based representation learning. The system integrates a ResNet50 and GraphSAGE dual-branch architecture with an auxiliary 3D SE-ResNet gesture module trained on UCF101. By combining facial information with body-gesture cues, the approach aims to identify manipulation patterns that facial-only detection methods may miss. The system was evaluated across FaceForensics++ (FF++), Celeb-DF v2 and DFDC datasets to investigate cross-dataset generalization.',
    problem: 'Facial-only deepfake detection approaches can overlook manipulation patterns present in body movements and gestures, limiting their ability to capture complementary visual cues across different datasets.',
    solution: 'Developed a hybrid CNN-GNN architecture that combines ResNet50-based facial representations, GraphSAGE-based graph learning and an auxiliary 3D SE-ResNet gesture module to incorporate complementary facial and body-gesture information.',
    features: [
      "Hybrid CNN-GNN architecture",
      "ResNet50 facial feature extraction",
      "GraphSAGE-based graph representation learning",
      "Auxiliary 3D SE-ResNet gesture module",
      "Body-gesture cue analysis",
      "Trained gesture module using UCF101",
      "Cross-dataset evaluation",
      "Evaluation on FF++, Celeb-DF v2 and DFDC"
    ],
    technologies: [
      "Python",
      "Deep Learning",
      "CNN",
      "GNN",
      "ResNet50",
      "GraphSAGE",
      "3D SE-ResNet",
      "UCF101"
    ],
    image: slot07Preview,
    githubUrl: "https://github.com/apurva181212/Deepfake-Detection",
    liveUrl: null,
    isPlaceholder: false,
  },
];
