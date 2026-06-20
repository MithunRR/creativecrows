// Master service list — powers the Services overview, the nav dropdown,
// and the per-service detail pages (/services/:slug).
// `icon` names map to lucide-react icons resolved in the component layer.
export const services = [
  {
    slug: 'visual-designing',
    icon: 'Palette',
    title: 'Visual Designing',
    category: 'Design',
    short: 'Branding, logos, print media and advertising that stand out.',
    description:
      'We craft memorable brand identities — logos, brochures, packaging and ad creatives engineered to make a lasting impression and tell your story with clarity.',
    features: ['Logo & brand identity', 'Print & packaging design', 'Advertising creatives', 'Brand guidelines'],
    benefits: [
      { title: 'Distinctive identity', desc: 'Visuals that set you apart and stay memorable.' },
      { title: 'Consistency', desc: 'Cohesive design systems across every touchpoint.' },
      { title: 'Conversion-focused', desc: 'Creative built to capture attention and act.' },
    ],
    featured: true,
  },
  {
    slug: 'web-design',
    icon: 'Layout',
    title: 'Web Design',
    category: 'Web',
    short: 'Stunning, responsive websites that convert visitors into customers.',
    description:
      'Pixel-perfect, responsive web design with intuitive UX — fast, accessible and SEO-friendly experiences tailored to your brand and audience.',
    features: ['Responsive UI/UX', 'Wireframes & prototypes', 'Conversion-first layouts', 'Accessibility built-in'],
    benefits: [
      { title: 'Mobile-first', desc: 'Flawless on every screen size and device.' },
      { title: 'Brand-aligned', desc: 'Designs that reflect your unique identity.' },
      { title: 'Performance', desc: 'Lightweight, fast-loading interfaces.' },
    ],
    featured: true,
  },
  {
    slug: 'web-development',
    icon: 'Code2',
    title: 'Development',
    category: 'Web',
    short: 'Robust, scalable web development with modern technology.',
    description:
      'From marketing sites to complex web platforms, we engineer fast, secure and scalable applications using modern frameworks and clean, maintainable code.',
    features: ['Custom web apps', 'CMS & WordPress', 'API integrations', 'Scalable architecture'],
    benefits: [
      { title: 'Built to scale', desc: 'Architecture ready for high traffic and growth.' },
      { title: 'Secure', desc: 'Security best-practices baked in from day one.' },
      { title: 'Maintainable', desc: 'Clean code your team can build on.' },
    ],
    featured: true,
  },
  {
    slug: 'mobile-application',
    icon: 'Smartphone',
    title: 'Mobile Application',
    category: 'Apps',
    short: 'Native and cross-platform apps for iOS and Android.',
    description:
      'Engaging mobile experiences with smooth performance, intuitive design and seamless backend integration — built native or cross-platform for both iOS and Android.',
    features: ['iOS & Android', 'Cross-platform (React Native)', 'Push notifications', 'App store deployment'],
    benefits: [
      { title: 'Reach everywhere', desc: 'One codebase, both major platforms.' },
      { title: 'Delightful UX', desc: 'Fluid, native-feeling interactions.' },
      { title: 'Connected', desc: 'Integrated with your existing systems.' },
    ],
    featured: true,
  },
  {
    slug: 'web-hosting',
    icon: 'Server',
    title: 'Web Hosting',
    category: 'Cloud',
    short: 'Reliable hosting and domain registration with managed support.',
    description:
      'Fast, secure and reliable web hosting with domain registration, SSL, email and round-the-clock managed support so your site stays online and performant.',
    features: ['Managed hosting', 'Domain registration', 'SSL & email', 'Daily backups'],
    benefits: [
      { title: '99.9% uptime', desc: 'Dependable infrastructure you can trust.' },
      { title: 'Secure', desc: 'SSL, firewalls and automated backups.' },
      { title: 'Supported', desc: 'Expert help whenever you need it.' },
    ],
    featured: false,
  },
  {
    slug: 'aws-hosting',
    icon: 'Cloud',
    title: 'AWS Hosting',
    category: 'Cloud',
    short: 'Scalable AWS cloud infrastructure — we are an official AWS Partner.',
    description:
      'As an official AWS Partner, we design and manage scalable, cost-optimised cloud infrastructure on AWS — from compute and storage to databases, CDN and auto-scaling.',
    features: ['EC2, S3 & RDS setup', 'Auto-scaling & load balancing', 'CDN & caching', 'Cost optimisation'],
    benefits: [
      { title: 'Elastic scale', desc: 'Handle traffic spikes automatically.' },
      { title: 'Cost-efficient', desc: 'Pay for what you use, optimised.' },
      { title: 'AWS Partner', desc: 'Certified expertise on the platform.' },
    ],
    featured: true,
  },
  {
    slug: 'testing',
    icon: 'CheckCircle2',
    title: 'Testing',
    category: 'Quality',
    short: 'Comprehensive QA and performance testing for robust products.',
    description:
      'Thorough quality assurance — functional, performance, compatibility and regression testing — to ensure your product is reliable, fast and bug-free at launch.',
    features: ['Functional & regression QA', 'Performance testing', 'Cross-browser checks', 'Bug tracking'],
    benefits: [
      { title: 'Fewer bugs', desc: 'Catch issues before your users do.' },
      { title: 'Faster', desc: 'Performance tuned for real-world load.' },
      { title: 'Confidence', desc: 'Ship knowing it just works.' },
    ],
    featured: false,
  },
  {
    slug: 'digital-marketing',
    icon: 'TrendingUp',
    title: 'Digital Marketing',
    category: 'Marketing',
    short: 'SEO, PPC, social and content that drives measurable growth.',
    description:
      'Data-driven campaigns across search, social and content channels to grow traffic, leads and revenue — with transparent reporting every step of the way.',
    features: ['SEO & PPC', 'Social media marketing', 'Content & email', 'Analytics & reporting'],
    benefits: [
      { title: 'More leads', desc: 'Campaigns optimised for conversions.' },
      { title: 'Transparent', desc: 'Clear reporting on every rupee spent.' },
      { title: 'Data-driven', desc: 'Decisions backed by real analytics.' },
    ],
    featured: true,
  },
  {
    slug: 'application-audit-security',
    icon: 'ShieldCheck',
    title: 'Application Audit & Security',
    category: 'Quality',
    short: 'Security audits and vulnerability assessments for peace of mind.',
    description:
      'In-depth security audits, penetration testing and vulnerability assessments to harden your applications and protect your data and your users.',
    features: ['Security audits', 'Vulnerability scans', 'Penetration testing', 'Remediation guidance'],
    benefits: [
      { title: 'Protected', desc: 'Find and fix risks before attackers do.' },
      { title: 'Compliant', desc: 'Meet security and data standards.' },
      { title: 'Trusted', desc: 'Earn and keep your users’ confidence.' },
    ],
    featured: false,
  },
  {
    slug: 'software-development',
    icon: 'Terminal',
    title: 'Software Development',
    category: 'Web',
    short: 'Custom software engineered around your exact workflows.',
    description:
      'Bespoke software — ERPs, CRMs, automation tools and custom platforms — designed and built to streamline operations and scale with your business.',
    features: ['Custom platforms', 'ERP & CRM systems', 'Workflow automation', 'Cloud-native builds'],
    benefits: [
      { title: 'Tailored', desc: 'Built exactly for how you work.' },
      { title: 'Efficient', desc: 'Automate the manual and repetitive.' },
      { title: 'Scalable', desc: 'Grows alongside your operations.' },
    ],
    featured: false,
  },
  {
    slug: 'mosa',
    icon: 'AppWindow',
    title: 'MOSA',
    category: 'Products',
    short: 'My Own Sales App — a ready sales & order management solution.',
    description:
      'MOSA (My Own Sales App) is our ready-to-deploy sales and order-management solution that helps field teams capture orders, track inventory and manage customers on the go.',
    features: ['Field order capture', 'Inventory tracking', 'Customer management', 'Sales analytics'],
    benefits: [
      { title: 'Ready to go', desc: 'Deploy fast, customise as you grow.' },
      { title: 'On the go', desc: 'Empower your field sales team.' },
      { title: 'Insightful', desc: 'Real-time sales visibility.' },
    ],
    featured: false,
  },
  {
    slug: 'mlm-software',
    icon: 'Network',
    title: 'MLM Software',
    category: 'Products',
    short: 'Flexible, secure multi-level marketing software solutions.',
    description:
      'Robust MLM software supporting binary, matrix, unilevel and generation plans — with secure wallets, genealogy trees, payouts and detailed reporting.',
    features: ['Binary, matrix & unilevel plans', 'Genealogy & wallets', 'Automated payouts', 'Admin dashboards'],
    benefits: [
      { title: 'Flexible plans', desc: 'Supports every popular MLM structure.' },
      { title: 'Secure', desc: 'Protected wallets and transactions.' },
      { title: 'Transparent', desc: 'Clear genealogy and reporting.' },
    ],
    featured: false,
  },
  {
    slug: 'whatsapp-marketing',
    icon: 'MessageCircle',
    title: 'WhatsApp Marketing',
    category: 'Marketing',
    short: 'Reach customers directly with WhatsApp & Facebook campaigns.',
    description:
      'Bulk messaging, automation and targeted broadcast campaigns on WhatsApp and Facebook to boost engagement, support and conversions — directly where your customers are.',
    features: ['Bulk WhatsApp campaigns', 'Facebook marketing', 'Automation & chatbots', 'Audience targeting'],
    benefits: [
      { title: 'Direct reach', desc: 'Land in the inbox they check most.' },
      { title: 'Automated', desc: 'Scale conversations effortlessly.' },
      { title: 'Targeted', desc: 'Right message, right audience.' },
    ],
    featured: false,
  },
  {
    slug: 'ecommerce',
    icon: 'ShoppingCart',
    title: 'E-commerce Solutions',
    category: 'Web',
    short: 'Online stores built to sell, scale and delight.',
    description:
      'Complete e-commerce platforms with secure payments, inventory management and conversion-focused design — built to turn browsers into buyers.',
    features: ['Custom storefronts', 'Payment gateways', 'Inventory & orders', 'Conversion optimisation'],
    benefits: [
      { title: 'Sells more', desc: 'Designed around the buyer journey.' },
      { title: 'Secure checkout', desc: 'Trusted payment integrations.' },
      { title: 'Manageable', desc: 'Easy inventory and order control.' },
    ],
    featured: false,
  },
  {
    slug: 'lead-generation',
    icon: 'Target',
    title: 'Lead Generation',
    category: 'Marketing',
    short: 'Qualified leads delivered through data-driven outreach.',
    description:
      'Targeted lead-generation programs — across search, social and outbound — that fill your pipeline with qualified prospects ready to convert.',
    features: ['Targeted campaigns', 'Landing pages', 'Lead scoring', 'CRM integration'],
    benefits: [
      { title: 'Qualified', desc: 'Leads that actually convert.' },
      { title: 'Measurable', desc: 'Track cost per lead and ROI.' },
      { title: 'Scalable', desc: 'Grow the pipeline predictably.' },
    ],
    featured: false,
  },
  {
    slug: 'data-processing',
    icon: 'Database',
    title: 'Data Processing',
    category: 'Products',
    short: 'Accurate, secure data processing and management services.',
    description:
      'Reliable data entry, processing, cleansing and management services with strict accuracy and confidentiality — so your data stays clean, usable and secure.',
    features: ['Data entry & cleansing', 'Document processing', 'Data migration', 'Quality assurance'],
    benefits: [
      { title: 'Accurate', desc: 'Rigorous quality checks throughout.' },
      { title: 'Confidential', desc: 'Your data handled securely.' },
      { title: 'Scalable', desc: 'Handle any volume reliably.' },
    ],
    featured: false,
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)

// Featured services shown on the home page and as quick links.
export const featuredServices = services.filter((s) => s.featured)
