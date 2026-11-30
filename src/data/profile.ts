/**
 * SINGLE SOURCE OF CONTENT
 * Edit text here — components only render this data.
 * Keep every visible string real — no bracketed placeholders.
 */

export const profile = {
  name: 'Thaslima Banu',
  title: 'React.js Developer | Full Stack Developer',
  headline: {
    lead: 'Building modern digital experiences with',
    accent: 'React.js',
    tail: 'and full stack technologies.',
  },
  intro:
    'I build responsive, component-based web applications with React.js, JavaScript and TypeScript — and I am just as comfortable behind the interface, working with Node.js, Express, REST APIs, MongoDB and MySQL. My work spans live websites for Singapore organisations, full stack product development and backend API integration.',
  /** Short intro used in the hero */
  introShort:
    'I build responsive, component-based web apps — and I’m equally at home with the Node.js APIs and databases behind them.',
  location: 'India',
  availability: 'Open to remote roles · Worldwide',
  email: 'nizuthasli15@gmail.com',
  phone: '+91 8870712120',
  phoneHref: 'tel:+918870712120',
  linkedin: 'https://linkedin.com/in/thaslima-banu-7b1367a0',
  github: 'https://github.com/Thaslima95',
  /** PDF lives at public/resume/Thaslima_Banu_React_Developer_Resume.pdf */
  resume: '/resume/Thaslima_Banu_React_Developer_Resume.pdf',
  resumeFileName: 'Thaslima_Banu_React_Developer_Resume.pdf',
} as const;

export const heroFacts = [
  { label: 'Focus', value: 'React.js · TypeScript · Node.js' },
  { label: 'Currently', value: 'Backend & middleware API integration — eSIM platform' },
  { label: 'Shipped', value: 'Live websites for two Singapore organisations' },
  { label: 'Background', value: 'Full stack product dev · Enterprise L3 support (Infosys)' },
  { label: 'Based in', value: 'India · Remote-ready' },
];

export const about = {
  /** Short version shown prominently in the About section */
  summary:
    'I like the whole path a feature travels — from an accessible React component in the browser down to the API call, the database query and the log line that explains why something broke.',
  highlights: [
    { label: 'Frontend', value: 'React.js · TypeScript', body: 'Responsive, component-driven interfaces with Tailwind CSS.' },
    { label: 'Freelance', value: '2 live websites', body: 'Built for Singapore organisations, including SEO and performance.' },
    { label: 'Product', value: 'Full stack · MetaPyra', body: 'Vue.js, Node.js, Socket.io and Jitsi at Pyramidion Solutions.' },
    { label: 'Enterprise', value: 'L3 support · Infosys', body: 'B2B / EDI integration support for Texas Instruments.' },
  ],
  paragraphs: [
    'I am a developer who likes the whole path a feature travels — from a clean, accessible component in the browser down to the API call, the database query and the log line that explains why something broke.',
    'On the frontend I work primarily in React.js with JavaScript and TypeScript, styled with Tailwind CSS. As a freelancer I developed and maintain the official website of the Singapore Neuroscience Association, where I also own SEO, structured data and performance. At Pyramidion Solutions I built full stack features for MetaPyra, a collaborative metaverse product, using Vue.js, Node.js, Socket.io and Jitsi.',
    'Before moving into product development I spent nearly three years at Infosys providing Level 3 B2B integration support for Texas Instruments — an experience that gave me a disciplined approach to debugging, root-cause analysis and working inside large systems. Today I apply that mindset to backend and middleware API work on an eSIM integration platform.',
  ],
  principles: [
    { title: 'Interfaces that hold up', body: 'Responsive, accessible, component-driven UI that stays maintainable as it grows.' },
    { title: 'Full stack awareness', body: 'I understand the API and data layer behind every screen I build.' },
    { title: 'Calm under incidents', body: 'Methodical debugging and root-cause analysis, learned in enterprise support.' },
    { title: 'Remote by default', body: 'Agile sprints, code reviews and async collaboration across Git workflows.' },
  ],
};

