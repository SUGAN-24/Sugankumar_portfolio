export interface ProjectItem {
  id: string;
  episodeNumber: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Completed' | 'In Development';
  year: string;
  thumbnail: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  screenshots: {
    title: string;
    caption: string;
    image: string;
    isConceptPreview?: boolean;
  }[];
}

export interface JourneyItem {
  id: string;
  episode: string;
  type: 'Education' | 'Internship';
  title: string;
  institution: string;
  location: string;
  period: string;
  scoreOrFocus: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  credentialDetail: string;
  credentialUrl: string | null;
  verified: boolean;
}

export interface RepositoryHighlight {
  name: string;
  description: string;
  stack: string[];
  url: string;
  status: string;
}

export const portfolioData = {
  brand: {
    signature: 'A SUGAN ORIGINAL',
    monogram: 'SUGAN',
    roleTitle: 'THE DEVELOPER',
    navBrand: 'SUGAN',
  },
  profile: {
    fullName: 'Sugankumar S',
    firstName: 'Sugankumar',
    lastInitial: 'S',
    shortName: 'Sugan',
    heroTitle: 'Full-Stack Developer | Java Programmer',
    fullTitle: 'Full-Stack Developer | Java Programmer | Aspiring Software Engineer',
    location: 'Namakkal, Tamil Nadu, India',
    degree: 'B.E. Computer Science and Engineering',
    college: 'V.S.B Engineering College, Karur',
    duration: '2023–2027',
    cgpa: '7.7 (through 6th semester)',
    graduationYear: '2027',
    tagline: 'Building Ideas Into Intelligent Digital Experiences.',
    introduction:
      'I am a Computer Science undergraduate passionate about software development, problem-solving and building practical applications. I enjoy developing full-stack web applications, exploring AI-powered solutions and continuously improving my programming skills. I am currently strengthening my knowledge of Java, Data Structures and Algorithms, web development, cloud computing and software engineering.',
    portrait: {
      hasPortraitPhoto: true,
      imageUrl: '/assets/sugan-portrait.jpg',
      alt: 'Sugankumar S — Full-Stack Developer & Java Programmer',
      placeholderNote:
        'Portrait verified and loaded from public/assets/sugan-portrait.jpg.',
    },
    resume: {
      hasResumePdf: true,
      pdfUrl: '/resume/Sugankumar_S_Resume.pdf',
      fileName: 'Sugankumar_S_Resume.pdf',
      placeholderNote:
        'Verified resume PDF loaded from public/resume/Sugankumar_S_Resume.pdf.',
    },
  },
  social: {
    github: 'https://github.com/SUGAN-24',
    linkedin: 'https://www.linkedin.com/in/sugankumar-s-ba43853ba/',
    leetcode: 'https://leetcode.com/u/SUGANKUMAR-S/',
    email: 'sugan.s24082005@gmail.com',
    phone: '+91 9042840093',
  },
  about: {
    episodeLabel: 'EPISODE 01 // THE STORY',
    headline: 'Engineering software with clarity, curiosity, and real-world purpose.',
    pillars: [
      {
        title: 'Full-Stack Development',
        description:
          'Building end-to-end web applications with React.js, Tailwind CSS, Node.js, Express.js, REST APIs, and MongoDB/SQL databases.',
      },
      {
        title: 'Java & DSA Problem Solving',
        description:
          'Strengthening algorithmic thinking, Object-Oriented Programming, and structured problem-solving in Java and C++.',
      },
      {
        title: 'Software Engineering & AI Integration',
        description:
          'Designing practical AI-assisted developer and educational tools powered by clean REST APIs, JWT auth, and Gemini API.',
      },
      {
        title: 'Cloud, DevOps & CI/CD Interests',
        description:
          'Exploring cloud computing foundations, containerization with Docker, CI/CD pipelines, and automated tool chains.',
      },
    ],
  },
  journey: [
    {
      id: 'vsb-be-cse',
      episode: 'SEASON 04 // 2023–2027',
      type: 'Education',
      title: 'B.E. Computer Science and Engineering',
      institution: 'V.S.B Engineering College, Karur',
      location: 'Karur, Tamil Nadu',
      period: '2023 – 2027',
      scoreOrFocus: 'CGPA: 7.7 (through 6th semester)',
      highlights: [
        'Pursuing undergraduate studies in core Computer Science, Data Structures, Algorithms, DBMS, and Software Engineering.',
        'Building full-stack web projects and AI-integrated applications alongside academic coursework.',
        'Active problem solver on LeetCode and open-source contributor on GitHub.',
      ],
    },
    {
      id: 'brainery-internship',
      episode: 'SPECIAL FEATURE // INTERNSHIP',
      type: 'Internship',
      title: 'Cloud Computing for Artificial Intelligence Intern',
      institution: 'Brainery Spot Technology',
      location: 'Cloud, AI & IoT Training',
      period: 'Internship & Practical Training',
      scoreOrFocus: 'Cloud Computing, IoT Projects, Sensors & Monitoring',
      highlights: [
        'Completed a hands-on internship covering coding, model development, and data handling through guided exercises.',
        'Built and tested sensor-based data monitoring setups, integrating real-time device communication into end-to-end IoT project workflows.',
        'Connected cloud computing concepts with practical monitoring and automation workflows.',
      ],
    },
    {
      id: 'malar-hsc',
      episode: 'SEASON 02 // 2021–2023',
      type: 'Education',
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Malar Matriculation Higher Secondary School, Namakkal',
      location: 'Namakkal, Tamil Nadu',
      period: '2021 – 2023',
      scoreOrFocus: '75%, State Board',
      highlights: [
        'Completed Higher Secondary education with focus on mathematics and computer foundations.',
      ],
    },
    {
      id: 'rn-oxford-sslc',
      episode: 'SEASON 01 // 2021',
      type: 'Education',
      title: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'R.N Oxford Matriculation School, Namakkal',
      location: 'Namakkal, Tamil Nadu',
      period: '2021',
      scoreOrFocus: 'State Board – All Pass',
      highlights: [
        'Completed foundational schooling under Tamil Nadu State Board curriculum.',
      ],
    },
  ] as JourneyItem[],
  projects: [
    {
      id: 'devmentor-ai',
      episodeNumber: 'ORIGINAL 01',
      title: 'DevMentor AI',
      subtitle: 'AI-Powered Coding & Learning Mentor',
      category: 'Full-Stack AI Platform',
      status: 'Completed',
      year: 'Featured Original',
      thumbnail: '/projects/devmentor-ai.svg',
      overview:
        'An AI-powered coding and learning mentor that helps students understand code, debug programming errors, generate solutions, and prepare for interviews with adaptive roadmaps and progress tracking.',
      problemStatement:
        'Students learning software development often get stuck deciphering compiler errors, understanding unfamiliar codebases, or bridging conceptual syntax gaps without structured, step-by-step guidance.',
      proposedSolution:
        'DevMentor AI pairs a responsive React + Vite + Tailwind interface with a Node.js/Express backend and Gemini API integration, secured with JWT authentication, MongoDB persistence, and Dockerized modular deployment.',
      highlights: [
        'Engineered a Gemini API-powered assistant for personalized coding guidance, code generation, debugging, and interview preparation.',
        'Developed adaptive roadmaps, coding challenges, resume analysis, and progress tracking for personalized learning.',
        'Architected scalable REST APIs with JWT authentication, MongoDB storage, and Docker support.',
      ],
      techStack: [
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'REST APIs',
        'JWT',
        'Gemini API',
        'Docker',
      ],
      githubUrl: 'https://github.com/SUGAN-24/DevMentor-AI',
      liveUrl: null,
      screenshots: [
        {
          title: 'DevMentor AI Workspace Preview',
          caption: 'Dark-emerald architectural preview of the AI mentor debugging & code guidance interface.',
          image: '/projects/devmentor-ai.svg',
        },
      ],
    },
    {
      id: 'eduwiz-ai',
      episodeNumber: 'ORIGINAL 02',
      title: 'EduWiz AI',
      subtitle: 'AI-Powered Educational Chatbot & Adaptive Learning',
      category: 'EdTech Conversational AI',
      status: 'Completed',
      year: 'Featured Original',
      thumbnail: '/projects/eduwiz-ai.svg',
      overview:
        'An AI-powered educational chatbot and adaptive learning framework designed to assist students with learning-related queries, personalized study paths, and automated progress feedback.',
      problemStatement:
        'Learners need fast, conversational academic support outside classroom hours to clarify concepts, explore study topics, and follow adaptive learning paths tailored to their pace.',
      proposedSolution:
        'EduWiz AI combines a React.js conversational front end backed by Node.js, Express.js, and modular AI integration to handle student queries, track progress continuously, and support extensible subject modules.',
      highlights: [
        'Conversational Q&A and personalized real-time learning path generation tailored to student performance.',
        'Continuous progress tracking with automated feedback and adaptive recommendations.',
        'Modular component architecture allowing new subjects to be added without reworking the core engine.',
      ],
      techStack: ['React.js', 'CSS', 'Node.js', 'Express.js', 'AI Integration', 'Java', 'Python'],
      githubUrl: 'https://github.com/SUGAN-24/EDUWIZAI-Chatbot',
      liveUrl: null,
      screenshots: [
        {
          title: 'EduWiz AI Conversational Interface Preview',
          caption: 'Visual representation of the educational chatbot & adaptive learning experience.',
          image: '/projects/eduwiz-ai.svg',
        },
      ],
    },
    {
      id: 'impactiq',
      episodeNumber: 'ORIGINAL 03 // IN DEVELOPMENT',
      title: 'ImpactIQ',
      subtitle: 'Enterprise Change-Impact Analysis Concept',
      category: 'Enterprise Software Intelligence',
      status: 'In Development',
      year: 'In Development',
      thumbnail: '/projects/impactiq.svg',
      overview:
        'An AI-powered enterprise software change-impact analysis concept designed to help engineering teams understand the potential downstream effects of software changes before deployment.',
      problemStatement:
        'In multi-module enterprise systems, even small code or configuration changes can trigger unexpected side effects across dependent services, APIs, and data schemas.',
      proposedSolution:
        'ImpactIQ proposes an AI-assisted dependency mapping and change-risk exploration workflow that analyzes proposed software modifications and surfaces affected components for human review prior to release.',
      highlights: [
        'Project status: Currently in active concept & architecture development.',
        'Focuses on mapping software change ripple effects across modules and dependencies.',
        'Designed around transparent engineering review without fabricated automation claims.',
      ],
      techStack: [
        'Concept Architecture',
        'Dependency Analysis',
        'AI-Assisted Workflows',
        'Full-Stack Web',
      ],
      githubUrl: null,
      liveUrl: null,
      screenshots: [
        {
          title: 'ImpactIQ Concept Preview',
          caption: 'Conceptual dependency-graph visualization for proposed software change analysis (In Development).',
          image: '/projects/impactiq.svg',
          isConceptPreview: true,
        },
      ],
    },
  ] as ProjectItem[],
  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for algorithms & applications',
      items: ['Java', 'C', 'C++', 'Python'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Responsive & interactive interfaces',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Server-side logic & API design',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Relational & document data modeling',
      items: ['MySQL', 'MongoDB', 'SQL'],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Version control & containerization',
      items: ['Git', 'GitHub', 'Docker'],
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      subtitle: 'Foundational engineering principles',
      items: ['OOP', 'DSA', 'DBMS', 'SQL', 'Debugging & Troubleshooting', 'Problem-Solving'],
    },
    {
      id: 'interests',
      title: 'Engineering Interests',
      subtitle: 'Areas of active exploration & growth',
      items: [
        'DevOps',
        'CI/CD',
        'Cloud Computing',
        'Software Automation',
        'Tool Chain Engineering',
      ],
    },
  ] as SkillCategory[],
  certifications: [
    {
      id: 'sap-abap-cloud',
      title: 'SAP Certified – Back-End Developer – ABAP Cloud',
      issuer: 'SAP',
      category: 'Enterprise Cloud Certification',
      credentialDetail: 'Back-End Developer – ABAP Cloud',
      credentialUrl: null,
      verified: true,
    },
    {
      id: 'nptel-java',
      title: 'NPTEL Programming in Java',
      issuer: 'NPTEL (IIT / Ministry of Education)',
      category: 'Programming Credential',
      credentialDetail: 'Elite Certification • 12-week course • 66%',
      credentialUrl: null,
      verified: true,
    },
    {
      id: 'infosys-java-foundation',
      title: 'Java Foundation Course',
      issuer: 'Infosys Springboard',
      category: 'Core Java Credential',
      credentialDetail: 'Object-Oriented & Java Foundations',
      credentialUrl: null,
      verified: true,
    },
    {
      id: 'brainery-cloud-internship',
      title: 'Cloud Computing Internship',
      issuer: 'Brainery Spot Technology',
      category: 'Industry Internship Credential',
      credentialDetail: 'Cloud Computing for AI, IoT Projects, Sensors & Monitoring',
      credentialUrl: null,
      verified: true,
    },
  ] as CertificationItem[],
  codingJourney: {
    summary:
      'Consistent problem solving in Java and C++ alongside open-source full-stack and AI development.',
    focusAreas: [
      'Data Structures & Algorithms on LeetCode',
      'Object-Oriented Design in Java',
      'Full-Stack & AI Repositories on GitHub',
      'DevOps, CI/CD & Tool Chain Exploration',
    ],
    repositories: [
      {
        name: 'DevMentor-AI',
        description:
          'AI-powered coding and learning mentor built with React.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, JWT, Gemini API, and Docker.',
        stack: ['React.js', 'Node.js', 'MongoDB', 'Gemini API', 'Docker'],
        url: 'https://github.com/SUGAN-24/DevMentor-AI',
        status: 'Public Repository',
      },
      {
        name: 'EDUWIZAI-Chatbot',
        description:
          'AI-powered educational chatbot and adaptive learning framework designed to assist students with learning queries and interactive study sessions.',
        stack: ['React.js', 'CSS', 'Node.js', 'Express.js'],
        url: 'https://github.com/SUGAN-24/EDUWIZAI-Chatbot',
        status: 'Public Repository',
      },
    ] as RepositoryHighlight[],
  },
  closingQuote:
    'Every great idea starts with curiosity. Let’s build something meaningful.',
};
