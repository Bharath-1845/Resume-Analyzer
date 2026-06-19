// Comprehensive skill taxonomy and career role profiles

export const SKILL_TAXONOMY: string[] = [
  // Languages
  'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala', 'R', 'MATLAB', 'SQL', 'Bash', 'Shell', 'Perl',
  // Frontend
  'React', 'Angular', 'Vue', 'Next.js', 'Svelte', 'Redux', 'HTML', 'CSS', 'Tailwind', 'Bootstrap', 'Sass', 'jQuery', 'Webpack', 'Vite', 'Material UI',
  // Backend
  'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Ruby on Rails', 'Laravel', 'ASP.NET', 'GraphQL', 'REST', 'gRPC', 'Microservices',
  // Databases
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Cassandra', 'DynamoDB', 'SQLite', 'Oracle', 'Elasticsearch', 'Firebase', 'Supabase', 'Prisma',
  // Cloud / DevOps
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'CI/CD', 'GitHub Actions', 'GitLab CI', 'CircleCI', 'Linux', 'Nginx', 'Helm',
  // Data / ML
  'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Keras', 'XGBoost', 'LightGBM', 'Spark', 'Hadoop', 'Airflow', 'Kafka', 'Tableau', 'Power BI', 'Looker', 'dbt', 'Snowflake', 'Databricks', 'OpenCV', 'NLTK', 'spaCy', 'Hugging Face', 'LangChain', 'LLM',
  // Tools / Other
  'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Confluence', 'Figma', 'Postman', 'Swagger', 'Agile', 'Scrum', 'Kanban', 'TDD', 'Selenium', 'Cypress', 'Jest', 'PyTest', 'JUnit',
];

export interface RoleProfile {
  role: string;
  coreSkills: string[];
  preferredSkills: string[];
  certifications: string[];
  projectIdeas: string[];
  roadmap: { phase: string; tasks: string[] }[];
}