export type SkillGroup = { name: string; items: string[] };

export const primarySkills = [
  { name: 'React.js', note: 'Components, hooks, React Router, Redux, Vite' },
  { name: 'JavaScript', note: 'ES6+, async patterns, DOM, browser APIs' },
  { name: 'TypeScript', note: 'Typed components, services and API contracts' },
];

export const secondarySkills = [
  { name: 'Node.js & Express', note: 'REST APIs, middleware, integrations' },
  { name: 'Tailwind CSS', note: 'Design tokens, responsive systems' },
  { name: 'MongoDB & MySQL', note: 'Mongoose, Knex.js, query debugging' },
];

export const skillGroups: SkillGroup[] = [
  { name: 'Frontend', items: ['React.js', 'JSX', 'React Router', 'Redux', 'Vue.js', 'Vue Router', 'Vuex', 'Tailwind CSS', 'Material UI', 'Bootstrap', 'Sass / Less', 'Vuetify', 'Vite'] },
  { name: 'Languages', items: ['JavaScript ES6+', 'TypeScript', 'HTML5', 'CSS3', 'Python', 'PHP'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'Supabase', 'Third-party API integrations'] },
  { name: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL (Supabase)'] },
  { name: 'Testing', items: ['Jest', 'Enzyme', 'Vue Test Utils', 'Unit testing', 'Integration testing'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'npm', 'VS Code', 'MongoDB Compass', 'MySQL Workbench', 'Google Search Console', 'Lovable AI'] },
  { name: 'Practices', items: ['Agile', 'Sprint delivery', 'Code reviews', 'Pair programming', 'Debugging', 'Performance optimisation', 'SEO', 'Remote collaboration'] },
];

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  context: string;
  points: string[];
  stack?: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: 'Current',
    role: 'Backend Development & Middleware API Integration Support',
    org: 'Simigo Middleware API Platform',
    context: 'eSIM middleware integrating external vendors',
    points: [
      'Develop and maintain REST API endpoints in Node.js, Express.js and TypeScript within a layered routes–controllers–services–repositories backend.',
      'Integrate external eSIM vendor APIs with Axios; work on guest checkout, order, activation, usage-notification and cancellation workflows.',
      'Work on PayPal, Stripe and Authorize.Net payments, wallets, gateway fees and reseller markup, commission and profit calculations.',
      'Investigate production issues across vendor responses, package filtering, wallet payments, financial dashboards and Puppeteer invoice PDFs.',
    ],
    stack: ['Node.js', 'Express.js', 'TypeScript', 'MySQL', 'Knex.js', 'MongoDB', 'Mongoose', 'Stripe', 'PayPal', 'Authorize.Net', 'Puppeteer'],
  },
  {
    period: 'Freelance',
    role: 'Freelance Web Developer',
    org: 'Singapore Neuroscience Association',
    context: 'Official website · neuroscience.sg',
    points: [
      'Developed and maintain the official website in React.js and Tailwind CSS.',
      'Built dynamic symposium pages, interactive speaker sections and clickable rolling banners.',
      'Implemented SEO: meta tags, structured data, sitemap and Google Search Console.',
      'Optimised performance and accessibility.',
    ],
    stack: ['React.js', 'Tailwind CSS', 'SEO'],
  },
  {
    period: 'Freelance',
    role: 'Freelance Web Developer',
    org: 'Muthupettai Association Singapore',
    context: 'Website · muthupettaiassociation.sg',
    points: [
      'Website development for a Singapore-based community organisation.',
      'Responsive, user-friendly interface presenting the association, its committee, events and community initiatives.',
    ],
    stack: ['React.js', 'React Router', 'Tailwind CSS', 'Vite'],
  },
  {
    period: 'Nov 2023 — Nov 2024',
    role: 'Junior Software Developer (Full Stack)',
    org: 'Pyramidion Solutions',
    context: 'MetaPyra — internal collaborative metaverse product',
    points: [
      'Developed full stack application features with Vue.js and Vue Router.',
      'Built backend functionality with Node.js and Express.js on MongoDB and MySQL.',
      'Implemented real-time features with Socket.io and integrated Jitsi video communication.',
      'Managed code on GitHub and GitLab; took part in code reviews and Agile sprint delivery.',
    ],
    stack: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.io', 'Jitsi', 'Tailwind CSS'],
  },
  {
    period: 'Aug 2017 — Sep 2019',
    role: 'Senior System Engineer',
    org: 'Infosys',
    context: 'B2B Support · Client: Texas Instruments',
    points: [
      'Provided Level 3 support for B2B integrations.',
      'Resolved EDI transaction issues and monitored transactions using Axway.',
      'Troubleshot enterprise data-flow issues across integration pipelines.',
    ],
    stack: ['EDI', 'Axway', 'B2B Integration'],
  },
  {
    period: 'Dec 2016 — Aug 2017',
    role: 'System Engineer Trainee',
    org: 'Infosys',
    context: 'Graduate training programme',
    points: [],
  },
];

