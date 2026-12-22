// ─────────────────────────────────────────────────────────────
// All company content lives here. Edit this file to update the site.
// Items marked TODO are placeholders that need real details.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Tensorix.ai',
  legalName: 'Tensorix.ai', // TODO: registered company name
  url: 'https://tensorix.ai', // fallback only; the live URL comes from site + base in astro.config.mjs
  tagline: 'We build software, test it, ship it and get it found.',
  description:
    'Tensorix.ai is a software studio for development, testing, deployment and SEO. We build web and mobile apps, AI features, automation and cloud infrastructure for businesses in India and abroad.',
  // TODO: replace with the new company's own contact details
  phoneDisplay: '+91 86672 63809',
  phoneE164: '+918667263809',
  whatsapp: '918667263809',
  email: 'hello@tensorix.ai',
  offices: [
    { label: 'Head office', city: 'Namakkal', region: 'Tamil Nadu', postal: '637001', country: 'IN' },
    { label: 'Second lab', city: 'Chennai', region: 'Tamil Nadu', postal: '', country: 'IN' },
  ],
  hours: { days: 'Monday to Saturday', open: '09:00', close: '21:00' },
  areaServed: ['India', 'Malaysia', 'United Kingdom', 'United States', 'United Arab Emirates'],
  languages: ['English', 'Tamil', 'Hindi'],
  social: [] as { label: string; href: string }[], // e.g. { label: 'LinkedIn', href: 'https://linkedin.com/company/…' }
  ogImage: '', // TODO: add og-image.png (1200×630) to public/ and set 'og-image.png'
};

export const waLink = (text: string) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

// ── Hero: the four stages of the lifecycle, shown as passing checks ──
export const heroChecks = [
  { verb: 'Build it.', job: 'build', result: 'compiled in 38s' },
  { verb: 'Test it.', job: 'test', result: '412 passed, 0 failed' },
  { verb: 'Ship it.', job: 'deploy', result: 'live, zero downtime' },
  { verb: 'Get found.', job: 'seo', result: 'Core Web Vitals: good' },
];

