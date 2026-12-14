// Every fact on the site lives here. Source of truth: the resume PDF.

export const profile = {
  name: 'Sanjai B',
  role: 'Software Engineer',
  email: 'sanjaibalasubramaniam26@gmail.com',
  github: 'https://github.com/Sanjai1232005',
  linkedin: 'https://www.linkedin.com/in/sanjai-balasubramaniam-38aa8b31b/',
  resume: 'https://drive.google.com/file/d/1QezueXRgLgrmMQ5XKBvf_0NfuNgRl1Vz/view?usp=sharing',
  status: 'Final-year B.Tech · Graduating March 2027',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export const impact = [
  { value: '10,000+', label: 'internal documents indexed for Zeus AI', where: 'Zetwerk' },
  { value: '<4 h', label: 'cost estimate turnaround, down from 2–3 days', where: 'Zetwerk' },
  { value: '~40%', label: 'less manual procurement effort', where: 'Zetwerk' },
  { value: '~60%', label: 'better sourcing-team response time', where: 'Zetwerk' },
];

export const principles = [
  {
    title: 'Start at the bottleneck',
    body: 'A cost estimate that takes days, a failure traced across services by hand, a proctor watching every screen. I pick the slow step first, then choose the technology.',
  },
  {
    title: 'Own the whole path',
    body: 'Interface, API, data model, container, cloud. A model call is one component; the product is everything around it.',
  },
  {
    title: 'Say what changed',
    body: 'Turnaround time, manual effort, detection accuracy. If the work mattered, there should be something to point at.',
  },
];

export const education = [
  {
    school: 'Amrita School of Engineering',
    detail: 'B.Tech, Computer and Communication Engineering',
    place: 'Chennai',
    date: 'Expected March 2027',
  },
  {
    school: 'Notre Dame of Holy Cross School',
    detail: 'Higher Secondary (12th)',
    place: 'Salem',
    date: '2023',
  },
];

export const experience = [
  {
    company: 'Zetwerk Manufacturing Businesses',
    role: 'Software Engineering Intern',
    period: 'Apr – Jun 2026',
    place: 'Bangalore',
    summary: 'Built enterprise AI tools for procurement and sourcing teams.',
    points: [
      'Developed Zeus AI, a RAG application over 10,000+ internal documents, with Pydantic AI orchestrating Claude, Gemini and GPT.',
      'Built an AI cost-estimation tool that parses bill-of-materials (BOM) inputs into procurement cost estimates.',
      'Cut estimate turnaround from 2–3 days to under 4 hours, reduced manual procurement effort by ~40% and improved sourcing-team response time by ~60%.',
    ],
    stack: ['Pydantic AI', 'Elasticsearch', 'OpenAI Embeddings', 'Claude', 'Gemini', 'GPT'],
    link: { href: '#zeus', label: 'Read the Zeus AI case study' },
  },
  {
    company: 'Hexaware Technologies',
    role: 'Software Engineering Intern',
    period: 'Nov 2025 – Jan 2026',
    place: 'Chennai',
    summary: 'Worked across frontend and backend of HexaStay, a hotel management web application.',
    points: [
      'Built the AngularJS frontend for hotel listings, room availability, booking management and user interactions.',
      'Implemented RESTful APIs with Spring Boot and PostgreSQL, deployed on AWS.',
      'Shipped iterative enhancements in an Agile team with Git-based version control.',
    ],
    stack: ['AngularJS', 'Spring Boot', 'PostgreSQL', 'AWS', 'Git'],
  },
  {
    company: 'Myra Foods',
    role: 'Freelance Full Stack Developer',
    period: '2025',
    place: 'Remote',
    summary: 'Built a food delivery platform end to end: menu browsing, ordering and real-time order tracking.',
    points: [
      'Developed a mobile-first AngularJS and Tailwind CSS frontend.',
      'Built the Node.js (Express) and MongoDB backend with REST APIs and authentication workflows.',
      'Containerized with Docker and deployed on Google Cloud.',
    ],
    stack: ['AngularJS', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Google Cloud'],
  },
];

export const projects = {
  zeus: {
    name: 'Zeus AI',
    context: 'Built during my internship at Zetwerk',
    tagline: 'Retrieval-augmented answers over a company’s own documents.',
    problem:
      'More than 10,000 internal documents: knowledge that a general-purpose model has never seen and cannot answer from on its own.',
    build: [
      ['Index', 'Documents embedded with OpenAI embeddings and stored for vector search in Elasticsearch.'],
      ['Orchestrate', 'Pydantic AI coordinates retrieval and generation.'],
      ['Generate', 'Multi-LLM by design, working across Claude, Gemini and GPT.'],
    ],
    stack: ['Pydantic AI', 'Elasticsearch', 'OpenAI Embeddings', 'Claude', 'Gemini', 'GPT'],
    note: 'Internal enterprise system, so there is no public repository or demo.',
  },
  // Source: the IncidentLens repository README. Update `results` when the final test-split run is published.
  incidentLens: {
    name: 'IncidentLens',
    context: 'Agentic AI · Final-year project',
    tagline: 'A team of agents that investigates outages and has to show its evidence.',
    problem:
      'When a microservice system breaks, the symptom often appears far from the cause. Finding it means correlating metrics, logs and traces by hand.',
    // Paste the deployed demo address here (e.g. 'https://incidentlens-demo.vercel.app/recordings').
    // Until it is set, the card falls back to the GitHub link so the button never breaks.
    demo: '',
    repo: 'https://github.com/Sanjai1232005/Incidentlens',
    design: [
      ['Compress', 'Deterministic tools turn raw telemetry into short evidence, served through a custom MCP server.'],
      ['Investigate', 'A LangGraph workflow runs metrics, logs and traces agents in parallel, with hybrid retrieval over runbooks and past incidents.'],
      ['Verify', 'Every claim must cite stored evidence; a verifier sends unsupported ones back to be re-planned.'],
      ['Approve', 'Proposed actions pause until a person approves, edits or rejects them.'],
    ],
    results: [
      ['15/15', 'dev incidents with the right service ranked first (statistical baseline: 6/15)'],
      ['0.84', 'Recall@5 for hybrid search with reranking (keyword search alone: 0.67)'],
      ['<$0.01', 'LLM cost per multi-agent investigation'],
    ],
    stack: ['LangGraph', 'MCP', 'Claude', 'Hybrid RAG', 'FastAPI', 'Postgres + pgvector', 'DuckDB', 'React'],
    note: 'Root-cause numbers come from the 15-incident dev split used for tuning, so they are optimistic; retrieval was scored on 60 labelled queries. Benchmark: RCAEval.',
  },
  proctor: {
    name: 'AI Exam Proctoring Platform',
    context: '1st Prize, TechBiz Hackathon',
    tagline: 'Two cameras watching, so one person does not have to.',
    problem: 'Manual invigilation of online exams does not scale without giving up exam integrity.',
    solution:
      'Dual-camera monitoring of face, gaze and room. MediaPipe Face Mesh and YOLOv8 flag suspicious activity inside a React and Flask application backed by MySQL.',
    stack: ['MediaPipe', 'YOLOv8', 'React', 'Flask', 'MySQL'],
    repo: 'https://github.com/Sanjai1232005/proctor',
    results: [
      ['~90%', 'face / gaze anomaly accuracy'],
      ['~70%', 'less manual monitoring'],
      ['50+', 'test sessions'],
    ],
  },
};

// `used` is only filled where the resume ties a skill to a specific piece of work.
const Z = 'Zetwerk';
const H = 'HexaStay';
const M = 'Myra Foods';
const P = 'Proctoring Platform';
const I = 'IncidentLens';
const s = (name, ...used) => ({ name, used });

export const skills = [
  {
    group: 'Generative & Agentic AI',
    items: [
      s('RAG', Z), s('Pydantic AI', Z), s('LangChain'), s('LangGraph', I), s('MCP', I),
      s('Elasticsearch vector search', Z), s('OpenAI Embeddings', Z), s('Hugging Face'),
    ],
  },
  { group: 'Machine Learning & Vision', items: [s('MediaPipe', P), s('YOLOv8', P), s('OpenCV')] },
  { group: 'Languages', items: [s('Python', Z, P, I), s('Java', H), s('JavaScript', H, M, P), s('SQL', H, P), s('C'), s('HTML')] },
  { group: 'Frontend', items: [s('React', P, I), s('AngularJS', H, M), s('Tailwind CSS', M)] },
  {
    group: 'Backend',
    items: [s('Node.js', M), s('Express', M), s('Spring Boot', H), s('Flask', P), s('FastAPI', I), s('REST APIs', H, M)],
  },
  { group: 'Databases', items: [s('PostgreSQL', H), s('MongoDB', M), s('MySQL', P), s('pgvector', I)] },
  {
    group: 'Tools & Infrastructure',
    items: [
      s('Docker', M), s('AWS', H), s('Google Cloud', M), s('Git', H),
      s('Postman'), s('VS Code'), s('Raspberry Pi'), s('Arduino'),
    ],
  },
];

export const achievements = [
  {
    rank: '1st',
    title: 'TechBiz Hackathon',
    body: 'Won for the AI-driven online proctoring platform. Amrita School of Engineering, Chennai.',
    prize: '₹30,000',
  },
  {
    rank: 'Finalist',
    title: 'IIT Madras Shaastra ’25',
    body: 'Industrial AI Hackathon. Selected as a finalist among the top teams.',
    prize: '300+ participants',
  },
  {
    rank: '3rd',
    title: 'Ingenium Hackathon',
    body: 'Organized by Amrita School of Engineering.',
    prize: '₹10,000',
  },
];