export type Project = {
  id: string;
  index: string;
  name: string;
  short: string;
  kind: string;
  summary: string;
  stack: string[];
  contributions: string[];
  live?: string;
  liveLabel?: string;
  /** Optional screenshot in /public/projects — falls back to a typographic preview if missing */
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'simigo',
    index: '01',
    name: 'Simigo Middleware API Platform',
    short: 'Simigo',
    kind: 'Backend · API Integration',
    summary:
      'A middleware API platform connecting eSIM vendors with customer and reseller workflows. I develop backend features, work on payment and financial logic, and investigate production issues across vendor APIs, wallets and reporting.',
    contributions: ['REST APIs, vendor integrations and eSIM workflows', 'Payments, wallets and reseller financial logic', 'Production issue investigation & reporting queries'],
    stack: ['Node.js', 'Express.js', 'TypeScript', 'MySQL', 'Knex.js', 'MongoDB', 'Mongoose', 'Axios', 'Stripe', 'PayPal', 'Authorize.Net'],
    featured: true,
  },
  {
    id: 'sna',
    index: '02',
    name: 'Singapore Neuroscience Association',
    short: 'SNA',
    kind: 'Freelance · Live Website',
    summary:
      'The official website of the Singapore Neuroscience Association. Built and maintained in React.js and Tailwind CSS, with dynamic symposium pages, speaker sections and a complete SEO setup.',
    contributions: ['Dynamic symposium & speaker pages', 'SEO: meta tags, structured data, sitemap', 'Performance and accessibility optimisation'],
    stack: ['React.js', 'Tailwind CSS', 'Structured Data', 'Google Search Console'],
    live: 'https://neuroscience.sg',
    liveLabel: 'neuroscience.sg',
    image: '/projects/sna.jpg',
    featured: true,
  },
  {
    id: 'msa',
    index: '03',
    name: 'Muthupettai Association Singapore',
    short: 'MSA',
    kind: 'Freelance · Live Website',
    summary:
      'A digital presence for a Singapore-based community organisation — presenting the association, its information and activities through a responsive, easy-to-navigate website.',
    contributions: [
      'Website development for the association',
      'Responsive, user-friendly interface and navigation',
      'Presentation of organisation information, events and activities',
    ],
    stack: ['React.js', 'React Router', 'Tailwind CSS', 'Vite', 'Swiper', 'React Helmet'],
    live: 'https://muthupettaiassociation.sg',
    liveLabel: 'muthupettaiassociation.sg',
    image: '/projects/msa.jpg',
  },
  {
    id: 'metapyra',
    index: '04',
    name: 'MetaPyra Collaborative Metaverse',
    short: 'MetaPyra',
    kind: 'Full Stack · Pyramidion Solutions',
    summary:
      'An internal collaborative metaverse product. I developed full stack features across a Vue.js frontend and a Node.js/Express backend, including real-time communication with Socket.io and Jitsi video.',
    contributions: ['Vue.js frontend features', 'Node.js / Express backend', 'Socket.io real-time & Jitsi video'],
    stack: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.io', 'Jitsi'],
  },
  {
    id: 'infosys',
    index: '05',
    name: 'Enterprise B2B Integration Support',
    short: 'Infosys',
    kind: 'Enterprise · Infosys for Texas Instruments',
    summary:
      'Level 3 support for business-to-business integrations — resolving EDI transaction issues, monitoring flows in Axway and tracing enterprise data-flow problems to their source.',
    contributions: ['Level 3 B2B integration support', 'EDI transaction issue resolution', 'Axway transaction monitoring'],
    stack: ['EDI', 'Axway', 'B2B Integration', 'L3 Support'],
  },
];

