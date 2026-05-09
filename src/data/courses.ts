export const courseColors = [
  { bg: 'linear-gradient(135deg, #025091, #00d2ff)', glow: '#00d2ff' },
  { bg: 'linear-gradient(135deg, #001f3f, #025091)', glow: '#025091' },
  { bg: 'linear-gradient(135deg, #e63946, #ff4b2b)', glow: '#ff4b2b' },
  { bg: 'linear-gradient(135deg, #00d2ff, #3a7bd5)', glow: '#00d2ff' },
  { bg: 'linear-gradient(135deg, #0f2027, #203a43)', glow: '#203a43' },
  { bg: 'linear-gradient(135deg, #1e3c72, #2a5298)', glow: '#2a5298' },
  { bg: 'linear-gradient(135deg, #001f3f, #00d2ff)', glow: '#00d2ff' },
  { bg: 'linear-gradient(135deg, #025091, #f857a6)', glow: '#f857a6' },
  { bg: 'linear-gradient(135deg, #2c3e50, #000000)', glow: '#2c3e50' },
  { bg: 'linear-gradient(135deg, #4b6cb7, #182848)', glow: '#4b6cb7' },
  { bg: 'linear-gradient(135deg, #00b4db, #0083b0)', glow: '#00b4db' },
  { bg: 'linear-gradient(135deg, #7028e4, #e5b2ca)', glow: '#7028e4' },
];

export interface CourseModule {
  title: string;
  duration: string;
  topics: string[];
}

export interface Course {
  id: string;
  imgUrl: string;
  title: string;
  duration: string;
  level: string;
  desc: string;
  badge: string | null;
  badgeColor: string | null;
  syllabus: string[];
  modules: CourseModule[];
  partnerBadge?: boolean;
}