// ── Services: the delivery lifecycle (a real sequence, so it is numbered) ──
export const lifecycle = [
  {
    id: 'develop',
    title: 'Design and development',
    summary:
      'Websites, web apps, mobile apps and internal tools, designed around how your team and customers actually work.',
    items: [
      'Business websites and landing pages',
      'Web apps, portals and dashboards',
      'Android and iOS apps',
      'APIs, integrations and payment gateways',
      'UI/UX design and design systems',
      'E-commerce stores and booking systems',
    ],
  },
  {
    id: 'testing',
    title: 'Testing and quality',
    summary:
      'We test before your customers do. Automated suites run on every change, so releases stop being risky.',
    items: [
      'Manual and exploratory QA',
      'Automated end-to-end and UI tests',
      'API and contract testing',
      'Load and performance testing',
      'Security and vulnerability scans',
      'Accessibility audits (WCAG)',
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment and cloud',
    summary:
      'We set up hosting, pipelines and monitoring, on accounts you own, so shipping a fix takes minutes.',
    items: [
      'CI/CD pipelines',
      'AWS, Azure, Google Cloud and Vercel',
      'Docker and Kubernetes',
      'Domains, SSL, email and CDN setup',
      'Monitoring, logging and alerts',
      'Backups and disaster recovery',
    ],
  },
  {
    id: 'seo',
    title: 'SEO and growth',
    summary:
      'A fast, well-built site is half of SEO. We handle the other half, so people find you on Google, Maps and AI search.',
    items: [
      'Technical SEO audits and fixes',
      'Core Web Vitals and speed tuning',
      'Local SEO and Google Business Profile',
      'Schema markup and sitemaps',
      'Content and keyword planning',
      'Analytics and Search Console setup',
    ],
  },
  {
    id: 'support',
    title: 'Maintenance and support',
    summary:
      'After launch we stay on: updates, fixes, new features and someone who answers when something breaks.',
    items: [
      'Monthly maintenance retainers',
      'Bug fixes and security patches',
      'Feature additions',
      'Uptime and performance reviews',
      'Rescue of existing or abandoned projects',
    ],
  },
];

export const specialties = [
  {
    title: 'AI and machine learning',
    body: 'Chatbots and AI assistants, document and data extraction, prediction models, computer vision, and LLM features added to your existing product.',
  },
  {
    title: 'Business automation',
    body: 'WhatsApp booking and enquiry flows, lead routing, reminders, invoices and reports that run without anyone copying data between tools.',
  },
  {
    title: 'Consulting and R&D',
    body: 'Architecture reviews, proof-of-concepts, feasibility checks and second opinions before you commit budget.',
  },
];

// ── Industries ──
export const industries = [
  {
    name: 'Healthcare and diagnostics',
    who: 'Clinics, hospitals, labs and diagnostic centres',
    builds: 'Appointment booking, WhatsApp reminders, patient records, lab report delivery',
  },
  {
    name: 'Hospitality and tourism',
    who: 'Homestays, hotels, resorts and tour operators',
    builds: 'Direct booking websites, availability checks, guest messaging, review collection',
  },
  {
    name: 'PG and hostels',
    who: 'Paying-guest, student and working-professional hostels',
    builds: 'Room availability, tenant enquiries, rent tracking, occupancy dashboards',
  },
  {
    name: 'Real estate and interiors',
    who: 'Builders, channel partners and interior studios',
    builds: 'Lead capture from ads, qualification, brochure sharing, site-visit scheduling',
  },
  {
    name: 'E-commerce and D2C',
    who: 'Shopify and WooCommerce brands',
    builds: 'Store builds, COD verification, return reduction, order status updates',
  },
  {
    name: 'Startups and growing businesses',
    who: 'Founders, SMEs and professional services',
    builds: 'MVPs, internal tools, SaaS products, websites that rank',
  },
];

// ── Ready-made workflows + simulated conversations for the demo ──
export type DemoTurn = { from: 'customer' | 'bot'; text: string };
export const workflows = [
  {
    id: 'clinic',
    name: 'Clinic CareOS',
    for: 'Clinics',
    contact: 'Radiance Dental Studio',
    chat: [
      { from: 'customer', text: 'Hi, tooth pain from yesterday. Dr. available evening ah?' },
      { from: 'bot', text: 'Sorry to hear that. Dr. Priya has 6:30 pm and 7:15 pm free today. Shall I book one for you?' },
      { from: 'customer', text: '6:30 ok' },
      { from: 'bot', text: 'Booked for 6:30 pm today. You will get a reminder at 4:30 pm. Reply 1 to reschedule.' },
    ] as DemoTurn[],
    behind: [
      'Understands English, Tamil and Tanglish',
      'Checks the doctor’s live calendar',
      'Books the slot and sends a 2-hour reminder',
      'Asks for a Google review after the visit',
    ],
    outcome: 'Evening enquiries get booked instead of missed.',
  },
  {
    id: 'property',
    name: 'PropFlow',
    for: 'Real estate',
    contact: 'Skyline Residences',
    chat: [
      { from: 'customer', text: 'Saw your ad. 3BHK price details please' },
      { from: 'bot', text: 'Thanks for asking. 3BHK units start at ₹78 lakh. Here is the brochure. Are you looking to buy within 3 months, or later?' },
      { from: 'customer', text: 'Within 3 months. Can we visit Saturday?' },
      { from: 'bot', text: 'Saturday 11 am works. Arun from our sales team will meet you at the site. I have shared the location.' },
    ] as DemoTurn[],
    behind: [
      'Picks up leads from Meta ads in seconds',
      'Sends the brochure and asks budget and timeline',
      'Alerts the sales team about serious buyers',
      'Books the site visit',
    ],
    outcome: 'Sales spends time on buyers, not window shoppers.',
  },
  {
    id: 'commerce',
    name: 'CommerceShield',
    for: 'E-commerce',
    contact: 'Kaya Naturals',
    chat: [
      { from: 'bot', text: 'Hi Meena, thanks for your order #4821 (₹1,240, cash on delivery). Reply YES to confirm.' },
      { from: 'customer', text: 'YES' },
      { from: 'bot', text: 'Confirmed. Pay now by UPI and get 5% off: ₹1,178. Or keep cash on delivery.' },
      { from: 'customer', text: 'Paid by UPI' },
    ] as DemoTurn[],
    behind: [
      'Confirms every COD order on WhatsApp',
      'Offers a UPI discount to switch to prepaid',
      'Follows up on failed deliveries',
      'Updates the order in Shopify',
    ],
    outcome: 'Fewer fake orders and returns.',
  },
  {
    id: 'stay',
    name: 'StayDesk',
    for: 'Homestays and PGs',
    contact: 'Green Valley Homestay',
    chat: [
      { from: 'customer', text: 'Room available 24 to 26 Dec for 2 adults?' },
      { from: 'bot', text: 'Yes, the garden room is free for those dates: ₹3,200 a night with breakfast. Shall I hold it for you for 2 hours?' },
      { from: 'customer', text: 'Yes please' },
      { from: 'bot', text: 'Held until 6 pm. Pay the ₹3,200 advance with this link to confirm.' },
    ] as DemoTurn[],
    behind: [
      'Reads live room availability',
      'Quotes the price and holds the room',
      'Sends a payment link for the advance',
      'Messages check-in details a day before',
    ],
    outcome: 'Direct bookings without paying OTA commission.',
  },
];

// ── Work ── TODO: these projects come from the reference sites. Confirm each one is yours to show.
export const projects = [
  {
    name: 'BR Publications',
    kind: 'Client',
    what: 'Publishing catalogue site for academic and business titles.',
    tags: ['Website', 'Catalogue', 'Responsive'],
    href: 'https://brpublications.com',
  },
  {
    name: 'MR Roadworks, Malaysia',
    kind: 'Client',
    what: 'Lead-generating website for an asphalt and roadworks contractor in Kuala Lumpur and Selangor.',
    tags: ['Website', 'Local SEO', 'Lead capture'],
    href: 'https://www.turapjalan-asphalt-premix-roadworks.com/',
  },
  {
    name: 'FinTech credit risk',
    kind: 'AI research',
    what: 'Machine learning credit scoring that explains which factors drove each decision.',
    tags: ['Explainable AI', 'Python', 'Risk scoring'],
    href: 'https://rahulkong.github.io/FinTech-Intelligence-Explainable-ML-Credit-Risk-System/',
  },
  {
    name: 'KSP-CrimeSight',
    kind: 'AI research',
    what: 'Crime analytics platform that maps incident patterns for situational awareness.',
    tags: ['Analytics', 'Maps', 'Dashboard'],
    href: 'https://rahulkong.github.io/KSP-CrimeSight-Intel-Platform/',
  },
  {
    name: 'MonsoonGuard',
    kind: 'AI research',
    what: 'Monsoon preparedness dashboard for weather alerts, emergency resources and response.',
    tags: ['Civic tech', 'Alerts', 'Dashboard'],
    href: 'https://rahulkong.github.io/MonsoonGuard/',
  },
  {
    name: 'Location visuals extractor',
    kind: 'Engineering',
    what: 'Tool that pulls and organises map imagery for geospatial workflows.',
    tags: ['Automation', 'Geospatial', 'GenAI'],
    href: 'https://rahulkong.github.io/Google-map-image-extractor-and-downloader/',
  },
  {
    name: 'Crisis response console',
    kind: 'Engineering',
    what: 'Operations console that helps hotel teams coordinate urgent guest incidents.',
    tags: ['Hospitality', 'Operations', 'Routing'],
    href: 'https://rahulkong.github.io/rapid_crisis_response/',
  },
];

// ── Technologies ──
export const stack: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Vue', 'Nuxt', 'Angular', 'Svelte', 'TypeScript', 'Tailwind CSS', 'Three.js'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Django', 'Go', 'Java', 'Spring Boot', '.NET', 'PHP', 'Laravel', 'GraphQL'] },
  { group: 'Mobile', items: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Expo', 'PWA'] },
  { group: 'AI and data', items: ['OpenAI', 'Claude', 'Gemini', 'Llama', 'LangChain', 'LlamaIndex', 'RAG', 'AI agents', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'OpenCV', 'Pandas'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'pgvector', 'Pinecone', 'Elasticsearch'] },
  { group: 'Cloud and DevOps', items: ['AWS', 'Azure', 'Google Cloud', 'Vercel', 'Netlify', 'Cloudflare', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Nginx'] },
  { group: 'Testing', items: ['Playwright', 'Cypress', 'Selenium', 'Jest', 'Vitest', 'Pytest', 'Postman', 'k6', 'JMeter', 'Appium', 'OWASP ZAP'] },
  { group: 'SEO and analytics', items: ['Google Search Console', 'Google Analytics 4', 'Tag Manager', 'Lighthouse', 'PageSpeed Insights', 'Ahrefs', 'Semrush', 'Screaming Frog', 'Schema.org', 'Bing Webmaster'] },
  { group: 'Commerce, CMS and automation', items: ['Shopify', 'WooCommerce', 'WordPress', 'Strapi', 'Sanity', 'Razorpay', 'Stripe', 'WhatsApp Cloud API', 'n8n', 'Zapier', 'Make'] },
];

// ── Process ──
export const process = [
  { step: 'Discover', body: 'We learn how your business runs and what is slowing it down.' },
  { step: 'Define', body: 'We agree on scope, timeline and a fixed price in writing.' },
  { step: 'Design', body: 'You see screens and the system plan before any code is written.' },
  { step: 'Build and test', body: 'Weekly demos. Every change is tested before it reaches you.' },
  { step: 'Deploy', body: 'We launch on infrastructure you own, with monitoring switched on.' },
  { step: 'Grow', body: 'SEO, improvements and support for as long as you need them.' },
];

// ── Why us (comparison) ──
export const comparison = [
  { topic: 'Ownership', typical: 'Code and accounts stay with the agency', us: 'You own the code, domain, hosting and data from day one' },
  { topic: 'Testing', typical: 'Checked by hand just before launch', us: 'Automated tests on every change' },
  { topic: 'Deployment', typical: 'Files uploaded over FTP', us: 'Pipelines, staging site and rollbacks' },
  { topic: 'SEO', typical: 'Sold later as a separate service', us: 'Built in: speed, schema, sitemaps from the start' },
  { topic: 'Automation', typical: 'Paid per-task tools that break under load', us: 'Self-hosted workflows with no per-task fees' },
  { topic: 'Languages', typical: 'English-only chatbots', us: 'English, Tamil, Hindi, Tanglish and Hinglish' },
];

// ── Pricing ──
export const pricing = [
  {
    name: 'Pilot',
    inr: '₹0 upfront',
    usd: '$0 upfront',
    note: { inr: 'Five days on one workflow', usd: 'Five days on one workflow' },
    body: 'We build a small working version of one workflow or feature, so you can see results before you pay for the full build.',
    includes: ['One workflow or prototype', 'Set up on your real data', 'Written plan for the full build', 'Walk away if it is not useful'],
    cta: 'Ask about a pilot',
  },
  {
    name: 'Project',
    inr: 'From ₹35,000',
    usd: 'From $1,500',
    note: { inr: 'One-time, plus optional ₹18,000/month support', usd: 'One-time, plus optional $450/month support' },
    body: 'A website, app or system built, tested, deployed and handed over. Fixed price agreed before we start.',
    includes: ['Design, build and testing', 'Deployment on your accounts', 'Basic SEO setup', '30 days of free fixes'],
    cta: 'Get a project quote',
    featured: true,
  },
  {
    name: 'Dedicated team',
    inr: '₹95,000/month',
    usd: '$2,500/month',
    note: { inr: 'Monthly, scope-based', usd: 'Monthly, scope-based' },
    body: 'Developers, testers and DevOps working on your product every month, with a direct line to the team.',
    includes: ['Ongoing development', 'QA and release management', 'Cloud and DevOps', 'SEO and analytics reports'],
    cta: 'Talk about a team',
  },
];

// ── FAQ ──
export const faqs = [
  {
    q: 'What does Tensorix.ai do?',
    a: 'We cover the whole life of a software project: design and development, testing, deployment and cloud, SEO, and support after launch. You can hire us for one stage or all of them.',
  },
  {
    q: 'Which technologies do you work with?',
    a: 'Most current ones, including React, Next.js, Node.js, Python, Flutter, the major AI models, AWS, Azure, Google Cloud, Docker and Kubernetes. The full list is in the technologies section above. If yours is missing, ask us.',
  },
  {
    q: 'Can you take over an existing project?',
    a: 'Yes. We start with a short audit of the code, hosting and SEO, tell you what we find, then fix, test and maintain it.',
  },
  {
    q: 'How is pricing decided?',
    a: 'After a free call we send a written scope with a fixed price and timeline. Larger work is split into milestones, and you pay as each one is delivered.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. We work with clients in Malaysia and elsewhere. We quote in USD and work in your time zone for calls.',
  },
  {
    q: 'Can your chatbots understand Tamil, Tanglish or Hinglish?',
    a: 'Yes. We tune assistants for English, Tamil, Hindi, Tanglish and Hinglish. When a question is outside what the bot should answer, it hands the chat over to your staff.',
  },
  {
    q: 'Who pays for WhatsApp, hosting and other third-party services?',
    a: 'You do, directly and at cost. Accounts are opened in your company name, so there is no markup and nothing is locked to us.',
  },
  {
    q: 'Will I own the code?',
    a: 'Yes. The source code, designs, domain and data belong to you once the project is paid for.',
  },
];

export const contactServices = [
  'Website or web app',
  'Mobile app',
  'Software testing / QA',
  'Deployment, cloud or DevOps',
  'SEO',
  'AI or chatbot',
  'WhatsApp or business automation',
  'Maintenance of an existing project',
  'Not sure yet',
];

export const budgets = ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – 10 lakh', 'Above ₹10 lakh', 'International (USD)', 'Not decided'];