export type CaseStudySection = { heading: string; body?: string; list?: string[]; wide?: boolean };

export type StackGroup = { label: string; items: string[] };

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  role: string;
  type: string;
  stack: string[];
  /** Optional categorised stack; shown instead of the flat list when present */
  stackGroups?: StackGroup[];
  live?: string;
  liveLabel?: string;
  lede: string;
  sections: CaseStudySection[];
  note?: string;
  depth: 'full' | 'compact';
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-simigo',
    index: '01',
    title: 'Simigo Middleware API Platform',
    role: 'Backend Developer · Middleware API Integration',
    type: 'Professional project · Ongoing',
    stack: ['Node.js', 'Express.js', 'TypeScript', 'JavaScript', 'MySQL', 'Knex.js', 'MongoDB', 'Mongoose', 'Axios', 'REST APIs', 'Swagger', 'Postman', 'Stripe', 'PayPal', 'Authorize.Net', 'Puppeteer', 'Git'],
    stackGroups: [
      { label: 'Backend', items: ['Node.js', 'Express.js', 'TypeScript', 'JavaScript'] },
      { label: 'Databases & ORM', items: ['MySQL', 'Knex.js', 'MongoDB', 'Mongoose'] },
      { label: 'APIs & Integrations', items: ['REST APIs', 'Axios', 'Swagger', 'Postman'] },
      { label: 'Payments', items: ['Stripe', 'PayPal', 'Authorize.Net'] },
      { label: 'Tools', items: ['Puppeteer', 'Git'] },
    ],
    lede:
      'A middleware platform connecting eSIM vendor APIs with customer and reseller workflows — orders, payments, wallets, activation, usage and reporting. I contribute to an existing production codebase as a backend developer.',
    depth: 'full',
    sections: [
      {
        heading: 'Project Overview',
        body:
          'Simigo sits between external eSIM vendors and the business operations built on top of them: package catalogues, customer and reseller orders, payment processing, eSIM lifecycle events and financial reporting. My work spans feature development, vendor API integration and the investigation of production issues across those areas. I joined an existing platform; its architecture was established before I arrived.',
      },
      {
        heading: 'Backend Architecture',
        list: [
          'Layered Express.js backend in TypeScript: routes, controllers, services and repositories.',
          'Axios-based vendor communication with request validation, response transformation and error handling.',
          'MySQL accessed through Knex.js; MongoDB modelled with Mongoose schemas.',
          'API contracts documented in Swagger and verified with Postman.',
        ],
      },
      {
        heading: 'Payments & Financial Logic',
        list: [
          'Worked on PayPal, Stripe and Authorize.Net payment integrations.',
          'Wallet payment processing and transaction management.',
          'Payment gateway fee calculations.',
          'Reseller markup, commission, profit and loss calculations.',
          'Revenue, profit, vendor cost and transaction fee calculations.',
        ],
      },
      {
        heading: 'eSIM Business Workflows',
        list: [
          'eSIM package integration and data package filtering.',
          'Customer and reseller order workflows.',
          'Activation, usage notifications and usage-threshold handling.',
          'eSIM cancellation workflows.',
          'Reseller-branded eSIM QR code emails.',
          'Guest checkout without account creation, with guest payment processing and guest order history APIs.',
        ],
      },
      {
        heading: 'Database & Reporting',
        wide: true,
        list: [
          'Complex MySQL queries and joins built with Knex.js.',
          'Financial aggregation and reporting queries behind revenue, profit, vendor cost and cancellation dashboards.',
          'MongoDB document handling with Mongoose.',
          'Database migrations and schema changes.',
        ],
      },
      {
        heading: 'Complex Issues Investigated & Resolved',
        wide: true,
        list: [
          'Vendor API integration failures and response-handling problems.',
          'Country-based package search and filtering issues.',
          'Reseller wallet and payment method assignment problems.',
          'Reseller markup, commission and profit calculation logic.',
          'Incorrect revenue and profit figures on dashboards; added cancellation exclusions to financial reporting queries.',
          'Invoice PDF generation failures related to Puppeteer configuration.',
          'Database query conditions and reseller visibility rules.',
        ],
      },
    ],
    note:
      'Proprietary code, credentials, vendor details and internal business logic are intentionally omitted. This case study describes my role within an existing platform, not ownership of it.',
  },
  {
    id: 'case-sna',
    index: '02',
    title: 'Singapore Neuroscience Association',
    role: 'Freelance Web Developer',
    type: 'Freelance · Live website',
    stack: ['React.js', 'Tailwind CSS', 'Meta tags', 'Structured data', 'Sitemap', 'Google Search Console'],
    live: 'https://neuroscience.sg',
    liveLabel: 'neuroscience.sg',
    lede:
      'The Singapore Neuroscience Association needed an official website that could present the organisation, publish its symposia and showcase speakers — and be found by the research community searching for it. I developed the site and continue to maintain it.',
    depth: 'full',
    sections: [
      {
        heading: 'The brief',
        body:
          'A professional, credible web presence for a scientific association: clear organisation information, event pages that can be updated each symposium cycle, and strong discoverability in search.',
      },
      {
        heading: 'What I built',
        list: [
          'Responsive, dynamic user interfaces in React.js and Tailwind CSS.',
          'Dynamic symposium pages, so new events can be published without rebuilding layouts.',
          'Interactive speaker sections presenting speakers and their details.',
          'Clickable rolling banners for featured announcements and events.',
        ],
      },
      {
        heading: 'SEO implementation',
        list: [
          'Page-level meta tags for titles, descriptions and social sharing.',
          'Structured data so search engines understand the organisation and its events.',
          'XML sitemap and Google Search Console integration for indexing and monitoring.',
        ],
      },
      {
        heading: 'Performance & accessibility',
        body:
          'I optimised the site for load performance and accessibility — semantic structure, readable contrast and responsive layouts that work for visitors on phones as well as conference-room screens.',
      },
    ],
  },
  {
    id: 'case-msa',
    index: '03',
    title: 'Muthupettai Association Singapore',
    role: 'Freelance Web Developer',
    type: 'Freelance · Live website',
    stack: ['React.js', 'React Router', 'Tailwind CSS', 'Vite', 'Swiper', 'React Helmet', 'Responsive design'],
    live: 'https://muthupettaiassociation.sg',
    liveLabel: 'muthupettaiassociation.sg',
    lede:
      'A website giving a Singapore-based community organisation a clear digital presence — a place to present who they are, share information and keep members connected.',
    depth: 'compact',
    sections: [
      { heading: 'Focus areas', list: ['Website development', 'Responsive user interface', 'Organisation information presentation', 'User-friendly navigation'] },
      {
        heading: 'My contributions',
        list: [
          'Developed the website as a freelance web developer.',
          'Built a responsive, user-friendly interface with clear navigation.',
          'Presented the association’s information, events and activities for its community.',
        ],
      },
      {
        heading: 'Features of the live site',
        list: [
          'Home, About and Services pages covering welfare assistance and education support',
          'Events, Silver Jubilee celebration and photo gallery sections',
          'Leadership and Heritage pages presenting the committee and the association’s history',
          'Membership registration (Register Now) and contact details',
        ],
      },
    ],
  },
  {
    id: 'case-metapyra',
    index: '04',
    title: 'MetaPyra',
    role: 'Junior Software Developer (Full Stack) · Pyramidion Solutions',
    type: 'Internal product · Nov 2023 — Nov 2024',
    stack: ['Vue.js', 'Vue Router', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.io', 'Jitsi', 'Tailwind CSS'],
    lede:
      'An internal collaborative metaverse product where teams meet and work together in real time. I contributed full stack features across the frontend, backend and real-time layers.',
    depth: 'compact',
    sections: [
      {
        heading: 'My contributions',
        list: [
          'Developed full stack features with Vue.js and Vue Router on the frontend.',
          'Built backend functionality with Node.js and Express.js.',
          'Worked with MongoDB and MySQL for application data.',
          'Implemented real-time features using Socket.io.',
          'Integrated Jitsi for in-product video communication.',
          'Collaborated through GitHub/GitLab, code reviews and Agile sprints.',
        ],
      },
    ],
    note: 'Internal product — no public link or confidential details are shared.',
  },
  {
    id: 'case-infosys',
    index: '05',
    title: 'Enterprise B2B Integration Support',
    role: 'Senior System Engineer · Infosys',
    type: 'Client: Texas Instruments · Aug 2017 — Sep 2019',
    stack: ['EDI', 'Axway', 'B2B Integration', 'Level 3 Support'],
    lede:
      'Business-to-business integrations move orders, invoices and shipment data between enterprises. When a transaction fails, someone has to find out exactly where and why — that was my role.',
    depth: 'compact',
    sections: [
      {
        heading: 'Responsibilities',
        list: [
          'Level 3 support for B2B integrations.',
          'EDI transaction issue resolution.',
          'Transaction monitoring using Axway.',
          'Troubleshooting enterprise data-flow issues.',
        ],
      },
      {
        heading: 'Why it matters for my development work',
        body:
          'Years of tracing failures across systems I did not write shaped how I build software today: I think about failure paths, logging and data integrity from the start, and I am at ease debugging unfamiliar codebases.',
      },
    ],
  },
];