export const courses: Course[] = [
  {
    id: 'gen-ai-engineering',
    imgUrl: '/images/AI Engineering Course logo.png',
    title: 'Gen AI Engineering',
    duration: '6 Months',
    level: 'Advanced',
    desc: 'Engineer enterprise-grade Generative AI systems, from fine-tuning large models to building complex agentic workflows.',
    badge: 'Limited Seats',
    badgeColor: '#00d2ff',
    partnerBadge: true,
    syllabus: ['Model Fine-tuning', 'Agentic Workflows', 'RAG Systems', 'AI Infrastructure'],
    modules: [
      {
        title: 'Large Language Models Internals',
        duration: '6 Weeks',
        topics: ['Transformer Architecture', 'Tokenization & Embeddings', 'Attention Mechanisms', 'Training at Scale']
      },
      {
        title: 'Fine-Tuning & Optimization',
        duration: '6 Weeks',
        topics: ['LoRA & QLoRA', 'PEFT Techniques', 'RLHF (Reinforcement Learning from Human Feedback)', 'Quantization']
      },
      {
        title: 'Agentic Frameworks',
        duration: '6 Weeks',
        topics: ['Building AI Agents', 'AutoGPT & BabyAGI', 'LangChain Advanced', 'Tool Use & Multi-agent Systems']
      },
      {
        title: 'Production AI Ops',
        duration: '6 Weeks',
        topics: ['Serving Models (vLLM, TGI)', 'Monitoring & Evaluation', 'AI Safety & Governance', 'Vector Database Scaling']
      }
    ]
  },
  {
    id: 'aiml-engineering',
    imgUrl: '/images/AIML logo.png',
    title: 'AIML Engineering',
    duration: '8 Months',
    level: 'Beginner to Advanced',
    desc: 'A comprehensive engineering program covering the entire lifecycle of AI and Machine Learning systems.',
    badge: 'Certification',
    badgeColor: '#025091',
    partnerBadge: true,
    syllabus: ['Advanced ML', 'Deep Learning', 'Computer Vision', 'MLOps'],
    modules: [
      {
        title: 'Core Machine Learning Engineering',
        duration: '8 Weeks',
        topics: ['Mathematical Foundations', 'Algorithm Implementation', 'Feature Engineering', 'Model Scalability']
      },
      {
        title: 'Advanced Deep Learning',
        duration: '8 Weeks',
        topics: ['Neural Architecture Design', 'Computer Vision (CV)', 'Sequence Modeling', 'Optimization Techniques']
      },
      {
        title: 'Computer Vision & Speech',
        duration: '8 Weeks',
        topics: ['Object Detection & Segmentation', 'Image Synthesis', 'Speech-to-Text & Text-to-Speech', 'Signal Processing']
      },
      {
        title: 'MLOps & Deployment',
        duration: '8 Weeks',
        topics: ['ML Pipelines (Kubeflow, TFX)', 'Model Versioning (MLflow)', 'Serving on Cloud (AWS/Azure)', 'Edge AI Deployment']
      }
    ]
  },
  {
    id: 'data-science-gen-ai',
    imgUrl: '/images/data-science-gen-ai-logo.png',
    title: 'Data Science with Gen AI',
    duration: '6 Months',
    level: 'Beginner to Advanced',
    desc: 'Master data analysis, machine learning, and generative AI tools to become a complete data scientist.',
    badge: 'Best Seller',
    badgeColor: '#ff6b35',
    partnerBadge: true,
    syllabus: ['Python & Pandas', 'Machine Learning', 'Deep Learning', 'Generative AI'],
    modules: [
      {
        title: 'Python for Data Science',
        duration: '4 Weeks',
        topics: ['Variables & Data Types', 'Control Flow', 'Functions & Modules', 'NumPy & Pandas', 'Data Visualization with Matplotlib']
      },
      {
        title: 'Applied Machine Learning',
        duration: '8 Weeks',
        topics: ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation & Tuning', 'Ensemble Methods', 'Feature Engineering']
      },
      {
        title: 'Deep Learning Foundations',
        duration: '6 Weeks',
        topics: ['Neural Networks Basics', 'TensorFlow & Keras', 'Convolutional Neural Networks (CNNs)', 'Recurrent Neural Networks (RNNs)']
      },
      {
        title: 'Generative AI & LLMs',
        duration: '6 Weeks',
        topics: ['Introduction to Gen AI', 'Transformers Architecture', 'Fine-Tuning LLMs', 'Building AI Agents', 'Deploying Gen AI Applications']
      }
    ]
  },
  {
    id: 'data-analytics-gen-ai',
    imgUrl: '/images/Data analytics with gen ai logo.png',
    title: 'Data Analytics with Gen AI',
    duration: '4 Months',
    level: 'Beginner Friendly',
    desc: 'Learn to analyze data, build dashboards, and leverage AI for actionable business insights.',
    badge: 'Trending',
    badgeColor: '#667eea',
    partnerBadge: true,
    syllabus: ['SQL & Excel', 'Power BI', 'Tableau', 'AI Insights'],
    modules: [
      {
        title: 'Data Analytics Fundamentals',
        duration: '4 Weeks',
        topics: ['Advanced Excel', 'Data Cleaning', 'Statistical Analysis Basics', 'Exploratory Data Analysis']
      },
      {
        title: 'Database Querying with SQL',
        duration: '4 Weeks',
        topics: ['RDBMS Concepts', 'Joins & Subqueries', 'Window Functions', 'Query Optimization']
      },
      {
        title: 'Data Visualization & BI Tools',
        duration: '5 Weeks',
        topics: ['Power BI Dashboards', 'Tableau Storytelling', 'DAX Expressions', 'Connecting Data Sources']
      },
      {
        title: 'AI in Data Analytics',
        duration: '3 Weeks',
        topics: ['Using AI for Data Prep', 'Automated Insights', 'ChatGPT for Analytics', 'Predictive Modeling Basics']
      }
    ]
  },
  {
    id: 'data-engineering',
    imgUrl: '/images/Data engineering logo.png',
    title: 'Data Engineering with Gen AI',
    duration: '5 Months',
    level: 'Intermediate',
    desc: 'Build robust data pipelines, ETL processes, and scalable data infrastructure with modern tools.',
    badge: null,
    badgeColor: null,
    partnerBadge: true,
    syllabus: ['Spark & Kafka', 'Snowflake', 'Airflow', 'dbt'],
    modules: [
      {
        title: 'Data Modeling & Architecture',
        duration: '4 Weeks',
        topics: ['Data Warehousing Concepts', 'Star & Snowflake Schemas', 'NoSQL Databases', 'Data Lake Architecture']
      },
      {
        title: 'Distributed Processing',
        duration: '6 Weeks',
        topics: ['Hadoop Ecosystem', 'Apache Spark Architecture', 'PySpark Transformations', 'Spark Optimization']
      },
      {
        title: 'Real-Time Streaming',
        duration: '5 Weeks',
        topics: ['Apache Kafka Basics', 'Streaming Data Pipelines', 'Kafka Connect & Streams', 'Spark Structured Streaming']
      },
      {
        title: 'Modern Data Stack',
        duration: '5 Weeks',
        topics: ['Cloud Data Warehouses (Snowflake/BigQuery)', 'Data Transformations with dbt', 'Orchestration with Airflow', 'Data Governance']
      }
    ]
  },
  {
    id: 'digital-marketing-ai',
    imgUrl: '/images/Digital Marketing with AI.png',
    title: 'Digital Marketing with AI',
    duration: '3 Months',
    level: 'Beginner Friendly',
    desc: 'Combine digital marketing strategies with AI-powered tools for maximum campaign performance.',
    badge: 'Filling Fast',
    badgeColor: '#ffc107',
    syllabus: ['SEO & SEM', 'Meta Ads', 'AI Copywriting', 'Analytics'],
    modules: [
      {
        title: 'Digital Marketing Core',
        duration: '3 Weeks',
        topics: ['Marketing Funnels', 'Target Audience Profiling', 'Brand Positioning', 'Multi-channel Strategy']
      },
      {
        title: 'AI-Powered Content Creation',
        duration: '3 Weeks',
        topics: ['AI Copywriting Tools', 'Generating Visual Assets', 'Content Scaling with AI', 'Social Media Automation']
      },
      {
        title: 'Performance Marketing',
        duration: '4 Weeks',
        topics: ['Google Ads Optimization', 'Meta Ads Strategy', 'A/B Testing with AI', 'Programmatic Advertising']
      },
      {
        title: 'SEO & Analytics',
        duration: '2 Weeks',
        topics: ['AI for Keyword Research', 'SEO Content Generation', 'Google Analytics 4', 'Marketing ROI Measurement']
      }
    ]
  },
  {
    id: 'agentic-app-dev',
    imgUrl: '/images/Agentic Application Dev logo.png',
    title: 'Agentic Application Dev',
    duration: '4 Months',
    level: 'Advanced',
    desc: 'Learn to build autonomous AI agents and complex agentic workflows using LangChain, CrewAI, and modern LLMs.',
    badge: 'New Launch',
    badgeColor: '#00d2ff',
    partnerBadge: true,
    syllabus: ['LangChain', 'CrewAI', 'Multi-agent Systems', 'AutoGPT'],
    modules: [
      {
        title: 'Agentic Foundations',
        duration: '4 Weeks',
        topics: ['Introduction to AI Agents', 'Reasoning & Planning', 'Memory Management', 'Tool Use & Function Calling']
      },
      {
        title: 'Multi-Agent Frameworks',
        duration: '4 Weeks',
        topics: ['LangGraph & LangChain', 'CrewAI Orchestration', 'Autogen Framework', 'Swarm Architectures']
      },
      {
        title: 'Advanced Agentic Workflows',
        duration: '4 Weeks',
        topics: ['Self-Reflection Loops', 'Error Handling in Agents', 'Collaborative Problem Solving', 'Long-term Autonomy']
      },
      {
        title: 'Deployment & Scaling',
        duration: '4 Weeks',
        topics: ['Agent Hosting', 'Monitoring Agent Performance', 'Safety & Guardrails', 'Enterprise Integration']
      }
    ]
  },
  {
    id: 'cyber-security-ai',
    imgUrl: '/images/Cyber security with AI logo.png',
    title: 'Cyber Security with AI',
    duration: '5 Months',
    level: 'Intermediate to Advanced',
    desc: 'Protect digital assets using AI-driven threat detection, automated response systems, and predictive security analytics.',
    badge: 'Trending',
    badgeColor: '#e63946',
    partnerBadge: true,
    syllabus: ['Threat Intelligence', 'AI Anomaly Detection', 'Network Security', 'Automated Response'],
    modules: [
      {
        title: 'AI in Cyber Security Overview',
        duration: '4 Weeks',
        topics: ['Modern Threat Landscape', 'Machine Learning for Security', 'Data Collection for Security AI', 'Privacy in AI Security']
      },
      {
        title: 'Threat Detection & Prevention',
        duration: '6 Weeks',
        topics: ['Anomaly Detection Algorithms', 'Malware Analysis with ML', 'Phishing Detection', 'Intrusion Detection Systems (IDS)']
      },
      {
        title: 'Security Operations & Automation',
        duration: '5 Weeks',
        topics: ['SOAR Platforms', 'Automated Incident Response', 'AI-Driven Threat Hunting', 'Security Orchestration']
      },
      {
        title: 'Advanced AI Security Topics',
        duration: '5 Weeks',
        topics: ['Adversarial Machine Learning', 'Defending AI Systems', 'Zero Trust with AI', 'Regulatory Compliance']
      }
    ]
  },
  {
    id: 'cloud-ai',
    imgUrl: '/images/Cloud with AI logo.png',
    title: 'Cloud with AI (AWS, Azure, GCP)',
    duration: '6 Months',
    level: 'Intermediate',
    desc: 'Master AI services across AWS, Azure, and GCP. Learn to deploy, scale, and manage AI models in the cloud.',
    badge: 'Comprehensive',
    badgeColor: '#3a7bd5',
    partnerBadge: true,
    syllabus: ['AWS SageMaker', 'Azure AI Services', 'Google Vertex AI', 'Multi-cloud AI'],
    modules: [
      {
        title: 'AWS AI Ecosystem',
        duration: '6 Weeks',
        topics: ['Amazon SageMaker', 'AWS Bedrock', 'Rekognition & Polly', 'Lambda for AI Workflows']
      },
      {
        title: 'Microsoft Azure AI',
        duration: '6 Weeks',
        topics: ['Azure OpenAI Service', 'Azure Machine Learning Studio', 'Cognitive Services', 'Azure AI Search']
      },
      {
        title: 'Google Cloud AI & Vertex AI',
        duration: '6 Weeks',
        topics: ['Vertex AI Platform', 'AutoML', 'BigQuery ML', 'Gemini on GCP']
      },
      {
        title: 'Cloud MLOps & Architecture',
        duration: '6 Weeks',
        topics: ['Infrastructure as Code for AI', 'Model Serving at Scale', 'Cost Optimization', 'Disaster Recovery for AI']
      }
    ]
  },
  {
    id: 'ai-product-management',
    imgUrl: '/images/AI Product Management logo.png',
    title: 'AI-Product Management',
    duration: '3 Months',
    level: 'Intermediate',
    desc: 'Bridging the gap between technical AI capabilities and business value. Learn to lead AI product development lifecycles.',
    badge: 'Hot',
    badgeColor: '#ff4b2b',
    partnerBadge: true,
    syllabus: ['AI Strategy', 'Product Lifecycle', 'Ethical AI', 'Business Value'],
    modules: [
      {
        title: 'AI Strategy for PMs',
        duration: '3 Weeks',
        topics: ['Identifying AI Use Cases', 'Feasibility Assessment', 'Build vs Buy Decisions', 'AI Roadmap Planning']
      },
      {
        title: 'Data & Model Management',
        duration: '3 Weeks',
        topics: ['Understanding Data Requirements', 'Model Evaluation for PMs', 'User Feedback Loops', 'Iterative AI Development']
      },
      {
        title: 'UX & Ethics in AI',
        duration: '3 Weeks',
        topics: ['Designing AI Interfaces', 'Transparency & Explainability', 'Bias Mitigation', 'Responsible AI Frameworks']
      },
      {
        title: 'Measuring AI Success',
        duration: '3 Weeks',
        topics: ['AI Business Metrics', 'ROI Calculation', 'A/B Testing AI Features', 'Go-to-Market for AI Products']
      }
    ]
  }
];