export const ROLE_PROFILES: RoleProfile[] = [
  {
    role: 'Software Engineer',
    coreSkills: ['Python', 'Java', 'JavaScript', 'SQL', 'Git', 'Data Structures', 'Algorithms', 'OOP', 'REST', 'Linux'],
    preferredSkills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Microservices', 'System Design', 'Testing'],
    certifications: ['AWS Certified Developer', 'Google Professional Cloud Developer', 'Oracle Java Certification'],
    projectIdeas: [
      'Build a scalable REST API with authentication and rate limiting',
      'Implement a distributed task queue with Redis and Celery',
      'Design a URL shortener with analytics and caching',
    ],
    roadmap: [
      { phase: 'Foundation', tasks: ['Master data structures & algorithms', 'Learn one language deeply (Python/Java)', 'Understand OOP and design patterns'] },
      { phase: 'Core Skills', tasks: ['Build REST APIs', 'Learn SQL and database design', 'Master Git workflows'] },
      { phase: 'Advanced', tasks: ['Study system design', 'Learn Docker & CI/CD', 'Practice scalability and caching'] },
    ],
  },
  {
    role: 'Full Stack Developer',
    coreSkills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'SQL', 'PostgreSQL', 'REST', 'Git', 'HTML', 'CSS'],
    preferredSkills: ['Next.js', 'Docker', 'AWS', 'GraphQL', 'Redis', 'Tailwind', 'MongoDB', 'CI/CD'],
    certifications: ['Meta Full-Stack Developer', 'AWS Certified Developer', 'FreeCodeCamp Full Stack Certification'],
    projectIdeas: [
      'Build a full-stack SaaS app with auth, payments, and dashboard',
      'Create a real-time collaboration tool with WebSockets',
      'Develop an e-commerce platform with cart and Stripe checkout',
    ],
    roadmap: [
      { phase: 'Frontend', tasks: ['Master React + TypeScript', 'Learn responsive CSS/Tailwind', 'State management with Redux/Zustand'] },
      { phase: 'Backend', tasks: ['Build Node.js/Express APIs', 'Design PostgreSQL schemas', 'Implement JWT auth'] },
      { phase: 'DevOps', tasks: ['Dockerize the app', 'Set up CI/CD', 'Deploy to AWS/Vercel'] },
    ],
  },
  {
    role: 'Frontend Developer',
    coreSkills: ['JavaScript', 'TypeScript', 'React', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Git', 'REST', 'Webpack'],
    preferredSkills: ['Next.js', 'Vue', 'Angular', 'GraphQL', 'Figma', 'Jest', 'Cypress', 'Accessibility', 'Framer Motion'],
    certifications: ['Meta Front-End Developer', 'Google UX Design Certificate', 'freeCodeCamp Responsive Web Design'],
    projectIdeas: [
      'Build a component library with Storybook and documentation',
      'Create an interactive dashboard with charts and data viz',
      'Develop a PWA with offline support and push notifications',
    ],
    roadmap: [
      { phase: 'Fundamentals', tasks: ['Master HTML/CSS/Semantics', 'Learn JavaScript ES6+', 'Responsive design & Flexbox/Grid'] },
      { phase: 'Framework', tasks: ['Learn React + hooks', 'State management', 'Build reusable components'] },
      { phase: 'Polish', tasks: ['Testing with Jest/Cypress', 'Performance optimization', 'Accessibility (a11y)'] },
    ],
  },
  {
    role: 'Backend Developer',
    coreSkills: ['Python', 'Java', 'Node.js', 'SQL', 'PostgreSQL', 'REST', 'Docker', 'Git', 'Linux', 'Microservices'],
    preferredSkills: ['Kubernetes', 'Redis', 'Kafka', 'GraphQL', 'gRPC', 'AWS', 'Spring Boot', 'Django', 'CI/CD'],
    certifications: ['AWS Certified Solutions Architect', 'Oracle Database Certification', 'MongoDB Developer Certification'],
    projectIdeas: [
      'Build a microservices-based e-commerce backend',
      'Design a high-throughput API gateway with caching',
      'Create an event-driven system with Kafka and consumers',
    ],
    roadmap: [
      { phase: 'Core', tasks: ['Master a backend language', 'Learn SQL & database design', 'Build REST APIs'] },
      { phase: 'Architecture', tasks: ['Learn microservices', 'Message queues (Kafka/RabbitMQ)', 'Caching with Redis'] },
      { phase: 'Scale', tasks: ['Docker & Kubernetes', 'Load balancing', 'Monitoring & observability'] },
    ],
  },
  {
    role: 'Data Analyst',
    coreSkills: ['Python', 'SQL', 'Pandas', 'Tableau', 'Power BI', 'Excel', 'Statistics', 'Data Visualization', 'Git'],
    preferredSkills: ['R', 'Snowflake', 'dbt', 'Looker', 'Airflow', 'NumPy', 'Matplotlib', 'Seaborn', 'BigQuery'],
    certifications: ['Google Data Analytics Certificate', 'Microsoft Power BI Certification', 'Tableau Desktop Specialist'],
    projectIdeas: [
      'Build an end-to-end sales analytics dashboard with SQL + Tableau',
      'Perform customer segmentation analysis with Python',
      'Create an automated ETL pipeline with Airflow and dbt',
    ],
    roadmap: [
      { phase: 'Foundations', tasks: ['Master SQL queries', 'Learn Excel/Statistics', 'Python with Pandas'] },
      { phase: 'Visualization', tasks: ['Learn Tableau/Power BI', 'Build dashboards', 'Storytelling with data'] },
      { phase: 'Advanced', tasks: ['Learn dbt for transforms', 'ETL with Airflow', 'Cloud data warehouses'] },
    ],
  },
  {
    role: 'Data Scientist',
    coreSkills: ['Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Statistics', 'Machine Learning', 'Git'],
    preferredSkills: ['PyTorch', 'Keras', 'Spark', 'NLTK', 'spaCy', 'Tableau', 'Airflow', 'Feature Engineering', 'Deep Learning'],
    certifications: ['Google Data Science Certificate', 'AWS Machine Learning Specialty', 'TensorFlow Developer Certificate'],
    projectIdeas: [
      'Build a churn prediction model with feature engineering',
      'Develop a recommendation system using collaborative filtering',
      'Create an NLP sentiment analysis pipeline for product reviews',
    ],
    roadmap: [
      { phase: 'Math & Stats', tasks: ['Linear algebra & calculus', 'Probability & statistics', 'Hypothesis testing'] },
      { phase: 'ML Core', tasks: ['Scikit-learn algorithms', 'Feature engineering', 'Model evaluation & tuning'] },
      { phase: 'Advanced', tasks: ['Deep learning (TensorFlow/PyTorch)', 'NLP & computer vision', 'MLOps deployment'] },
    ],
  },
  {
    role: 'Machine Learning Engineer',
    coreSkills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Docker', 'Kubernetes', 'AWS', 'MLOps', 'Git', 'SQL'],
    preferredSkills: ['Kubeflow', 'MLflow', 'Airflow', 'Kafka', 'Spark', 'CUDA', 'ONNX', 'Feature Store', 'CI/CD'],
    certifications: ['AWS Machine Learning Specialty', 'GCP Professional ML Engineer', 'TensorFlow Developer Certificate'],
    projectIdeas: [
      'Deploy a real-time inference API with model serving and monitoring',
      'Build an MLOps pipeline with MLflow and automated retraining',
      'Train and serve a computer vision model for object detection',
    ],
    roadmap: [
      { phase: 'ML Foundations', tasks: ['Master Scikit-learn', 'Learn TensorFlow/PyTorch', 'Model evaluation metrics'] },
      { phase: 'Engineering', tasks: ['Docker for ML', 'Model serving (TF Serving/FastAPI)', 'CI/CD for models'] },
      { phase: 'MLOps', tasks: ['MLflow/Kubeflow', 'Feature stores', 'Monitoring & drift detection'] },
    ],
  },
  {
    role: 'Cloud Engineer',
    coreSkills: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'CI/CD', 'Networking', 'Python'],
    preferredSkills: ['Helm', 'Ansible', 'Jenkins', 'Prometheus', 'Grafana', 'Lambda', 'EKS', 'CloudFormation', 'Bash'],
    certifications: ['AWS Solutions Architect Associate', 'Certified Kubernetes Administrator (CKA)', 'HashiCorp Terraform Associate'],
    projectIdeas: [
      'Provision a multi-environment infra with Terraform modules',
      'Build a Kubernetes platform with Helm and GitOps',
      'Design a serverless event-driven pipeline on AWS',
    ],
    roadmap: [
      { phase: 'Fundamentals', tasks: ['Linux & networking basics', 'Learn one cloud (AWS/Azure/GCP)', 'Scripting with Python/Bash'] },
      { phase: 'Infrastructure', tasks: ['Infrastructure as Code (Terraform)', 'Docker & Kubernetes', 'CI/CD pipelines'] },
      { phase: 'Platform', tasks: ['Monitoring (Prometheus/Grafana)', 'Security & IAM', 'Cost optimization'] },
    ],
  },
  {
    role: 'Cybersecurity Analyst',
    coreSkills: ['Networking', 'Linux', 'Python', 'Security', 'Wireshark', 'Nmap', 'SIEM', 'Incident Response', 'Cryptography', 'Bash'],
    preferredSkills: ['Burp Suite', 'Metasploit', 'Splunk', 'Penetration Testing', 'OWASP', 'Active Directory', 'Cloud Security', 'IAM', 'NIST'],
    certifications: ['CompTIA Security+', 'CISSP', 'CEH (Certified Ethical Hacker)', 'AWS Security Specialty'],
    projectIdeas: [
      'Build a SIEM lab with Splunk and log correlation rules',
      'Conduct a penetration test report on a vulnerable web app',
      'Develop a Python tool for automated vulnerability scanning',
    ],
    roadmap: [
      { phase: 'Foundations', tasks: ['Networking & TCP/IP', 'Linux fundamentals', 'Security principles (CIA triad)'] },
      { phase: 'Offensive/Defensive', tasks: ['Learn Wireshark/Nmap', 'Web security (OWASP Top 10)', 'SIEM tools (Splunk)'] },
      { phase: 'Specialization', tasks: ['Incident response', 'Cloud security', 'Earn Security+/CEH'] },
    ],
  },
];

// Additional technical keywords used for ATS keyword density and JD matching
export const TECH_KEYWORDS: string[] = [
  'agile', 'scrum', 'ci/cd', 'deployment', 'scalable', 'microservices', 'api', 'authentication',
  'authorization', 'optimization', 'automation', 'monitoring', 'logging', 'testing', 'unit test',
  'integration', 'migration', 'refactoring', 'performance', 'security', 'encryption', 'cloud',
  'containerization', 'orchestration', 'pipeline', 'etl', 'analytics', 'machine learning',
  'deep learning', 'nlp', 'computer vision', 'visualization', 'dashboard', 'reporting',
  'collaboration', 'leadership', 'mentorship', 'architecture', 'design patterns', 'debugging',
];