export const expertise = [
  { title: 'Frontend engineering', body: 'React.js component architecture, routing, state management with Redux, and Tailwind-based design systems built with Vite.' },
  { title: 'API development & integration', body: 'REST endpoints in Node.js and Express, third-party and vendor integrations with Axios, documented with Swagger.' },
  { title: 'Data layer', body: 'MongoDB with Mongoose, MySQL with Knex.js, and PostgreSQL through Supabase — modelling, querying and debugging data.' },
  { title: 'Real-time features', body: 'Socket.io event-driven updates and Jitsi video integration for collaborative products.' },
  { title: 'SEO & performance', body: 'Meta tags, structured data, sitemaps, Search Console, and performance and accessibility tuning on live sites.' },
  { title: 'Debugging & RCA', body: 'Systematic root-cause analysis honed in enterprise L3 support and applied to backend integration work.' },
];

export const education = {
  degree: 'Bachelor of Technology (B.Tech), Information Technology',
  school: 'Anjalai Ammal Mahalingam Engineering College, India',
  period: '2012 — 2016',
};

export const certifications = [
  { name: 'Full Stack Web Developer with React.js and Node.js', issuer: 'GeeksforGeeks' },
  { name: 'Diploma in .NET Technologies', issuer: 'CCS' },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#case-studies', label: 'Case studies' },
  { href: '#contact', label: 'Contact' },
];
