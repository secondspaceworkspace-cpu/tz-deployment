import { db } from "../lib/firebase";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";

// --- Static Data Objects ---

const COURSES = [
  {
    id: 'gen-ai-engineering',
    imgUrl: '/images/AI Engineering Course logo.png',
    title: 'Gen AI Engineering',
    duration: '3 Months',
    level: 'Advanced',
    desc: 'Master Generative AI from foundations to advanced engineering. Cover Python, LLM internals, Transformer architectures, Fine-tuning (LoRA/QLoRA), RAG, CrewAI agents, and Vibe Coding.',
    badge: 'Limited Seats',
    badgeColor: '#00d2ff',
    partnerBadge: true,
    brochureUrl: '/brochures/Gen AI Engineering Course Brochure.pdf',
    quotation: '“Generative AI roles are seeing explosive demand in India, with salaries for GenAI Engineers ranging from ₹6–35 LPA depending on expertise in LLMs, AI Agents, and NLP.”',
    source: 'AI Salary Trends Report',
    syllabus: ['Generative AI Foundations', 'Transformer Architectures', 'Fine-Tuning & RLHF', 'Agentic Frameworks', 'Vibe Coding'],
    modules: [
      { title: 'Introduction to Generative AI', duration: '1.5 Weeks', topics: ['What is Generative AI?', 'Discriminative vs Generative models', 'Prompt Engineering Fundamentals', 'Zero-shot, One-shot, Few-shot Prompting', 'Large Language Models (LLMs) Internals', 'How LLMs are trained', 'Popular LLMs (GPT, BERT, Gemini)', 'Instruction, Context & Chain-of-thought Prompting'] },
      { title: 'Python for AI', duration: '1.5 Weeks', topics: ['Python Syntax & IDE Setup (Google Colab)', 'Datatypes, Variables & Operators', 'String Functions & Eval Method', 'Data Structures (List, Tuple, Set, Dictionary)', 'Control Flow (Loops & Conditionals)', 'Functions & Lambda Expressions', 'Inbuilt Libraries (OS, Math, Random, Datetime)'] },
      { title: 'Transformer Architecture', duration: '1.5 Weeks', topics: ['Transformer Architecture & Encoder-Decoder Structure', 'Self-Attention & Multi-head Attention Mechanisms', 'Positional Encoding & Feed-forward Layers', 'Training Process Overview', 'Text Generation & Autoregressive Models', 'Sampling Techniques (Temperature, Top-K, Top-P)', 'Beam Search Strategy'] },
      { title: 'Fine-Tuning & Optimization', duration: '1.5 Weeks', topics: ['What is Fine-Tuning? (Pre-training vs Fine-tuning)', 'Supervised Fine-tuning & Transfer Learning', 'Evaluation Metrics for LLMs', 'Parameter-efficient Fine-tuning (LoRA, Adapters)', 'Instruction Tuning Techniques', 'Reinforcement Learning from Human Feedback (RLHF)'] },
      { title: 'API & Model Integration', duration: '1.5 Weeks', topics: ['Understanding APIs & Authentication', 'Generating & Managing API Keys', 'Security Best Practices for AI Apps', 'Rate Limits & Usage Management', 'Integrating LLMs into Applications'] },
      { title: 'Image Generation', duration: '1.5 Weeks', topics: ['Diffusion Models & GANs Overview', 'Text-to-Image Generation Fundamentals', 'Prompt Crafting for Visual Assets', 'Style Control & Quality Tuning', 'Ethical Considerations in AI Media', 'Practical Implementation of Image AI'] },
      { title: 'Agentic Frameworks (CrewAI)', duration: '1.5 Weeks', topics: ['What is CrewAI? (Agents & Crews)', 'Solo-agent vs Multi-agent Systems', 'Role-based Agent Coordination', 'Task-specific LLM-powered Roles', 'Tools & Function Calling for Agents', 'Collaborative Workflows & Multi-agent Orchestration'] },
      { title: 'Vibe Coding & AI Tools', duration: '1 Week', topics: ['Advanced Prompt Writing for Code Generation', 'AI-Assisted Debugging & Refactoring', 'GitHub Copilot, Cursor & Replit Ghostwriter', 'AI Model Selection (Gemini, Claude, LLaMA)', 'Conversational Debugging with LLMs', 'Generating Test Cases via AI', 'Case-Based AI Development Workflows'] }
    ]
  },
  {
    id: 'aiml-engineering',
    imgUrl: '/images/AIML logo.png',
    title: 'AIML Engineering with Gen AI',
    duration: '4.5 Months',
    level: 'Beginner to Advanced',
    desc: 'Equip yourself with the skills to engineer intelligent systems using Machine Learning, Neural Networks, and GenAI. Transform data into action using the generative power of AI to solve real-world problems.',
    badge: 'Certification',
    badgeColor: '#025091',
    partnerBadge: true,
    brochureUrl: '/brochures/AIML Engineering Course Brochure.pdf',
    quotation: '“AI and Machine Learning professionals are among the most in-demand tech talent in India, with AI-skilled professionals earning up to 60% higher salaries compared to traditional tech roles.”',
    source: 'Economic Times AI Salary Report',
    syllabus: ['SQL & Data Management', 'Python for ML', 'Deep Learning', 'Generative AI', 'MLOps & Azure'],
    modules: [
      { title: 'SQL & Data Management', duration: '2 Weeks', topics: ['Database Fundamentals & RDBMS', 'Data Management (DDL, DML, DQL)', 'Advanced Querying: Joins, Subqueries & Window Functions', 'Transaction Control & Data Integrity', 'SQL Injection Prevention & Security', 'Importing/Exporting Data & External Sources'] },
      { title: 'Python for Data Science & ML', duration: '3 Weeks', topics: ['Foundational Coding Skills & IDE Setup', 'Data Manipulation with NumPy & Pandas', 'Data Visualization (Matplotlib & Seaborn)', 'Advanced Data Science Tools & Web Scraping', 'Regular Expressions & Data Wrangling', 'Testing & Unit Tests for Data Projects'] },
      { title: 'Statistics & Math for ML', duration: '2 Weeks', topics: ['Descriptive Statistics & Probability Distributions', 'Inferential Statistics & Hypothesis Testing (ANOVA, Chi-square)', 'Linear Algebra: Vectors, Matrices & PCA', 'Calculus: Differentiation, Integration & Optimization', 'Regression Analysis (Linear, Logistic) & Diagnostics', 'Correlation vs. Causation Analysis'] },
      { title: 'Applied Machine Learning (ML)', duration: '3 Weeks', topics: ['Supervised Learning: Decision Trees, Random Forests, KNN', 'Unsupervised Learning: K-Means Clustering, Autoencoders', 'Reinforcement Learning: Q-Learning, DQN, Policy Gradients', 'Feature Engineering & Model Selection', 'Model Tuning & Evaluation Metrics', 'Practical Applications: Fraud Detection, Recommendations'] },
      { title: 'Neural Networks & Deep Learning', duration: '2 Weeks', topics: ['Neurons & Perceptrons: Building Blocks', 'Fully Connected Neural Networks (ANNs)', 'Deep Learning Architectures: CNNs & RNNs', 'Optimizers & Activation Functions (ReLU, Adam, SoftMax)', 'Computer Vision: Image Representation & Channels', 'Mastering Gradio for Model Interaction'] },
      { title: 'GenAI Foundations & LLMs', duration: '2 Weeks', topics: ['Transformers & Attention Mechanisms', 'Large Language Models (LLMs): BERT, GPT, Llama', 'Sequence-to-Sequence (Seq2Seq) Models', 'Hugging Face Transformer Pipeline', 'Transfer Learning in NLP & Fine-tuning GPT', 'Statistical & Neural Language Models'] },
      { title: 'Advanced GenAI Techniques', duration: '2 Weeks', topics: ['Prompt Engineering: Crafting Effective Prompts', 'Retrieval-Augmented Generation (RAG)', 'LangChain & LlamaIndex for AI Apps', 'Vector Databases: Managing High-Dimensional Data', 'ChatGPT Clones & Gemini Integration', 'Responsible AI: Ethics, Bias & Fairness'] },
      { title: 'AI on Azure & MLOps', duration: '2 Weeks', topics: ['Cloud AI Deployment on Microsoft Azure', 'Version Control with Git & Github for Data Science', 'MLOps Fundamentals: Pipelines & Lineage', 'CI/CD for ML & A/B Testing', 'Monitoring Model Performance & Containerization', 'Data Governance & Future Trends in GenAI'] }
    ]
  },
  {
    id: 'data-science-gen-ai',
    imgUrl: '/images/data-science-gen-ai-logo.png',
    title: 'Data Science with Gen AI',
    duration: '4.5 Months',
    level: 'Beginner to Advanced',
    desc: 'Equip yourself with the latest skills in Data Science by leveraging the power of Generative AI. Master core concepts from data wrangling to model deployment to solve real-world problems.',
    badge: 'Best Seller',
    badgeColor: '#ff6b35',
    partnerBadge: true,
    brochureUrl: '/brochures/Data Science with Gen AI Course Brochure.pdf',
    quotation: '“Data Science remains one of India’s highest-paying tech careers, with fresher salaries starting around ₹6–10 LPA and experienced professionals earning ₹20+ LPA.”',
    source: 'Glassdoor & Industry Salary Reports',
    syllabus: ['Excel & SQL Mastery', 'Power BI Visualization', 'Python & Statistics', 'Machine Learning', 'GenAI & Deep Learning'],
    modules: [
      { title: 'Excel for Data Science', duration: '2 Weeks', topics: ['Data Cleaning & Wrangling Techniques', 'Advanced Formulas & Statistical Functions', 'Pivot Tables & Interactive Charts', 'Data Automation & Macros', 'Advanced Visualization Templates', 'DAX Essentials for Applied Analysis'] },
      { title: 'SQL & Database Management', duration: '2 Weeks', topics: ['RDBMS Fundamentals & MySQL Installation', 'Data Definition & Manipulation (DDL, DML)', 'Data Query Language (DQL) & Advanced Joins', 'Subqueries & Window Functions', 'Transaction Control Language (TCL)', 'Database Security & SQL Injection Prevention'] },
      { title: 'Power BI Business Intelligence', duration: '2 Weeks', topics: ['Data Storytelling & Visualization Principles', 'Connecting & Transforming Data (Power Query)', 'Advanced Data Modeling & Relationships', 'Creating Compelling Dashboards', 'DAX (Data Analysis Expressions) Basics', 'Power BI Service: Publishing & Sharing'] },
      { title: 'Python for Data Science', duration: '3 Weeks', topics: ['Foundational Coding Skills & IDE Setup', 'Data Manipulation with NumPy & Pandas', 'Visualization with Matplotlib & Seaborn', 'Web Scraping & Data Extraction', 'Regular Expressions & Pattern Matching', 'Testing & Unit Tests for Data Scripts'] },
      { title: 'Statistics & Math Essentials', duration: '2 Weeks', topics: ['Descriptive Statistics & Data Distribution', 'Inferential Statistics & Hypothesis Testing', 'Linear Algebra: Vectors, Matrices & PCA', 'Calculus: Differentiation & Optimization', 'Regression & Correlation Analysis', 'Probability & Distributions for Data Science'] },
      { title: 'Applied Machine Learning (ML)', duration: '3 Weeks', topics: ['Supervised Learning: Regression & Classification', 'Unsupervised Learning: Clustering & Autoencoders', 'Model Building, Evaluation & Selection', 'Feature Engineering & Data Preparation', 'Support Vector Machines (SVM)', 'ML Algorithms: KNN, Trees & Ensemble Methods'] },
      { title: 'Deep Learning & Neural Networks', duration: '2 Weeks', topics: ['Artificial Neural Networks (ANNs) Foundations', 'Convolutional (CNNs) & Recurrent (RNNs) Networks', 'Natural Language Processing (NLP) with LLMs', 'Computer Vision & Object Detection', 'Optimizers & Activation Functions', 'Image & Video Generation Fundamentals'] },
      { title: 'GenAI & Project Methodology', duration: '2 Weeks', topics: ['Foundations of GenAI (GANs, VAEs, Transformers)', 'Large Language Models (LLMs) for Data Science', 'Advanced GenAI: RAG & Prompt Engineering', 'CRISP-DM Project Methodology', 'Model Deployment with Streamlit & Gradio', 'Ethical Considerations & Responsible AI'] }
    ]
  },
  {
    id: 'data-analytics-gen-ai',
    imgUrl: '/images/Data analytics with gen ai logo.png',
    title: 'Data Analytics with Gen AI',
    duration: '4.5 Months',
    level: 'Beginner Friendly',
    desc: 'Master the practical skills to analyze data effectively and leverage Generative AI for enhanced insights. Learn to draw conclusions from datasets and inform data-driven decision-making.',
    badge: 'Trending',
    badgeColor: '#667eea',
    partnerBadge: true,
    brochureUrl: '/brochures/Data Analytics with Gen AI Course Brochure.pdf',
    quotation: '“India’s demand for Data Analysts continues to grow rapidly as businesses increasingly rely on data-driven decision making. Average salaries for Data Analysts in India now range between ₹6–12 LPA.”',
    source: 'Glassdoor & Coursera Salary Insights',
    syllabus: ['Advanced Excel & SQL', 'Power BI Dashboards', 'Python for Analytics', 'Statistics & ML', 'GenAI Tools'],
    modules: [
      { title: 'Advanced Excel', duration: '2 Weeks', topics: ['Excel Shortcuts & Data Formatting', 'Importing Data from Web, Text & CSV', 'Text Functions for Data Cleaning', 'Data Analysis: Vlookup & Aggregate Functions', 'Power Query Editor for Transformation', 'Pivot Tables, Charts & Reporting Dashboards'] },
      { title: 'SQL Database Analysis', duration: '2 Weeks', topics: ['Getting Started with MySQL & SQL Syntax', 'Data Querying: Select, Where, Order By', 'Joins: Inner, Left, Right & Outer', 'Aggregate Functions & Grouping Data', 'Subqueries, Views & Stored Procedures', 'Data Normalization & Relational Models'] },
      { title: 'Microsoft Power BI', duration: '2 Weeks', topics: ['Business Intelligence Tools Introduction', 'Data Preparation using Power Query', 'Data Modeling: Star Schema & Snow Flake', 'Interactive Charts: Map, Tree Map & Multi-row Cards', 'DAX (Data Analysis Expressions) Implementation', 'Creating Professional Analytics Dashboards'] },
      { title: 'Python Programming Foundations', duration: '2 Weeks', topics: ['Python Syntax & Google Colab Setup', 'Datatypes, Variables & Operators', 'Control Flow: Loops & Conditionals', 'Data Structures: List, Tuple, Set, Dictionary', 'Functions & Lambda Expressions', 'Inbuilt Libraries: OS, Math, Random, Datetime'] },
      { title: 'Python for Data Analysis', duration: '3 Weeks', topics: ['File Handling & Regular Expressions', 'Pandas: Dataframes & EDA Methods', 'Data Cleaning & Visualisation with Pandas', 'Matplotlib & Seaborn for Data Stories', 'Web Scraping with Beautiful Soup', 'NumPy for Numerical Computing'] },
      { title: 'Statistics for Analytics', duration: '2 Weeks', topics: ['Statistics Terminologies & Analysis Types', 'Descriptive Statistics: Mean, Median, Mode', 'Measures of Dispersion: Range, IQR, Std, Skew', 'Identifying Data Distributions via Charts', 'Applying Stats on Real-time Datasets', 'Inferential Statistics Foundations'] },
      { title: 'Machine Learning Basics', duration: '2 Weeks', topics: ['Introduction to ML Concepts', 'Linear Regression Fundamentals', 'Polynomial Regression Overview', 'Classification: Logistic Regression', 'Model Evaluation for Analysts'] },
      { title: 'Gen-AI for Data Analysts', duration: '1 Week', topics: ['AI Tools for Enhanced Data Analysis', 'Prompting Techniques for Analysts', 'Introduction to Deep Learning Foundations', 'Future Horizons of GenAI in Analytics', 'Ethical Considerations & AI Impact'] }
    ]
  },
  {
    id: 'data-engineering',
    imgUrl: '/images/Data engineering logo.png',
    title: 'Data Engineering with Gen AI',
    duration: '3 Months',
    level: 'Intermediate',
    desc: 'Build robust data pipelines, ETL processes, and scalable data infrastructure with modern tools.',
    badge: null,
    badgeColor: null,
    partnerBadge: true,
    quotation: '“Modern organizations are heavily investing in AI-ready data infrastructure, making Data Engineering one of the most sought-after careers with average salaries around ₹11 LPA and higher for cloud-specialized professionals.”',
    source: 'Coursera & Industry Salary Reports',
    syllabus: ['Intro', 'Linux', 'SQL', 'Data Warehouse', 'Python', 'Big Data - Spark', 'Gen AI + Azure Data Engineer'],
    modules: [
      { title: 'Introduction & Linux Foundations', duration: '1 Week', topics: ['Course Overview', 'Linux Basics', 'Command Line Interface', 'File Systems'] },
      { title: 'SQL for Data Engineering', duration: '2 Weeks', topics: ['Advanced SQL', 'Query Optimization', 'Data Modeling', 'RDBMS'] },
      { title: 'Data Warehousing', duration: '2 Weeks', topics: ['Architecture', 'Star/Snowflake Schemas', 'ETL Processes', 'Cloud Data Warehouses'] },
      { title: 'Python for Data Engineering', duration: '2 Weeks', topics: ['Python Basics', 'Pandas & NumPy', 'Automation Scripts', 'API Integrations'] },
      { title: 'Big Data with Spark', duration: '2 Weeks', topics: ['Spark Architecture', 'PySpark', 'Distributed Computing', 'Optimization'] },
      { title: 'Gen AI Integration', duration: '1 Week', topics: ['LLMs for Data Engineering', 'Automating ETL with AI', 'Data Synthetic Generation'] },
      { title: 'Azure Data Engineer', duration: '2 Weeks', topics: ['Azure Data Factory', 'Azure Synapse', 'Azure Databricks', 'Cloud Security'] }
    ]
  },
  {
    id: 'digital-marketing-ai',
    imgUrl: '/images/Digital Marketing with AI.png',
    title: 'Digital Marketing with AI',
    duration: '3 Months',
    level: 'Beginner Friendly',
    desc: 'Equip yourself with practical skills to execute successful digital marketing strategies. Leverage cutting-edge AI tools for optimized performance, deeper audience insights, and automated content creation.',
    badge: 'Filling Fast',
    badgeColor: '#ffc107',
    brochureUrl: '/brochures/Digital Marketing With AI Course Brochure.pdf',
    quotation: '“AI-powered marketing skills such as SEO automation, AI content generation, analytics, and personalization are creating new career opportunities in digital marketing.”',
    source: 'Naukri Hiring Trends Report',
    syllabus: ['SEO & SEM Mastery', 'Google Ads & Analytics', 'Social Media Marketing', 'AI Content Creation', 'Email Automation'],
    modules: [
      { title: 'Digital Marketing & SEO Foundations', duration: '1 Week', topics: ['Latest Digital Marketing Trends & SMART Goals', 'Advanced SEO: On-page & Off-page Techniques', 'Keyword Research Tools & Strategies', 'Google Search Console Integration', 'Introduction to AI Tools in Digital Marketing'] },
      { title: 'AI Tools & Google Ads Strategy', duration: '2 Weeks', topics: ['Google Ads Strategy & Optimization', 'Creating Effective Search & Display Campaigns', 'Ad Rank, Extensions & Quality Score', 'AI for SEO & Content Optimization', 'AI for Social Media Scheduling & Analytics'] },
      { title: 'WordPress & Brand Strategy', duration: '1 Week', topics: ['Domain Registration & Web Hosting Concepts', 'WordPress Installation & Theme Customization', 'Installing Essential Plugins & Creating Content', 'Google My Business & Local SEO', 'Elements of a Brand & Developing Brand Strategy'] },
      { title: 'Advanced SEO & Technical Analysis', duration: '2 Weeks', topics: ['Technical SEO: Meta Tags & Descriptions', 'Link Building Strategies & Social Signals', 'Analyzing Performance with Search Console', 'SEO Analysis & Competitive Research', 'Content Optimization Workflows'] },
      { title: 'Google Ads & Video Marketing', duration: '1 Week', topics: ['Setting up Professional Ads Accounts', 'Keyword Match Types & Ad Creation', 'Display & Video Campaign Management', 'YouTube Marketing & Video SEO', 'Monetization Strategies & Video Content'] },
      { title: 'Social Media Marketing Ecosystem', duration: '2 Weeks', topics: ['Facebook Marketing: Ads Manager & Pages', 'Instagram Algorithms, Reels & Advertising', 'LinkedIn for Business & Campaign Creation', 'Target Audience Research & Behavior', 'Building Your Personal & Business Brand'] },
      { title: 'Content, Email & Affiliate Marketing', duration: '2 Weeks', topics: ['Influencer Marketing: Finding & Collaborating', 'Content Marketing Strategy & Types', 'Email Marketing: List Building & Campaigns', 'Advanced Automation & Personalization', 'Affiliate Marketing: Strategies for Success'] },
      { title: 'Design, Analytics & AI Content', duration: '1 Week', topics: ['Design Thinking with Canva for Visuals', 'Google Analytics (GA4): Events & Goals', 'Google Data Studio: Reporting & Dashboards', 'AI for Video & Graphic Content Creation', 'Predictive Analytics in Email Marketing'] }
    ]
  },
  {
    id: 'agentic-app-dev',
    imgUrl: '/images/Agentic Application Dev logo.png',
    title: 'Full Stack Vibe Coding',
    duration: '2 Months',
    level: 'Beginner Friendly',
    desc: 'The world\'s first AI-Only Full Stack Development Course. Build complete web, mobile, and backend applications using only AI prompts. No prior coding knowledge required.',
    badge: 'New Launch',
    badgeColor: '#00d2ff',
    partnerBadge: true,
    brochureUrl: '/brochures/Full Stack Vibe Coding Course Brochure.pdf',
    quotation: '“Full Stack Developers with AI-assisted coding skills are becoming highly valuable as companies adopt AI-powered software development workflows to improve productivity and faster deployment.”',
    source: 'Reuters India Technology Report',
    syllabus: ['Prompt Engineering', 'AI Web Development', 'AI-Powered Flutter Apps', 'Firebase & MySQL', 'Full Stack Projects'],
    modules: [
      { title: 'Intro to Vibe Coding & Tool Setup', duration: '1 Week', topics: ['What is Vibe Coding? The AI-First Developer', 'Tools Setup: ChatGPT, Replit, Cursor, v0.dev, GitHub Copilot', 'Build a Personal Portfolio Website (no HTML/CSS knowledge)', 'Prompt Engineering for Web/App UI', 'Assignment: Build your first 3-page AI website'] },
      { title: 'AI Web Development', duration: '1 Week', topics: ['Build navigation, forms, layouts, and buttons via AI', 'Responsive UI styling with AI-generated CSS', 'Add logic (form validation) with AI', 'Deploy on Netlify/Replit', 'Assignment: Complete a full static site with form handling'] },
      { title: 'AI-powered Flutter Apps', duration: '1 Week', topics: ['Build mobile navigation, forms, and layouts via AI', 'Responsive mobile UI styling with AI-generated CSS', 'Add mobile logic (form validation) with AI', 'Create .apk and .exe installers', 'Deployment strategies for mobile applications'] },
      { title: 'Firebase Backend + AI Prompts', duration: '1 Week', topics: ['Setup Firebase Project + Realtime DB via AI', 'Connect Web/Flutter app to Firebase Auth & DB', 'Store and retrieve data (NoSQL structure prompts)', 'Protect routes, enable user registration/login', 'Assignment: Build a Feedback App with Firebase'] },
      { title: 'MySQL Integration via AI', duration: '1 Week', topics: ['Install MySQL and explore SQL using prompts', 'Prompt AI to create tables and CRUD operations', 'Build backend APIs using AI prompts', 'Connect Web/Flutter app to MySQL backend', 'Assignment: CRUD-based blog or task manager'] },
      { title: 'Full Stack Project (Web+App+Backend)', duration: '1 Week', topics: ['Plan Project (E-Commerce, LMS, or Booking App)', 'Build Frontend UI (Web + Flutter) via AI prompts', 'Add Backend integration (Firebase or MySQL)', 'Debug + Test across devices (Web + Mobile + Desktop)', 'Assignment: Finalize & Deploy Full Stack Project'] },
      { title: 'Portfolio + Freelancing', duration: '1 Week', topics: ['Build AI-generated Portfolio Website (with GitHub Projects)', 'Freelancing Tips – Fiverr, Upwork, Local Clients', 'Resume, LinkedIn, and Demo Video Creation using AI', 'Assignment: Launch Portfolio + Apply to 1 job/gig', 'Building your personal brand as an AI Developer'] },
      { title: 'Bonus Projects + Demo Day', duration: '1 Week', topics: ['Extra Project Ideas – Chatbots, Dashboards, CMS, etc.', 'Convert Web → App → .exe using AI pipeline', 'Test AI Agent Collaboration (Claude, AutoDev, etc.)', 'Final Project Polish + Presentation Prep', 'Final Demo Day: Project Showcase & Distribution'] }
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
    quotation: '“With rising cyber threats and AI-powered attacks, cybersecurity professionals skilled in AI-driven threat detection and automation are becoming increasingly valuable in India.”',
    source: 'Industry Hiring Trends',
    syllabus: ['Threat Intelligence', 'AI Anomaly Detection', 'Network Security', 'Automated Response'],
    modules: [
      { title: 'AI in Cyber Security Overview', duration: '4 Weeks', topics: ['Modern Threat Landscape', 'Machine Learning for Security', 'Data Collection for Security AI', 'Privacy in AI Security'] },
      { title: 'Threat Detection & Prevention', duration: '6 Weeks', topics: ['Anomaly Detection Algorithms', 'Malware Analysis with ML', 'Phishing Detection', 'Intrusion Detection Systems (IDS)'] },
      { title: 'Security Operations & Automation', duration: '5 Weeks', topics: ['SOAR Platforms', 'Automated Incident Response', 'AI-Driven Threat Hunting', 'Security Orchestration'] },
      { title: 'Advanced AI Security Topics', duration: '5 Weeks', topics: ['Adversarial Machine Learning', 'Defending AI Systems', 'Zero Trust with AI', 'Regulatory Compliance'] }
    ]
  },
  {
    id: 'cloud-ai',
    imgUrl: '/images/Cloud with AI logo.png',
    title: 'Cloud Computing & DevOps (AWS & Azure)',
    duration: '3 Months (60 Hours)',
    level: 'Professional',
    desc: 'Unlocking the Future with Cloud Computing. AWS & Azure DevOps training has become an exciting field that can unlock endless career opportunities. Our instructor-led training will help you develop the skills you need to succeed in this dynamic industry through hands-on experience and practical knowledge.',
    badge: 'Professional',
    badgeColor: '#3a7bd5',
    partnerBadge: true,
    brochureUrl: '/brochures/AWS DevOps Course Broucher 1.pdf',
    quotation: '“Cloud and DevOps professionals continue to remain in strong demand as India’s digital economy expands rapidly through cloud adoption, automation, and AI integration.”',
    source: 'Reuters India IT Industry Growth Report',
    syllabus: ['AWS & Azure DevOps', 'Infrastructure as Code', 'CI/CD Pipelines', 'Docker & Kubernetes'],
    modules: [
      { title: 'DevOps & Cloud Fundamentals', duration: '2 Weeks', topics: ['DevOps Culture, Agile & CI/CD', 'SDLC vs DevOps Lifecycle', 'Azure Identity (Active Directory)', 'Governance & Compliance'] },
      { title: 'Linux, Networking & Version Control', duration: '2 Weeks', topics: ['Linux Architecture & Shell Scripting', 'TCP/IP, DNS, HTTP, CIDR', 'Git Architecture & Workflows', 'Azure Repos & GitHub Integration'] },
      { title: 'AWS Cloud Foundations', duration: '2 Weeks', topics: ['IAM, EC2, VPC', 'S3, RDS, DynamoDB', 'Auto Scaling & Load Balancers', 'Azure Compute & Storage Options'] },
      { title: 'Infrastructure as Code & Config Management', duration: '2 Weeks', topics: ['Terraform Architecture & State', 'Ansible Playbooks & Roles', 'Ansible with AWS', 'Azure Resource Manager (ARM)'] },
      { title: 'CI/CD Pipelines & Containerization', duration: '2 Weeks', topics: ['Jenkins & AWS CodePipeline', 'Azure DevOps Pipelines', 'Docker Architecture & AWS ECR', 'Kubernetes (EKS & AKS)'] },
      { title: 'Monitoring & Security', duration: '2 Weeks', topics: ['CloudWatch & CloudTrail', 'Azure Monitor & Alerts', 'Prometheus, Grafana & ELK', 'Network Watcher & Analytics'] }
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
    quotation: '“AI Product Management is emerging as a high-growth career in India as companies seek professionals who can bridge AI innovation with business strategy and product execution.”',
    source: 'Industry Hiring Trends & Salary Reports',
    syllabus: ['AI Strategy', 'Product Lifecycle', 'Ethical AI', 'Business Value'],
    modules: [
      { title: 'AI Strategy for PMs', duration: '3 Weeks', topics: ['Identifying AI Use Cases', 'Feasibility Assessment', 'Build vs Buy Decisions', 'AI Roadmap Planning'] },
      { title: 'Data & Model Management', duration: '3 Weeks', topics: ['Understanding Data Requirements', 'Model Evaluation for PMs', 'User Feedback Loops', 'Iterative AI Development'] },
      { title: 'UX & Ethics in AI', duration: '3 Weeks', topics: ['Designing AI Interfaces', 'Transparency & Explainability', 'Bias Mitigation', 'Responsible AI Frameworks'] },
      { title: 'Measuring AI Success', duration: '3 Weeks', topics: ['AI Business Metrics', 'ROI Calculation', 'A/B Testing AI Features', 'Go-to-Market for AI Products'] }
    ]
  },
  {
    id: 'python-django-dev',
    imgUrl: '/images/python-django-logo.png',
    title: 'Python Developer with Django',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    desc: 'Master full-stack web development with Python and Django. Learn to build robust, scalable web applications and manage databases with SQL.',
    badge: 'Popular',
    badgeColor: '#4b6cb7',
    partnerBadge: true,
    quotation: '“Python continues to dominate India’s tech hiring market due to its widespread use in AI, automation, backend development, and data science, with strong salary growth for AI-integrated developers.”',
    source: 'Indeed India & Glassdoor Salary Reports',
    syllabus: ['SQL Foundations', 'Python Programming', 'Django Framework', 'Web Deployment'],
    modules: [
      { title: 'SQL & Database Design', duration: '4 Weeks', topics: ['RDBMS Fundamentals & MySQL', 'DDL & DML Commands', 'Joins & Subqueries', 'Database Normalization', 'Relational Model Concepts'] },
      { title: 'Python Programming', duration: '4 Weeks', topics: ['Python Syntax & Foundations', 'Data Structures (Lists, Dicts, Sets)', 'Functions & Lambda Expressions', 'Object-Oriented Programming (OOP)', 'Modules & Package Management'] },
      { title: 'Django Web Framework', duration: '4 Weeks', topics: ['Django Architecture (MVT)', 'Models, ORM & Migrations', 'Views & URL Dispatching', 'Templates & Static Files', 'Forms & User Authentication'] }
    ]
  },
  {
    id: 'ai-essentials',
    imgUrl: '/images/ai-essentials-logo.png',
    title: 'AI Essentials',
    duration: '1 Month',
    level: 'Beginner',
    desc: 'Master the fundamental AI tools and techniques to enhance your daily productivity and creativity. From MS Office integration to advanced content generation and AI agents.',
    badge: 'Beginner Friendly',
    badgeColor: '#00d2ff',
    partnerBadge: true,
    quotation: '“AI literacy is rapidly becoming a core workplace skill in India as organizations across industries integrate AI into business operations, marketing, customer service, and analytics.”',
    source: 'Economic Times AI Workforce Survey',
    syllabus: ['Computer, Data & AI Fundamentals', 'Basics of MS Office & Google Apps', 'Generative AI Tools & Prompting', 'AI for Productivity & Creativity', 'Content Generation (Text, Audio, Video, Images)', 'AI Agents'],
    modules: [
      { title: 'Foundations & Productivity Tools', duration: '1 Week', topics: ['Computer & Data Basics', 'AI Fundamentals', 'MS Office & AI Integration', 'Google Apps with AI'] },
      { title: 'Generative AI & Prompting', duration: '1 Week', topics: ['GenAI Landscape', 'Prompt Engineering Basics', 'Advanced Prompting Techniques', 'ChatGPT & Gemini for Work'] },
      { title: 'AI for Creativity & Content', duration: '1 Week', topics: ['Text to Image/Video/Audio', 'Creative AI Workflows', 'AI in Digital Content', 'Design Tools with AI'] },
      { title: 'AI Agents & Future Tech', duration: '1 Week', topics: ['Introduction to AI Agents', 'Automating Tasks with Agents', 'Personal AI Assistants', 'Ethics & Future of AI'] }
    ]
  }
];

const FAQS = [
  { id: '1', question: "I am a fresher or someone from a non-IT background. Can I do a course?", answer: "Yes. You can attend a free career counselling session where our experts will guide you on how to start your career in IT and AI." },
  { id: '2', question: "Are the courses beginner friendly?", answer: "Yes. All our courses are designed for beginners. Topics are taught from the basics and scratch. Special attention is given to students from non-IT backgrounds. We also provide computer fundamentals sessions for beginners before the start of the course." },
  { id: '3', question: "Do you provide placement assistance?", answer: "Yes. We provide placement support including resume building, mock interviews, portfolio guidance, and job assistance." },
  { id: '4', question: "Do you provide internships?", answer: "Yes. After course completion, we provide a 3-month internship where students work on real-time projects with our partner companies to gain hands-on experience. A separate internship letter will also be provided." },
  { id: '5', question: "What is the mode of teaching?", answer: "Our classes are hybrid, with both online and offline learning options available. Class recordings and notes are also provided." },
  { id: '6', question: "Why should I choose TechZone Academy?", answer: "TechZone Academy focuses on practical learning, real-time projects, internships, mentorship from industry experts, and career-oriented training to help students become job-ready." }
];

const BRANCHES = [
  { id: 'lakdikapul', city: 'Lakdikapul', address: "Synosoft building Second Floor, Chicha's Restaurant Lane, P & T Officers Colony, Veer Nagar, Lakdikapul, Hyderabad, Telangana 500004", tag: 'Main Campus', color: '#667eea', image: '/images/Techzone Academy image..webp' },
  { id: 'himayat-nagar', city: 'Himayat Nagar', address: 'Skill Spectrum, Badam Galli, Gagan Mahal, Himayat Nagar, Hyderabad, Telangana 500029', tag: 'Branch', color: '#4facfe', image: '/images/Techzone Himayat Nagar.jpeg' },
];

const TESTIMONIALS = [
  { id: '1', name: "Hamza Baig", text: "I joined TechZone Software Academy and Research Center where I learned a lot about software development, data engineering, and industry-relevant tools. The trainers were very supportive and explained every concept in a simple and practical way, which helped me build strong technical skills. After completing my course, the academy itself offered me an internship. During the internship, I got hands-on experience by working on real projects, which boosted my confidence and industry knowledge. The best part is that after the internship, TechZone Software Academy and Research Center hired me as part of their own team. I feel proud to be associated with this academy, and I highly recommend it to anyone who wants to build a successful career in the IT field.", url: "https://share.google/47kPONmHkDzUCoRz3" },
  { id: '2', name: "Sidrah Midhath", text: "Had an amazing experience with Techzone! The seminars were really informative and adaptive. Being from a non-tech background I never knew the potential of AI which I now know after these classes! So, Thankyou Techzone for this opportunity😃", url: "https://share.google/iMWZ4CFJ41LWiKkoX" },
  { id: '3', name: "Sayeed Ahmed Khan", text: "This institute was referred by my friends circle, my view on this institute since day one has been excellent. The technical assistance by the faculty and staff is always available. Whatever trouble you have regarding concepts or whether doubts there is always help for you. The instructors make sure you understand the concepts thoroughly by providing assignments. I will let you know the outcome of my course here in TechZone Academy, Once my course is completed.", url: "https://share.google/CsULN44lo2b8Etjhq" },
  { id: '4', name: "Mohamed Moawia", text: "I would definitely recommend Tech Zone Academy to anyone who wants to improve their skills in technology and data.", url: "https://share.google/5In6ZXwckvfUx3ma4" },
  { id: '5', name: "Samreen Begum", text: "I would firstly,like to thank Hakeem sir, director of techzone for organizing this workshop. Secondly, I would like to thank Mr Adnan sir for introducing us to the feild of AI. This workshop sessions were very useful for us and I would like to continue to build my career in this field just because of Adnan sir's explaination.", url: "https://share.google/OeEgqpD5rK36VCpnk" }
];

const EVENTS = [
  {
    id: 'demo-class-update-2026',
    title: '',
    description: '',
    date: '2026-05-16',
    time: '4:30 PM IST',
    location: 'Lakdikapul Main Campus',
    image: '/images/Demo class update.jpeg',
    type: 'upcoming',
    registrationLink: '/contact',
  },
  {
    id: 'manuu-seminar-2026',
    title: 'Seminar: Exploring Opportunities in AI, Data Science and Big Data',
    description: 'TechZone Academy conducted a successful seminar at MANUU, Gachibowli, exploring the future of AI, Data Science, and Big Data with aspiring engineers. Our experts shared insights on career paths and industry trends.',
    date: '2023-06-15',
    time: '11:00 AM – 2:00 PM IST',
    location: 'MANUU, Gachibowli, Hyd',
    image: '/images/TechZone event in MANUU.webp',
    type: 'past',
    gallery: [
      '/images/TechZone event in MANUU.webp',
      '/images/TechZone event in MANUU 2.webp',
      '/images/TechZone event in MANUU 3.webp'
    ],
    video: '/images/TechZone event in MANUU video.mp4',
    recapLink: 'recap-modal',
  },
  {
    id: 'media-plus-workshop-2026',
    title: 'AI Workshop at Media Plus Auditorium',
    description: 'An intensive AI workshop held at Media Plus Auditorium, focusing on the practical applications of Artificial Intelligence, generative AI breakthroughs, and personalized career counselling for students.',
    date: '2026-02-15',
    time: '10:00 AM – 1:00 PM IST',
    location: 'Media Plus Auditorium, Hyderabad',
    image: '/images/AI workshop at media plus auditorium.jpeg',
    type: 'past',
    gallery: [
      '/images/AI workshop at media plus auditorium.jpeg',
      '/images/AI workshop at media plus auditorium 2.jpeg',
      '/images/AI workshop at media plus auditorium 3.jpeg',
      '/images/AI workshop at media plus auditorium video 2.mp4',
      '/images/Counselling students after AI workshop at media plus auditorium.mp4'
    ],
    video: '/images/AI workshop at media plus auditorium video.mp4',
    recapLink: 'recap-modal',
  },
];

// --- Static Blogs Data ---
const BLOGS = [
  {
    id: 'hyderabad-ai-boom',
    title: 'The Hyderabad AI Boom: Inside the City\'s High-Paying AIML & GenAI Roles',
    excerpt: 'Hyderabad has rapidly evolved into one of India’s top tech centers for AI and Machine Learning. Discover the local salary ranges (from ₹6 to ₹35+ LPA) and the key tech companies actively hiring AIML talent in HITEC City and Gachibowli.',
    author: 'Career Advisor',
    date: 'May 22, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-22T10:00:00Z")),
    readTime: '6 min read',
    category: 'Careers & Salaries',
    image: 'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://www.ambitionbox.com/salaries/ai-engineer-salary/hyderabad-location',
    status: 'published'
  },
  {
    id: 'transitioning-data-science',
    title: 'Transitioning to Data Science: The Skill Roadmap for ₹12+ LPA Careers',
    excerpt: 'The demand for skilled Data Scientists in India is at an all-time high. Learn the structured roadmap—combining SQL, Python, machine learning, and business intelligence—needed to stand out and break into mid-level positions.',
    author: 'Coursera Editorial',
    date: 'May 21, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-21T10:00:00Z")),
    readTime: '8 min read',
    category: 'Career Guide',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://www.coursera.org/articles/how-to-become-a-data-scientist',
    status: 'published'
  },
  {
    id: 'agentic-ai-developers',
    title: 'Agentic AI Developers: India\'s Newest and Most In-Demand Tech Job',
    excerpt: 'With the release of autonomous frameworks like LangGraph and CrewAI, companies are now hiring specifically for Agentic AI Developers. Explore what this role entails, what skills are required, and why it\'s commanding a premium.',
    author: 'AI Recruiter',
    date: 'May 23, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-23T10:00:00Z")),
    readTime: '5 min read',
    category: 'Job Trends',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://blog.langchain.dev/langgraph/',
    status: 'published'
  },
  {
    id: 'demystifying-data-analytics',
    title: 'Demystifying Data Analytics: Landing High-Paying Roles in Tech Hubs',
    excerpt: 'Data Analysts are the bridge between raw data and business decisions. Discover how to leverage Excel, Power BI, SQL, and Python to land high-paying roles starting from ₹6 to ₹12 LPA in Hyderabad, Bangalore, and Pune.',
    author: 'Data Mentor',
    date: 'May 19, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-19T10:00:00Z")),
    readTime: '6 min read',
    category: 'Data Analytics',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://www.simplilearn.com/tutorials/data-analytics-tutorial/how-to-become-a-data-analyst',
    status: 'published'
  },
  {
    id: 'llamaindex-workflows',
    title: 'Introducing LlamaIndex Workflows: Building Event-Driven Agentic AI',
    excerpt: 'Standard RAG pipelines are transitioning into autonomous, event-driven agentic workflows. Discover how LlamaIndex Workflows enable loops, branching, and stateful multi-step AI reasoning for enterprise applications.',
    author: 'LlamaIndex Blog',
    date: 'May 18, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-18T10:00:00Z")),
    readTime: '7 min read',
    category: 'Agentic AI',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://www.llamaindex.ai/blog/introducing-workflows-beta-a-new-way-to-create-complex-ai-applications-with-llamaindex',
    status: 'published'
  },
  {
    id: 'learning-ai-courses',
    title: 'How to Learn Artificial Intelligence: A Complete Guide to Top AI Courses',
    excerpt: 'Interested in launching a career in AI but don\'t know where to start? Explore the step-by-step path to learn python, data science, and machine learning, plus the top online courses and professional certificates.',
    author: 'Developer Relations',
    date: 'May 17, 2026',
    createdAt: Timestamp.fromDate(new Date("2026-05-17T10:00:00Z")),
    readTime: '5 min read',
    category: 'AI Courses',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    articleUrl: 'https://www.coursera.org/articles/how-to-learn-artificial-intelligence',
    status: 'published'
  }
];

// --- Seeding Logic ---

export async function seedFirestore() {
  console.log("Starting Firestore Seeding...");

  try {
    // 1. Seed Courses
    for (const course of COURSES) {
      await setDoc(doc(db, "courses", course.id), course);
      console.log(`Seeded Course: ${course.title}`);
    }

    // 2. Seed FAQs
    // First, cleanup old FAQs that are no longer in the list
    const { getDocs, deleteDoc } = await import("firebase/firestore");
    const faqSnapshot = await getDocs(collection(db, "faqs"));
    const currentFaqIds = FAQS.map(f => f.id);
    
    for (const docSnap of faqSnapshot.docs) {
      if (!currentFaqIds.includes(docSnap.id)) {
        await deleteDoc(doc(db, "faqs", docSnap.id));
        console.log(`Deleted obsolete FAQ: ${docSnap.id}`);
      }
    }

    for (const faq of FAQS) {
      await setDoc(doc(db, "faqs", faq.id), faq);
      console.log(`Seeded FAQ: ${faq.question}`);
    }

    // 3. Seed Branches
    for (const branch of BRANCHES) {
      await setDoc(doc(db, "branches", branch.id), branch);
      console.log(`Seeded Branch: ${branch.city}`);
    }

    // 4. Seed Testimonials
    for (const testimonial of TESTIMONIALS) {
      await setDoc(doc(db, "testimonials", testimonial.id), testimonial);
      console.log(`Seeded Testimonial: ${testimonial.name}`);
    }

    // 5. Seed Events
    // Cleanup obsolete events
    const eventSnapshot = await getDocs(collection(db, "events"));
    const currentEventIds = EVENTS.map(e => e.id);
    for (const docSnap of eventSnapshot.docs) {
      if (!currentEventIds.includes(docSnap.id)) {
        await deleteDoc(doc(db, "events", docSnap.id));
        console.log(`Deleted obsolete Event: ${docSnap.id}`);
      }
    }

    for (const event of EVENTS) {
      await setDoc(doc(db, "events", event.id), event);
      console.log(`Seeded Event: ${event.title}`);
    }

    // 6. Seed Blogs
    // Cleanup obsolete blogs
    const blogSnapshot = await getDocs(collection(db, "blogs"));
    const currentBlogIds = BLOGS.map(b => b.id);
    for (const docSnap of blogSnapshot.docs) {
      if (!currentBlogIds.includes(docSnap.id)) {
        await deleteDoc(doc(db, "blogs", docSnap.id));
        console.log(`Deleted obsolete Blog: ${docSnap.id}`);
      }
    }

    for (const blog of BLOGS) {
      await setDoc(doc(db, "blogs", blog.id), blog);
      console.log(`Seeded Blog: ${blog.title}`);
    }

    console.log("Firestore Seeding Completed Successfully!");
    return true;
  } catch (error) {
    console.error("Error seeding Firestore:", error);
    throw error;
  }
}
